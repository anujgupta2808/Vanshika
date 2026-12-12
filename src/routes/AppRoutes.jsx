import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import PublicLayout from '../components/layout/PublicLayout';
import ProtectedRoute from '../components/common/ProtectedRoute';

import HomePage from '../pages/public/HomePage';
import DoctorsPage from '../pages/public/DoctorsPage';
import DoctorProfilePage from '../pages/public/DoctorProfilePage';
import DepartmentsPage from '../pages/public/DepartmentsPage';
import DepartmentDetailPage from '../pages/public/DepartmentDetailPage';
import AppointmentsPage from '../pages/public/AppointmentsPage';
import BloodBankPage from '../pages/public/BloodBankPage';
import OrganDonationPage from '../pages/public/OrganDonationPage';
import PharmacyPage from '../pages/public/PharmacyPage';
import ContactPage from '../pages/public/ContactPage';
import PaymentsPage from '../pages/public/PaymentsPage';
import LoginPage from '../pages/public/LoginPage';
import RegisterPage from '../pages/public/RegisterPage';
import ProfilePage from '../pages/public/ProfilePage';
import NotFoundPage from '../pages/public/NotFoundPage';

const PatientDashboard = lazy(() => import('../pages/patient/PatientDashboard'));
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const DoctorDashboard = lazy(() => import('../pages/doctor/DoctorDashboard'));
const ReceptionistDashboard = lazy(() => import('../pages/receptionist/ReceptionistDashboard'));

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#BDEBE5] border-t-[#19B5A9]" />
        <p className="text-xs font-semibold text-[#64748B]">Loading Vanshika HMS...</p>
      </div>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/doctors/:id" element={<DoctorProfilePage />} />
          <Route path="/departments" element={<DepartmentsPage />} />
          <Route path="/departments/:slug" element={<DepartmentDetailPage />} />
          <Route
            path="/appointments"
            element={
              <ProtectedRoute message="Please sign in to book or manage an appointment.">
                <AppointmentsPage />
              </ProtectedRoute>
            }
          />
          <Route path="/blood-bank" element={<BloodBankPage />} />
          <Route path="/organ-donation" element={<OrganDonationPage />} />
          <Route path="/pharmacy" element={<PharmacyPage />} />
          <Route path="/payments" element={<PaymentsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route
          path="/dashboard/patient"
          element={
            <ProtectedRoute allowedRoles={['patient']}>
              <PatientDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/doctor"
          element={
            <ProtectedRoute allowedRoles={['doctor']}>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/receptionist"
          element={
            <ProtectedRoute allowedRoles={['receptionist']}>
              <ReceptionistDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Suspense>
  );
}
