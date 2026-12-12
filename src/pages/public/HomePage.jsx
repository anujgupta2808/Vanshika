import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Droplets,
  Heart,
  HeartHandshake,
  Phone,
  Pill,
  ShieldCheck,
  Star,
  Stethoscope,
  Users,
} from 'lucide-react';
import { useHospitalData } from '../../hooks/useHospitalData';
import { assetUrl } from '../../utils/formatters';
import {
  AppointmentCalendarIllustration,
  BloodBagIllustration,
  OrganHeartIllustration,
  PharmacyBottlesIllustration,
} from '../../components/common/MedicalIllustrations';

export default function HomePage() {
  const { doctors, metrics } = useHospitalData();
  const navigate = useNavigate();

  const featuredDoctors = doctors.filter((d) => d.featured);
  const sliderDoctors = featuredDoctors.length > 0 ? featuredDoctors : doctors.slice(0, 4);
  const [docIndex, setDocIndex] = useState(0);
  const [previewDate, setPreviewDate] = useState('2026-12-14');

  const activeDoctor = sliderDoctors[docIndex % sliderDoctors.length] || doctors[0];

  const prevDoctor = () =>
    setDocIndex((prev) => (prev - 1 + sliderDoctors.length) % sliderDoctors.length);
  const nextDoctor = () => setDocIndex((prev) => (prev + 1) % sliderDoctors.length);

  const quickActions = [
    {
      title: 'Find Doctors',
      subtitle: '& Specialists',
      to: '/doctors',
      icon: Stethoscope,
      tint: 'bg-[#DDF5EF] text-[#078F86]',
    },
    {
      title: 'Book Appointment',
      subtitle: 'Online',
      to: '/appointments',
      icon: Calendar,
      tint: 'bg-[#DDF5EF] text-[#19B5A9]',
    },
    {
      title: 'Organ Donation',
      subtitle: 'Register',
      to: '/organ-donation',
      icon: HeartHandshake,
      tint: 'bg-[#DDF5EF] text-[#078F86]',
    },
    {
      title: 'Blood Bank',
      subtitle: 'Donate & Request',
      to: '/blood-bank',
      icon: Droplets,
      tint: 'bg-[#FFF0E9] text-[#E66C52]',
    },
    {
      title: 'Online Pharmacy',
      subtitle: 'Order Medicines',
      to: '/pharmacy',
      icon: Pill,
      tint: 'bg-[#DDF5EF] text-[#19B5A9]',
    },
    {
      title: 'Secure Payments',
      subtitle: '& Billing (Demo)',
      to: '/payments',
      icon: CreditCard,
      tint: 'bg-[#DDF5EF] text-[#078F86]',
    },
  ];

  const heroStats = [
    {
      icon: Building2,
      value: '10+',
      label: 'Departments',
      tint: 'bg-[#DDF5EF] text-[#078F86]',
    },
    {
      icon: Stethoscope,
      value: '500+',
      label: 'Expert Doctors*',
      tint: 'bg-[#DDF5EF] text-[#19B5A9]',
    },
    {
      icon: Heart,
      value: '98%',
      label: 'Recovery Rate*',
      tint: 'bg-[#FFF0E9] text-[#E66C52]',
    },
    {
      icon: Clock,
      value: '24/7',
      label: 'Emergency Care',
      tint: 'bg-[#FFF0E9] text-[#078F86]',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-hero-gradient pt-8 pb-16 sm:pt-12 lg:pb-24">
        {/* Soft decorative accents */}
        <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#19B5A9]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-[#F58A71]/15 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#BDEBE5] bg-white/80 px-4 py-1.5 text-xs font-bold text-[#078F86] shadow-sm backdrop-blur-sm">
                <ArrowRight className="h-3.5 w-3.5" />
                <span>Your Health, Our Priority</span>
                <Activity className="h-3.5 w-3.5 text-[#19B5A9]" />
              </div>

              <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#203247] sm:text-5xl">
                Advanced Healthcare for a{' '}
                <span className="text-[#19B5A9]">Healthier</span> Tomorrow
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[#64748B] sm:text-base">
                Complete hospital care under one roof — from expert specialists and instant online
                appointments to 24/7 emergency support, blood bank, organ registry, and digital
                pharmacy.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link to="/appointments" className="btn-teal px-6 py-3 text-sm">
                  Book Appointment <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/departments" className="btn-outline-mint px-6 py-3 text-sm">
                  Explore Services
                </Link>
              </div>

              <p className="text-[11px] text-[#64748B]">
                *Hospital statistics & clinical metrics displayed across this interface are sample demonstration figures.
              </p>
            </div>

            {/* Right Doctor Portrait + Glassmorphic Stat Grid */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto flex flex-col items-center gap-6 sm:flex-row sm:items-end lg:justify-end">
                {/* Doctor Visual */}
                <div className="relative h-72 w-60 shrink-0 overflow-hidden rounded-[2rem] border-4 border-white/90 bg-[#DDF5EF] shadow-glass sm:h-80 sm:w-64">
                  <img
                    src={assetUrl('/images/hero-doctor.jpg')}
                    alt="Vanshika Hospital Senior Doctor"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-white/90 px-3 py-2 backdrop-blur-md shadow-sm">
                    <p className="text-xs font-bold text-[#203247]">24/7 Multispeciality Care</p>
                    <p className="text-[10px] font-medium text-[#078F86]">NABH Style Demo Care</p>
                  </div>
                </div>

                {/* 4 Glassmorphic Stat Cards */}
                <div className="grid w-full grid-cols-2 gap-3 sm:max-w-xs">
                  {heroStats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <div
                        key={stat.label}
                        className="glass-panel rounded-2xl p-4 text-center shadow-card transition hover:-translate-y-0.5"
                      >
                        <div
                          className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl ${stat.tint}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <p className="mt-2.5 text-xl font-extrabold text-[#203247]">{stat.value}</p>
                        <p className="mt-0.5 text-[11px] font-medium text-[#64748B]">{stat.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action Strip */}
      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel grid grid-cols-2 gap-3 rounded-3xl p-3 shadow-glass sm:grid-cols-3 lg:grid-cols-6">
          {quickActions.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className="group flex items-center gap-3 rounded-2xl bg-white/80 p-3 transition hover:bg-white hover:shadow-sm"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${item.tint}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-[#203247]">{item.title}</p>
                  <p className="truncate text-[11px] text-[#64748B]">{item.subtitle}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Middle 3-Card Row: Doctors Carousel | Blood Bank | Organ Donation */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: Our Expert Doctors */}
          <div className="card-surface flex flex-col justify-between p-6 lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DDF5EF] text-[#078F86]">
                    <Users className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-lg font-extrabold text-[#203247]">Our Expert Doctors</h2>
                    <p className="text-xs text-[#64748B]">
                      Highly qualified specialists for your better care
                    </p>
                  </div>
                </div>
                <Link to="/doctors" className="btn-outline-mint px-3 py-1.5 text-xs shrink-0">
                  View All <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              {activeDoctor && (
                <div className="mt-5 rounded-2xl border border-[#E5EEEC] bg-[#F8FCFB] p-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <img
                      src={assetUrl(activeDoctor.image)}
                      alt={activeDoctor.name}
                      className="h-28 w-28 shrink-0 rounded-2xl object-cover object-top border border-[#E5EEEC]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <h3 className="truncate text-base font-extrabold text-[#203247]">
                          {activeDoctor.name}
                        </h3>
                        <BadgeCheck className="h-4 w-4 shrink-0 text-[#19B5A9]" />
                      </div>
                      <p className="text-xs font-medium text-[#64748B]">
                        {activeDoctor.qualification}
                      </p>
                      <p className="text-xs font-semibold text-[#078F86]">
                        {activeDoctor.specialization}
                      </p>
                      <div className="mt-1.5 flex items-center gap-1 text-xs">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-[#203247]">{activeDoctor.rating}</span>
                        <span className="text-[#64748B]">
                          ({activeDoctor.reviewCount.toLocaleString()} reviews)
                        </span>
                      </div>
                      <div className="mt-2.5 flex items-center gap-4 text-xs">
                        <span className="font-bold text-[#203247]">
                          {activeDoctor.patientsTreated}{' '}
                          <span className="font-normal text-[#64748B]">Patients</span>
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-[#078F86]">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          {activeDoctor.recoveryRate} Demo Rate
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevDoctor}
                  aria-label="Previous doctor"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5EEEC] bg-white text-[#203247] hover:bg-[#DDF5EF]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-1.5">
                  {sliderDoctors.map((doc, idx) => (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => setDocIndex(idx)}
                      aria-label={`Select ${doc.name}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === docIndex % sliderDoctors.length
                          ? 'w-5 bg-[#19B5A9]'
                          : 'w-2 bg-[#BDEBE5]'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={nextDoctor}
                  aria-label="Next doctor"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5EEEC] bg-white text-[#203247] hover:bg-[#DDF5EF]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {activeDoctor && (
                <Link to={`/doctors/${activeDoctor.id}`} className="btn-teal px-4 py-2 text-xs">
                  View Profile <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* Card 2: Blood Bank */}
          <div className="card-surface bg-peach-card flex flex-col justify-between p-6 lg:col-span-3">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-extrabold text-[#203247]">Blood Bank</h2>
                  <p className="text-xs text-[#64748B]">Donate Blood. Save Lives.</p>
                </div>
                <Link
                  to="/blood-bank"
                  className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#203247] shadow-sm hover:bg-white"
                >
                  View Details →
                </Link>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <BloodBagIllustration className="h-28 w-28 shrink-0" />
                <div className="space-y-3 text-right sm:text-left">
                  <div>
                    <p className="text-[11px] font-medium text-[#64748B]">Total Donors (Demo)</p>
                    <p className="text-xl font-extrabold text-[#203247]">
                      {metrics.totalRegisteredBloodDonors.toLocaleString()}+
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-[#64748B]">Blood Units</p>
                    <p className="text-xl font-extrabold text-[#203247]">
                      {metrics.totalBloodUnits.toLocaleString()}+
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Link to="/blood-bank" className="btn-peach mt-5 w-full py-2.5 text-xs">
              Donate Now <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Card 3: Organ Donation */}
          <div className="card-surface bg-mint-card flex flex-col justify-between p-6 lg:col-span-4">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-extrabold text-[#203247]">Organ Donation</h2>
                  <p className="text-xs text-[#64748B]">Give the Gift of Life</p>
                </div>
                <Link
                  to="/organ-donation"
                  className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#203247] shadow-sm hover:bg-white"
                >
                  View Details →
                </Link>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <OrganHeartIllustration className="h-28 w-28 shrink-0" />
                <div className="space-y-3 flex-1">
                  <div className="rounded-2xl bg-white/80 px-3.5 py-2 border border-[#E5EEEC]">
                    <p className="text-[11px] text-[#64748B]">Registered Donors (Demo)</p>
                    <p className="text-lg font-extrabold text-[#203247]">
                      {metrics.totalRegisteredOrganDonors.toLocaleString()}+
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/80 px-3.5 py-2 border border-[#E5EEEC]">
                    <p className="text-[11px] text-[#64748B]">People in Need (Demo)</p>
                    <p className="text-lg font-extrabold text-[#078F86]">2,340+</p>
                  </div>
                </div>
              </div>
            </div>

            <Link to="/organ-donation" className="btn-teal mt-5 w-full py-2.5 text-xs">
              Register as Donor <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom 3-Card Row: Online Pharmacy | Book Appointment Preview | Need Help 24/7 */}
      <section className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Online Pharmacy Preview */}
          <div className="card-surface bg-peach-card flex flex-col justify-between p-6">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-lg font-extrabold text-[#203247]">Online Pharmacy</h2>
                <p className="text-xs text-[#64748B]">Shop Medicines Online</p>
              </div>
              <Link
                to="/pharmacy"
                className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#203247] shadow-sm"
              >
                View All →
              </Link>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <PharmacyBottlesIllustration className="h-24 w-28 shrink-0" />
              <div>
                <p className="text-xs font-semibold leading-relaxed text-[#203247]">
                  Wide Range of Genuine Medicines with Home Delivery
                </p>
                <Link to="/pharmacy" className="btn-teal mt-3 px-4 py-2 text-xs">
                  Order Now <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Appointment Booking Preview */}
          <div className="card-surface flex flex-col justify-between p-6">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-lg font-extrabold text-[#203247]">Book Appointment</h2>
                <p className="text-xs text-[#64748B]">See Doctor. Get Better.</p>
              </div>
              <Link
                to="/appointments"
                className="rounded-full bg-[#F7FBFA] border border-[#E5EEEC] px-3 py-1 text-[11px] font-semibold text-[#203247]"
              >
                View All →
              </Link>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <div className="flex-1 space-y-3">
                <label className="block">
                  <span className="text-[11px] font-semibold text-[#64748B]">Select Date</span>
                  <input
                    type="date"
                    value={previewDate}
                    onChange={(e) => setPreviewDate(e.target.value)}
                    className="input-field mt-1 py-2 text-xs font-semibold"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => navigate(`/appointments?date=${previewDate}`)}
                  className="btn-teal w-full py-2 text-xs"
                >
                  Find Doctors <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <AppointmentCalendarIllustration className="h-24 w-24 shrink-0" />
            </div>
          </div>

          {/* Emergency Contact Card */}
          <div className="card-surface bg-mint-card flex flex-col justify-between p-6 md:col-span-2 lg:col-span-1">
            <div>
              <h2 className="text-lg font-extrabold text-[#203247]">Need Help?</h2>
              <p className="text-xs text-[#64748B]">Our team is here to assist you 24/7</p>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <div className="space-y-3 flex-1">
                <div className="inline-flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 shadow-sm border border-[#E5EEEC]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DDF5EF] text-[#078F86]">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm font-extrabold text-[#203247]">+91 98765 43210</span>
                </div>
                <div>
                  <Link to="/contact" className="btn-teal px-5 py-2 text-xs">
                    Contact Us <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-white/80 text-[#F58A71] shadow-sm border border-[#E5EEEC]">
                <Heart className="h-10 w-10 fill-[#FFE0D3]" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
