import { useState } from 'react';
import { toast } from 'sonner';
import {
  Activity,
  Building2,
  Calendar,
  CreditCard,
  Droplets,
  Edit3,
  Eye,
  HeartHandshake,
  LayoutDashboard,
  Pill,
  Plus,
  Scissors,
  Stethoscope,
  Trash2,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import ConfirmationDialog from '../../components/common/ConfirmationDialog';
import FormInput from '../../components/common/FormInput';
import { DEPARTMENTS_DATA } from '../../data/departmentsData';
import { REVENUE_ANALYTICS_DATA } from '../../data/hospitalRecordsData';
import { useHospitalData } from '../../hooks/useHospitalData';
import { formatCurrency, formatDate, getStatusBadgeClasses } from '../../utils/formatters';

export default function AdminDashboard() {
  const {
    doctors,
    addDoctor,
    updateDoctor,
    deleteDoctor,
    patients,
    appointments,
    updateAppointment,
    bloodStock,
    updateBloodGroupUnits,
    bloodDonors,
    updateBloodDonorStatus,
    bloodRequests,
    updateBloodRequestStatus,
    organDonors,
    updateOrganDonorStatus,
    organRequests,
    updateOrganRequestStatus,
    medicines,
    addMedicine,
    updateMedicine,
    deleteMedicine,
    operationTheatres,
    toggleOperationTheatreStatus,
    surgeries,
    addSurgery,
    updateSurgeryStatus,
    payments,
    metrics,
  } = useHospitalData();

  const [activeTab, setActiveTab] = useState('overview');

  // Doctor CRUD states
  const [doctorModal, setDoctorModal] = useState(null); // { mode: 'add'|'edit'|'view', data }
  const [doctorForm, setDoctorForm] = useState({
    name: '',
    qualification: '',
    specialization: '',
    department: 'Cardiology',
    experienceYears: 8,
    consultationFee: 800,
    availability: 'Available Today',
    bio: '',
  });
  const [deleteDoctorTarget, setDeleteDoctorTarget] = useState(null);

  // Patient detail modal
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Medicine CRUD states
  const [medModal, setMedModal] = useState(null); // { mode: 'add'|'edit', data }
  const [medForm, setMedForm] = useState({
    name: '',
    genericName: '',
    category: 'Cardiology',
    price: 120,
    stock: 80,
    unit: 'Strip of 10 Tablets',
    prescriptionRequired: false,
    description: '',
  });
  const [deleteMedTarget, setDeleteMedTarget] = useState(null);

  // Surgery Add Modal
  const [surgeryModalOpen, setSurgeryModalOpen] = useState(false);
  const [surgeryForm, setSurgeryForm] = useState({
    patientName: '',
    procedure: '',
    roomNumber: operationTheatres[0]?.roomNumber || 'OT-101 (Modular Cardiac Suite)',
    surgeonId: doctors[0]?.id || 'doc-1',
    date: '2026-12-16',
    timeSlot: '10:00 AM - 12:00 PM',
  });

  const totalRevenueDemo = payments
    .filter((p) => p.status === 'Paid')
    .reduce((sum, p) => sum + p.amount, 0);

  const navItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'doctors', label: 'Doctor Management', icon: Stethoscope, badge: doctors.length },
    { id: 'patients', label: 'Patient Management', icon: Users, badge: patients.length },
    { id: 'appointments', label: 'Appointments', icon: Calendar, badge: appointments.length },
    { id: 'blood-bank', label: 'Blood Bank', icon: Droplets },
    { id: 'organ-donation', label: 'Organ Donation', icon: HeartHandshake },
    { id: 'pharmacy', label: 'Pharmacy Inventory', icon: Pill, badge: medicines.length },
    { id: 'surgeries', label: 'Surgery & OT', icon: Scissors },
    { id: 'payments', label: 'Payments & Revenue', icon: CreditCard },
  ];

  // Doctor handlers
  const openAddDoctor = () => {
    setDoctorForm({
      name: '',
      qualification: 'MBBS, MD',
      specialization: 'Specialist',
      department: 'Cardiology',
      experienceYears: 8,
      consultationFee: 800,
      availability: 'Available Today',
      bio: 'Experienced specialist at Vanshika Multispeciality Hospital (Demo Profile).',
    });
    setDoctorModal({ mode: 'add' });
  };

  const openEditDoctor = (doc) => {
    setDoctorForm({ ...doc });
    setDoctorModal({ mode: 'edit', data: doc });
  };

  const handleSaveDoctor = (e) => {
    e.preventDefault();
    const deptObj = DEPARTMENTS_DATA.find((d) => d.name === doctorForm.department);
    const payload = {
      ...doctorForm,
      departmentSlug: deptObj?.slug || 'general-medicine',
      experienceYears: Number(doctorForm.experienceYears),
      consultationFee: Number(doctorForm.consultationFee),
    };
    if (doctorModal.mode === 'add') {
      addDoctor(payload);
      toast.success(`${payload.name} added to hospital roster!`);
    } else {
      updateDoctor(doctorModal.data.id, payload);
      toast.success(`${payload.name} updated!`);
    }
    setDoctorModal(null);
  };

  // Medicine handlers
  const openAddMed = () => {
    setMedForm({
      name: '',
      genericName: '',
      category: 'Cardiology',
      price: 120,
      stock: 60,
      unit: 'Strip of 10 Tablets',
      prescriptionRequired: false,
      description: 'Hospital pharmacy demonstration medication.',
    });
    setMedModal({ mode: 'add' });
  };

  const openEditMed = (med) => {
    setMedForm({ ...med });
    setMedModal({ mode: 'edit', data: med });
  };

  const handleSaveMed = (e) => {
    e.preventDefault();
    if (medModal.mode === 'add') {
      addMedicine(medForm);
      toast.success(`${medForm.name} added to pharmacy inventory!`);
    } else {
      updateMedicine(medModal.data.id, {
        ...medForm,
        price: Number(medForm.price),
        stock: Number(medForm.stock),
      });
      toast.success(`${medForm.name} updated!`);
    }
    setMedModal(null);
  };

  const handleAddSurgery = (e) => {
    e.preventDefault();
    const surgeon = doctors.find((d) => d.id === surgeryForm.surgeonId);
    addSurgery({
      ...surgeryForm,
      surgeonName: surgeon?.name || 'Dr. Rajesh Sharma',
    });
    toast.success('Operation Theatre surgery schedule created!');
    setSurgeryModalOpen(false);
  };

  return (
    <DashboardLayout
      title="Hospital Administration Dashboard"
      subtitle="Centralized operations, clinical staff, inventory, OT schedules & analytics (Demo)"
      navItems={navItems}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
    >
      {/* OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={Users}
              label="Total Patients (Demo)"
              value={patients.length}
              subtext="Registered profiles"
              accent="mint"
            />
            <StatCard
              icon={Stethoscope}
              label="Total Doctors"
              value={doctors.length}
              subtext="Across 10 departments"
              accent="teal"
            />
            <StatCard
              icon={Calendar}
              label="Total Appointments"
              value={appointments.length}
              subtext={`${appointments.filter((a) => a.status === 'Pending').length} pending review`}
              accent="peach"
            />
            <StatCard
              icon={CreditCard}
              label="Settled Revenue (Demo)"
              value={formatCurrency(totalRevenueDemo)}
              subtext="Simulated billing ledger"
              accent="mint"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard
              icon={Droplets}
              label="Total Blood Units (Demo)"
              value={metrics.totalBloodUnits.toLocaleString()}
              subtext="Across 8 blood groups"
              accent="peach"
            />
            <StatCard
              icon={HeartHandshake}
              label="Registered Organ Donors (Demo)"
              value={`${metrics.totalRegisteredOrganDonors.toLocaleString()}+`}
              subtext="Verified & pending pledges"
              accent="mint"
            />
            <StatCard
              icon={Pill}
              label="Pharmacy Inventory SKUs"
              value={medicines.length}
              subtext={`${medicines.reduce((s, m) => s + m.stock, 0)} total packs`}
              accent="teal"
            />
          </div>

          {/* Analytics Charts */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="card-surface p-6 lg:col-span-7">
              <h2 className="text-base font-extrabold text-[#203247]">
                Monthly Revenue Overview (Demo Analytics)
              </h2>
              <p className="text-xs text-[#64748B]">
                Consultations, Pharmacy & Surgical revenue trends (INR)
              </p>
              <div className="mt-4 h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={REVENUE_ANALYTICS_DATA}>
                    <defs>
                      <linearGradient id="tealGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#19B5A9" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#19B5A9" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5EEEC" />
                    <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
                    <YAxis stroke="#64748B" fontSize={11} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="surgeries"
                      name="Surgeries"
                      stroke="#19B5A9"
                      strokeWidth={2.5}
                      fill="url(#tealGrad)"
                    />
                    <Area
                      type="monotone"
                      dataKey="consultations"
                      name="Consultations"
                      stroke="#F58A71"
                      strokeWidth={2}
                      fill="#FFE0D3"
                      fillOpacity={0.4}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card-surface p-6 lg:col-span-5">
              <h2 className="text-base font-extrabold text-[#203247]">
                Blood Bank Stock Distribution
              </h2>
              <p className="text-xs text-[#64748B]">Live demo units by ABO/Rh group</p>
              <div className="mt-4 h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={bloodStock}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5EEEC" />
                    <XAxis dataKey="group" stroke="#64748B" fontSize={12} />
                    <YAxis stroke="#64748B" fontSize={11} />
                    <Tooltip />
                    <Bar dataKey="units" name="Units" fill="#F58A71" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DOCTOR MANAGEMENT */}
      {activeTab === 'doctors' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#203247]">Doctor Management</h2>
              <p className="text-xs text-[#64748B]">Add, edit, inspect, or remove specialists</p>
            </div>
            <button type="button" onClick={openAddDoctor} className="btn-teal text-xs">
              <Plus className="h-4 w-4" /> Add Doctor
            </button>
          </div>

          <DataTable
            columns={[
              {
                key: 'name',
                label: 'Doctor',
                render: (r) => (
                  <div>
                    <p className="font-bold text-[#203247]">{r.name}</p>
                    <p className="text-[11px] text-[#64748B]">{r.qualification}</p>
                  </div>
                ),
              },
              { key: 'department', label: 'Department' },
              {
                key: 'experienceYears',
                label: 'Experience',
                render: (r) => `${r.experienceYears} yrs`,
              },
              {
                key: 'consultationFee',
                label: 'Fee',
                render: (r) => formatCurrency(r.consultationFee),
              },
              {
                key: 'availability',
                label: 'Availability',
                render: (r) => (
                  <span className="rounded-full bg-[#DDF5EF] px-2.5 py-0.5 text-[11px] font-bold text-[#078F86]">
                    {r.availability}
                  </span>
                ),
              },
              {
                key: 'actions',
                label: 'Actions',
                render: (r) => (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setDoctorModal({ mode: 'view', data: r })}
                      className="rounded-lg p-1.5 text-[#078F86] hover:bg-[#DDF5EF]"
                      title="View details"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditDoctor(r)}
                      className="rounded-lg p-1.5 text-[#203247] hover:bg-slate-100"
                      title="Edit doctor"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteDoctorTarget(r)}
                      className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                      title="Delete doctor"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ),
              },
            ]}
            data={doctors}
            pageSize={8}
          />
        </div>
      )}

      {/* PATIENT MANAGEMENT */}
      {activeTab === 'patients' && (
        <div className="space-y-4">
          <h2 className="text-lg font-extrabold text-[#203247]">Patient Directory</h2>
          <DataTable
            columns={[
              { key: 'id', label: 'Patient ID', render: (r) => <span className="font-mono text-xs font-bold">{r.id}</span> },
              { key: 'name', label: 'Name', render: (r) => <span className="font-bold">{r.name}</span> },
              { key: 'bloodGroup', label: 'Blood Group' },
              { key: 'primaryDoctor', label: 'Primary Doctor' },
              { key: 'lastVisit', label: 'Last Visit', render: (r) => formatDate(r.lastVisit) },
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
                label: 'Profile',
                render: (r) => (
                  <button
                    type="button"
                    onClick={() => setSelectedPatient(r)}
                    className="btn-outline-mint px-3 py-1 text-xs"
                  >
                    View Profile
                  </button>
                ),
              },
            ]}
            data={patients}
          />
        </div>
      )}

      {/* APPOINTMENT MANAGEMENT */}
      {activeTab === 'appointments' && (
        <div className="space-y-4">
          <h2 className="text-lg font-extrabold text-[#203247]">Appointment Management</h2>
          <DataTable
            columns={[
              { key: 'id', label: 'Apt ID', render: (r) => <span className="font-mono text-xs font-bold">{r.id}</span> },
              { key: 'patientName', label: 'Patient' },
              { key: 'doctorName', label: 'Doctor' },
              { key: 'department', label: 'Department' },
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
                label: 'Update Status',
                render: (r) => (
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        updateAppointment(r.id, { status: 'Confirmed' });
                        toast.success(`${r.id} approved.`);
                      }}
                      className="rounded-full bg-[#DDF5EF] px-2.5 py-1 text-[11px] font-bold text-[#078F86] hover:bg-[#BDEBE5]"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateAppointment(r.id, { status: 'Completed' });
                        toast.success(`${r.id} marked completed.`);
                      }}
                      className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-[#203247]"
                    >
                      Complete
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateAppointment(r.id, { status: 'Cancelled' });
                        toast.info(`${r.id} rejected/cancelled.`);
                      }}
                      className="rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700"
                    >
                      Reject
                    </button>
                  </div>
                ),
              },
            ]}
            data={appointments}
            pageSize={8}
          />
        </div>
      )}

      {/* BLOOD BANK MANAGEMENT */}
      {activeTab === 'blood-bank' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-extrabold text-[#203247]">Blood Stock Inventory Control</h2>
            <p className="text-xs text-[#64748B]">Adjust blood units across all 8 blood groups</p>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {bloodStock.map((b) => (
                <div key={b.group} className="card-surface p-4 text-center">
                  <p className="text-lg font-extrabold text-[#C85A3F]">{b.group}</p>
                  <p className="mt-1 text-2xl font-extrabold text-[#203247]">{b.units}</p>
                  <span className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${getStatusBadgeClasses(b.status)}`}>
                    {b.status}
                  </span>
                  <div className="mt-3 flex justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateBloodGroupUnits(b.group, -10)}
                      className="rounded-full border border-[#E5EEEC] px-2.5 py-1 text-xs font-bold hover:bg-rose-50"
                    >
                      -10
                    </button>
                    <button
                      type="button"
                      onClick={() => updateBloodGroupUnits(b.group, 10)}
                      className="rounded-full border border-[#E5EEEC] px-2.5 py-1 text-xs font-bold hover:bg-[#DDF5EF]"
                    >
                      +10
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-surface p-6">
            <h3 className="mb-3 text-base font-extrabold text-[#203247]">Blood Requests</h3>
            <DataTable
              columns={[
                { key: 'id', label: 'Req ID' },
                { key: 'patientName', label: 'Patient' },
                { key: 'bloodGroup', label: 'Group' },
                { key: 'unitsRequired', label: 'Units' },
                { key: 'urgency', label: 'Urgency' },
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
                  label: 'Action',
                  render: (r) => (
                    <button
                      type="button"
                      onClick={() => {
                        updateBloodRequestStatus(r.id, 'Approved');
                        toast.success(`Blood request ${r.id} approved.`);
                      }}
                      className="rounded-full bg-[#DDF5EF] px-3 py-1 text-xs font-bold text-[#078F86]"
                    >
                      Approve
                    </button>
                  ),
                },
              ]}
              data={bloodRequests}
            />
          </div>

          <div className="card-surface p-6">
            <h3 className="mb-3 text-base font-extrabold text-[#203247]">Donor Registrations</h3>
            <DataTable
              columns={[
                { key: 'id', label: 'Donor ID' },
                { key: 'name', label: 'Name' },
                { key: 'bloodGroup', label: 'Group' },
                { key: 'city', label: 'City' },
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
                  label: 'Action',
                  render: (r) => (
                    <button
                      type="button"
                      onClick={() => {
                        updateBloodDonorStatus(r.id, 'Verified');
                        toast.success(`Donor ${r.name} verified.`);
                      }}
                      className="rounded-full bg-[#DDF5EF] px-3 py-1 text-xs font-bold text-[#078F86]"
                    >
                      Verify
                    </button>
                  ),
                },
              ]}
              data={bloodDonors}
            />
          </div>
        </div>
      )}

      {/* ORGAN DONATION MANAGEMENT */}
      {activeTab === 'organ-donation' && (
        <div className="space-y-6">
          <div className="card-surface p-6">
            <h2 className="mb-3 text-lg font-extrabold text-[#203247]">Organ Donor Pledges</h2>
            <DataTable
              columns={[
                { key: 'id', label: 'Pledge ID' },
                { key: 'fullName', label: 'Donor Name' },
                { key: 'bloodGroup', label: 'Blood' },
                { key: 'organsPledged', label: 'Organs', render: (r) => r.organsPledged.join(', ') },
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
                  label: 'Verify',
                  render: (r) => (
                    <button
                      type="button"
                      onClick={() => {
                        updateOrganDonorStatus(r.id, 'Verified Pledge');
                        toast.success(`Organ pledge ${r.id} verified.`);
                      }}
                      className="rounded-full bg-[#DDF5EF] px-3 py-1 text-xs font-bold text-[#078F86]"
                    >
                      Mark Verified
                    </button>
                  ),
                },
              ]}
              data={organDonors}
            />
          </div>

          <div className="card-surface p-6">
            <h2 className="mb-3 text-lg font-extrabold text-[#203247]">Organ Requirement Intakes</h2>
            <DataTable
              columns={[
                { key: 'id', label: 'Case ID' },
                { key: 'patientName', label: 'Patient' },
                { key: 'organNeeded', label: 'Organ' },
                { key: 'urgency', label: 'Urgency' },
                {
                  key: 'status',
                  label: 'Authority Status',
                  render: (r) => (
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getStatusBadgeClasses(r.status)}`}>
                      {r.status}
                    </span>
                  ),
                },
                {
                  key: 'action',
                  label: 'Update',
                  render: (r) => (
                    <button
                      type="button"
                      onClick={() => {
                        updateOrganRequestStatus(r.id, 'Forwarded to Authority');
                        toast.success(`Case ${r.id} forwarded to authorized registry.`);
                      }}
                      className="rounded-full bg-[#FFF0E9] px-3 py-1 text-xs font-bold text-[#C85A3F]"
                    >
                      Forward Authority
                    </button>
                  ),
                },
              ]}
              data={organRequests}
            />
          </div>
        </div>
      )}

      {/* PHARMACY MANAGEMENT */}
      {activeTab === 'pharmacy' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#203247]">Pharmacy Inventory Management</h2>
              <p className="text-xs text-[#64748B]">Add, edit, delete medicines and update stock counts</p>
            </div>
            <button type="button" onClick={openAddMed} className="btn-teal text-xs">
              <Plus className="h-4 w-4" /> Add Medicine
            </button>
          </div>

          <DataTable
            columns={[
              {
                key: 'name',
                label: 'Medicine',
                render: (r) => (
                  <div>
                    <p className="font-bold">{r.name}</p>
                    <p className="text-[11px] text-[#64748B]">{r.genericName}</p>
                  </div>
                ),
              },
              { key: 'category', label: 'Category' },
              { key: 'price', label: 'Price', render: (r) => formatCurrency(r.price) },
              {
                key: 'stock',
                label: 'Stock',
                render: (r) => (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateMedicine(r.id, { stock: Math.max(0, r.stock - 10) })}
                      className="rounded border border-[#E5EEEC] px-1.5 text-xs"
                    >
                      -10
                    </button>
                    <span className="font-bold">{r.stock}</span>
                    <button
                      type="button"
                      onClick={() => updateMedicine(r.id, { stock: r.stock + 10 })}
                      className="rounded border border-[#E5EEEC] px-1.5 text-xs"
                    >
                      +10
                    </button>
                  </div>
                ),
              },
              {
                key: 'prescriptionRequired',
                label: 'Type',
                render: (r) => (r.prescriptionRequired ? 'Rx' : 'OTC'),
              },
              {
                key: 'actions',
                label: 'Actions',
                render: (r) => (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditMed(r)}
                      className="rounded-lg p-1.5 text-[#203247] hover:bg-slate-100"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteMedTarget(r)}
                      className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ),
              },
            ]}
            data={medicines}
            pageSize={8}
          />
        </div>
      )}

      {/* SURGERY & OPERATION THEATRE */}
      {activeTab === 'surgeries' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#203247]">
                Operation Theatres & Surgery Schedules
              </h2>
              <p className="text-xs text-[#64748B]">
                Monitor OT suite availability and assigned surgeons
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSurgeryModalOpen(true)}
              className="btn-teal text-xs"
            >
              <Plus className="h-4 w-4" /> Schedule Surgery
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {operationTheatres.map((ot) => (
              <div key={ot.id} className="card-surface p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#078F86]">
                      <Building2 className="h-3.5 w-3.5" /> {ot.id}
                    </span>
                    <h3 className="mt-1 text-sm font-extrabold text-[#203247]">{ot.roomNumber}</h3>
                    <p className="text-[11px] text-[#64748B]">{ot.floor}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getStatusBadgeClasses(ot.status)}`}>
                    {ot.status}
                  </span>
                </div>
                <p className="mt-3 text-xs text-[#64748B]">{ot.equipment}</p>
                <button
                  type="button"
                  onClick={() => {
                    toggleOperationTheatreStatus(ot.id);
                    toast.success(`${ot.id} status toggled.`);
                  }}
                  className="btn-outline-mint mt-4 w-full py-2 text-xs"
                >
                  Toggle {ot.status === 'Available' ? 'Occupied' : 'Available'}
                </button>
              </div>
            ))}
          </div>

          <div className="card-surface p-6">
            <h3 className="mb-3 text-base font-extrabold text-[#203247]">Surgery Schedule</h3>
            <DataTable
              columns={[
                { key: 'id', label: 'ID' },
                { key: 'patientName', label: 'Patient' },
                { key: 'procedure', label: 'Procedure' },
                { key: 'roomNumber', label: 'OT Room' },
                { key: 'surgeonName', label: 'Assigned Surgeon' },
                { key: 'date', label: 'Date & Slot', render: (r) => `${formatDate(r.date)} (${r.timeSlot})` },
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
                  label: 'Action',
                  render: (r) => (
                    <button
                      type="button"
                      onClick={() => {
                        updateSurgeryStatus(r.id, r.status === 'Completed' ? 'Scheduled' : 'Completed');
                        toast.success(`Surgery ${r.id} updated.`);
                      }}
                      className="rounded-full bg-[#DDF5EF] px-3 py-1 text-xs font-bold text-[#078F86]"
                    >
                      Mark {r.status === 'Completed' ? 'Scheduled' : 'Completed'}
                    </button>
                  ),
                },
              ]}
              data={surgeries}
            />
          </div>
        </div>
      )}

      {/* PAYMENT MANAGEMENT */}
      {activeTab === 'payments' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard
              icon={CreditCard}
              label="Total Collected (Simulated)"
              value={formatCurrency(totalRevenueDemo)}
              accent="mint"
            />
            <StatCard
              icon={Activity}
              label="Pending Invoices"
              value={payments.filter((p) => p.status === 'Pending').length}
              accent="peach"
            />
            <StatCard
              icon={Users}
              label="Total Transactions"
              value={payments.length}
              accent="teal"
            />
          </div>

          <div className="card-surface p-6">
            <h2 className="mb-3 text-lg font-extrabold text-[#203247]">Billing & Payment Records</h2>
            <DataTable
              columns={[
                { key: 'id', label: 'Txn ID' },
                { key: 'patientName', label: 'Patient' },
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
              data={payments}
            />
          </div>
        </div>
      )}

      {/* Doctor Modal */}
      <Modal
        isOpen={Boolean(doctorModal)}
        onClose={() => setDoctorModal(null)}
        title={
          doctorModal?.mode === 'add'
            ? 'Add New Doctor'
            : doctorModal?.mode === 'edit'
            ? 'Edit Doctor Details'
            : doctorModal?.data?.name
        }
      >
        {doctorModal?.mode === 'view' && doctorModal.data ? (
          <div className="space-y-3 text-xs">
            <p className="font-bold text-[#078F86]">{doctorModal.data.qualification}</p>
            <p>
              <strong>Department:</strong> {doctorModal.data.department} ({doctorModal.data.specialization})
            </p>
            <p>
              <strong>Experience:</strong> {doctorModal.data.experienceYears} years •{' '}
              <strong>Fee:</strong> {formatCurrency(doctorModal.data.consultationFee)}
            </p>
            <p className="text-[#64748B] leading-relaxed">{doctorModal.data.bio}</p>
          </div>
        ) : (
          <form onSubmit={handleSaveDoctor} className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormInput
                label="Doctor Name"
                required
                value={doctorForm.name}
                onChange={(e) => setDoctorForm({ ...doctorForm, name: e.target.value })}
              />
              <FormInput
                label="Qualification"
                required
                value={doctorForm.qualification}
                onChange={(e) => setDoctorForm({ ...doctorForm, qualification: e.target.value })}
              />
              <FormInput
                label="Specialization"
                required
                value={doctorForm.specialization}
                onChange={(e) => setDoctorForm({ ...doctorForm, specialization: e.target.value })}
              />
              <FormInput
                label="Department"
                as="select"
                value={doctorForm.department}
                onChange={(e) => setDoctorForm({ ...doctorForm, department: e.target.value })}
              >
                {DEPARTMENTS_DATA.map((d) => (
                  <option key={d.slug} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </FormInput>
              <FormInput
                label="Years of Experience"
                type="number"
                value={doctorForm.experienceYears}
                onChange={(e) => setDoctorForm({ ...doctorForm, experienceYears: e.target.value })}
              />
              <FormInput
                label="Consultation Fee (INR)"
                type="number"
                value={doctorForm.consultationFee}
                onChange={(e) => setDoctorForm({ ...doctorForm, consultationFee: e.target.value })}
              />
            </div>
            <FormInput
              label="Availability"
              as="select"
              value={doctorForm.availability}
              onChange={(e) => setDoctorForm({ ...doctorForm, availability: e.target.value })}
            >
              <option value="Available Today">Available Today</option>
              <option value="Next Slot Tomorrow">Next Slot Tomorrow</option>
              <option value="By Appointment">By Appointment</option>
            </FormInput>
            <FormInput
              label="Bio"
              as="textarea"
              rows={2}
              value={doctorForm.bio}
              onChange={(e) => setDoctorForm({ ...doctorForm, bio: e.target.value })}
            />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setDoctorModal(null)} className="btn-outline-mint text-xs">
                Cancel
              </button>
              <button type="submit" className="btn-teal text-xs">
                Save Doctor
              </button>
            </div>
          </form>
        )}
      </Modal>

      <ConfirmationDialog
        isOpen={Boolean(deleteDoctorTarget)}
        onClose={() => setDeleteDoctorTarget(null)}
        title="Delete Doctor Profile?"
        message={`Remove ${deleteDoctorTarget?.name} from the demo hospital roster?`}
        confirmLabel="Delete Doctor"
        onConfirm={() => {
          deleteDoctor(deleteDoctorTarget.id);
          toast.success(`${deleteDoctorTarget.name} removed.`);
        }}
      />

      {/* Patient Profile Modal */}
      <Modal
        isOpen={Boolean(selectedPatient)}
        onClose={() => setSelectedPatient(null)}
        title={selectedPatient?.name}
        subtitle={`ID: ${selectedPatient?.id} • Blood Group: ${selectedPatient?.bloodGroup}`}
      >
        {selectedPatient && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#F8FCFB] p-4 border border-[#E5EEEC]">
              <p><strong>Age / Gender:</strong> {selectedPatient.age} / {selectedPatient.gender}</p>
              <p><strong>Phone:</strong> {selectedPatient.phone}</p>
              <p><strong>Allergies:</strong> {selectedPatient.allergies}</p>
              <p><strong>Primary Doctor:</strong> {selectedPatient.primaryDoctor}</p>
            </div>
            <div>
              <h4 className="font-bold text-[#203247] mb-2">Appointment History</h4>
              <div className="space-y-2">
                {appointments
                  .filter((a) => a.patientId === selectedPatient.id || a.patientName === selectedPatient.name)
                  .map((a) => (
                    <div key={a.id} className="flex justify-between rounded-xl border border-[#E5EEEC] p-2.5">
                      <span>{a.doctorName} ({a.department})</span>
                      <span className="font-bold">{formatDate(a.date)} • {a.status}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Medicine Modal */}
      <Modal
        isOpen={Boolean(medModal)}
        onClose={() => setMedModal(null)}
        title={medModal?.mode === 'add' ? 'Add New Medicine' : 'Edit Medicine'}
      >
        <form onSubmit={handleSaveMed} className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FormInput
              label="Medicine Name"
              required
              value={medForm.name}
              onChange={(e) => setMedForm({ ...medForm, name: e.target.value })}
            />
            <FormInput
              label="Generic Name"
              required
              value={medForm.genericName}
              onChange={(e) => setMedForm({ ...medForm, genericName: e.target.value })}
            />
            <FormInput
              label="Category"
              value={medForm.category}
              onChange={(e) => setMedForm({ ...medForm, category: e.target.value })}
            />
            <FormInput
              label="Unit / Pack"
              value={medForm.unit}
              onChange={(e) => setMedForm({ ...medForm, unit: e.target.value })}
            />
            <FormInput
              label="Price (INR)"
              type="number"
              required
              value={medForm.price}
              onChange={(e) => setMedForm({ ...medForm, price: e.target.value })}
            />
            <FormInput
              label="Stock Count"
              type="number"
              required
              value={medForm.stock}
              onChange={(e) => setMedForm({ ...medForm, stock: e.target.value })}
            />
          </div>
          <label className="flex items-center gap-2 text-xs font-semibold text-[#203247]">
            <input
              type="checkbox"
              checked={Boolean(medForm.prescriptionRequired)}
              onChange={(e) => setMedForm({ ...medForm, prescriptionRequired: e.target.checked })}
            />
            Prescription Required (Rx)
          </label>
          <FormInput
            label="Description"
            as="textarea"
            rows={2}
            value={medForm.description}
            onChange={(e) => setMedForm({ ...medForm, description: e.target.value })}
          />
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setMedModal(null)} className="btn-outline-mint text-xs">
              Cancel
            </button>
            <button type="submit" className="btn-teal text-xs">
              Save Medicine
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmationDialog
        isOpen={Boolean(deleteMedTarget)}
        onClose={() => setDeleteMedTarget(null)}
        title="Delete Medicine?"
        message={`Remove ${deleteMedTarget?.name} from the demo pharmacy catalogue?`}
        confirmLabel="Delete"
        onConfirm={() => {
          deleteMedicine(deleteMedTarget.id);
          toast.success(`${deleteMedTarget.name} removed.`);
        }}
      />

      {/* Surgery Schedule Modal */}
      <Modal
        isOpen={surgeryModalOpen}
        onClose={() => setSurgeryModalOpen(false)}
        title="Schedule Operation Theatre Surgery"
      >
        <form onSubmit={handleAddSurgery} className="space-y-3">
          <FormInput
            label="Patient Name"
            required
            value={surgeryForm.patientName}
            onChange={(e) => setSurgeryForm({ ...surgeryForm, patientName: e.target.value })}
          />
          <FormInput
            label="Surgical Procedure"
            required
            value={surgeryForm.procedure}
            onChange={(e) => setSurgeryForm({ ...surgeryForm, procedure: e.target.value })}
          />
          <FormInput
            label="Operation Theatre"
            as="select"
            value={surgeryForm.roomNumber}
            onChange={(e) => setSurgeryForm({ ...surgeryForm, roomNumber: e.target.value })}
          >
            {operationTheatres.map((ot) => (
              <option key={ot.id} value={ot.roomNumber}>
                {ot.roomNumber} ({ot.status})
              </option>
            ))}
          </FormInput>
          <FormInput
            label="Assigned Surgeon"
            as="select"
            value={surgeryForm.surgeonId}
            onChange={(e) => setSurgeryForm({ ...surgeryForm, surgeonId: e.target.value })}
          >
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.department})
              </option>
            ))}
          </FormInput>
          <div className="grid grid-cols-2 gap-3">
            <FormInput
              label="Date"
              type="date"
              value={surgeryForm.date}
              onChange={(e) => setSurgeryForm({ ...surgeryForm, date: e.target.value })}
            />
            <FormInput
              label="Time Slot"
              value={surgeryForm.timeSlot}
              onChange={(e) => setSurgeryForm({ ...surgeryForm, timeSlot: e.target.value })}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setSurgeryModalOpen(false)} className="btn-outline-mint text-xs">
              Cancel
            </button>
            <button type="submit" className="btn-teal text-xs">
              Confirm OT Schedule
            </button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
