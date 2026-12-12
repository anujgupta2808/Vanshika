import { ShieldCheck, User, Stethoscope, ClipboardList, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ROLE_META = {
  admin: {
    icon: ShieldCheck,
    badge: 'bg-[#203247] text-white',
    tint: 'hover:border-[#203247]/40 hover:bg-[#F1F5F9]',
    title: 'Admin',
  },
  patient: {
    icon: User,
    badge: 'bg-[#19B5A9] text-white',
    tint: 'hover:border-[#19B5A9]/50 hover:bg-[#DDF5EF]/60',
    title: 'Patient',
  },
  doctor: {
    icon: Stethoscope,
    badge: 'bg-[#078F86] text-white',
    tint: 'hover:border-[#078F86]/50 hover:bg-[#DDF5EF]/50',
    title: 'Doctor',
  },
  receptionist: {
    icon: ClipboardList,
    badge: 'bg-[#F58A71] text-white',
    tint: 'hover:border-[#F58A71]/50 hover:bg-[#FFF0E9]/80',
    title: 'Receptionist',
  },
};

export default function DemoLoginPanel({ onSelectCredentials, onInstantLogin }) {
  const { demoAccounts } = useAuth();

  return (
    <div className="rounded-3xl border border-[#BDEBE5] bg-gradient-to-br from-[#F4FBF9] to-[#FFF7F3] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#DDF5EF] px-2.5 py-0.5 text-[11px] font-bold text-[#078F86]">
            Frontend Demo Accounts
          </span>
          <h3 className="mt-1.5 text-sm font-bold text-[#203247]">
            Quick Demo Role Access
          </h3>
        </div>
        <p className="text-[11px] text-[#64748B]">
          Click Fill to populate form or Instant Login to enter dashboard
        </p>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {demoAccounts.map((acc) => {
          const meta = ROLE_META[acc.role] || ROLE_META.patient;
          const Icon = meta.icon;
          return (
            <div
              key={acc.id}
              className={`rounded-2xl border border-[#E5EEEC] bg-white p-3.5 transition ${meta.tint}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${meta.badge}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#203247]">{meta.title} Account</p>
                    <p className="text-[11px] text-[#64748B]">{acc.name}</p>
                  </div>
                </div>
              </div>
              <div className="mt-2.5 rounded-xl bg-[#F8FCFB] px-2.5 py-1.5 text-[11px] text-[#64748B] font-mono">
                <p className="truncate">Email: {acc.email}</p>
                <p>Pass: {acc.password}</p>
              </div>
              <div className="mt-2.5 flex items-center gap-2">
                {onSelectCredentials && (
                  <button
                    type="button"
                    onClick={() => onSelectCredentials(acc)}
                    className="flex-1 rounded-full border border-[#E5EEEC] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#203247] transition hover:border-[#19B5A9] hover:bg-[#DDF5EF]/40"
                  >
                    Auto-Fill
                  </button>
                )}
                {onInstantLogin && (
                  <button
                    type="button"
                    onClick={() => onInstantLogin(acc.role)}
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-[#19B5A9] px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#078F86]"
                  >
                    Login <ArrowRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-[11px] leading-relaxed text-[#64748B]">
        Note: Authentication uses browser LocalStorage strictly for frontend UI demonstration and is not intended as production security.
      </p>
    </div>
  );
}
