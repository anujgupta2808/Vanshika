import { useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';

export default function Notification({ roleFilter = null }) {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useHospital();
  const [open, setOpen] = useState(false);

  const visible = roleFilter
    ? notifications.filter((n) => n.targetRole === roleFilter)
    : notifications;
  const unreadCount = visible.filter((n) => !n.read).length;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Notifications"
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#E5EEEC] bg-white text-[#203247] transition hover:border-[#19B5A9] hover:bg-[#DDF5EF]/60"
      >
        <Bell className="h-4.5 w-4.5" />
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#F58A71] px-1 text-[10px] font-bold text-white shadow">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-40 mt-2 w-80 max-w-[90vw] rounded-2xl border border-[#E5EEEC] bg-white p-3 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5EEEC] pb-2.5">
              <span className="text-sm font-bold text-[#203247]">Notifications</span>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={() => markAllNotificationsRead(roleFilter)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#078F86] hover:underline"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  Mark all read
                </button>
              )}
            </div>
            <div className="mt-2 max-h-72 space-y-2 overflow-y-auto pr-1">
              {visible.length === 0 ? (
                <p className="py-6 text-center text-xs text-[#64748B]">No notifications right now.</p>
              ) : (
                visible.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => markNotificationRead(item.id)}
                    className={`w-full rounded-xl p-2.5 text-left transition ${
                      item.read ? 'bg-[#F8FCFB] opacity-75' : 'bg-[#DDF5EF]/50 border border-[#BDEBE5]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#203247]">{item.title}</span>
                      <span className="text-[10px] text-[#64748B]">{item.time}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{item.message}</p>
                  </button>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
