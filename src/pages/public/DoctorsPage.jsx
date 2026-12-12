import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Stethoscope } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { DEPARTMENTS_DATA } from '../../data/departmentsData';
import DoctorCard from '../../components/doctors/DoctorCard';
import SearchBar from '../../components/common/SearchBar';
import FilterDropdown from '../../components/common/FilterDropdown';
import EmptyState from '../../components/common/EmptyState';

export default function DoctorsPage() {
  const { doctors } = useHospital();
  const [searchParams] = useSearchParams();
  const initialDept = searchParams.get('dept') || 'all';

  const [query, setQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState(initialDept);
  const [availability, setAvailability] = useState('all');
  const [sortBy, setSortBy] = useState('rating-desc');

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return doctors
      .filter((doc) => {
        const matchesName =
          !q ||
          doc.name.toLowerCase().includes(q) ||
          doc.specialization.toLowerCase().includes(q) ||
          doc.qualification.toLowerCase().includes(q);
        const matchesDept =
          selectedDept === 'all' ||
          doc.department.toLowerCase() === selectedDept.toLowerCase() ||
          doc.departmentSlug === selectedDept.toLowerCase();
        const matchesAvail =
          availability === 'all' || doc.availability === availability;
        return matchesName && matchesDept && matchesAvail;
      })
      .sort((a, b) => {
        if (sortBy === 'rating-desc') return b.rating - a.rating;
        if (sortBy === 'exp-desc') return b.experienceYears - a.experienceYears;
        if (sortBy === 'fee-asc') return a.consultationFee - b.consultationFee;
        return 0;
      });
  }, [doctors, query, selectedDept, availability, sortBy]);

  const deptChips = ['all', ...DEPARTMENTS_DATA.slice(0, 6).map((d) => d.name)];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-hero-gradient p-6 sm:p-8 border border-[#E5EEEC] shadow-card">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#078F86] shadow-sm">
              <Stethoscope className="h-3.5 w-3.5" /> Verified Specialists (Demo Directory)
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-[#203247] sm:text-4xl">
              Find Expert Doctors & Specialists
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[#64748B]">
              Browse qualifications, consultation fees, availability, and sample patient reviews across
              all 10 hospital departments.
            </p>
          </div>
          <p className="text-xs font-semibold text-[#078F86]">
            Showing {filteredDoctors.length} of {doctors.length} specialists
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search doctor name, specialty, or degree..."
            className="lg:col-span-5"
          />
          <FilterDropdown
            value={selectedDept}
            onChange={setSelectedDept}
            allLabel="All Specializations"
            options={DEPARTMENTS_DATA.map((d) => ({ value: d.name, label: d.name }))}
            className="lg:col-span-3"
          />
          <FilterDropdown
            value={availability}
            onChange={setAvailability}
            allLabel="All Availability"
            options={['Available Today', 'Next Slot Tomorrow', 'By Appointment']}
            className="lg:col-span-2"
          />
          <FilterDropdown
            value={sortBy}
            onChange={setSortBy}
            allLabel={null}
            options={[
              { value: 'rating-desc', label: 'Sort: Highest Rated' },
              { value: 'exp-desc', label: 'Sort: Most Experienced' },
              { value: 'fee-asc', label: 'Sort: Lowest Fee' },
            ]}
            className="lg:col-span-2"
          />
        </div>

        {/* Quick Specialization Pills (like Mobile Reference UI) */}
        <div className="mt-4 flex flex-wrap gap-2">
          {deptChips.map((chip) => {
            const active = selectedDept.toLowerCase() === chip.toLowerCase();
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setSelectedDept(chip)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#19B5A9] text-white shadow-sm'
                    : 'bg-white/80 text-[#203247] border border-[#E5EEEC] hover:bg-[#DDF5EF]'
                }`}
              >
                {chip === 'all' ? 'All Specialists' : chip}
              </button>
            );
          })}
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="mt-8">
        {filteredDoctors.length === 0 ? (
          <EmptyState
            title="No doctors match your filters"
            description="Try clearing your search query or switching department/availability filters."
            action={
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedDept('all');
                  setAvailability('all');
                }}
                className="btn-teal text-xs"
              >
                Reset All Filters
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredDoctors.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
