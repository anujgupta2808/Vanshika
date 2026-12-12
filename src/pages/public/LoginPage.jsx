import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Eye, EyeOff, Info, KeyRound, LogIn } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/common/FormInput';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectFrom = location.state?.from;
  const redirectMessage = location.state?.message;

  const [showPassword, setShowPassword] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  useEffect(() => {
    reset({ email: '', password: '', rememberMe: false });
  }, [reset]);

  const onSubmit = (data) => {
    const res = login(data);
    if (!res.success) {
      toast.error(res.error);
      return;
    }
    toast.success(`Welcome back, ${res.user.name} (${res.user.roleLabel})!`);
    navigate(redirectFrom || res.redirectTo, { replace: true });
  };

  return (
    <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
      <div className="card-surface p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DDF5EF] px-3 py-1 text-xs font-bold text-[#078F86]">
          <KeyRound className="h-3.5 w-3.5" /> Portal Sign In
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-[#203247]">
          Welcome to Vanshika HMS
        </h1>
        <p className="mt-1 text-xs text-[#64748B]">
          Sign in with your account credentials to book appointments, donate blood, or access your
          dashboard.
        </p>

        {redirectMessage && (
          <div className="mt-4 flex items-start gap-2 rounded-2xl border border-[#FFE0D3] bg-[#FFF7F3] px-3.5 py-2.5 text-xs text-[#C85A3F]">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <span className="font-semibold">{redirectMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" autoComplete="off">
          <FormInput
            label="Email Address"
            type="email"
            required
            autoComplete="off"
            readOnly
            onFocus={(e) => e.currentTarget.removeAttribute('readonly')}
            placeholder="Enter your email address"
            error={errors.email?.message}
            {...register('email', { required: 'Email address is required' })}
          />

          <div>
            <label htmlFor="login-password" className="mb-1.5 block text-xs font-semibold text-[#203247]">
              Password <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                readOnly
                onFocus={(e) => e.currentTarget.removeAttribute('readonly')}
                placeholder="Enter your password"
                className={`input-field pr-10 ${errors.password ? 'border-rose-400' : ''}`}
                {...register('password', { required: 'Password is required' })}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#203247]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.password.message}</p>
            )}
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="inline-flex items-center gap-2 text-[#64748B] cursor-pointer">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-[#BDEBE5] text-[#19B5A9] focus:ring-[#19B5A9]"
                {...register('rememberMe')}
              />
              <span>Remember me</span>
            </label>
            <button
              type="button"
              onClick={() => setForgotOpen(true)}
              className="font-semibold text-[#078F86] hover:underline"
            >
              Forgot password?
            </button>
          </div>

          <button type="submit" className="btn-teal w-full py-3 text-sm">
            <LogIn className="h-4 w-4" /> Sign In
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-[#64748B]">
          New patient?{' '}
          <Link
            to="/register"
            state={{ from: redirectFrom, message: redirectMessage }}
            className="font-bold text-[#078F86] hover:underline"
          >
            Create Patient Account
          </Link>
        </p>
      </div>

      {/* Forgot Password Modal */}
      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Password Reset"
        subtitle="Frontend Demonstration"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs leading-relaxed text-[#64748B]">
            Enter your registered email address to request a password reset notification.
          </p>
          <FormInput
            label="Registered Email"
            type="email"
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
            placeholder="Enter your email address"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setForgotOpen(false)} className="btn-outline-mint text-xs">
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                if (!resetEmail.trim()) {
                  toast.error('Please enter your email address.');
                  return;
                }
                toast.success('Password reset instructions sent (Demo).');
                setResetEmail('');
                setForgotOpen(false);
              }}
              className="btn-teal text-xs"
            >
              Send Reset Link
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
