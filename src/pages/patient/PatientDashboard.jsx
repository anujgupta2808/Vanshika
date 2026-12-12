import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import {
  Activity,
  Bell,
  Calendar,
  CalendarPlus,
  CreditCard,
  Droplets,
  FileText,
  FlaskConical,
  Heart,
  LayoutDashboard,
  Package,
  Pill,
  Plus,
  Settings,
  User,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import AppointmentCard from '../../components/appointments/AppointmentCard';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmationDialog from '../../components/common/ConfirmationDialog';
import FormInput from '../../components/common/FormInput';
import EmptyState from '../../components/common/EmptyState';
import { useHospitalData } from '../../hooks/useHospitalData';
import { formatCurrency, formatDate, getStatusBadgeClasses } from '../../utils/formatters';

export default function PatientDashboard() {
  const {
    auth,
    patients,
    appointments,
    medicalRecords,
    prescriptions,
    labReports,
    payments,
    pharmacyOrders,
    notifications,
    cancelAppointment,
    updateAppointment,
    recordPayment,
    addMedicalRecord,
    markNotificationRead,
    markAllNotificationsRead,
  } = useHospitalData();

  const { user, updateProfile } = auth;
  const [activeTab, setActiveTab] = useState('overview');

  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [rescheduleDate, setRescheduleDate] = useState('2026-12-20');
  const [rescheduleTime, setRescheduleTime] = useState('10:30 AM');
  const [cancelTarget, setCancelTarget] = useState(null);

  const [recordModalOpen, setRecordModalOpen] = useState(false);
  const [newRecordTitle, setNewRecordTitle] = useState('');
  const [newRecordCategory, setNewRecordCategory] = useState('Health Summary');
  const [newRecordSummary, setNewRecordSummary] = useState('');

  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    bloodGroup: user?.bloodGroup || 'O+',
    age: user?.age || 32,
    address: user?.address || '',
  });

  const patientProfile = useMemo(
    () =>
      patients.find((p) => p.id === user?.patientId || p.email === user?.email) ||
      patients[0],
    [patients, user]
  );

  const myAppointments = useMemo(
    () =>
      appointments.filter(
        (a) =>
          a.patientId === user?.patientId ||
          a.patientEmail?.toLowerCase() === user?.email?.toLowerCase()
      ),
    [appointments, user]
  );

  const upcomingAppointments = myAppointments.filter(
    (a) => !['Completed', 'Cancelled'].includes(a.status)
  );
  const pastAppointments = myAppointments.filter((a) =>
    ['Completed', 'Cancelled'].includes(a.status)
  );

  const myRecords = medicalRecords.filter(
    (r) => !user?.patientId || r.patientId === user.patientId || r.patientId === 'PAT-1001'
  );
  const myPrescriptions = prescriptions.filter(
    (r) => !user?.patientId || r.patientId === user.patientId || r.patientId === 'PAT-1001'
  );
  const myLabs = labReports.filter(
    (r) => !user?.patientId || r.patientId === user.patientId || r.patientId === 'PAT-1001'
  );
  const myPayments = payments.filter(
    (p) =>
      p.patientId === user?.patientId ||
      p.patientName?.toLowerCase() === user?.name?.toLowerCase()
  );
  const myOrders = pharmacyOrders.filter(
    (o) =>
      o.patientId === user?.patientId ||
      o.patientName?.toLowerCase() === user?.name?.toLowerCase()
  );
  const myNotifications = notifications.filter((n) => n.targetRole === 'patient');

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    {
      id: 'appointments',
      label: 'Appointments',
      icon: Calendar,
      badge: upcomingAppointments.length || null,
    },
    { id: 'records', label: 'Medical Records', icon: FileText },
    { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
    { id: 'labs', label: 'Lab Reports', icon: FlaskConical },
    { id: 'payments', label: 'Payment History', icon: CreditCard },
    { id: 'orders', label: 'Medicine Orders', icon: Package },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Bell,
      badge: myNotifications.filter((n) => !n.read).length || null,
    },
    { id: 'settings', label: 'Profile Settings', icon: Settings },
  ];

  const handlePayNow = (apt) => {
    recordPayment({
      patientId: apt.patientId,
      patientName: apt.patientName,
      service: `${apt.department} Consultation (${apt.doctorName})`,
      category: 'Appointment',
      amount: apt.fee,
      method: 'UPI',
      status: 'Paid',
      appointmentId: apt.id,
    });
    toast.success(`Simulated payment completed for ${apt.id}!`);
  };

  const handleAddRecord = (e) => {
    e.preventDefault();
    if (!newRecordTitle.trim()) return;
    addMedicalRecord({
      patientId: user?.patientId || 'PAT-1001',
      title: newRecordTitle,
      category: newRecordCategory,
      doctorName: 'Self Uploaded (Demo)',
      department: 'Personal Health Vault',
      summary: newRecordSummary || 'Patient-added demonstration medical record entry.',
    });
    toast.success('New demo health record added!');
    setNewRecordTitle('');
    setNewRecordSummary('');
    setRecordModalOpen(false);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile(profileForm);
    toast.success('Patient profile settings updated in demo session!');
  };

  const activityData =
    patientProfile?.weeklyActivity?.length > 0
      ? patientProfile.weeklyActivity
      : [
          { day: 'Mon', steps: 6420 },
          { day: 'Tue', steps: 7180 },
          { day: 'Wed', steps: 5900 },
          { day: 'Thu', steps: 8110 },
          { day: 'Fri', steps: 7650 },
          { day: 'Sat', steps: 8432 },
          { day: 'Sun', steps: 6940 },
        ];

  return (
    <DashboardLayout
      title={`Welcome back, ${user?.name?.split(' ')[0] || 'Patient'}`}
      subtitle={`Patient ID: ${user?.patientId || 'PAT-1001'} • Blood Group ${user?.bloodGroup || 'O+'} (Demo Portal)`}
      navItems={navItems}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      headerActions={
        <Link to="/appointments" className="btn-teal hidden px-4 py-2 text-xs sm:inline-flex">
          <CalendarPlus className="h-3.5 w-3.5" /> Book Visit
        </Link>
      }
    >
      {/* OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-hero-gradient p-6 border border-[#E5EEEC] shadow-card">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#078F86]">
                  Personal Health Overview (Sample Demo Vitals)
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-[#203247]">
                  Good Day, {user?.name}
                </h2>
                <p className="mt-1 text-xs text-[#64748B]">
                  All your upcoming visits, lab reports, prescriptions, and simulated billing in one place.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link to="/appointments" className="btn-teal text-xs">
                  <CalendarPlus className="h-3.5 w-3.5" /> Book Appointment
                </Link>
                <Link to="/pharmacy" className="btn-outline-mint text-xs">
                  <Pill className="h-3.5 w-3.5" /> Order Medicines
                </Link>
              </div>
            </div>
          </div>

          {/* Vitals */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={Heart}
              label="Heart Rate (Demo)"
              value={`${patientProfile?.vitals?.heartRate || 72} bpm`}
              subtext="Normal sinus rhythm"
              accent="peach"
            />
            <StatCard
              icon={Activity}
              label="Blood Pressure (Demo)"
              value={`${patientProfile?.vitals?.bloodPressure || '120/80'}`}
              subtext="mmHg • Optimal"
              accent="mint"
            />
            <StatCard
              icon={Droplets}
              label="Blood Sugar (Demo)"
              value={`${patientProfile?.vitals?.bloodSugar || 98} mg/dL`}
              subtext="Fasting reference"
              accent="teal"
            />
            <StatCard
              icon={Calendar}
              label="Upcoming Visits"
              value={upcomingAppointments.length}
              subtext="Active OPD bookings"
              accent="mint"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Weekly Activity Chart */}
            <div className="card-surface p-6 lg:col-span-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-[#203247]">Weekly Activity (Demo)</h3>
                  <p className="text-xs text-[#64748B]">Daily wellness steps overview</p>
                </div>
                <span className="rounded-full bg-[#DDF5EF] px-2.5 py-1 text-[11px] font-bold text-[#078F86]">
                  Peak: 8,432 steps
                </span>
              </div>
              <div className="mt-4 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={activityData}>
                    <XAxis dataKey="day" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #E5EEEC',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="steps" fill="#19B5A9" radius={[8, 8, 8, 8]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Upcoming Appointment Preview */}
            <div className="card-surface p-6 lg:col-span-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-extrabold text-[#203247]">Next Appointment</h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('appointments')}
                  className="text-xs font-bold text-[#078F86] hover:underline"
                >
                  View All →
                </button>
              </div>
              {upcomingAppointments[0] ? (
                <AppointmentCard
                  appointment={upcomingAppointments[0]}
                  onPayNow={handlePayNow}
                  onCancel={(t) => setCancelTarget(t)}
                  onReschedule={(t) => {
                    setRescheduleTarget(t);
                    setRescheduleDate(t.date);
                    setRescheduleTime(t.time);
                  }}
                />
              ) : (
                <EmptyState
                  title="No upcoming appointments"
                  description="Schedule your next visit with any specialist."
                  action={
                    <Link to="/appointments" className="btn-teal text-xs">
                      Book Now
                    </Link>
                  }
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* APPOINTMENTS */}
      {activeTab === 'appointments' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#203247]">Upcoming Appointments</h2>
            <Link to="/appointments" className="btn-teal text-xs">
              <CalendarPlus className="h-3.5 w-3.5" /> New Appointment
            </Link>
          </div>
          {upcomingAppointments.length === 0 ? (
            <EmptyState title="No upcoming visits" description="Book an online consultation anytime." />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {upcomingAppointments.map((apt) => (
                <AppointmentCard
                  key={apt.id}
                  appointment={apt}
                  onPayNow={handlePayNow}
                  onCancel={(t) => setCancelTarget(t)}
                  onReschedule={(t) => {
                    setRescheduleTarget(t);
                    setRescheduleDate(t.date);
                    setRescheduleTime(t.time);
                  }}
                />
              ))}
            </div>
          )}

          <h2 className="pt-4 text-lg font-extrabold text-[#203247]">Appointment History</h2>
          {pastAppointments.length === 0 ? (
            <EmptyState title="No past appointments" description="Completed and cancelled visits appear here." />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {pastAppointments.map((apt) => (
                <AppointmentCard key={apt.id} appointment={apt} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* MEDICAL RECORDS */}
      {activeTab === 'records' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#203247]">Medical Records Vault (Demo)</h2>
              <p className="text-xs text-[#64748B]">Clinical summaries, radiology, and vaccination logs</p>
            </div>
            <button type="button" onClick={() => setRecordModalOpen(true)} className="btn-teal text-xs">
              <Plus className="h-3.5 w-3.5" /> Add Demo Record
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {myRecords.map((rec) => (
              <div key={rec.id} className="card-surface p-5">
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-full bg-[#DDF5EF] px-2.5 py-0.5 text-[11px] font-bold text-[#078F86]">
                    {rec.category}
                  </span>
                  <span className="text-xs text-[#64748B]">{formatDate(rec.date)}</span>
                </div>
                <h3 className="mt-3 text-base font-bold text-[#203247]">{rec.title}</h3>
                <p className="mt-1 text-xs font-medium text-[#19B5A9]">
                  {rec.doctorName} • {rec.department}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#64748B]">{rec.summary}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PRESCRIPTIONS */}
      {activeTab === 'prescriptions' && (
        <div className="space-y-4">
          <h2 className="text-lg font-extrabold text-[#203247]">Active & Past Prescriptions</h2>
          {myPrescriptions.map((rx) => (
            <div key={rx.id} className="card-surface p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5EEEC] pb-3">
                <div>
                  <span className="text-xs font-bold text-[#078F86]">{rx.id}</span>
                  <h3 className="text-base font-bold text-[#203247]">{rx.diagnosis}</h3>
                </div>
                <p className="text-xs text-[#64748B]">
                  {rx.doctorName} • {formatDate(rx.date)}
                </p>
              </div>
              <div className="mt-4 space-y-2">
                {rx.medicines.map((m, i) => (
                  <div
                    key={i}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F8FCFB] px-3.5 py-2.5 text-xs border border-[#E5EEEC]"
                  >
                    <span className="font-bold text-[#203247]">{m.name}</span>
                    <span className="text-[#64748B]">{m.dosage}</span>
                    <span className="rounded-full bg-[#DDF5EF] px-2.5 py-0.5 font-semibold text-[#078F86]">
                      {m.duration}
                    </span>
                  </div>
                ))}
              </div>
              {rx.notes && (
                <p className="mt-3 text-xs text-[#64748B]">
                  <strong className="text-[#203247]">Doctor Advice:</strong> {rx.notes}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* LAB REPORTS */}
      {activeTab === 'labs' && (
        <div className="space-y-4">
          <h2 className="text-lg font-extrabold text-[#203247]">Laboratory Reports (Demo)</h2>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {myLabs.map((lab) => (
              <div key={lab.id} className="card-surface p-6">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-[#078F86]">{lab.id}</span>
                    <h3 className="text-base font-bold text-[#203247]">{lab.testName}</h3>
                    <p className="text-xs text-[#64748B]">
                      Ordered by {lab.orderedBy} • {formatDate(lab.date)}
                    </p>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getStatusBadgeClasses(lab.status)}`}>
                    {lab.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  {lab.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="flex items-center justify-between rounded-xl bg-[#F8FCFB] px-3.5 py-2.5 text-xs border border-[#E5EEEC]"
                    >
                      <div>
                        <p className="font-semibold text-[#203247]">{m.label}</p>
                        <p className="text-[10px] text-[#64748B]">Ref: {m.range}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-[#203247]">{m.value}</p>
                        <span className="text-[10px] font-bold text-[#078F86]">{m.flag}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PAYMENT HISTORY */}
      {activeTab === 'payments' && (
        <div className="card-surface p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#203247]">Payment History (Simulated)</h2>
            <Link to="/payments" className="btn-teal text-xs">
              Pay Demo Bill
            </Link>
          </div>
          <DataTable
            columns={[
              { key: 'id', label: 'Txn ID' },
              { key: 'service', label: 'Service' },
              { key: 'method', label: 'Method' },
              { key: 'amount', label: 'Amount', render: (r) => formatCurrency(r.amount) },
              { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
              {
                key: 'status',
                label: 'Status',
                render: (r) => (
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getStatusBadgeClasses(r.status)}`}>
                    {r.status}
                  </span>
                ),
              },
            ]}
            data={myPayments}
          />
        </div>
      )}

      {/* MEDICINE ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#203247]">Medicine Orders</h2>
            <Link to="/pharmacy" className="btn-teal text-xs">
              Order Medicines
            </Link>
          </div>
          {myOrders.length === 0 ? (
            <EmptyState title="No pharmacy orders yet" description="Browse Online Pharmacy to place a demo medicine order." />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {myOrders.map((ord) => (
                <div key={ord.id} className="card-surface p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#078F86]">{ord.id}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getStatusBadgeClasses(ord.status)}`}>
                      {ord.status}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#64748B]">Ordered on {formatDate(ord.date)}</p>
                  <ul className="mt-3 space-y-1 text-xs text-[#203247]">
                    {ord.items.map((it, idx) => (
                      <li key={idx} className="flex justify-between">
                        <span>
                          {it.name} × {it.qty}
                        </span>
                        <span className="font-semibold">{formatCurrency(it.price * it.qty)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex justify-between border-t border-[#E5EEEC] pt-3 text-sm font-extrabold text-[#203247]">
                    <span>Total Paid (Demo)</span>
                    <span className="text-[#078F86]">{formatCurrency(ord.total)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* NOTIFICATIONS */}
      {activeTab === 'notifications' && (
        <div className="card-surface p-6">
          <div className="flex items-center justify-between border-b border-[#E5EEEC] pb-4">
            <h2 className="text-lg font-extrabold text-[#203247]">Patient Notifications</h2>
            <button
              type="button"
              onClick={() => markAllNotificationsRead('patient')}
              className="text-xs font-bold text-[#078F86] hover:underline"
            >
              Mark all as read
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {myNotifications.map((n) => (
              <div
                key={n.id}
                onClick={() => markNotificationRead(n.id)}
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  n.read ? 'border-[#E5EEEC] bg-[#F8FCFB]' : 'border-[#BDEBE5] bg-[#DDF5EF]/45'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-[#203247]">{n.title}</p>
                  <span className="text-xs text-[#64748B]">{n.time}</span>
                </div>
                <p className="mt-1 text-xs text-[#64748B]">{n.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PROFILE SETTINGS */}
      {activeTab === 'settings' && (
        <form onSubmit={handleSaveProfile} className="card-surface max-w-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3 border-b border-[#E5EEEC] pb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#19B5A9] text-white font-extrabold">
              <User className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-[#203247]">Patient Profile Settings</h2>
              <p className="text-xs text-[#64748B]">Update your demo account contact details</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormInput
              label="Full Name"
              value={profileForm.name}
              onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
            />
            <FormInput
              label="Phone Number"
              value={profileForm.phone}
              onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
            />
            <FormInput
              label="Blood Group"
              as="select"
              value={profileForm.bloodGroup}
              onChange={(e) => setProfileForm({ ...profileForm, bloodGroup: e.target.value })}
            >
              {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </FormInput>
            <FormInput
              label="Age"
              type="number"
              value={profileForm.age}
              onChange={(e) => setProfileForm({ ...profileForm, age: e.target.value })}
            />
          </div>
          <FormInput
            label="Residential Address"
            value={profileForm.address}
            onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
          />
          <button type="submit" className="btn-teal text-xs">
            Save Profile Changes
          </button>
        </form>
      )}

      {/* Add Demo Record Modal */}
      <Modal
        isOpen={recordModalOpen}
        onClose={() => setRecordModalOpen(false)}
        title="Add Demo Medical Record"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleAddRecord} className="space-y-4">
          <FormInput
            label="Record Title"
            required
            placeholder="e.g., Blood Pressure Weekly Log"
            value={newRecordTitle}
            onChange={(e) => setNewRecordTitle(e.target.value)}
          />
          <FormInput
            label="Category"
            as="select"
            value={newRecordCategory}
            onChange={(e) => setNewRecordCategory(e.target.value)}
          >
            <option value="Health Summary">Health Summary</option>
            <option value="Lab Reports">Lab Reports</option>
            <option value="X-Ray Reports">X-Ray Reports</option>
            <option value="Vaccination">Vaccination</option>
          </FormInput>
          <FormInput
            label="Summary Notes"
            as="textarea"
            rows={3}
            value={newRecordSummary}
            onChange={(e) => setNewRecordSummary(e.target.value)}
            placeholder="Notes or observation..."
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setRecordModalOpen(false)} className="btn-outline-mint text-xs">
              Cancel
            </button>
            <button type="submit" className="btn-teal text-xs">
              Save Record
            </button>
          </div>
        </form>
      </Modal>

      {/* Reschedule Modal */}
      <Modal
        isOpen={Boolean(rescheduleTarget)}
        onClose={() => setRescheduleTarget(null)}
        title="Reschedule Appointment"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <FormInput
            label="New Date"
            type="date"
            value={rescheduleDate}
            onChange={(e) => setRescheduleDate(e.target.value)}
          />
          <FormInput
            label="New Time"
            as="select"
            value={rescheduleTime}
            onChange={(e) => setRescheduleTime(e.target.value)}
          >
            {['09:30 AM', '10:30 AM', '12:00 PM', '03:00 PM', '04:30 PM'].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </FormInput>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setRescheduleTarget(null)} className="btn-outline-mint text-xs">
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                updateAppointment(rescheduleTarget.id, {
                  date: rescheduleDate,
                  time: rescheduleTime,
                });
                toast.success(`Appointment ${rescheduleTarget.id} rescheduled.`);
                setRescheduleTarget(null);
              }}
              className="btn-teal text-xs"
            >
              Confirm New Slot
            </button>
          </div>
        </div>
      </Modal>

      <ConfirmationDialog
        isOpen={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        title="Cancel Appointment?"
        message={`Cancel appointment ${cancelTarget?.id} with ${cancelTarget?.doctorName}?`}
        confirmLabel="Cancel Appointment"
        onConfirm={() => {
          cancelAppointment(cancelTarget.id);
          toast.success(`Appointment ${cancelTarget.id} cancelled.`);
        }}
      />
    </DashboardLayout>
  );
}
