import { useState, useMemo, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft, FileText, ShieldCheck, MapPin, Search, Wand2, UserRound, AtSign, Clock, AlertCircle,
} from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { StepIndicator } from '../components/ui/StepIndicator'
import { DynamicFormFields } from '../components/forms/DynamicFormFields'
import { fieldControl } from '../components/ui/fieldStyles'
import {
  affidavitServices, formatNaira, COVERED_STATES, AFFIDAVIT_TURNAROUND,
  AFFIDAVIT_STATE_PRICES, getCheckoutPrice,
} from '../data/services'
import {
  getAffidavitFields, getTextFields, getFileFields, validateFields, CONTACT_FIELDS,
} from '../data/affidavitFields'
import { PaymentSuccess } from '../components/PaymentSuccess'
import { PageHeader } from '../components/layout/PageHeader'
import { checkoutService } from '../lib/api/payments'
import {
  getAvailablePaymentProviders, type PaymentProvider, type PaymentProviderOption,
} from '../lib/paymentProviders'
import { PaymentProviderPicker } from '../components/PaymentProviderPicker'
import { getNotifyChannels, hasContactInfo } from '../lib/customer'
import { preloadPaystackScript } from '../lib/paystack'
import { preloadFlutterwaveScript } from '../lib/flutterwave'
import { getServiceIcon, splitAffidavitName } from '../lib/serviceIcons'
import {
  StepHeading, FieldGroup, ChoiceTile, ServiceOption, TermsCheckbox,
} from '../components/wizard/WizardParts'
import { OrderSummary } from '../components/wizard/OrderSummary'
import { WizardActions } from '../components/wizard/WizardActions'

const steps = [
  { id: 1, label: 'Your State' },
  { id: 2, label: 'Select Type' },
  { id: 3, label: 'Your Details' },
  { id: 4, label: 'Photo' },
  { id: 5, label: 'Review & Pay' },
]

const statesSentence = COVERED_STATES.join(', ').replace(/, ([^,]*)$/, ' and $1')

export function AffidavitRequestPage() {
  const [searchParams] = useSearchParams()
  const [step, setStep] = useState(1)
  // Deep links from the homepage (/affidavit?service=…&state=…) preselect the state and type.
  const [coveredState, setCoveredState] = useState(() => {
    const state = searchParams.get('state')
    return state && (COVERED_STATES as readonly string[]).includes(state) ? state : ''
  })
  const [selectedService, setSelectedService] = useState(() => {
    const id = searchParams.get('service')
    return id && affidavitServices.some((s) => s.id === id) ? id : ''
  })
  const [serviceQuery, setServiceQuery] = useState('')
  const [values, setValues] = useState<Record<string, string>>({})
  const [files, setFiles] = useState<Record<string, File[]>>({})
  const [completed, setCompleted] = useState(false)
  const [redemptionCode, setRedemptionCode] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [paymentOptions, setPaymentOptions] = useState<PaymentProviderOption[]>([])
  const [paymentProvider, setPaymentProvider] = useState<PaymentProvider | null>(null)
  const [paymentOptionsLoading, setPaymentOptionsLoading] = useState(true)

  // Availability is checked against the backend (which holds the real secret
  // keys) rather than the frontend's own build-time env vars, so a missing
  // Vercel env var can never silently hide checkout.
  useEffect(() => {
    let cancelled = false
    getAvailablePaymentProviders().then((options) => {
      if (cancelled) return
      setPaymentOptions(options)
      setPaymentProvider(options.some((o) => o.id === 'paystack') ? 'paystack' : (options[0]?.id ?? null))
      setPaymentOptionsLoading(false)
    })
    return () => { cancelled = true }
  }, [])

  // Warm up the payment provider script(s) in the background early, so the
  // "Pay" click doesn't have to wait for the script to download and parse.
  useEffect(() => {
    if (paymentProvider === 'paystack') preloadPaystackScript()
    if (paymentProvider === 'flutterwave') preloadFlutterwaveScript()
  }, [paymentProvider])

  // Bring the top of the form into view whenever the step changes.
  useEffect(() => {
    if (step > 1) {
      document.getElementById('wizard-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [step])

  const service = affidavitServices.find((s) => s.id === selectedService)
  const allFields = useMemo(
    () => (selectedService ? getAffidavitFields(selectedService) : []),
    [selectedService],
  )
  const deponentFields = useMemo(() => getTextFields(allFields), [allFields])
  const fileFields = useMemo(() => getFileFields(allFields), [allFields])
  const total = useMemo(
    () => (selectedService && coveredState
      ? getCheckoutPrice('affidavit', selectedService, { coveredState })
      : 0),
    [selectedService, coveredState],
  )
  const notifyChannels = getNotifyChannels(values.phone, values.email)

  const filteredServices = useMemo(() => {
    const q = serviceQuery.trim().toLowerCase()
    if (!q) return affidavitServices
    return affidavitServices.filter((s) =>
      `${s.name} ${s.description}`.toLowerCase().includes(q))
  }, [serviceQuery])

  const updateValue = (id: string, value: string) => {
    setValues((prev) => {
      const next = { ...prev, [id]: value }
      if (value !== 'other' && id.endsWith('Other') === false) {
        const otherId = `${id}Other`
        if (otherId in next) delete next[otherId]
      }
      return next
    })
  }

  const updateFiles = (id: string, f: File[]) => {
    setFiles((prev) => ({ ...prev, [id]: f }))
  }

  const selectState = (state: string) => {
    setCoveredState(state)
  }

  const selectService = (serviceId: string) => {
    setSelectedService(serviceId)
    setValues({})
    setFiles({})
    setStep(3)
  }

  const canProceed = () => {
    switch (step) {
      case 1: return !!coveredState && agreedToTerms
      case 2: return !!selectedService
      case 3:
        return validateFields(deponentFields, values, files)
          && validateFields(CONTACT_FIELDS, values, files)
          && hasContactInfo(values.phone, values.email)
      case 4: return fileFields.length === 0 || validateFields(fileFields, values, files)
      case 5: return hasContactInfo(values.phone, values.email) && total > 0
      default: return false
    }
  }

  const handlePayment = async () => {
    if (!service || !paymentProvider) return
    setSubmitting(true)
    setSubmitError('')
    try {
      const fileLabels = Object.fromEntries(fileFields.map((f) => [f.id, f.label]))
      const { code } = await checkoutService({
        category: 'affidavit',
        serviceId: selectedService,
        serviceName: service.name,
        contactPhone: values.phone ?? '',
        contactEmail: values.email,
        referralCode: values.referralCode,
        formData: { ...values, coveredState },
        paymentMethod: paymentProvider,
        amountPaid: total,
        turnaroundMinutes: 15,
        files,
      }, fileLabels, paymentProvider)
      setRedemptionCode(code)
      setCompleted(true)
    } catch (e) {
      if (e instanceof Error && e.message === 'Payment cancelled') {
        setSubmitError('Payment was cancelled. Your order was not completed.')
      } else {
        setSubmitError(
          e instanceof Error
            ? `Order could not be completed: ${e.message}. You have not been charged — please try again.`
            : 'Order could not be completed. Please try again.',
        )
      }
    } finally {
      setSubmitting(false)
    }
  }

  const deponentName = [values.firstName, values.middleName, values.lastName].filter(Boolean).join(' ')

  if (completed && service) {
    return (
      <PaymentSuccess
        code={redemptionCode}
        serviceName={service.name}
        contactPhone={values.phone ?? ''}
        contactEmail={values.email ?? ''}
        notifyChannels={notifyChannels}
        total={total}
        category="affidavit"
        turnaround={AFFIDAVIT_TURNAROUND}
      />
    )
  }

  const reviewRows = service ? [
    { label: 'State', value: `${coveredState} State` },
    { label: 'Service', value: service.name },
    ...(deponentName ? [{ label: 'Deponent', value: deponentName }] : []),
    { label: 'Turnaround', value: <span className="text-green-600">{AFFIDAVIT_TURNAROUND}</span> },
    { label: 'Delivery', value: 'Electronic download' },
    {
      label: 'Notifications',
      value: `Email to ${values.email}${values.phone ? ` + SMS to ${values.phone}` : ''}`,
    },
  ] : []

  return (
    <>
      <PageHeader
        eyebrow="Affidavit request"
        icon={<FileText />}
        title="Request an"
        accent="affidavit."
        description={`Genuine affidavits in ${AFFIDAVIT_TURNAROUND} — currently available in ${statesSentence} State.`}
      />

      <div className="relative mx-auto -mt-16 max-w-6xl px-4 pb-32 sm:-mt-20 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div id="wizard-card" className="scroll-mt-24 rounded-[2rem] border border-border bg-white p-5 shadow-lift sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-brand-500">
                <ArrowLeft className="h-4 w-4" /> Back to home
              </Link>
              <Badge variant="success" dot>{AFFIDAVIT_TURNAROUND}</Badge>
            </div>

            <StepIndicator steps={steps} currentStep={step} />

            <div key={step} className="mt-10 animate-fade-up">
              {step === 1 && (
                <>
                  <StepHeading
                    title="Where do you need it?"
                    description="Choose the state for your affidavit. More states are added over time."
                  />
                  <div role="radiogroup" aria-label="State" className="grid gap-3 sm:grid-cols-3">
                    {COVERED_STATES.map((state) => (
                      <ChoiceTile
                        key={state}
                        icon={MapPin}
                        selected={coveredState === state}
                        onSelect={() => selectState(state)}
                        title={state}
                        subtitle="State"
                        meta={
                          <span className="font-mono text-sm font-bold text-brand-600">
                            {formatNaira(AFFIDAVIT_STATE_PRICES[state] ?? 0)}
                          </span>
                        }
                      />
                    ))}
                  </div>
                  <TermsCheckbox checked={agreedToTerms} onChange={setAgreedToTerms} />
                </>
              )}

              {step === 2 && (
                <>
                  <StepHeading
                    title="Which affidavit do you need?"
                    description={`${coveredState} State · tap a type to continue`}
                  />
                  <div className="relative mb-5">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                      type="search"
                      value={serviceQuery}
                      onChange={(e) => setServiceQuery(e.target.value)}
                      placeholder={`Search ${affidavitServices.length} affidavit types…`}
                      aria-label="Search affidavit types"
                      className={`${fieldControl} h-12 pl-11`}
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {filteredServices.map((svc) => {
                      const { prefix, title } = splitAffidavitName(svc.name)
                      return (
                        <ServiceOption
                          key={svc.id}
                          icon={getServiceIcon(svc.icon)}
                          prefix={prefix}
                          title={title}
                          description={svc.description}
                          selected={selectedService === svc.id}
                          onSelect={() => selectService(svc.id)}
                        />
                      )
                    })}
                  </div>
                  {filteredServices.length === 0 && (
                    <div className="rounded-3xl border-2 border-dashed border-border p-8 text-center">
                      <p className="font-display text-lg font-semibold">No match for “{serviceQuery}”</p>
                      <p className="mt-1 text-sm text-muted">A Customized Affidavit can cover anything not listed.</p>
                      <button
                        type="button"
                        onClick={() => selectService('customized-affidavit')}
                        className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-3"
                      >
                        <Wand2 className="h-4 w-4 text-electric-300" />
                        Use Customized Affidavit
                      </button>
                    </div>
                  )}
                </>
              )}

              {step === 3 && (
                <>
                  <StepHeading
                    title="Your details"
                    description={<>Complete all required fields for <strong className="text-foreground">{service?.name}</strong>.</>}
                  />
                  <div className="space-y-5">
                    <FieldGroup title="About the deponent" description="As it should appear on the affidavit" icon={UserRound}>
                      <DynamicFormFields
                        fields={deponentFields}
                        values={values}
                        files={files}
                        onChange={updateValue}
                        onFileChange={updateFiles}
                      />
                    </FieldGroup>
                    <FieldGroup title="Where should we send your code?" description="Email is required; phone is optional for SMS" icon={AtSign}>
                      <DynamicFormFields
                        fields={CONTACT_FIELDS}
                        values={values}
                        files={files}
                        onChange={updateValue}
                        onFileChange={updateFiles}
                      />
                    </FieldGroup>
                  </div>
                </>
              )}

              {step === 4 && (
                <>
                  <StepHeading
                    title={fileFields.some((f) => f.type === 'file') ? 'Documents & photo' : 'Passport photo'}
                    description={
                      fileFields.length > 0
                        ? fileFields.some((f) => f.type === 'file')
                          ? 'Upload all required documents and your passport photo before payment.'
                          : 'Take a photo with your phone camera before payment.'
                        : 'No photo required for this affidavit type.'
                    }
                  />
                  {fileFields.length > 0 ? (
                    <DynamicFormFields
                      fields={fileFields}
                      values={values}
                      files={files}
                      onChange={updateValue}
                      onFileChange={updateFiles}
                    />
                  ) : (
                    <div className="flex items-center gap-3 rounded-3xl bg-green-50 p-5 text-sm font-medium text-green-700 ring-1 ring-green-200">
                      <ShieldCheck className="h-5 w-5 shrink-0" />
                      You can proceed to review — no photo needed for this affidavit.
                    </div>
                  )}
                </>
              )}

              {step === 5 && service && (
                <div className="space-y-8">
                  <div>
                    <StepHeading title="Review your order" description="Check everything looks right before you pay." />
                    <div className="overflow-hidden rounded-3xl border border-border">
                      <dl className="divide-y divide-dashed divide-border px-5 sm:px-6">
                        {reviewRows.map((row) => (
                          <div key={row.label} className="flex justify-between gap-4 py-3.5 text-sm">
                            <dt className="text-muted">{row.label}</dt>
                            <dd className="text-right font-semibold">{row.value}</dd>
                          </div>
                        ))}
                      </dl>
                      <div className="flex items-center justify-between bg-gradient-to-r from-brand-50 to-electric-50 px-5 py-5 sm:px-6">
                        <span className="font-semibold">Total</span>
                        <span className="font-display text-3xl font-bold tracking-tight text-brand-600">{formatNaira(total)}</span>
                      </div>
                    </div>
                  </div>

                  <PaymentProviderPicker
                    options={paymentOptions}
                    value={paymentProvider}
                    onChange={setPaymentProvider}
                    loading={paymentOptionsLoading}
                  />

                  <div className="flex items-start gap-3 rounded-3xl border border-brand-100 bg-brand-50/60 p-5 text-sm text-brand-700">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                    <div>
                      <p className="font-semibold">Secure payment at checkout</p>
                      <p className="mt-1 text-brand-600/90">
                        Pay with debit/credit card, bank transfer, or USSD. Your redemption code will be emailed to{' '}
                        <strong>{values.email}</strong>
                        {values.phone ? ` and SMS to ${values.phone}` : ''} immediately after payment.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <WizardActions
              step={step}
              lastStep={steps.length}
              canProceed={canProceed()}
              submitting={submitting}
              payDisabled={!canProceed() || submitting || !paymentProvider}
              total={total}
              onBack={() => setStep((s) => s - 1)}
              onNext={() => setStep((s) => s + 1)}
              onPay={handlePayment}
              disabledHint={step === 2 ? 'Select a type' : undefined}
            />

            {submitError && (
              <p role="alert" className="mt-4 flex items-start gap-2 rounded-2xl bg-rose-50 p-4 text-sm font-medium text-rose-700 ring-1 ring-rose-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {submitError}
              </p>
            )}
          </div>

          <aside className="sticky top-28 hidden self-start lg:block">
            <div>
              <OrderSummary
                kind="Affidavit"
                icon={service ? getServiceIcon(service.icon) : FileText}
                serviceName={service?.name}
                step={step}
                totalSteps={steps.length}
                total={total}
                rows={[
                  { label: 'State', value: coveredState ? `${coveredState} State` : undefined },
                  { label: 'Turnaround', value: <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-green-300" />{AFFIDAVIT_TURNAROUND}</span> },
                  { label: 'Delivery', value: 'Electronic download' },
                  ...(deponentName ? [{ label: 'Deponent', value: deponentName }] : []),
                ]}
              />
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
