import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { DEPARTMENTS_DATA } from '../../data/departmentsData';
import { useHospital } from '../../context/HospitalContext';
import DepartmentCard from '../../components/departments/DepartmentCard';
import SearchBar from '../../components/common/SearchBar';

export default function DepartmentsPage() {
  const { doctors } = useHospital();
  const [query, setQuery] = useState('');

  const filtered = DEPARTMENTS_DATA.filter((dept) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      dept.name.toLowerCase().includes(q) ||
      dept.description.toLowerCase().includes(q) ||
      dept.treatments.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-hero-gradient p-6 sm:p-8 border border-[#E5EEEC] shadow-card">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#078F86] shadow-sm">
              <Building2 className="h-3.5 w-3.5" /> 10 Specialized Clinical Centres
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-[#203247] sm:text-4xl">
              Departments & Clinical Treatments
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[#64748B]">
              Explore specialized care units, surgical treatments, and dedicated clinical teams
              across Vanshika Multispeciality Hospital.
            </p>
          </div>
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search department or treatment..."
            className="w-full md:w-80"
          />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((dept) => {
          const count = doctors.filter(
            (d) => d.departmentSlug === dept.slug || d.department === dept.name
          ).length;
          return <DepartmentCard key={dept.slug} department={dept} doctorCount={count} />;
        })}
      </div>
    </div>
  );
}
