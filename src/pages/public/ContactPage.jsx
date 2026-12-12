import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import {
  Ambulance,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { DEPARTMENTS_DATA } from '../../data/departmentsData';
import { useHospital } from '../../context/HospitalContext';
import FormInput from '../../components/common/FormInput';

export default function ContactPage() {
  const { submitInquiry } = useHospital();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const created = submitInquiry(data);
    toast.success(`Inquiry ${created.id} sent! Reception will respond shortly (Demo).`);
    reset();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Banner */}
      <div className="rounded-3xl bg-hero-gradient p-6 sm:p-8 border border-[#E5EEEC] shadow-card">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#078F86] shadow-sm">
          <Phone className="h-3.5 w-3.5" /> 24/7 Patient Helpdesk & Reception
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-[#203247] sm:text-4xl">
          Contact Vanshika Multispeciality Hospital
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#64748B]">
          Reach our front desk reception, 24/7 emergency response unit, or department coordinators.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="glass-panel rounded-2xl p-4">
            <MapPin className="h-5 w-5 text-[#19B5A9]" />
            <p className="mt-2 text-xs font-bold text-[#203247]">Hospital Address</p>
            <p className="mt-1 text-xs text-[#64748B]">
              Plot 18, Vanshika Health City, Baner Road, Pune, MH 411045
            </p>
          </div>
          <div className="glass-panel rounded-2xl p-4">
            <Phone className="h-5 w-5 text-[#078F86]" />
            <p className="mt-2 text-xs font-bold text-[#203247]">Reception Desk</p>
            <p className="mt-1 text-sm font-extrabold text-[#078F86]">+91 98765 43210</p>
            <p className="text-[11px] text-[#64748B]">OPD & Appointment Help</p>
          </div>
          <div className="glass-panel rounded-2xl p-4 border-[#FFE0D3] bg-[#FFF7F3]/90">
            <Ambulance className="h-5 w-5 text-[#E66C52]" />
            <p className="mt-2 text-xs font-bold text-[#203247]">Emergency Trauma</p>
            <p className="mt-1 text-sm font-extrabold text-[#C85A3F]">+91 98765 43999</p>
            <p className="text-[11px] text-[#64748B]">24/7 Ambulance & ICU</p>
          </div>
          <div className="glass-panel rounded-2xl p-4">
            <Clock className="h-5 w-5 text-[#19B5A9]" />
            <p className="mt-2 text-xs font-bold text-[#203247]">Working Hours & Email</p>
            <p className="mt-1 text-xs text-[#64748B]">OPD: Mon–Sat 8 AM – 8 PM</p>
            <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-[#203247]">
              <Mail className="h-3.5 w-3.5 text-[#19B5A9]" /> care@vanshikahospital.demo
            </p>
          </div>
        </div>
      </div>

      {/* Contact Form + Map Placeholder */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="card-surface p-6 sm:p-8 lg:col-span-7">
          <h2 className="text-xl font-extrabold text-[#203247]">Send a Message to Reception</h2>
          <p className="mt-1 text-xs text-[#64748B]">
            Questions about specialist availability, billing, or health packages? Write to us below.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormInput
                label="Your Name"
                required
                placeholder="Full name"
                error={errors.name?.message}
                {...register('name', { required: 'Name is required' })}
              />
              <FormInput
                label="Phone Number"
                required
                placeholder="+91 98765 43210"
                error={errors.phone?.message}
                {...register('phone', { required: 'Phone is required' })}
              />
              <FormInput
                label="Email Address"
                type="email"
                required
                placeholder="you@example.com"
                error={errors.email?.message}
                {...register('email', { required: 'Email is required' })}
              />
              <FormInput label="Department / Topic" as="select" {...register('subject')}>
                <option value="General Inquiry">General Reception Inquiry</option>
                <option value="Appointment Help">Appointment Scheduling</option>
                <option value="Billing & Insurance">Billing & Insurance</option>
                <option value="Blood & Organ Registry">Blood & Organ Registry</option>
              </FormInput>
            </div>

            <FormInput
              label="Message"
              as="textarea"
              rows={4}
              required
              placeholder="How can our care team assist you?"
              error={errors.message?.message}
              {...register('message', { required: 'Please enter your message' })}
            />

            <button type="submit" className="btn-teal py-3 text-xs">
              <Send className="h-4 w-4" /> Send Inquiry
            </button>
          </form>
        </div>

        {/* Map Placeholder */}
        <div className="card-surface bg-mint-card flex flex-col justify-between p-6 lg:col-span-5">
          <div>
            <h2 className="text-lg font-extrabold text-[#203247]">Hospital Campus Location</h2>
            <p className="mt-1 text-xs text-[#64748B]">
              Interactive campus map placeholder — located on Baner Road with dedicated ER access.
            </p>

            <div className="mt-4 relative overflow-hidden rounded-2xl border border-[#BDEBE5] bg-white p-6">
              <div
                className="h-56 w-full rounded-xl bg-[#EEF9F6] relative overflow-hidden border border-[#E5EEEC]"
                aria-label="Hospital location map placeholder"
              >
                {/* Decorative Grid Roads */}
                <div className="absolute inset-0 opacity-40" style={{
                  backgroundImage: 'linear-gradient(to right, #BDEBE5 1px, transparent 1px), linear-gradient(to bottom, #BDEBE5 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }} />
                <div className="absolute left-0 right-0 top-1/2 h-3 -translate-y-1/2 bg-white/90 border-y border-[#BDEBE5]" />
                <div className="absolute top-0 bottom-0 left-1/3 w-3 bg-white/90 border-x border-[#BDEBE5]" />
                {/* Pin */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#19B5A9] to-[#078F86] text-white shadow-glow animate-bounce">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <span className="mt-1 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#203247] shadow">
                    Vanshika Hospital
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-2xl bg-white/90 p-4 border border-[#E5EEEC] text-xs">
            <div>
              <p className="font-bold text-[#203247]">Gate 1: OPD & Pharmacy</p>
              <p className="text-[#64748B]">Gate 2: 24/7 Emergency & Ambulance Bay</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DDF5EF] px-3 py-1.5 font-bold text-[#078F86]">
              <Navigation className="h-3.5 w-3.5" /> Parking Available
            </span>
          </div>
        </div>
      </div>

      {/* Department Contact Details */}
      <div className="mt-10 card-surface p-6">
        <h2 className="text-lg font-extrabold text-[#203247]">Department Contact Extensions</h2>
        <p className="mt-0.5 text-xs text-[#64748B]">
          Direct demo extensions for specialist OPD coordinators.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {DEPARTMENTS_DATA.map((dept) => (
            <div
              key={dept.slug}
              className="rounded-2xl border border-[#E5EEEC] bg-[#F8FCFB] p-3.5 text-xs"
            >
              <p className="font-bold text-[#203247]">{dept.name}</p>
              <p className="mt-1 font-semibold text-[#078F86]">{dept.contactExt}</p>
              <p className="mt-0.5 text-[11px] text-[#64748B]">
                {dept.emergencyReady ? '24/7 On-Call Ready' : 'Mon–Sat 9 AM – 6 PM'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
