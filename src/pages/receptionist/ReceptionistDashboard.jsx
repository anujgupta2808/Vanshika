import { useState } from 'react';
import { toast } from 'sonner';
import {
  Calendar,
  CalendarPlus,
  CreditCard,
  LayoutDashboard,
  MessageSquare,
  UserPlus,
  Users,
} from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/common/FormInput';
import { useHospitalData } from '../../hooks/useHospitalData';
import { formatCurrency, formatDate, getStatusBadgeClasses } from '../../utils/formatters';

export default function ReceptionistDashboard() {
  const {
    doctors,
    patients,
    appointments,
    payments,
    inquiries,
    addPatient,
    bookAppointment,
    updateAppointment,
    recordPayment,
  } = useHospitalData();

  const [activeTab, setActiveTab] = useState('overview');
  const [walkInModal, setWalkInModal] = useState(false);
  const [patientModal, setPatientModal] = useState(false);

  const [walkInForm, setWalkInForm] = useState({
    patientName: '',
    patientPhone: '',
    doctorId: doctors[0]?.id || 'doc-1',
    date: '2026-12-14',
    time: '11:00 AM',
    reason: 'Walk-in OPD Consultation',
  });

  const [newPatientForm, setNewPatientForm] = useState({
    name: '',
    email: '',
    phone: '',
    age: 30,
    gender: 'Female',
    bloodGroup: 'O+',
  });

  const pendingAppointments = appointments.filter((a) => a.status === 'Pending');
  const unpaidAppointments = appointments.filter(
    (a) => a.paymentStatus === 'Unpaid' && a.status !== 'Cancelled'
  );

  const navItems = [
    { id: 'overview', label: 'Front Desk Overview', icon: LayoutDashboard },
    {
      id: 'appointments',
      label: 'Appointment Desk',
      icon: Calendar,
      badge: pendingAppointments.length || null,
    },
    { id: 'patients', label: 'Patient Registration', icon: Users },
    {
      id: 'billing',
      label: 'Billing Counter',
      icon: CreditCard,
      badge: unpaidAppointments.length || null,
    },
    { id: 'inquiries', label: 'Contact Inquiries', icon: MessageSquare, badge: inquiries.length || null },
  ];

  const handleBookWalkIn = (e) => {
    e.preventDefault();
    const doc = doctors.find((d) => d.id === walkInForm.doctorId) || doctors[0];
    const apt = bookAppointment({
      ...walkInForm,
      patientId: 'PAT-WALKIN',
      patientEmail: 'walkin@demo.com',
      doctorId: doc.id,
      doctorName: doc.name,
      department: doc.department,
      fee: doc.consultationFee,
      status: 'Checked-In',
      paymentStatus: 'Unpaid',
    });
    toast.success(`Walk-in appointment ${apt.id} checked in!`);
    setWalkInModal(false);
    setWalkInForm({ ...walkInForm, patientName: '', patientPhone: '' });
  };

  const handleRegisterPatient = (e) => {
    e.preventDefault();
    const pat = addPatient({
      ...newPatientForm,
      age: Number(newPatientForm.age),
      primaryDoctor: doctors[0]?.name || 'Dr. Siddharth Verma',
      allergies: 'None Reported',
    });
    toast.success(`Registered patient ${pat.name} (${pat.id})!`);
    setPatientModal(false);
    setNewPatientForm({ name: '', email: '', phone: '', age: 30, gender: 'Female', bloodGroup: 'O+' });
  };

  return (
    <DashboardLayout
      title="Front Desk & Reception Portal"
      subtitle="OPD check-in, walk-in registration, billing counter & inquiry management (Demo)"
      navItems={navItems}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      headerActions={
        <button
          type="button"
          onClick={() => setWalkInModal(true)}
          className="btn-teal hidden px-4 py-2 text-xs sm:inline-flex"
        >
          <CalendarPlus className="h-3.5 w-3.5" /> Walk-In Booking
        </button>
      }
    >
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={Calendar}
              label="Pending Approvals"
              value={pendingAppointments.length}
              accent="peach"
            />
            <StatCard
              icon={Users}
              label="Checked-In OPD"
              value={appointments.filter((a) => a.status === 'Checked-In').length}
              accent="mint"
            />
            <StatCard
              icon={CreditCard}
              label="Unpaid OPD Bills"
              value={unpaidAppointments.length}
              accent="teal"
            />
            <StatCard
              icon={MessageSquare}
              label="Web Inquiries"
              value={inquiries.length}
              accent="mint"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => setWalkInModal(true)} className="btn-teal text-xs">
              <CalendarPlus className="h-4 w-4" /> Book Walk-In Appointment
            </button>
            <button type="button" onClick={() => setPatientModal(true)} className="btn-outline-mint text-xs">
              <UserPlus className="h-4 w-4" /> Register New Patient
            </button>
          </div>

          <div className="card-surface p-6">
            <h2 className="mb-3 text-base font-extrabold text-[#203247]">Today&apos;s OPD Queue</h2>
            <DataTable
              columns={[
                { key: 'id', label: 'Apt ID' },
                { key: 'patientName', label: 'Patient' },
                { key: 'doctorName', label: 'Doctor' },
                { key: 'date', label: 'Date & Time', render: (r) => `${formatDate(r.date)} • ${r.time}` },
                {
                  key: 'status',
                  label: 'Status',
                  render: (r) => (
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getStatusBadgeClasses(r.status)}`}>
                      {r.status}
                    </span>
                  ),
                },
                {
                  key: 'action',
                  label: 'Desk Action',
                  render: (r) => (
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          updateAppointment(r.id, { status: 'Checked-In' });
                          toast.success(`${r.patientName} checked in.`);
                        }}
                        className="rounded-full bg-[#DDF5EF] px-2.5 py-1 text-[11px] font-bold text-[#078F86]"
                      >
                        Check-In
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateAppointment(r.id, { status: 'Confirmed' });
                          toast.success(`${r.id} confirmed.`);
                        }}
                        className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-[#203247]"
                      >
                        Confirm
                      </button>
                    </div>
                  ),
                },
              ]}
              data={appointments}
            />
          </div>
        </div>
      )}

      {activeTab === 'appointments' && (
        <div className="card-surface p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#203247]">OPD Appointment Desk</h2>
            <button type="button" onClick={() => setWalkInModal(true)} className="btn-teal text-xs">
              + Walk-In Appointment
            </button>
          </div>
          <DataTable
            columns={[
              { key: 'id', label: 'Apt ID' },
              { key: 'patientName', label: 'Patient' },
              { key: 'doctorName', label: 'Doctor' },
              { key: 'department', label: 'Department' },
              { key: 'date', label: 'Date', render: (r) => `${formatDate(r.date)} ${r.time}` },
              {
                key: 'status',
                label: 'Status',
                render: (r) => (
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getStatusBadgeClasses(r.status)}`}>
                    {r.status}
                  </span>
                ),
              },
              {
                key: 'actions',
                label: 'Manage',
                render: (r) => (
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => updateAppointment(r.id, { status: 'Checked-In' })}
                      className="rounded-full bg-[#DDF5EF] px-2.5 py-1 text-[11px] font-bold text-[#078F86]"
                    >
                      Check-In
                    </button>
                    <button
                      type="button"
                      onClick={() => updateAppointment(r.id, { status: 'Cancelled' })}
                      className="rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700"
                    >
                      Cancel
                    </button>
                  </div>
                ),
              },
            ]}
            data={appointments}
          />
        </div>
      )}

      {activeTab === 'patients' && (
        <div className="card-surface p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#203247]">Registered Patients</h2>
            <button type="button" onClick={() => setPatientModal(true)} className="btn-teal text-xs">
              + Register Patient
            </button>
          </div>
          <DataTable
            columns={[
              { key: 'id', label: 'Patient ID' },
              { key: 'name', label: 'Name' },
              { key: 'phone', label: 'Phone' },
              { key: 'bloodGroup', label: 'Blood Group' },
              { key: 'primaryDoctor', label: 'Doctor' },
            ]}
            data={patients}
          />
        </div>
      )}

      {activeTab === 'billing' && (
        <div className="space-y-6">
          <div className="card-surface p-6">
            <h2 className="mb-3 text-lg font-extrabold text-[#203247]">
              Pending Counter Payments (Simulated)
            </h2>
            <DataTable
              columns={[
                { key: 'id', label: 'Apt ID' },
                { key: 'patientName', label: 'Patient' },
                { key: 'doctorName', label: 'Doctor' },
                { key: 'fee', label: 'Fee', render: (r) => formatCurrency(r.fee) },
                {
                  key: 'action',
                  label: 'Settle Bill',
                  render: (r) => (
                    <button
                      type="button"
                      onClick={() => {
                        recordPayment({
                          patientId: r.patientId,
                          patientName: r.patientName,
                          service: `${r.department} Counter Fee`,
                          category: 'Appointment',
                          amount: r.fee,
                          method: 'Counter Cash / UPI',
                          status: 'Paid',
                          appointmentId: r.id,
                        });
                        toast.success(`Counter payment recorded for ${r.id}!`);
                      }}
                      className="btn-teal px-3 py-1.5 text-xs"
                    >
                      Mark Paid (Demo)
                    </button>
                  ),
                },
              ]}
              data={unpaidAppointments}
              emptyTitle="No pending bills"
              emptyDescription="All active appointments are settled."
            />
          </div>

          <div className="card-surface p-6">
            <h3 className="mb-3 text-base font-extrabold text-[#203247]">Recent Receipts</h3>
            <DataTable
              columns={[
                { key: 'id', label: 'Txn ID' },
                { key: 'patientName', label: 'Patient' },
                { key: 'service', label: 'Service' },
                { key: 'amount', label: 'Amount', render: (r) => formatCurrency(r.amount) },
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
              data={payments}
            />
          </div>
        </div>
      )}

      {activeTab === 'inquiries' && (
        <div className="card-surface p-6">
          <h2 className="mb-3 text-lg font-extrabold text-[#203247]">Patient & Visitor Inquiries</h2>
          <DataTable
            columns={[
              { key: 'id', label: 'Inquiry ID' },
              { key: 'name', label: 'Sender' },
              { key: 'phone', label: 'Phone' },
              { key: 'subject', label: 'Topic' },
              { key: 'message', label: 'Message' },
              { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
            ]}
            data={inquiries}
            emptyTitle="No contact inquiries yet"
            emptyDescription="Messages submitted on the Contact page will appear here."
          />
        </div>
      )}

      {/* Walk-In Modal */}
      <Modal
        isOpen={walkInModal}
        onClose={() => setWalkInModal(false)}
        title="Book Walk-In OPD Appointment"
      >
        <form onSubmit={handleBookWalkIn} className="space-y-3">
          <FormInput
            label="Patient Name"
            required
            value={walkInForm.patientName}
            onChange={(e) => setWalkInForm({ ...walkInForm, patientName: e.target.value })}
          />
          <FormInput
            label="Phone"
            required
            value={walkInForm.patientPhone}
            onChange={(e) => setWalkInForm({ ...walkInForm, patientPhone: e.target.value })}
          />
          <FormInput
            label="Assign Doctor"
            as="select"
            value={walkInForm.doctorId}
            onChange={(e) => setWalkInForm({ ...walkInForm, doctorId: e.target.value })}
          >
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.department}) — {formatCurrency(d.consultationFee)}
              </option>
            ))}
          </FormInput>
          <div className="grid grid-cols-2 gap-3">
            <FormInput
              label="Date"
              type="date"
              value={walkInForm.date}
              onChange={(e) => setWalkInForm({ ...walkInForm, date: e.target.value })}
            />
            <FormInput
              label="Time Slot"
              value={walkInForm.time}
              onChange={(e) => setWalkInForm({ ...walkInForm, time: e.target.value })}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setWalkInModal(false)} className="btn-outline-mint text-xs">
              Cancel
            </button>
            <button type="submit" className="btn-teal text-xs">
              Check-In Patient
            </button>
          </div>
        </form>
      </Modal>

      {/* Register Patient Modal */}
      <Modal
        isOpen={patientModal}
        onClose={() => setPatientModal(false)}
        title="Register New Patient (Demo)"
      >
        <form onSubmit={handleRegisterPatient} className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FormInput
              label="Full Name"
              required
              value={newPatientForm.name}
              onChange={(e) => setNewPatientForm({ ...newPatientForm, name: e.target.value })}
            />
            <FormInput
              label="Email"
              type="email"
              required
              value={newPatientForm.email}
              onChange={(e) => setNewPatientForm({ ...newPatientForm, email: e.target.value })}
            />
            <FormInput
              label="Phone"
              required
              value={newPatientForm.phone}
              onChange={(e) => setNewPatientForm({ ...newPatientForm, phone: e.target.value })}
            />
            <FormInput
              label="Age"
              type="number"
              value={newPatientForm.age}
              onChange={(e) => setNewPatientForm({ ...newPatientForm, age: e.target.value })}
            />
            <FormInput
              label="Blood Group"
              as="select"
              value={newPatientForm.bloodGroup}
              onChange={(e) => setNewPatientForm({ ...newPatientForm, bloodGroup: e.target.value })}
            >
              {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </FormInput>
            <FormInput
              label="Gender"
              as="select"
              value={newPatientForm.gender}
              onChange={(e) => setNewPatientForm({ ...newPatientForm, gender: e.target.value })}
            >
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </FormInput>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setPatientModal(false)} className="btn-outline-mint text-xs">
              Cancel
            </button>
            <button type="submit" className="btn-teal text-xs">
              Save Patient
            </button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
