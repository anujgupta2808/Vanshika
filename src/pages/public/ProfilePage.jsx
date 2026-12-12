import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import {
  Droplets,
  LayoutDashboard,
  LogIn,
  LogOut,
  Mail,
  Phone,
  Save,
  User,
  UserPlus,
} from 'lucide-react';
import { ROLE_HOME_ROUTES, useAuth } from '../../context/AuthContext';
import FormInput from '../../components/common/FormInput';

export default function ProfilePage() {
  const { user, isAuthenticated, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [formState, setFormState] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    bloodGroup: user?.bloodGroup || 'O+',
    age: user?.age || '',
    address: user?.address || '',
  });

  useEffect(() => {
    if (user) {
      setFormState({
        name: user.name || '',
        phone: user.phone || '',
        bloodGroup: user.bloodGroup || 'O+',
        age: user.age || '',
        address: user.address || '',
      });
    }
  }, [user]);

  if (!isAuthenticated || !user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
        <div className="card-surface p-6 sm:p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#DDF5EF] text-[#078F86]">
            <User className="h-8 w-8" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-[#203247]">Your Profile</h1>
          <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
            Sign in or create an account to view your profile details, appointments, blood
            donations, and medical records.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link to="/login" state={{ from: '/profile' }} className="btn-teal text-xs">
              <LogIn className="h-4 w-4" /> Sign In
            </Link>
            <Link to="/register" state={{ from: '/profile' }} className="btn-outline-mint text-xs">
              <UserPlus className="h-4 w-4" /> Create Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const dashboardPath = ROLE_HOME_ROUTES[user.role] || '/';

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(formState);
    toast.success('Profile updated!');
  };

  const handleSignOut = () => {
    logout();
    toast.success('Signed out.');
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-mint-card p-6 sm:p-8 border border-[#BDEBE5] shadow-card">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-[#19B5A9] to-[#078F86] text-xl font-extrabold text-white shadow-glow">
              {user.avatarInitials}
            </div>
            <div>
              <span className="inline-block rounded-full bg-white px-3 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#078F86]">
                {user.roleLabel || user.role}
              </span>
              <h1 className="mt-1 text-2xl font-extrabold text-[#203247]">{user.name}</h1>
              <p className="text-xs text-[#64748B]">
                {user.patientId ? `Patient ID: ${user.patientId}` : user.department || 'Hospital Portal'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link to={dashboardPath} className="btn-teal text-xs">
              <LayoutDashboard className="h-4 w-4" /> Open Dashboard
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="btn-outline-mint text-xs text-rose-600 hover:border-rose-200 hover:bg-rose-50"
            >
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs">
          <div className="flex items-center gap-2.5 rounded-2xl bg-white/85 px-4 py-3 border border-[#E5EEEC]">
            <Mail className="h-4 w-4 text-[#19B5A9] shrink-0" />
            <span className="truncate font-medium text-[#203247]">{user.email}</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-2xl bg-white/85 px-4 py-3 border border-[#E5EEEC]">
            <Phone className="h-4 w-4 text-[#19B5A9] shrink-0" />
            <span className="font-medium text-[#203247]">{user.phone}</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-2xl bg-white/85 px-4 py-3 border border-[#E5EEEC]">
            <Droplets className="h-4 w-4 text-[#F58A71] shrink-0" />
            <span className="font-bold text-[#203247]">Blood Group: {user.bloodGroup || '—'}</span>
          </div>
        </div>
      </div>

      {/* Edit Profile Form */}
      <form onSubmit={handleSave} className="mt-6 card-surface p-6 sm:p-8 space-y-4">
        <h2 className="text-lg font-extrabold text-[#203247]">Profile Details</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormInput
            label="Full Name"
            value={formState.name}
            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
          />
          <FormInput
            label="Phone Number"
            value={formState.phone}
            onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
          />
          <FormInput
            label="Blood Group"
            as="select"
            value={formState.bloodGroup}
            onChange={(e) => setFormState({ ...formState, bloodGroup: e.target.value })}
          >
            {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
              <option key={bg} value={bg}>
                {bg}
              </option>
            ))}
          </FormInput>
          <FormInput
            label="Age"
            type="number"
            value={formState.age}
            onChange={(e) => setFormState({ ...formState, age: e.target.value })}
          />
        </div>
        <FormInput
          label="Address"
          value={formState.address}
          onChange={(e) => setFormState({ ...formState, address: e.target.value })}
        />
        <button type="submit" className="btn-teal text-xs">
          <Save className="h-4 w-4" /> Save Profile
        </button>
      </form>
    </div>
  );
}
