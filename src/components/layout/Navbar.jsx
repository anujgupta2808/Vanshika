import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  LogOut,
  LayoutDashboard,
  Home,
  Stethoscope,
  CalendarPlus,
  Pill,
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import Modal from '../common/Modal';
import SearchBar from '../common/SearchBar';
import { ROLE_HOME_ROUTES, useAuth } from '../../context/AuthContext';
import { useHospitalData } from '../../hooks/useHospitalData';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { doctors, medicines, metrics } = useHospitalData();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');

  const dashboardPath = user ? ROLE_HOME_ROUTES[user.role] || '/' : '/login';

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-full text-sm font-semibold transition-all ${
      isActive
        ? 'bg-[#19B5A9] text-white shadow-sm'
        : 'text-[#203247] hover:bg-[#DDF5EF]/70 hover:text-[#078F86]'
    }`;

  const matchedDoctors = globalQuery.trim()
    ? doctors
        .filter(
          (d) =>
            d.name.toLowerCase().includes(globalQuery.toLowerCase()) ||
            d.specialization.toLowerCase().includes(globalQuery.toLowerCase())
        )
        .slice(0, 4)
    : [];

  const matchedMedicines = globalQuery.trim()
    ? medicines
        .filter((m) => m.name.toLowerCase().includes(globalQuery.toLowerCase()))
        .slice(0, 3)
    : [];

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E5EEEC]/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            {/* Doctors Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('doctors')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => navigate('/doctors')}
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold text-[#203247] transition hover:bg-[#DDF5EF]/70 hover:text-[#078F86]"
              >
                Doctors <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {openDropdown === 'doctors' && (
                <div className="absolute left-0 top-full w-56 pt-1.5">
                  <div className="rounded-2xl border border-[#E5EEEC] bg-white p-2 shadow-xl">
                    <Link
                      to="/doctors"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-xl px-3 py-2 text-xs font-semibold text-[#203247] hover:bg-[#DDF5EF]"
                    >
                      All Specialists
                    </Link>
                    <Link
                      to="/doctors?dept=Cardiology"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-xl px-3 py-2 text-xs font-medium text-[#64748B] hover:bg-[#DDF5EF] hover:text-[#203247]"
                    >
                      Cardiology Specialists
                    </Link>
                    <Link
                      to="/doctors?dept=Neurology"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-xl px-3 py-2 text-xs font-medium text-[#64748B] hover:bg-[#DDF5EF] hover:text-[#203247]"
                    >
                      Neurology Specialists
                    </Link>
                    <Link
                      to="/doctors?dept=Pediatrics"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-xl px-3 py-2 text-xs font-medium text-[#64748B] hover:bg-[#DDF5EF] hover:text-[#203247]"
                    >
                      Pediatrics & Child Care
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('services')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => navigate('/departments')}
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold text-[#203247] transition hover:bg-[#DDF5EF]/70 hover:text-[#078F86]"
              >
                Services <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {openDropdown === 'services' && (
                <div className="absolute left-0 top-full w-56 pt-1.5">
                  <div className="rounded-2xl border border-[#E5EEEC] bg-white p-2 shadow-xl">
                    <Link
                      to="/departments"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-xl px-3 py-2 text-xs font-semibold text-[#203247] hover:bg-[#DDF5EF]"
                    >
                      All 10 Departments
                    </Link>
                    <Link
                      to="/departments/cardiology"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-xl px-3 py-2 text-xs font-medium text-[#64748B] hover:bg-[#DDF5EF] hover:text-[#203247]"
                    >
                      Heart & Vascular Center
                    </Link>
                    <Link
                      to="/departments/orthopedics"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-xl px-3 py-2 text-xs font-medium text-[#64748B] hover:bg-[#DDF5EF] hover:text-[#203247]"
                    >
                      Orthopedics & Joint Care
                    </Link>
                    <Link
                      to="/departments/general-surgery"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-xl px-3 py-2 text-xs font-medium text-[#64748B] hover:bg-[#DDF5EF] hover:text-[#203247]"
                    >
                      Surgical Suites & OT
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Donations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('donations')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => navigate('/blood-bank')}
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold text-[#203247] transition hover:bg-[#DDF5EF]/70 hover:text-[#078F86]"
              >
                Donations <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {openDropdown === 'donations' && (
                <div className="absolute left-0 top-full w-52 pt-1.5">
                  <div className="rounded-2xl border border-[#E5EEEC] bg-white p-2 shadow-xl">
                    <Link
                      to="/blood-bank"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-xl px-3 py-2 text-xs font-semibold text-[#203247] hover:bg-[#FFF0E9]"
                    >
                      Blood Bank & Requests
                    </Link>
                    <Link
                      to="/organ-donation"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-xl px-3 py-2 text-xs font-semibold text-[#203247] hover:bg-[#DDF5EF]"
                    >
                      Organ Donation Registry
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/pharmacy" className={navLinkClass}>
              Pharmacy
            </NavLink>
            <NavLink to="/appointments" className={navLinkClass}>
              Appointments
            </NavLink>
            <NavLink to="/payments" className={navLinkClass}>
              Payments
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search hospital services"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5EEEC] bg-white text-[#203247] transition hover:border-[#19B5A9] hover:bg-[#DDF5EF]/60"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              to="/pharmacy?cart=open"
              aria-label="Pharmacy shopping cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#E5EEEC] bg-white text-[#203247] transition hover:border-[#19B5A9] hover:bg-[#DDF5EF]/60"
            >
              <ShoppingBag className="h-4 w-4" />
              {metrics.cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#F58A71] px-1 text-[10px] font-bold text-white shadow">
                  {metrics.cartCount}
                </span>
              )}
            </Link>

            {isAuthenticated && user ? (
              <div className="hidden items-center gap-2 sm:flex">
                <Link
                  to={dashboardPath}
                  className="btn-teal px-4 py-2 text-xs"
                  title={`Open ${user.role} dashboard`}
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span className="max-w-[110px] truncate">{user.name.split(' ')[0]}</span>
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] uppercase">
                    {user.role}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Logout"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5EEEC] bg-white text-[#64748B] transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="hidden sm:inline-flex btn-teal px-4 py-2.5 text-xs">
                <User className="h-3.5 w-3.5" />
                Login / Register
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5EEEC] bg-white text-[#203247] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#E5EEEC] bg-white px-4 py-4 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/doctors', label: 'Find Doctors' },
                { to: '/departments', label: 'Departments' },
                { to: '/appointments', label: 'Book Appointment' },
                { to: '/blood-bank', label: 'Blood Bank' },
                { to: '/organ-donation', label: 'Organ Donation' },
                { to: '/pharmacy', label: 'Online Pharmacy' },
                { to: '/payments', label: 'Payments' },
                { to: '/contact', label: 'Contact & Help' },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-3.5 py-2.5 text-xs font-semibold transition ${
                      isActive
                        ? 'bg-[#19B5A9] text-white'
                        : 'bg-[#F7FBFA] text-[#203247] hover:bg-[#DDF5EF]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="mt-4 border-t border-[#E5EEEC] pt-3">
              {isAuthenticated && user ? (
                <div className="flex items-center justify-between gap-2">
                  <Link
                    to={dashboardPath}
                    onClick={() => setMobileOpen(false)}
                    className="btn-teal flex-1 py-2.5 text-xs"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    {user.name} ({user.role})
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn-outline-mint py-2.5 text-xs text-rose-600"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn-teal w-full py-2.5 text-xs"
                >
                  <User className="h-4 w-4" />
                  Login / Register
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Bottom App Navigation Bar (inspired by Mobile Reference UI) */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-[#E5EEEC] bg-white/95 px-2 py-2 backdrop-blur-md md:hidden"
      >
        <Link to="/" className="flex flex-col items-center gap-0.5 text-[10px] font-semibold text-[#64748B] hover:text-[#078F86]">
          <Home className="h-5 w-5" />
          <span>Home</span>
        </Link>
        <Link to="/doctors" className="flex flex-col items-center gap-0.5 text-[10px] font-semibold text-[#64748B] hover:text-[#078F86]">
          <Stethoscope className="h-5 w-5" />
          <span>Doctors</span>
        </Link>
        <Link
          to="/appointments"
          className="-mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#19B5A9] to-[#078F86] text-white shadow-glow"
          aria-label="Quick Book Appointment"
        >
          <CalendarPlus className="h-5 w-5" />
        </Link>
        <Link to="/pharmacy" className="flex flex-col items-center gap-0.5 text-[10px] font-semibold text-[#64748B] hover:text-[#078F86]">
          <Pill className="h-5 w-5" />
          <span>Pharmacy</span>
        </Link>
        <Link
          to="/profile"
          className="flex flex-col items-center gap-0.5 text-[10px] font-semibold text-[#64748B] hover:text-[#078F86]"
        >
          <User className="h-5 w-5" />
          <span>Profile</span>
        </Link>
      </nav>

      {/* Quick Search Modal */}
      <Modal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="Search Vanshika Hospital"
        subtitle="Find specialists, medicines, or hospital services"
      >
        <SearchBar
          value={globalQuery}
          onChange={setGlobalQuery}
          placeholder="Try 'Cardiologist', 'Dr. Rajesh', 'ParaRelief'..."
        />

        <div className="mt-4 space-y-4">
          {!globalQuery.trim() ? (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {[
                { label: 'Cardiology', path: '/departments/cardiology' },
                { label: 'Book Appointment', path: '/appointments' },
                { label: 'Blood Bank', path: '/blood-bank' },
                { label: 'Organ Donation', path: '/organ-donation' },
                { label: 'Online Pharmacy', path: '/pharmacy' },
                { label: 'Demo Dashboards', path: '/login' },
              ].map((q) => (
                <button
                  key={q.path}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    navigate(q.path);
                  }}
                  className="rounded-xl border border-[#E5EEEC] bg-[#F7FBFA] px-3 py-2 text-xs font-semibold text-[#203247] hover:border-[#19B5A9] hover:bg-[#DDF5EF]"
                >
                  {q.label}
                </button>
              ))}
            </div>
          ) : (
            <>
              {matchedDoctors.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-bold uppercase text-[#64748B]">Doctors</p>
                  <div className="space-y-2">
                    {matchedDoctors.map((doc) => (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          navigate(`/doctors/${doc.id}`);
                        }}
                        className="flex w-full items-center justify-between rounded-xl border border-[#E5EEEC] p-2.5 text-left hover:bg-[#DDF5EF]/50"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#203247]">{doc.name}</p>
                          <p className="text-xs text-[#64748B]">{doc.specialization}</p>
                        </div>
                        <span className="text-xs font-semibold text-[#078F86]">View →</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedMedicines.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-bold uppercase text-[#64748B]">Pharmacy</p>
                  <div className="space-y-2">
                    {matchedMedicines.map((med) => (
                      <button
                        key={med.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          navigate('/pharmacy');
                        }}
                        className="flex w-full items-center justify-between rounded-xl border border-[#E5EEEC] p-2.5 text-left hover:bg-[#FFF0E9]/60"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#203247]">{med.name}</p>
                          <p className="text-xs text-[#64748B]">{med.category}</p>
                        </div>
                        <span className="text-xs font-semibold text-[#078F86]">Open Pharmacy →</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedDoctors.length === 0 && matchedMedicines.length === 0 && (
                <p className="py-6 text-center text-xs text-[#64748B]">
                  No direct matches for &ldquo;{globalQuery}&rdquo;. Try searching another term.
                </p>
              )}
            </>
          )}
        </div>
      </Modal>
    </>
  );
}
