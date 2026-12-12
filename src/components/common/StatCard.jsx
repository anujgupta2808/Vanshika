export default function StatCard({
  icon: Icon,
  label,
  value,
  subtext,
  accent = 'mint',
  className = '',
}) {
  const accentStyles = {
    mint: 'bg-[#DDF5EF] text-[#078F86]',
    peach: 'bg-[#FFF0E9] text-[#E66C52]',
    navy: 'bg-[#E2E8F0] text-[#203247]',
    teal: 'bg-gradient-to-br from-[#19B5A9] to-[#078F86] text-white',
  };

  return (
    <div
      className={`glass-panel rounded-2xl p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glass ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#64748B] truncate">{label}</p>
          <p className="mt-1 text-2xl font-extrabold tracking-tight text-[#203247]">{value}</p>
          {subtext && <p className="mt-1 text-[11px] font-medium text-[#64748B]">{subtext}</p>}
        </div>
        {Icon && (
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
              accentStyles[accent] || accentStyles.mint
            }`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  );
}
