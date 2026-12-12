import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import {
  Activity,
  Eye,
  Heart,
  HeartHandshake,
  Info,
  ShieldCheck,
  Users,
  Wind,
} from 'lucide-react';
import { ORGAN_CATEGORIES } from '../../data/donationsData';
import { useHospitalData } from '../../hooks/useHospitalData';
import { OrganHeartIllustration } from '../../components/common/MedicalIllustrations';
import StatCard from '../../components/common/StatCard';
import FormInput from '../../components/common/FormInput';
import { formatDate, getStatusBadgeClasses } from '../../utils/formatters';

const ORGAN_ICONS = {
  kidney: Activity,
  liver: ShieldCheck,
  heart: Heart,
  lungs: Wind,
  pancreas: Activity,
  cornea: Eye,
};

export default function OrganDonationPage() {
  const {
    organDonors,
    organRequests,
    registerOrganDonor,
    registerOrganRequest,
    metrics,
  } = useHospitalData();

  const [selectedOrgans, setSelectedOrgans] = useState(['Kidney', 'Cornea']);
  const [activeTab, setActiveTab] = useState('pledge');

  const pledgeForm = useForm({
    defaultValues: { bloodGroup: 'O+', age: 30 },
  });

  const requirementForm = useForm({
    defaultValues: { organNeeded: 'Kidney', bloodGroup: 'B+', urgency: 'High Priority' },
  });

  const toggleOrganSelection = (name) => {
    setSelectedOrgans((prev) =>
      prev.includes(name) ? prev.filter((o) => o !== name) : [...prev, name]
    );
  };

  const onPledgeSubmit = (data) => {
    if (selectedOrgans.length === 0) {
      toast.error('Please select at least one organ category to pledge.');
      return;
    }
    const created = registerOrganDonor({
      ...data,
      organsPledged: selectedOrgans,
    });
    toast.success(`Organ donor pledge ${created.id} registered for ${created.fullName}.`);
    pledgeForm.reset({ bloodGroup: 'O+', age: 30 });
  };

  const onRequirementSubmit = (data) => {
    const created = registerOrganRequest(data);
    toast.success(`Organ requirement ${created.id} forwarded to authorized registry workflow (Demo).`);
    requirementForm.reset({ organNeeded: 'Kidney', bloodGroup: 'B+', urgency: 'High Priority' });
  };

  const totalWaiting = ORGAN_CATEGORIES.reduce((s, o) => s + o.waitingCount, 0);
  const totalAvailableDemo = ORGAN_CATEGORIES.reduce((s, o) => s + o.availableDemo, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Banner */}
      <div className="rounded-3xl bg-mint-card p-6 sm:p-8 border border-[#BDEBE5] shadow-card">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#078F86] shadow-sm">
              <HeartHandshake className="h-3.5 w-3.5" /> Organ Pledge & Registry Information (Demo)
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-[#203247] sm:text-4xl">
              Give the Gift of Life
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              Learn about organ categories, pledge your organs as a voluntary donor, or submit a
              clinical organ requirement intake form.
            </p>
          </div>
          <OrganHeartIllustration className="h-28 w-28 shrink-0" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            icon={Users}
            label="Registered Organ Donors (Demo)"
            value={`${metrics.totalRegisteredOrganDonors.toLocaleString()}+`}
            subtext="Verified donor pledges"
            accent="mint"
          />
          <StatCard
            icon={HeartHandshake}
            label="People Waiting for Organs (Demo)"
            value={`${totalWaiting.toLocaleString()}+`}
            subtext="Across 6 organ categories"
            accent="peach"
          />
          <StatCard
            icon={ShieldCheck}
            label="Matched / Available Units (Demo)"
            value={totalAvailableDemo}
            subtext="Coordinated via medical authorities"
            accent="teal"
          />
        </div>
      </div>

      {/* Privacy & Official Allocation Notice */}
      <div className="mt-6 rounded-3xl border border-[#BDEBE5] bg-white p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#DDF5EF] text-[#078F86]">
            <Info className="h-5 w-5" />
          </div>
          <div className="text-xs leading-relaxed text-[#64748B]">
            <p className="text-sm font-bold text-[#203247]">
              Privacy Notice & Authorized Organ Allocation Policy
            </p>
            <p className="mt-1">
              All donor and recipient identities are protected under medical confidentiality norms.
              Actual organ allocation, clinical cross-matching, and waitlist prioritization are
              strictly handled by authorized national and state medical authorities (such as NOTTO /
              SOTTO) under applicable transplant laws — never via private commercial listings. Figures
              shown on this page are frontend demonstration samples.
            </p>
          </div>
        </div>
      </div>

      {/* 6 Organ Categories */}
      <div className="mt-10">
        <h2 className="text-xl font-extrabold text-[#203247]">Organ Categories</h2>
        <p className="mt-1 text-xs text-[#64748B]">
          Overview of the six major transplantable organs and tissues supported in our demo registry.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ORGAN_CATEGORIES.map((org) => {
            const Icon = ORGAN_ICONS[org.id] || Heart;
            return (
              <div key={org.id} className="card-surface p-6 hover:-translate-y-0.5 hover:border-[#BDEBE5]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#DDF5EF] text-[#078F86]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-extrabold text-[#203247]">{org.name}</h3>
                  </div>
                  <span className="rounded-full bg-[#FFF0E9] px-2.5 py-1 text-[11px] font-bold text-[#C85A3F]">
                    {org.waitingCount} Waiting*
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#64748B]">{org.notes}</p>
                <div className="mt-4 rounded-2xl bg-[#F8FCFB] p-3 text-[11px] border border-[#E5EEEC]">
                  <p className="font-semibold text-[#203247]">Matching Criteria:</p>
                  <p className="mt-0.5 text-[#64748B]">{org.compatibilityInfo}</p>
                  <p className="mt-1.5 font-bold text-[#078F86]">
                    Demo Available Pool: {org.availableDemo}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Registration Forms + Recent Demo Records */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="card-surface p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap gap-2 border-b border-[#E5EEEC] pb-4">
            <button
              type="button"
              onClick={() => setActiveTab('pledge')}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                activeTab === 'pledge'
                  ? 'bg-[#19B5A9] text-white shadow-sm'
                  : 'bg-[#F7FBFA] text-[#64748B]'
              }`}
            >
              Organ Donor Registration
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('requirement')}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                activeTab === 'requirement'
                  ? 'bg-[#F58A71] text-white shadow-sm'
                  : 'bg-[#F7FBFA] text-[#64748B]'
              }`}
            >
              Organ Requirement Registration
            </button>
          </div>

          {activeTab === 'pledge' ? (
            <form onSubmit={pledgeForm.handleSubmit(onPledgeSubmit)} className="mt-5 space-y-4">
              <h3 className="text-base font-bold text-[#203247]">Pledge Your Organs (Demo Form)</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormInput
                  label="Full Name"
                  required
                  placeholder="Enter full name"
                  error={pledgeForm.formState.errors.fullName?.message}
                  {...pledgeForm.register('fullName', { required: 'Full name is required' })}
                />
                <FormInput
                  label="Age"
                  type="number"
                  required
                  error={pledgeForm.formState.errors.age?.message}
                  {...pledgeForm.register('age', {
                    required: 'Age required',
                    min: { value: 18, message: 'Must be 18+' },
                  })}
                />
                <FormInput label="Blood Group" as="select" {...pledgeForm.register('bloodGroup')}>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  ))}
                </FormInput>
                <FormInput
                  label="City"
                  required
                  placeholder="e.g., Pune"
                  error={pledgeForm.formState.errors.city?.message}
                  {...pledgeForm.register('city', { required: 'City is required' })}
                />
                <FormInput
                  label="Emergency / Next-of-Kin Contact"
                  required
                  placeholder="+91 98765 00000"
                  error={pledgeForm.formState.errors.emergencyContact?.message}
                  {...pledgeForm.register('emergencyContact', {
                    required: 'Emergency contact is required',
                  })}
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#203247]">
                  Select Organs / Tissues to Pledge
                </label>
                <div className="flex flex-wrap gap-2">
                  {ORGAN_CATEGORIES.map((org) => {
                    const checked = selectedOrgans.includes(org.name);
                    return (
                      <button
                        key={org.id}
                        type="button"
                        onClick={() => toggleOrganSelection(org.name)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                          checked
                            ? 'bg-[#19B5A9] text-white shadow-sm'
                            : 'border border-[#E5EEEC] bg-[#F8FCFB] text-[#203247]'
                        }`}
                      >
                        {checked ? '✓ ' : ''}
                        {org.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button type="submit" className="btn-teal py-2.5 text-xs">
                Register Organ Pledge
              </button>
            </form>
          ) : (
            <form onSubmit={requirementForm.handleSubmit(onRequirementSubmit)} className="mt-5 space-y-4">
              <h3 className="text-base font-bold text-[#203247]">
                Register Patient Organ Requirement (Authority Intake Demo)
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormInput
                  label="Patient Full Name"
                  required
                  placeholder="Patient name"
                  error={requirementForm.formState.errors.patientName?.message}
                  {...requirementForm.register('patientName', {
                    required: 'Patient name is required',
                  })}
                />
                <FormInput label="Organ Needed" as="select" {...requirementForm.register('organNeeded')}>
                  {ORGAN_CATEGORIES.map((org) => (
                    <option key={org.id} value={org.name}>
                      {org.name}
                    </option>
                  ))}
                </FormInput>
                <FormInput label="Blood Group" as="select" {...requirementForm.register('bloodGroup')}>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  ))}
                </FormInput>
                <FormInput label="Clinical Urgency" as="select" {...requirementForm.register('urgency')}>
                  <option value="Routine Waitlist">Routine Waitlist</option>
                  <option value="High Priority">High Priority</option>
                  <option value="Super Urgent">Super Urgent</option>
                </FormInput>
                <FormInput
                  label="Referring Specialist"
                  required
                  placeholder="e.g., Dr. Rajesh Sharma"
                  error={requirementForm.formState.errors.referringDoctor?.message}
                  {...requirementForm.register('referringDoctor', {
                    required: 'Referring doctor name is required',
                  })}
                />
              </div>
              <button type="submit" className="btn-peach py-2.5 text-xs">
                Submit Authority Intake
              </button>
            </form>
          )}
        </div>

        {/* Live Demo Lists */}
        <div className="space-y-5 lg:col-span-5">
          <div className="card-surface p-5">
            <h3 className="text-sm font-extrabold text-[#203247]">Recent Donor Pledges (Demo)</h3>
            <div className="mt-3 space-y-2.5">
              {organDonors.slice(0, 4).map((d) => (
                <div
                  key={d.id}
                  className="rounded-2xl border border-[#E5EEEC] bg-[#F8FCFB] p-3 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#203247]">{d.fullName}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${getStatusBadgeClasses(d.status)}`}>
                      {d.status}
                    </span>
                  </div>
                  <p className="mt-1 text-[#64748B]">
                    Organs: <span className="font-semibold text-[#078F86]">{d.organsPledged.join(', ')}</span> • {d.bloodGroup}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#64748B]">Pledged on {formatDate(d.pledgeDate)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card-surface p-5">
            <h3 className="text-sm font-extrabold text-[#203247]">Recent Waitlist Intakes (Demo)</h3>
            <div className="mt-3 space-y-2.5">
              {organRequests.slice(0, 4).map((r) => (
                <div
                  key={r.id}
                  className="rounded-2xl border border-[#E5EEEC] bg-[#FFF7F3]/70 p-3 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#203247]">{r.patientName}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${getStatusBadgeClasses(r.status)}`}>
                      {r.status}
                    </span>
                  </div>
                  <p className="mt-1 text-[#64748B]">
                    Needs: <span className="font-semibold text-[#C85A3F]">{r.organNeeded}</span> ({r.bloodGroup}) • {r.urgency}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
