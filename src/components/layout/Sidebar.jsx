import { Link } from 'react-router-dom';
import { Globe, LogOut, RotateCcw, X } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';

export default function Sidebar({
  navItems = [],
  activeTab,
  onSelectTab,
  user,
  onLogout,
  onResetDemo,
  mobileOpen,
  onCloseMobile,
}) {
  const content = (
    <div className="flex h-full flex-col justify-between bg-white p-4">
      <div>
        <div className="flex items-center justify-between border-b border-[#E5EEEC] pb-4">
          <BrandLogo compact />
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="rounded-full p-1.5 text-[#64748B] hover:bg-[#DDF5EF] lg:hidden"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* User Badge */}
        {user && (
          <div className="mt-4 rounded-2xl bg-gradient-to-br from-[#DDF5EF] to-[#FFF0E9] p-3.5 border border-[#E5EEEC]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#19B5A9] text-sm font-extrabold text-white">
                {user.avatarInitials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#203247]">{user.name}</p>
                <span className="inline-block rounded-full bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#078F86]">
                  {user.roleLabel || user.role}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Links */}
        <nav className="mt-5 space-y-1" aria-label="Dashboard navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                  isActive
                    ? 'bg-gradient-to-r from-[#19B5A9] to-[#078F86] text-white shadow-sm'
                    : 'text-[#64748B] hover:bg-[#DDF5EF]/60 hover:text-[#203247]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {Icon && <Icon className="h-4 w-4" />}
                  {item.label}
                </span>
                {item.badge !== undefined && item.badge !== null && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-[#FFF0E9] text-[#C85A3F]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-[#E5EEEC] pt-4">
        <Link
          to="/"
          className="flex w-full items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-[#203247] transition hover:bg-[#DDF5EF]/60"
        >
          <Globe className="h-4 w-4 text-[#19B5A9]" />
          Back to Public Site
        </Link>
        {onResetDemo && (
          <button
            type="button"
            onClick={onResetDemo}
            className="flex w-full items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-[#64748B] transition hover:bg-[#FFF0E9] hover:text-[#C85A3F]"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Demo Data
          </button>
        )}
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[#E5EEEC] bg-white lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{content}</div>
      </aside>

      {/* Mobile Slide-over Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-[#203247]/40 backdrop-blur-sm" onClick={onCloseMobile} />
          <div className="relative z-10 h-full w-72 max-w-[85vw] overflow-y-auto bg-white shadow-2xl">
            {content}
          </div>
        </div>
      )}
    </>
  );
}
