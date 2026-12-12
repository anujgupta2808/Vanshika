import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  CalendarPlus,
  Clock,
  GraduationCap,
  HeartHandshake,
  Languages,
  Star,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { useHospital } from '../../context/HospitalContext';
import { assetUrl, formatCurrency } from '../../utils/formatters';
import EmptyState from '../../components/common/EmptyState';

export default function DoctorProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { doctors } = useHospital();

  const doctor = doctors.find((d) => d.id === id);
  const [selectedSlot, setSelectedSlot] = useState(doctor?.timeSlots?.[0] || '10:00 AM');

  if (!doctor) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          title="Doctor Profile Not Found"
          description="The requested doctor record could not be located."
          action={
            <Link to="/doctors" className="btn-teal text-xs">
              Back to Doctors Directory
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/doctors"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#078F86] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to All Doctors
      </Link>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Main Profile Card */}
        <div className="card-surface p-6 sm:p-8 lg:col-span-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <img
              src={assetUrl(doctor.image)}
              alt={doctor.name}
              onError={(e) => {
                e.currentTarget.src = assetUrl('/images/hero-doctor.jpg');
              }}
              className="h-36 w-36 shrink-0 rounded-3xl object-cover object-top border-2 border-[#BDEBE5] bg-[#DDF5EF]"
            />
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-extrabold text-[#203247]">{doctor.name}</h1>
                {doctor.verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#DDF5EF] px-2.5 py-0.5 text-[11px] font-bold text-[#078F86]">
                    <BadgeCheck className="h-3.5 w-3.5" /> Verified
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm font-medium text-[#64748B]">{doctor.qualification}</p>
              <p className="mt-1 text-sm font-bold text-[#19B5A9]">
                {doctor.specialization} • {doctor.department} Department
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs">
                <span className="inline-flex items-center gap-1 font-bold text-[#203247]">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {doctor.rating} ({doctor.reviewCount?.toLocaleString()} demo reviews)
                </span>
                <span className="rounded-full bg-[#FFF0E9] px-3 py-1 font-semibold text-[#C85A3F]">
                  {doctor.availability}
                </span>
              </div>
            </div>
          </div>

          {/* Key Stats */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl bg-[#F7FBFA] p-4 border border-[#E5EEEC]">
              <p className="text-[11px] text-[#64748B]">Experience</p>
              <p className="mt-1 text-lg font-extrabold text-[#203247]">
                {doctor.experienceYears} Years
              </p>
            </div>
            <div className="rounded-2xl bg-[#F7FBFA] p-4 border border-[#E5EEEC]">
              <p className="text-[11px] text-[#64748B] flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-[#19B5A9]" /> Patients Treated
              </p>
              <p className="mt-1 text-lg font-extrabold text-[#203247]">{doctor.patientsTreated}</p>
            </div>
            <div className="rounded-2xl bg-[#F7FBFA] p-4 border border-[#E5EEEC]">
              <p className="text-[11px] text-[#64748B] flex items-center gap-1">
                <HeartHandshake className="h-3.5 w-3.5 text-[#078F86]" /> Recovery (Demo)
              </p>
              <p className="mt-1 text-lg font-extrabold text-[#078F86]">{doctor.recoveryRate}</p>
            </div>
            <div className="rounded-2xl bg-[#F7FBFA] p-4 border border-[#E5EEEC]">
              <p className="text-[11px] text-[#64748B]">Consultation Fee</p>
              <p className="mt-1 text-lg font-extrabold text-[#203247]">
                {formatCurrency(doctor.consultationFee)}
              </p>
            </div>
          </div>

          {/* Bio & Details */}
          <div className="mt-6 space-y-5 border-t border-[#E5EEEC] pt-6">
            <div>
              <h2 className="text-base font-bold text-[#203247]">About Specialist</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{doctor.bio}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#F8FCFB] p-4 border border-[#E5EEEC]">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#078F86]">
                  <GraduationCap className="h-4 w-4" /> Education & Training
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#203247]">
                  {doctor.education || 'MBBS, MD Specialist Medical Training'}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F8FCFB] p-4 border border-[#E5EEEC]">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#078F86]">
                  <Languages className="h-4 w-4" /> Languages Spoken
                </h3>
                <p className="mt-2 text-xs text-[#203247]">
                  {(doctor.languages || ['English', 'Hindi']).join(', ')}
                </p>
              </div>
            </div>

            {doctor.awards && doctor.awards.length > 0 && (
              <div>
                <h3 className="flex items-center gap-2 text-sm font-bold text-[#203247]">
                  <Award className="h-4 w-4 text-[#F58A71]" /> Honors & Recognition
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {doctor.awards.map((award) => (
                    <li key={award} className="flex items-center gap-2 text-xs text-[#64748B]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#19B5A9]" />
                      {award}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Booking Sidebar */}
        <div className="card-surface bg-mint-card h-fit p-6 lg:col-span-4">
          <h2 className="text-lg font-extrabold text-[#203247]">Schedule Consultation</h2>
          <p className="mt-1 text-xs text-[#64748B]">
            Available Days: {(doctor.availableDays || ['Mon', 'Wed', 'Fri']).join(', ')}
          </p>

          <div className="mt-5">
            <p className="flex items-center gap-1.5 text-xs font-bold text-[#203247]">
              <Clock className="h-4 w-4 text-[#19B5A9]" /> Select Preferred Time Slot
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {(doctor.timeSlots || ['10:00 AM', '11:30 AM', '04:00 PM']).map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    selectedSlot === slot
                      ? 'bg-[#19B5A9] text-white shadow-sm'
                      : 'bg-white border border-[#E5EEEC] text-[#203247] hover:border-[#19B5A9]'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-white/85 p-4 border border-[#E5EEEC] text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Consultation Fee</span>
              <span className="font-bold text-[#203247]">
                {formatCurrency(doctor.consultationFee)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Selected Slot</span>
              <span className="font-bold text-[#078F86]">{selectedSlot}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              navigate(`/appointments?doctor=${doctor.id}&slot=${encodeURIComponent(selectedSlot)}`)
            }
            className="btn-teal mt-5 w-full py-3 text-sm"
          >
            <CalendarPlus className="h-4 w-4" /> Book Appointment
          </button>

          <p className="mt-3 text-center text-[11px] text-[#64748B]">
            Instant demo confirmation • Reschedule anytime
          </p>
        </div>
      </div>
    </div>
  );
}
