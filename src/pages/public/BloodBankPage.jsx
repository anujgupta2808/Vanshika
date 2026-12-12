import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { CheckCircle2, Droplets, HeartPulse, Lock, LogIn, ShieldAlert, Users } from 'lucide-react';
import { useHospitalData } from '../../hooks/useHospitalData';
import { formatDate, getStatusBadgeClasses } from '../../utils/formatters';
import { BloodBagIllustration } from '../../components/common/MedicalIllustrations';
import FormInput from '../../components/common/FormInput';
import DataTable from '../../components/common/DataTable';
import StatCard from '../../components/common/StatCard';

export default function BloodBankPage() {
  const {
    auth,
    bloodStock,
    bloodDonors,
    bloodRequests,
    registerBloodDonor,
    submitBloodRequest,
    metrics,
  } = useHospitalData();
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = auth.isAuthenticated;

  const [selectedGroup, setSelectedGroup] = useState('all');
  const [activeFormTab, setActiveFormTab] = useState('donor');

  const donorForm = useForm({
    defaultValues: { name: '', bloodGroup: '', age: '', phone: '', city: '' },
  });

  const requestForm = useForm({
    defaultValues: {
      patientName: '',
      bloodGroup: '',
      unitsRequired: '',
      urgency: 'Standard',
      hospitalWard: '',
      contactPhone: '',
    },
  });

  const filteredStock =
    selectedGroup === 'all'
      ? bloodStock
      : bloodStock.filter((b) => b.group === selectedGroup);

  const onDonorSubmit = (data) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to register as a blood donor.');
      navigate('/login', {
        state: {
          from: `${location.pathname}${location.search}`,
          message: 'Please sign in to register as a blood donor.',
        },
      });
      return;
    }
    const created = registerBloodDonor(data);
    toast.success(`Thank you ${created.name}! Donor registration (${created.id}) recorded in demo store.`);
    donorForm.reset({ name: '', bloodGroup: '', age: '', phone: '', city: '' });
  };

  const onRequestSubmit = (data) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to submit a blood request.');
      navigate('/login', {
        state: {
          from: `${location.pathname}${location.search}`,
          message: 'Please sign in to submit a blood request.',
        },
      });
      return;
    }
    const created = submitBloodRequest(data);
    toast.success(`Blood request ${created.id} submitted for ${created.unitsRequired} unit(s) of ${created.bloodGroup}.`);
    requestForm.reset({
      patientName: '',
      bloodGroup: '',
      unitsRequired: '',
      urgency: 'Standard',
      hospitalWard: '',
      contactPhone: '',
    });
  };

  const historyColumns = [
    { key: 'id', label: 'Donor ID' },
    { key: 'name', label: 'Donor Name', render: (r) => <span className="font-semibold">{r.name}</span> },
    {
      key: 'bloodGroup',
      label: 'Blood Group',
      render: (r) => (
        <span className="inline-flex rounded-full bg-[#FFF0E9] px-2.5 py-0.5 text-xs font-extrabold text-[#C85A3F]">
          {r.bloodGroup}
        </span>
      ),
    },
    { key: 'city', label: 'City' },
    { key: 'lastDonated', label: 'Date', render: (r) => formatDate(r.lastDonated) },
    {
      key: 'status',
      label: 'Status',
      render: (r) => (
        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getStatusBadgeClasses(r.status)}`}>
          {r.status}
        </span>
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-peach-card p-6 sm:p-8 border border-[#FFE0D3] shadow-card">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#C85A3F] shadow-sm">
              <Droplets className="h-3.5 w-3.5" /> 24/7 Blood Bank & Component Center (Demo)
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-[#203247] sm:text-4xl">
              Donate Blood. Save Lives.
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              Check real-time demonstration inventory across all 8 blood groups, register as a
              voluntary blood donor, or submit an urgent unit request.
            </p>
          </div>
          <BloodBagIllustration className="h-28 w-28 shrink-0" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            icon={Users}
            label="Total Registered Donors (Demo)"
            value={`${metrics.totalRegisteredBloodDonors.toLocaleString()}+`}
            subtext="Voluntary community network"
            accent="peach"
          />
          <StatCard
            icon={Droplets}
            label="Available Blood Units (Demo)"
            value={`${metrics.totalBloodUnits.toLocaleString()} Units`}
            subtext="Across all 8 ABO/Rh groups"
            accent="mint"
          />
          <StatCard
            icon={HeartPulse}
            label="Active Blood Requests"
            value={bloodRequests.length}
            subtext="24/7 cross-match lab"
            accent="teal"
          />
        </div>
      </div>

      {/* 8 Blood Groups Availability + Filter */}
      <div className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#203247]">
              Blood Group Availability (All 8 Groups)
            </h2>
            <p className="text-xs text-[#64748B]">
              Filter by blood group to inspect demonstration unit counts and stock status.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['all', ...bloodStock.map((b) => b.group)].map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => setSelectedGroup(grp)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  selectedGroup === grp
                    ? 'bg-[#F58A71] text-white shadow-sm'
                    : 'border border-[#E5EEEC] bg-white text-[#203247] hover:bg-[#FFF0E9]'
                }`}
              >
                {grp === 'all' ? 'All Groups' : grp}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {filteredStock.map((item) => (
            <div
              key={item.group}
              className="card-surface p-5 text-center hover:-translate-y-0.5 hover:border-[#FFE0D3]"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0E9] text-xl font-extrabold text-[#C85A3F]">
                {item.group}
              </div>
              <p className="mt-3 text-2xl font-extrabold text-[#203247]">
                {item.units.toLocaleString()}
              </p>
              <p className="text-xs text-[#64748B]">Units Available (Demo)</p>
              <span
                className={`mt-3 inline-block rounded-full px-3 py-0.5 text-[11px] font-bold ${getStatusBadgeClasses(
                  item.status
                )}`}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Forms + Eligibility */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Donor / Request Tabs */}
        <div className="card-surface p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap gap-2 border-b border-[#E5EEEC] pb-4">
            <button
              type="button"
              onClick={() => setActiveFormTab('donor')}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                activeFormTab === 'donor'
                  ? 'bg-[#19B5A9] text-white shadow-sm'
                  : 'bg-[#F7FBFA] text-[#64748B] hover:text-[#203247]'
              }`}
            >
              Blood Donor Registration
            </button>
            <button
              type="button"
              onClick={() => setActiveFormTab('request')}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                activeFormTab === 'request'
                  ? 'bg-[#F58A71] text-white shadow-sm'
                  : 'bg-[#F7FBFA] text-[#64748B] hover:text-[#203247]'
              }`}
            >
              Request Blood Units
            </button>
          </div>

          {!isAuthenticated ? (
            <div className="mt-6 rounded-2xl border border-[#BDEBE5] bg-[#F8FCFB] p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DDF5EF] text-[#078F86]">
                <Lock className="h-6 w-6" />
              </div>
              <h3 className="mt-3 text-base font-extrabold text-[#203247]">
                Login Required for Blood Donation & Requests
              </h3>
              <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-[#64748B]">
                Please sign in or create an account before registering as a blood donor or submitting
                a blood unit request.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link
                  to="/login"
                  state={{
                    from: `${location.pathname}${location.search}`,
                    message: 'Please sign in to register as a blood donor or request blood.',
                  }}
                  className="btn-teal text-xs"
                >
                  <LogIn className="h-4 w-4" /> Sign In to Continue
                </Link>
                <Link
                  to="/register"
                  state={{ from: `${location.pathname}${location.search}` }}
                  className="btn-outline-mint text-xs"
                >
                  Create Account
                </Link>
              </div>
            </div>
          ) : activeFormTab === 'donor' ? (
            <form onSubmit={donorForm.handleSubmit(onDonorSubmit)} className="mt-5 space-y-4">
              <h3 className="text-base font-bold text-[#203247]">Register as a Voluntary Blood Donor</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormInput
                  label="Full Name"
                  required
                  placeholder="Enter donor name"
                  error={donorForm.formState.errors.name?.message}
                  {...donorForm.register('name', { required: 'Full name is required' })}
                />
                <FormInput
                  label="Blood Group"
                  as="select"
                  required
                  error={donorForm.formState.errors.bloodGroup?.message}
                  {...donorForm.register('bloodGroup', { required: 'Blood group is required' })}
                >
                  <option value="">Select blood group</option>
                  {bloodStock.map((b) => (
                    <option key={b.group} value={b.group}>
                      {b.group}
                    </option>
                  ))}
                </FormInput>
                <FormInput
                  label="Age (18-65 yrs)"
                  type="number"
                  required
                  placeholder="Enter age"
                  error={donorForm.formState.errors.age?.message}
                  {...donorForm.register('age', {
                    required: 'Age is required',
                    min: { value: 18, message: 'Minimum donor age is 18' },
                    max: { value: 65, message: 'Maximum donor age is 65' },
                  })}
                />
                <FormInput
                  label="Phone Number"
                  required
                  placeholder="Enter phone number"
                  error={donorForm.formState.errors.phone?.message}
                  {...donorForm.register('phone', { required: 'Phone is required' })}
                />
                <FormInput
                  label="City"
                  required
                  placeholder="Enter city"
                  error={donorForm.formState.errors.city?.message}
                  {...donorForm.register('city', { required: 'City is required' })}
                />
              </div>
              <button type="submit" className="btn-teal w-full py-3 text-xs sm:w-auto">
                Submit Donor Registration
              </button>
            </form>
          ) : (
            <form onSubmit={requestForm.handleSubmit(onRequestSubmit)} className="mt-5 space-y-4">
              <h3 className="text-base font-bold text-[#203247]">Submit Blood Unit Request</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormInput
                  label="Patient Name"
                  required
                  placeholder="Recipient full name"
                  error={requestForm.formState.errors.patientName?.message}
                  {...requestForm.register('patientName', { required: 'Patient name is required' })}
                />
                <FormInput
                  label="Required Blood Group"
                  as="select"
                  required
                  error={requestForm.formState.errors.bloodGroup?.message}
                  {...requestForm.register('bloodGroup', { required: 'Blood group is required' })}
                >
                  <option value="">Select blood group</option>
                  {bloodStock.map((b) => (
                    <option key={b.group} value={b.group}>
                      {b.group}
                    </option>
                  ))}
                </FormInput>
                <FormInput
                  label="Units Required"
                  type="number"
                  required
                  placeholder="Enter units"
                  error={requestForm.formState.errors.unitsRequired?.message}
                  {...requestForm.register('unitsRequired', {
                    required: 'Units required',
                    min: { value: 1, message: 'At least 1 unit' },
                    max: { value: 10, message: 'Max 10 units per request' },
                  })}
                />
                <FormInput label="Urgency Level" as="select" {...requestForm.register('urgency')}>
                  <option value="Standard">Standard</option>
                  <option value="Urgent">Urgent</option>
                  <option value="Emergency">Emergency</option>
                </FormInput>
                <FormInput
                  label="Hospital Ward / Location"
                  required
                  placeholder="Enter ward or location"
                  error={requestForm.formState.errors.hospitalWard?.message}
                  {...requestForm.register('hospitalWard', { required: 'Ward or hospital info required' })}
                />
                <FormInput
                  label="Contact Phone"
                  required
                  placeholder="Enter contact phone"
                  error={requestForm.formState.errors.contactPhone?.message}
                  {...requestForm.register('contactPhone', { required: 'Contact phone required' })}
                />
              </div>
              <button type="submit" className="btn-peach w-full py-3 text-xs sm:w-auto">
                Submit Blood Request
              </button>
            </form>
          )}
        </div>

        {/* Blood Donation Requirements */}
        <div className="card-surface bg-mint-card p-6 sm:p-8 lg:col-span-5">
          <h3 className="text-lg font-extrabold text-[#203247]">Blood Donation Requirements</h3>
          <p className="mt-1 text-xs text-[#64748B]">
            Standard eligibility checklist before donating whole blood or platelets:
          </p>
          <ul className="mt-4 space-y-3">
            {[
              'Age between 18 and 65 years with valid government photo ID.',
              'Minimum body weight of 50 kg and Hemoglobin >= 12.5 g/dL.',
              'Healthy resting pulse (60–100 bpm) and normal blood pressure.',
              'Minimum 90 days interval since last whole-blood donation.',
              'No fever, infection, major surgery, or antibiotics in past 14 days.',
            ].map((req) => (
              <li key={req} className="flex items-start gap-2.5 text-xs text-[#203247]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#19B5A9]" />
                <span>{req}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-2xl border border-[#FFE0D3] bg-[#FFF7F3] p-4 text-xs text-[#64748B]">
            <p className="flex items-center gap-1.5 font-bold text-[#C85A3F]">
              <ShieldAlert className="h-4 w-4" /> Demo Notice
            </p>
            <p className="mt-1 leading-relaxed">
              Donor counts, stock levels, and requests shown here are demonstration data stored in
              your browser. For real medical emergencies, contact your local licensed blood bank.
            </p>
          </div>
        </div>
      </div>

      {/* Donation History Table */}
      <div className="mt-10 card-surface p-6">
        <h2 className="text-lg font-extrabold text-[#203247]">Recent Donation History (Demo)</h2>
        <p className="mt-0.5 mb-4 text-xs text-[#64748B]">
          Latest voluntary donor registrations and verified blood drives.
        </p>
        <DataTable columns={historyColumns} data={bloodDonors} pageSize={5} />
      </div>
    </div>
  );
}
