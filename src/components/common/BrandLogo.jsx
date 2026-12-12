import { Link } from 'react-router-dom';

export default function BrandLogo({ to = '/', compact = false }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center shrink-0 group focus:outline-none"
      aria-label="Vanshika Multispeciality Hospital Home"
    >
      <img
        src="/images/vanshika-logo.png"
        alt="Vanshika Multispeciality Hospital"
        className={`w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] ${
          compact ? 'h-9 sm:h-10' : 'h-10 sm:h-12'
        }`}
      />
    </Link>
  );
}
