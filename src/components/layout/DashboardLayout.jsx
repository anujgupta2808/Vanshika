import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { toast } from 'sonner';
import Sidebar from './Sidebar';
import Notification from '../common/Notification';
import { useAuth } from '../../context/AuthContext';
import { useHospital } from '../../context/HospitalContext';

export default function DashboardLayout({
  title,
  subtitle,
  navItems,
  activeTab,
  onSelectTab,
  headerActions = null,
  children,
}) {
  const { user, logout } = useAuth();
  const { resetDemoData } = useHospital();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Signed out of demo session.');
    navigate('/login');
  };

  const handleReset = () => {
    resetDemoData();
    toast.success('All demo hospital records restored to initial defaults.');
  };

  return (
    <div className="flex min-h-screen bg-[#F7FBFA]">
      <Sidebar
        navItems={navItems}
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        user={user}
        onLogout={handleLogout}
        onResetDemo={handleReset}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#E5EEEC] bg-white/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open dashboard menu"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5EEEC] bg-white text-[#203247] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-extrabold text-[#203247] sm:text-xl">{title}</h1>
              {subtitle && <p className="truncate text-xs text-[#64748B]">{subtitle}</p>}
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {headerActions}
            <Notification roleFilter={user?.role} />
            <div className="hidden items-center gap-2 rounded-full border border-[#E5EEEC] bg-[#F7FBFA] py-1 pl-1 pr-3 sm:flex">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#19B5A9] text-[11px] font-bold text-white">
                {user?.avatarInitials}
              </span>
              <span className="text-xs font-semibold text-[#203247]">{user?.name}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
