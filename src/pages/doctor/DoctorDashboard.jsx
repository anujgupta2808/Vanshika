import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
  Calendar,
  ClipboardPlus,
  FileText,
  LayoutDashboard,
  Scissors,
  Stethoscope,
  Users,
} from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/common/FormInput';
import { useHospitalData } from '../../hooks/useHospitalData';
import { formatCurrency, formatDate, getStatusBadgeClasses } from '../../utils/formatters';

export default function DoctorDashboard() {
  const {
    auth,
    doctors,
    appointments,
    patients,
    surgeries,
    updateDoctor,
    updateAppointment,
    addPrescription,
    addMedicalRecord,
  } = useHospitalData();

  const { user } = auth;
  const [activeTab, setActiveTab] = useState('overview');
  const [rxModalOpen, setRxModalOpen] = useState(false);
  const [rxForm, setRxForm] = useState({
    patientId: 'PAT-1001',
    diagnosis: '',
    medicineName: 'CardioGuard Plus 75mg',
    dosage: '1 tablet once daily after meal',
    duration: '15 Days',
    notes: '',
  });

  const doctorProfile = useMemo(
    () =>
      doctors.find((d) => d.id === user?.doctorId || d.name === user?.name) || doctors[0],
    [doctors, user]
  );

  const myAppointments = useMemo(
    () =>
      appointments.filter(
        (a) => a.doctorId === doctorProfile?.id || a.doctorName === doctorProfile?.name
      ),
    [appointments, doctorProfile]
  );

  const mySurgeries = useMemo(
    () =>
      surgeries.filter(
        (s) => s.surgeonId === doctorProfile?.id || s.surgeonName === doctorProfile?.name
      ),
    [surgeries, doctorProfile]
  );

  const navItems = [
    { id: 'overview', label: 'Doctor Overview', icon: LayoutDashboard },
    { id: 'appointments', label: 'OPD Queue', icon: Calendar, badge: myAppointments.length },
    { id: 'patients', label: 'My Patients', icon: Users },
    { id: 'surgeries', label: 'Surgery Schedule', icon: Scissors, badge: mySurgeries.length },
  ];

  const handleIssueRx = (e) => {
    e.preventDefault();
    addPrescription({
      patientId: rxForm.patientId,
      doctorName: doctorProfile.name,
      diagnosis: rxForm.diagnosis,
      medicines: [
        { name: rxForm.medicineName, dosage: rxForm.dosage, duration: rxForm.duration },
      ],
      notes: rxForm.notes,
    });
    addMedicalRecord({
      patientId: rxForm.patientId,
      title: `Consultation Note: ${rxForm.diagnosis}`,
      category: 'Health Summary',
      doctorName: doctorProfile.name,
      department: doctorProfile.department,
      summary: rxForm.notes || `Prescribed ${rxForm.medicineName} (${rxForm.dosage}).`,
    });
    toast.success('Demo prescription & clinical note saved to patient records!');
    setRxModalOpen(false);
  };

  return (
    <DashboardLayout
      title={`Doctor Workspace — ${doctorProfile?.name}`}
      subtitle={`${doctorProfile?.specialization} • ${doctorProfile?.department} Department`}
      navItems={navItems}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      headerActions={
        <button
          type="button"
          onClick={() => setRxModalOpen(true)}
          className="btn-teal hidden px-4 py-2 text-xs sm:inline-flex"
        >
          <ClipboardPlus className="h-3.5 w-3.5" /> Write Prescription
        </button>
      }
    >
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-mint-card p-6 border border-[#BDEBE5] shadow-card flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#203247]">
                Hello, {doctorProfile?.name}
              </h2>
              <p className="text-xs text-[#64748B]">
                Current OPD Status:{' '}
                <strong className="text-[#078F86]">{doctorProfile?.availability}</strong>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {['Available Today', 'Next Slot Tomorrow', 'By Appointment'].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    updateDoctor(doctorProfile.id, { availability: status });
                    toast.success(`Availability updated to "${status}".`);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    doctorProfile?.availability === status
                      ? 'bg-[#19B5A9] text-white shadow-sm'
                      : 'bg-white text-[#203247] border border-[#E5EEEC]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={Calendar}
              label="Assigned Appointments"
              value={myAppointments.length}
              accent="mint"
            />
            <StatCard
              icon={Users}
              label="Patients Treated (Demo)"
              value={doctorProfile?.patientsTreated}
              accent="teal"
            />
            <StatCard
              icon={Scissors}
              label="Scheduled Surgeries"
              value={mySurgeries.length}
              accent="peach"
            />
            <StatCard
              icon={Stethoscope}
              label="Consultation Fee"
              value={formatCurrency(doctorProfile?.consultationFee)}
              accent="mint"
            />
          </div>

          <div className="card-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#203247]">Upcoming OPD Schedule</h3>
              <button
                type="button"
                onClick={() => setRxModalOpen(true)}
                className="btn-outline-mint px-3 py-1.5 text-xs"
              >
                <FileText className="h-3.5 w-3.5" /> Issue Rx
              </button>
            </div>
            <DataTable
              columns={[
                { key: 'id', label: 'Apt ID' },
                { key: 'patientName', label: 'Patient' },
                { key: 'date', label: 'Date & Time', render: (r) => `${formatDate(r.date)} • ${r.time}` },
                { key: 'reason', label: 'Reason' },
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
              data={myAppointments}
            />
          </div>
        </div>
      )}

      {activeTab === 'appointments' && (
        <div className="card-surface p-6">
          <h2 className="mb-4 text-lg font-extrabold text-[#203247]">OPD Appointment Queue</h2>
          <DataTable
            columns={[
              { key: 'id', label: 'Apt ID' },
              { key: 'patientName', label: 'Patient' },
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
                key: 'actions',
                label: 'Consultation Action',
                render: (r) => (
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        updateAppointment(r.id, { status: 'Confirmed' });
                        toast.success(`${r.id} confirmed.`);
                      }}
                      className="rounded-full bg-[#DDF5EF] px-2.5 py-1 text-[11px] font-bold text-[#078F86]"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateAppointment(r.id, { status: 'Completed' });
                        toast.success(`${r.id} completed.`);
                      }}
                      className="rounded-full bg-[#203247] px-2.5 py-1 text-[11px] font-bold text-white"
                    >
                      Mark Completed
                    </button>
                  </div>
                ),
              },
            ]}
            data={myAppointments}
          />
        </div>
      )}

      {activeTab === 'patients' && (
        <div className="card-surface p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#203247]">Patient Records</h2>
            <button type="button" onClick={() => setRxModalOpen(true)} className="btn-teal text-xs">
              Write Prescription
            </button>
          </div>
          <DataTable
            columns={[
              { key: 'id', label: 'Patient ID' },
              { key: 'name', label: 'Name' },
              { key: 'bloodGroup', label: 'Blood' },
              { key: 'allergies', label: 'Allergies' },
              { key: 'lastVisit', label: 'Last Visit', render: (r) => formatDate(r.lastVisit) },
            ]}
            data={patients}
          />
        </div>
      )}

      {activeTab === 'surgeries' && (
        <div className="card-surface p-6">
          <h2 className="mb-4 text-lg font-extrabold text-[#203247]">Assigned OT Surgeries</h2>
          <DataTable
            columns={[
              { key: 'id', label: 'Surgery ID' },
              { key: 'patientName', label: 'Patient' },
              { key: 'procedure', label: 'Procedure' },
              { key: 'roomNumber', label: 'OT Room' },
              { key: 'date', label: 'Schedule', render: (r) => `${formatDate(r.date)} • ${r.timeSlot}` },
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
            data={mySurgeries}
          />
        </div>
      )}

      <Modal
        isOpen={rxModalOpen}
        onClose={() => setRxModalOpen(false)}
        title="Write Demo Prescription & Visit Note"
      >
        <form onSubmit={handleIssueRx} className="space-y-3">
          <FormInput
            label="Patient"
            as="select"
            value={rxForm.patientId}
            onChange={(e) => setRxForm({ ...rxForm, patientId: e.target.value })}
          >
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.id})
              </option>
            ))}
          </FormInput>
          <FormInput
            label="Diagnosis / Assessment"
            required
            placeholder="e.g., Mild Hypertension Follow-up"
            value={rxForm.diagnosis}
            onChange={(e) => setRxForm({ ...rxForm, diagnosis: e.target.value })}
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <FormInput
              label="Medicine"
              required
              value={rxForm.medicineName}
              onChange={(e) => setRxForm({ ...rxForm, medicineName: e.target.value })}
            />
            <FormInput
              label="Dosage"
              required
              value={rxForm.dosage}
              onChange={(e) => setRxForm({ ...rxForm, dosage: e.target.value })}
            />
            <FormInput
              label="Duration"
              required
              value={rxForm.duration}
              onChange={(e) => setRxForm({ ...rxForm, duration: e.target.value })}
            />
          </div>
          <FormInput
            label="Clinical Advice"
            as="textarea"
            rows={2}
            value={rxForm.notes}
            onChange={(e) => setRxForm({ ...rxForm, notes: e.target.value })}
          />
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setRxModalOpen(false)} className="btn-outline-mint text-xs">
              Cancel
            </button>
            <button type="submit" className="btn-teal text-xs">
              Save Prescription
            </button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
