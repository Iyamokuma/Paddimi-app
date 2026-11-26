import { useState, useMemo, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Newspaper, Clock, Check, ArrowLeft, ShieldCheck, FileCheck, AlertCircle,
} from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { StepIndicator } from '../components/ui/StepIndicator'
import { DynamicFormFields } from '../components/forms/DynamicFormFields'
import {
  newspaperServices, formatNaira, getCheckoutPrice, NEWSPAPER_TURNAROUND,
} from '../data/services'
import {
  getNewspaperTextFields, getNewspaperFileFields, NEWSPAPER_OPTIONS,
} from '../data/newspaperFields'
import { validateFields } from '../data/affidavitFields'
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
import { getServiceIcon } from '../lib/serviceIcons'
import {
  StepHeading, ChoiceTile, ServiceOption, TermsCheckbox,
} from '../components/wizard/WizardParts'
import { OrderSummary } from '../components/wizard/OrderSummary'
import { WizardActions } from '../components/wizard/WizardActions'

const steps = [
  { id: 1, label: 'Newspaper & Terms' },
  { id: 2, label: 'Publication Type' },
  { id: 3, label: 'Details' },
  { id: 4, label: 'Documents' },
  { id: 5, label: 'Review & Pay' },
]

/** Scheduling notes shown on each newspaper tile. */
const NEWSPAPER_NOTES: Record<string, string> = {
  'the-guardian': 'Name change notices publish on Wednesdays and Saturdays only.',
  leadership: 'Publications will be ready the next day.',
}

export function NewspaperRequestPage() {
  const [searchParams] = useSearchParams()
  const [step, setStep] = useState(1)
  const [newspaper, setNewspaper] = useState('')
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  // Deep links from the homepage (/newspaper?service=…) preselect a type.
  const [selectedService, setSelectedService] = useState(() => {
    const id = searchParams.get('service')
    return id && newspaperServices.some((s) => s.id === id) ? id : ''
  })
  const [values, setValues] = useState<Record<string, string>>({})
  const [files, setFiles] = useState<Record<string, File[]>>({})
  const [completed, setCompleted] = useState(false)
  const [redemptionCode, setRedemptionCode] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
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

  const service = newspaperServices.find((s) => s.id === selectedService)
  const textFields = useMemo(
    () => (selectedService ? getNewspaperTextFields(selectedService) : []),
    [selectedService],
  )
  const fileFields = useMemo(
    () => (selectedService ? getNewspaperFileFields(selectedService) : []),
    [selectedService],
  )
  const total = selectedService ? getCheckoutPrice('newspaper', selectedService) : 0
  const notifyChannels = getNotifyChannels(values.phone, values.email)
  const newspaperLabel = NEWSPAPER_OPTIONS.find((o) => o.value === newspaper)?.label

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

  const canProceed = () => {
    switch (step) {
      case 1: return !!newspaper && agreedToTerms
      case 2: return !!selectedService
      case 3: return validateFields(textFields, values, files)
        && hasContactInfo(values.phone, values.email)
      case 4: return validateFields(fileFields, values, files)
      case 5: return hasContactInfo(values.phone, values.email)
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
        category: 'newspaper',
        serviceId: selectedService,
        serviceName: service.name,
        contactPhone: values.phone ?? '',
        contactEmail: values.email,
        referralCode: values.referralCode,
        formData: { ...values, newspaper },
        paymentMethod: paymentProvider,
        amountPaid: total,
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

  if (completed && service) {
    return (
      <PaymentSuccess
        code={redemptionCode}
        serviceName={service.name}
        contactPhone={values.phone ?? ''}
        contactEmail={values.email ?? ''}
        notifyChannels={notifyChannels}
        total={total}
        category="newspaper"
        turnaround={service.turnaround}
      />
    )
  }

  const reviewRows = service ? [
    { label: 'Publication', value: service.name },
    { label: 'Applicant', value: values.fullName },
    ...(newspaper ? [{ label: 'Newspaper', value: newspaperLabel ?? newspaper }] : []),
    { label: 'Turnaround', value: service.turnaround },
    { label: 'Delivery', value: 'Electronic download' },
  ] : []

  return (
    <>
      <PageHeader
        eyebrow="Newspaper publication"
        icon={<Newspaper />}
        title="Publish your"
        accent="notice."
        description={`Place your notice in leading Nigerian newspapers — ready within ${NEWSPAPER_TURNAROUND} or as scheduled.`}
      />

      <div className="relative mx-auto -mt-16 max-w-6xl px-4 pb-32 sm:-mt-20 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div id="wizard-card" className="scroll-mt-24 rounded-[2rem] border border-border bg-white p-5 shadow-lift sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-brand-500">
                <ArrowLeft className="h-4 w-4" /> Back to home
              </Link>
              <Badge variant="warning" dot>{NEWSPAPER_TURNAROUND}</Badge>
            </div>

            <StepIndicator steps={steps} currentStep={step} />

            <div key={step} className="mt-10 animate-fade-up">
              {step === 1 && (
                <>
                  <StepHeading
                    title="Pick your newspaper"
                    description="Choose the newspaper you'd like your notice published in."
                  />
                  <div role="radiogroup" aria-label="Newspaper" className="grid gap-3 sm:grid-cols-2">
                    {NEWSPAPER_OPTIONS.map((paper) => (
                      <ChoiceTile
                        key={paper.value}
                        icon={Newspaper}
                        selected={newspaper === paper.value}
                        onSelect={() => setNewspaper(paper.value)}
                        title={paper.label}
                        subtitle={NEWSPAPER_NOTES[paper.value]}
                      />
                    ))}
                  </div>
                  <TermsCheckbox checked={agreedToTerms} onChange={setAgreedToTerms} />
                </>
              )}

              {step === 2 && (
                <>
                  <StepHeading
                    title="What are you publishing?"
                    description={newspaperLabel ? `In ${newspaperLabel}` : undefined}
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    {newspaperServices.map((svc) => (
                      <ServiceOption
                        key={svc.id}
                        icon={getServiceIcon(svc.icon, Newspaper)}
                        title={svc.name}
                        description={svc.description}
                        selected={selectedService === svc.id}
                        onSelect={() => {
                          setSelectedService(svc.id)
                          setValues({})
                          setFiles({})
                        }}
                      >
                        {svc.requiredDocuments && (
                          <span className="mt-2 flex flex-wrap gap-1.5">
                            {svc.requiredDocuments.map((doc) => (
                              <span key={doc} className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-600">
                                <FileCheck className="h-3 w-3" />
                                {doc}
                              </span>
                            ))}
                          </span>
                        )}
                        <span className="mt-3 flex items-center gap-3 text-xs">
                          <span className="font-mono font-bold text-brand-600">{formatNaira(svc.price)}</span>
                          <span className="inline-flex items-center gap-1 text-muted">
                            <Clock className="h-3 w-3" />
                            {svc.turnaround}
                          </span>
                        </span>
                      </ServiceOption>
                    ))}
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <StepHeading
                    title="Publication details"
                    description="Email is required — your code is sent there. Add a phone number for SMS updates too."
                  />
                  <DynamicFormFields
                    fields={textFields}
                    values={values}
                    files={files}
                    onChange={updateValue}
                    onFileChange={updateFiles}
                  />
                </>
              )}

              {step === 4 && (
                <>
                  <StepHeading
                    title="Supporting documents"
                    description={
                      fileFields.length > 0
                        ? `Required documents for ${service?.name}:`
                        : 'No document uploads required.'
                    }
                  />
                  {service?.requiredDocuments && (
                    <ul className="mb-6 flex flex-wrap gap-2">
                      {service.requiredDocuments.map((doc) => (
                        <li key={doc} className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-2 text-sm font-medium text-brand-600 ring-1 ring-brand-100">
                          <Check className="h-4 w-4" /> {doc}
                        </li>
                      ))}
                    </ul>
                  )}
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
                      Nothing to upload — continue to review.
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
                        Pay with debit/credit card, bank transfer, or USSD. After payment is confirmed,
                        your code will be emailed to <strong>{values.email}</strong>
                        {values.phone ? ` and SMS to ${values.phone}` : ''}.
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
                kind="Newspaper publication"
                icon={service ? getServiceIcon(service.icon, Newspaper) : Newspaper}
                serviceName={service?.name}
                step={step}
                totalSteps={steps.length}
                total={total}
                rows={[
                  { label: 'Newspaper', value: newspaperLabel },
                  { label: 'Turnaround', value: service?.turnaround ?? NEWSPAPER_TURNAROUND },
                  { label: 'Delivery', value: 'Electronic download' },
                  ...(values.fullName ? [{ label: 'Applicant', value: values.fullName }] : []),
                ]}
              />
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
