import { ChevronDown } from 'lucide-react';

export default function FilterDropdown({
  label,
  value,
  onChange,
  options = [],
  allLabel = 'All',
  className = '',
}) {
  return (
    <div className={`relative ${className}`}>
      {label && (
        <label className="mb-1 block text-xs font-semibold text-[#64748B]">{label}</label>
      )}
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="input-field appearance-none rounded-full pr-9 text-sm font-medium text-[#203247] cursor-pointer"
        >
          {allLabel !== null && <option value="all">{allLabel}</option>}
          {options.map((opt) => {
            const val = typeof opt === 'string' ? opt : opt.value;
            const text = typeof opt === 'string' ? opt : opt.label;
            return (
              <option key={val} value={val}>
                {text}
              </option>
            );
          })}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
      </div>
    </div>
  );
}
