import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="rounded-full bg-[#DDF5EF] px-4 py-1.5 text-xs font-extrabold text-[#078F86]">
        404 • Page Not Found
      </div>
      <h1 className="mt-4 text-3xl font-extrabold text-[#203247]">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-2 text-sm text-[#64748B]">
        The requested hospital page or portal route does not exist. Return to the main hospital
        homepage to continue.
      </p>
      <Link to="/" className="btn-teal mt-6 text-xs">
        <Home className="h-4 w-4" /> Return Home
      </Link>
    </div>
  );
}
