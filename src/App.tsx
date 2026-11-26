import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { SAMPLE_MODE } from './lib/sampleData'
import { Layout } from './components/layout/Layout'
import { HomePage } from './pages/HomePage'
import { AffidavitRequestPage } from './pages/AffidavitRequestPage'
import { NewspaperRequestPage } from './pages/NewspaperRequestPage'
import { TrackRequestPage } from './pages/TrackRequestPage'
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage'
import { TermsPage } from './pages/TermsPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { AdminGuard } from './admin/AdminGuard'
import { AdminLayout } from './admin/AdminLayout'
import { AdminLoginPage } from './admin/pages/AdminLoginPage'
import { AdminDashboardPage } from './admin/pages/AdminDashboardPage'
import { AdminRequestsPage } from './admin/pages/AdminRequestsPage'
import { AdminRequestDetailPage } from './admin/pages/AdminRequestDetailPage'
import { AdminNotificationsPage } from './admin/pages/AdminNotificationsPage'
import { AdminStaffPage } from './admin/pages/AdminStaffPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public site */}
        {SAMPLE_MODE ? (
          // Demo link: only the sample backoffice — no public pages or checkout.
          <>
            <Route path="admin/login" element={<Navigate to="/admin" replace />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </>
        ) : (
          <>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="affidavit" element={<AffidavitRequestPage />} />
            <Route path="newspaper" element={<NewspaperRequestPage />} />
            <Route path="track" element={<TrackRequestPage />} />
            <Route path="privacy" element={<PrivacyPolicyPage />} />
            <Route path="terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* Admin backoffice */}
          <Route path="admin/login" element={<AdminLoginPage />} />
          </>
        )}
        <Route path="admin" element={<AdminGuard />}>
          <Route element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="requests" element={<AdminRequestsPage />} />
            <Route path="requests/:id" element={<AdminRequestDetailPage />} />
            <Route path="notifications" element={<AdminNotificationsPage />} />
            <Route path="staff" element={<AdminStaffPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
