import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHospital } from '../../context/HospitalContext';
import FormInput from '../../components/common/FormInput';

export default function RegisterPage() {
  const { registerDemoUser } = useAuth();
  const { addPatient } = useHospital();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectFrom = location.state?.from;

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      age: '',
      bloodGroup: '',
      gender: '',
      password: '',
    },
  });

  useEffect(() => {
    reset({
      name: '',
      email: '',
      phone: '',
      age: '',
      bloodGroup: '',
      gender: '',
      password: '',
    });
  }, [reset]);

  const onSubmit = (data) => {
    const res = registerDemoUser(data);
    if (!res.success) {
      toast.error(res.error);
      return;
    }
    if (res.newPatient) {
      addPatient({
        id: res.newPatient.patientId,
        name: res.newPatient.name,
        email: res.newPatient.email,
        phone: res.newPatient.phone,
        age: res.newPatient.age,
        gender: res.newPatient.gender,
        bloodGroup: res.newPatient.bloodGroup,
        allergies: 'None Reported',
        primaryDoctor: 'Dr. Siddharth Verma',
      });
    }
    toast.success(`Patient account created for ${res.user.name}!`);
    navigate(redirectFrom || '/dashboard/patient', { replace: true });
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="card-surface p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DDF5EF] px-3 py-1 text-xs font-bold text-[#078F86]">
          <UserPlus className="h-3.5 w-3.5" /> Patient Registration
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-[#203247]">
          Create Your Patient Account
        </h1>
        <p className="mt-1 text-xs text-[#64748B]">
          Register a patient profile to book appointments, donate blood, and view your dashboard.
          (Frontend demo storage only — do not enter sensitive real passwords.)
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" autoComplete="off">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormInput
              label="Full Name"
              required
              autoComplete="off"
              placeholder="Enter full name"
              error={errors.name?.message}
              {...register('name', { required: 'Full name is required' })}
            />
            <FormInput
              label="Email Address"
              type="email"
              required
              autoComplete="off"
              readOnly
              onFocus={(e) => e.currentTarget.removeAttribute('readonly')}
              placeholder="Enter email address"
              error={errors.email?.message}
              {...register('email', { required: 'Email is required' })}
            />
            <FormInput
              label="Phone Number"
              required
              placeholder="Enter phone number"
              error={errors.phone?.message}
              {...register('phone', { required: 'Phone is required' })}
            />
            <FormInput
              label="Age"
              type="number"
              required
              placeholder="Enter age"
              error={errors.age?.message}
              {...register('age', {
                required: 'Age is required',
                min: { value: 1, message: 'Invalid age' },
                max: { value: 120, message: 'Invalid age' },
              })}
            />
            <FormInput
              label="Blood Group"
              as="select"
              required
              error={errors.bloodGroup?.message}
              {...register('bloodGroup', { required: 'Please select a blood group' })}
            >
              <option value="">Select blood group</option>
              {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </FormInput>
            <FormInput
              label="Gender"
              as="select"
              required
              error={errors.gender?.message}
              {...register('gender', { required: 'Please select gender' })}
            >
              <option value="">Select gender</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </FormInput>
          </div>

          <div>
            <label htmlFor="reg-password" className="mb-1.5 block text-xs font-semibold text-[#203247]">
              Password <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                readOnly
                onFocus={(e) => e.currentTarget.removeAttribute('readonly')}
                placeholder="Minimum 6 characters"
                className={`input-field pr-10 ${errors.password ? 'border-rose-400' : ''}`}
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Use at least 6 characters' },
                })}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.password.message}</p>
            )}
          </div>

          <button type="submit" className="btn-teal w-full py-3 text-sm">
            Create Account & Continue
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-[#64748B]">
          Already have an account?{' '}
          <Link
            to="/login"
            state={{ from: redirectFrom }}
            className="font-bold text-[#078F86] hover:underline"
          >
            Sign In Here
          </Link>
        </p>
      </div>
    </div>
  );
}
