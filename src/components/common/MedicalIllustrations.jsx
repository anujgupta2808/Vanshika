export function BloodBagIllustration({ className = 'w-28 h-28' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
      <rect x="34" y="18" width="52" height="72" rx="14" fill="#FFE0D3" stroke="#F58A71" strokeWidth="2.5" />
      <rect x="40" y="38" width="40" height="46" rx="9" fill="#EF5350" />
      <path d="M40 44C48 40 56 48 64 44C72 40 76 44 80 43V76C80 80.4 76.4 84 72 84H48C43.6 84 40 80.4 40 76V44Z" fill="#E53935" />
      <rect x="52" y="10" width="16" height="10" rx="4" fill="#CBD5E1" />
      <path d="M60 90V108C60 112 66 114 72 114" stroke="#E53935" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M60 52V68M52 60H68" stroke="white" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="96" cy="30" r="5" fill="#F58A71" fillOpacity="0.4" />
      <circle cx="24" cy="72" r="4" fill="#F58A71" fillOpacity="0.4" />
    </svg>
  );
}

export function OrganHeartIllustration({ className = 'w-28 h-28' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
      <circle cx="60" cy="54" r="36" fill="#DDF5EF" />
      <path
        d="M60 80C60 80 34 64.5 34 45.5C34 37.2 40.5 31 48.5 31C53.6 31 58.1 33.7 60 37.5C61.9 33.7 66.4 31 71.5 31C79.5 31 86 37.2 86 45.5C86 64.5 60 80 60 80Z"
        fill="#F58A71"
      />
      <path
        d="M42 54H50L54 45L60 63L65 50L69 54H78"
        stroke="white"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28 76C34 86 44 92 56 94M92 76C86 86 76 92 64 94"
        stroke="#19B5A9"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PharmacyBottlesIllustration({ className = 'w-28 h-24' }) {
  return (
    <svg viewBox="0 0 130 100" className={className} fill="none" aria-hidden="true">
      <rect x="20" y="34" width="36" height="52" rx="8" fill="#19B5A9" />
      <rect x="26" y="24" width="24" height="10" rx="3" fill="#078F86" />
      <rect x="24" y="48" width="28" height="22" rx="4" fill="white" />
      <path d="M38 54V64M33 59H43" stroke="#19B5A9" strokeWidth="2.5" strokeLinecap="round" />

      <rect x="62" y="22" width="44" height="64" rx="10" fill="#FFE0D3" stroke="#F58A71" strokeWidth="2" />
      <rect x="70" y="12" width="28" height="10" rx="3" fill="#F58A71" />
      <rect x="68" y="38" width="32" height="30" rx="5" fill="white" />
      <rect x="73" y="45" width="22" height="4" rx="2" fill="#19B5A9" />
      <rect x="73" y="53" width="16" height="4" rx="2" fill="#BDEBE5" />

      <ellipse cx="108" cy="82" rx="11" ry="6" transform="rotate(-25 108 82)" fill="#19B5A9" />
    </svg>
  );
}

export function AppointmentCalendarIllustration({ className = 'w-24 h-24' }) {
  return (
    <svg viewBox="0 0 110 110" className={className} fill="none" aria-hidden="true">
      <rect x="16" y="22" width="66" height="64" rx="14" fill="white" stroke="#BDEBE5" strokeWidth="2.5" />
      <path d="M16 36C16 28.3 22.3 22 30 22H68C75.7 22 82 28.3 82 36V42H16V36Z" fill="#19B5A9" />
      <rect x="30" y="14" width="6" height="14" rx="3" fill="#078F86" />
      <rect x="62" y="14" width="6" height="14" rx="3" fill="#078F86" />
      <rect x="26" y="50" width="10" height="8" rx="2" fill="#DDF5EF" />
      <rect x="42" y="50" width="10" height="8" rx="2" fill="#19B5A9" />
      <rect x="58" y="50" width="10" height="8" rx="2" fill="#DDF5EF" />
      <rect x="26" y="64" width="10" height="8" rx="2" fill="#DDF5EF" />
      <rect x="42" y="64" width="10" height="8" rx="2" fill="#DDF5EF" />
      <circle cx="80" cy="76" r="18" fill="#FFF0E9" stroke="#F58A71" strokeWidth="2.5" />
      <path d="M80 67V76L86 80" stroke="#F58A71" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
