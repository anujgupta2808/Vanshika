import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BedDouble, CalendarPlus, CheckCircle2, PhoneCall } from 'lucide-react';
import { DEPARTMENTS_DATA } from '../../data/departmentsData';
import { useHospital } from '../../context/HospitalContext';
import DoctorCard from '../../components/doctors/DoctorCard';
import EmptyState from '../../components/common/EmptyState';

export default function DepartmentDetailPage() {
  const { slug } = useParams();
  const { doctors } = useHospital();

  const department = DEPARTMENTS_DATA.find((d) => d.slug === slug);

  if (!department) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          title="Department Not Found"
          description="We could not find the requested hospital department."
          action={
            <Link to="/departments" className="btn-teal text-xs">
              View All Departments
            </Link>
          }
        />
      </div>
    );
  }

  const deptDoctors = doctors.filter(
    (d) => d.departmentSlug === department.slug || d.department === department.name
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/departments"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#078F86] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to All Departments
      </Link>

      <div className="mt-5 rounded-3xl bg-hero-gradient p-6 sm:p-8 border border-[#E5EEEC] shadow-card">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold text-[#078F86] shadow-sm">
              {department.tagline}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-[#203247] sm:text-4xl">
              {department.name} Department
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{department.description}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="glass-panel rounded-2xl px-4 py-3 text-xs">
              <p className="text-[#64748B] flex items-center gap-1.5">
                <BedDouble className="h-4 w-4 text-[#19B5A9]" /> Demo Beds Available
              </p>
              <p className="mt-1 text-lg font-extrabold text-[#203247]">
                {department.bedsAvailable} Beds
              </p>
            </div>
            <div className="glass-panel rounded-2xl px-4 py-3 text-xs">
              <p className="text-[#64748B] flex items-center gap-1.5">
                <PhoneCall className="h-4 w-4 text-[#F58A71]" /> Dept Desk
              </p>
              <p className="mt-1 text-sm font-extrabold text-[#203247]">{department.contactExt}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Treatments */}
      <div className="mt-8 card-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-extrabold text-[#203247]">
            Key Treatments & Procedures
          </h2>
          <Link
            to={`/appointments?dept=${encodeURIComponent(department.name)}`}
            className="btn-teal text-xs"
          >
            <CalendarPlus className="h-4 w-4" /> Book {department.name} Visit
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {department.treatments.map((treatment) => (
            <div
              key={treatment}
              className="flex items-center gap-3 rounded-2xl border border-[#E5EEEC] bg-[#F8FCFB] p-4"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#19B5A9]" />
              <span className="text-sm font-semibold text-[#203247]">{treatment}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Department Doctors */}
      <div className="mt-10">
        <h2 className="text-xl font-extrabold text-[#203247]">
          Available {department.name} Specialists
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {deptDoctors.map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} />
          ))}
        </div>
      </div>
    </div>
  );
}
