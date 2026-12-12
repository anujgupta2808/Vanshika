import { Link } from 'react-router-dom';
import { BadgeCheck, CalendarPlus, HeartHandshake, Star, Users } from 'lucide-react';
import { assetUrl, formatCurrency } from '../../utils/formatters';

export default function DoctorCard({ doctor, compact = false }) {
  return (
    <div className="card-surface group flex flex-col justify-between p-5 hover:-translate-y-1 hover:border-[#BDEBE5] hover:shadow-glass">
      <div>
        <div className="flex items-start gap-4">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#DDF5EF] border border-[#E5EEEC]">
            <img
              src={assetUrl(doctor.image)}
              alt={doctor.name}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = assetUrl('/images/hero-doctor.jpg');
              }}
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h3 className="truncate text-base font-bold text-[#203247]">{doctor.name}</h3>
              {doctor.verified && (
                <BadgeCheck className="h-4 w-4 shrink-0 text-[#19B5A9]" aria-label="Verified specialist" />
              )}
            </div>
            <p className="mt-0.5 text-xs font-medium text-[#64748B] truncate">{doctor.qualification}</p>
            <p className="mt-1 inline-flex rounded-full bg-[#DDF5EF] px-2.5 py-0.5 text-[11px] font-semibold text-[#078F86]">
              {doctor.specialization}
            </p>
            <div className="mt-2 flex items-center gap-1.5 text-xs">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span className="font-bold text-[#203247]">{doctor.rating}</span>
              <span className="text-[#64748B]">({doctor.reviewCount?.toLocaleString()} reviews)</span>
            </div>
          </div>
        </div>

        {!compact && (
          <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-[#F7FBFA] p-3 text-center border border-[#E5EEEC]">
            <div>
              <p className="text-[11px] text-[#64748B]">Experience</p>
              <p className="text-xs font-bold text-[#203247]">{doctor.experienceYears} Yrs</p>
            </div>
            <div>
              <p className="text-[11px] text-[#64748B] flex items-center justify-center gap-1">
                <Users className="h-3 w-3 text-[#19B5A9]" /> Patients
              </p>
              <p className="text-xs font-bold text-[#203247]">{doctor.patientsTreated}</p>
            </div>
            <div>
              <p className="text-[11px] text-[#64748B] flex items-center justify-center gap-1">
                <HeartHandshake className="h-3 w-3 text-[#078F86]" /> Demo Rate
              </p>
              <p className="text-xs font-bold text-[#078F86]">{doctor.recoveryRate}</p>
            </div>
          </div>
        )}

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold ${
              doctor.availability === 'Available Today'
                ? 'bg-[#DDF5EF] text-[#078F86]'
                : 'bg-[#FFF0E9] text-[#C85A3F]'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {doctor.availability}
          </span>
          <span className="font-bold text-[#203247]">
            Fee: <span className="text-[#078F86]">{formatCurrency(doctor.consultationFee)}</span>
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 pt-3 border-t border-[#E5EEEC]">
        <Link to={`/doctors/${doctor.id}`} className="btn-outline-mint py-2 text-xs text-center">
          View Profile
        </Link>
        <Link
          to={`/appointments?doctor=${doctor.id}`}
          className="btn-teal py-2 text-xs text-center"
        >
          <CalendarPlus className="h-3.5 w-3.5" />
          Book Now
        </Link>
      </div>
    </div>
  );
}
