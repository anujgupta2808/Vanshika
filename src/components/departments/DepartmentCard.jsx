import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Baby,
  Bone,
  Brain,
  Flower2,
  HeartPulse,
  Scissors,
  ShieldPlus,
  Smile,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

const ICON_MAP = {
  HeartPulse,
  Brain,
  Bone,
  Sparkles,
  Baby,
  Flower2,
  Smile,
  Stethoscope,
  ShieldPlus,
  Scissors,
};

export default function DepartmentCard({ department, doctorCount = 1 }) {
  const Icon = ICON_MAP[department.iconName] || Stethoscope;
  const isMint = department.accent === 'mint';

  return (
    <div
      className={`card-surface group flex flex-col justify-between p-6 hover:-translate-y-1 hover:shadow-glass ${
        isMint ? 'hover:border-[#BDEBE5]' : 'hover:border-[#FFE0D3]'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
              isMint ? 'bg-[#DDF5EF] text-[#078F86]' : 'bg-[#FFF0E9] text-[#E66C52]'
            }`}
          >
            <Icon className="h-6 w-6" />
          </div>
          {department.emergencyReady && (
            <span className="rounded-full bg-[#FFF0E9] px-2.5 py-1 text-[11px] font-bold text-[#C85A3F]">
              24/7 Ready
            </span>
          )}
        </div>

        <h3 className="mt-4 text-lg font-bold text-[#203247]">{department.name}</h3>
        <p className="mt-0.5 text-xs font-semibold text-[#19B5A9]">{department.tagline}</p>
        <p className="mt-2.5 text-xs leading-relaxed text-[#64748B] line-clamp-3">
          {department.description}
        </p>

        <ul className="mt-4 space-y-1.5">
          {department.treatments.slice(0, 3).map((t) => (
            <li key={t} className="flex items-center gap-2 text-xs text-[#203247]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#19B5A9]" />
              <span className="truncate">{t}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#E5EEEC] pt-4">
        <span className="text-xs font-semibold text-[#64748B]">
          {doctorCount} Specialist{doctorCount === 1 ? '' : 's'}
        </span>
        <Link
          to={`/departments/${department.slug}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#078F86] transition group-hover:gap-2"
        >
          Explore Dept <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
