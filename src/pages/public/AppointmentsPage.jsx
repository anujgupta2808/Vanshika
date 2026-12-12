import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import { DEPARTMENTS_DATA } from '../../data/departmentsData';
import { useHospital } from '../../context/HospitalContext';
import { useAuth } from '../../context/AuthContext';
import { assetUrl, formatCurrency, formatDate } from '../../utils/formatters';
import FormInput from '../../components/common/FormInput';
import AppointmentCard from '../../components/appointments/AppointmentCard';
import Modal from '../../components/common/Modal';
import ConfirmationDialog from '../../components/common/ConfirmationDialog';
import EmptyState from '../../components/common/EmptyState';

const STEPS = [
  'Department',
  'Doctor',
  'Date',
  'Time Slot',
  'Patient Info',
  'Review',
  'Confirmed',
];

export default function AppointmentsPage() {
  const {
    doctors,
    appointments,
    bookAppointment,
    cancelAppointment,
    updateAppointment,
    recordPayment,
  } = useHospital();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const preselectedDoc = doctors.find((d) => d.id === searchParams.get('doctor'));
  const preselectedDept =
    searchParams.get('dept') || preselectedDoc?.department || DEPARTMENTS_DATA[0].name;
  const preselectedDate = searchParams.get('date') || '2026-12-15';
  const preselectedSlot = searchParams.get('slot') || '';

  const [step, setStep] = useState(preselectedDoc ? 3 : 1);
  const [selectedDept, setSelectedDept] = useState(preselectedDept);
  const [selectedDoctorId, setSelectedDoctorId] = useState(preselectedDoc?.id || '');
  const [selectedDate, setSelectedDate] = useState(preselectedDate);
  const [selectedTime, setSelectedTime] = useState(preselectedSlot);
  const [patientDetails, setPatientDetails] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [rescheduleDate, setRescheduleDate] = useState('2026-12-20');
  const [rescheduleTime, setRescheduleTime] = useState('10:30 AM');
  const [cancelTarget, setCancelTarget] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      patientName: user?.name || '',
      patientPhone: user?.phone || '',
      patientEmail: user?.email || '',
      age: user?.age || 30,
      reason: '',
    },
  });

  const deptDoctors = useMemo(
    () =>
      doctors.filter(
        (d) => d.department.toLowerCase() === selectedDept.toLowerCase()
      ),
    [doctors, selectedDept]
  );

  const selectedDoctor = useMemo(
    () => doctors.find((d) => d.id === selectedDoctorId) || deptDoctors[0] || doctors[0],
    [doctors, selectedDoctorId, deptDoctors]
  );

  // Filter visible demo appointments for the current logged-in patient or recent bookings
  const visibleAppointments = useMemo(() => {
    if (user?.role === 'patient') {
      return appointments.filter(
        (a) =>
          a.patientId === user.patientId ||
          a.patientEmail?.toLowerCase() === user.email?.toLowerCase()
      );
    }
    return appointments.slice(0, 6);
  }, [appointments, user]);

  const upcomingDates = [
    '2026-12-14',
    '2026-12-15',
    '2026-12-16',
    '2026-12-17',
    '2026-12-18',
    '2026-12-19',
  ];

  const onPatientInfoSubmit = (data) => {
    setPatientDetails(data);
    setStep(6);
  };

  const handleConfirmBooking = () => {
    const created = bookAppointment({
      patientId: user?.patientId || 'PAT-GUEST',
      patientName: patientDetails.patientName,
      patientPhone: patientDetails.patientPhone,
      patientEmail: patientDetails.patientEmail,
      age: patientDetails.age,
      reason: patientDetails.reason || 'Outpatient Specialist Consultation',
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      department: selectedDoctor.department,
      date: selectedDate,
      time: selectedTime || selectedDoctor.timeSlots?.[0] || '10:30 AM',
      fee: selectedDoctor.consultationFee,
      status: 'Confirmed',
      paymentStatus: 'Unpaid',
    });
    setConfirmedBooking(created);
    setStep(7);
    toast.success(`Appointment ${created.id} confirmed!`);
  };

  const handlePayForAppointment = (apt) => {
    recordPayment({
      patientId: apt.patientId,
      patientName: apt.patientName,
      service: `${apt.department} Consultation (${apt.doctorName})`,
      category: 'Appointment',
      amount: apt.fee,
      method: 'UPI',
      status: 'Paid',
      appointmentId: apt.id,
    });
    if (confirmedBooking?.id === apt.id) {
      setConfirmedBooking({ ...apt, paymentStatus: 'Paid' });
    }
    toast.success(`Simulated payment of ${formatCurrency(apt.fee)} completed for ${apt.id}!`);
  };

  const startNewBooking = () => {
    setConfirmedBooking(null);
    setStep(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-hero-gradient p-6 sm:p-8 border border-[#E5EEEC] shadow-card">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#078F86] shadow-sm">
          <Calendar className="h-3.5 w-3.5" /> Online OPD Scheduling (Demo)
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-[#203247] sm:text-4xl">
          Book & Manage Appointments
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#64748B]">
          Select your department, specialist, date, and preferred time slot in 7 simple steps.
        </p>

        {/* Stepper */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
          {STEPS.map((label, idx) => {
            const stepNum = idx + 1;
            const active = step === stepNum;
            const done = step > stepNum;
            return (
              <div key={label} className="flex items-center gap-2 shrink-0">
                <div
                  className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'bg-[#19B5A9] text-white shadow-sm'
                      : done
                      ? 'bg-[#DDF5EF] text-[#078F86]'
                      : 'bg-white/80 text-[#64748B] border border-[#E5EEEC]'
                  }`}
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black/10 text-[10px]">
                    {done ? <Check className="h-3 w-3" /> : stepNum}
                  </span>
                  <span>{label}</span>
                </div>
                {idx < STEPS.length - 1 && (
                  <ChevronRight className="h-4 w-4 text-[#64748B]/50 shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Multi-Step Booking Card */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="card-surface p-6 sm:p-8 lg:col-span-8">
          {/* STEP 1: Select Department */}
          {step === 1 && (
            <div>
              <h2 className="text-lg font-extrabold text-[#203247]">
                Step 1: Select Medical Department
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Choose the clinical speciality for your consultation.
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {DEPARTMENTS_DATA.map((dept) => {
                  const isSelected = selectedDept === dept.name;
                  return (
                    <button
                      key={dept.slug}
                      type="button"
                      onClick={() => {
                        setSelectedDept(dept.name);
                        setSelectedDoctorId('');
                      }}
                      className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                        isSelected
                          ? 'border-[#19B5A9] bg-[#DDF5EF]/60 shadow-sm'
                          : 'border-[#E5EEEC] bg-white hover:border-[#BDEBE5]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold text-[#203247]">{dept.name}</p>
                        <p className="text-xs text-[#64748B]">{dept.tagline}</p>
                      </div>
                      {isSelected && <CheckCircle2 className="h-5 w-5 text-[#19B5A9] shrink-0" />}
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 flex justify-end">
                <button type="button" onClick={() => setStep(2)} className="btn-teal text-xs">
                  Continue to Doctor <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Select Doctor */}
          {step === 2 && (
            <div>
              <h2 className="text-lg font-extrabold text-[#203247]">
                Step 2: Choose Specialist in {selectedDept}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(deptDoctors.length > 0 ? deptDoctors : doctors).map((doc) => {
                  const isSelected = selectedDoctor?.id === doc.id;
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => setSelectedDoctorId(doc.id)}
                      className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition ${
                        isSelected
                          ? 'border-[#19B5A9] bg-[#DDF5EF]/60 shadow-sm'
                          : 'border-[#E5EEEC] bg-white hover:border-[#BDEBE5]'
                      }`}
                    >
                      <img
                        src={assetUrl(doc.image)}
                        alt={doc.name}
                        className="h-16 w-16 rounded-2xl object-cover object-top border border-[#E5EEEC]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#203247]">{doc.name}</p>
                        <p className="truncate text-xs text-[#64748B]">{doc.qualification}</p>
                        <p className="mt-1 text-xs font-bold text-[#078F86]">
                          {formatCurrency(doc.consultationFee)} • {doc.availability}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 flex justify-between">
                <button type="button" onClick={() => setStep(1)} className="btn-outline-mint text-xs">
                  <ChevronLeft className="h-4 w-4" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!selectedDoctorId && selectedDoctor) setSelectedDoctorId(selectedDoctor.id);
                    setStep(3);
                  }}
                  className="btn-teal text-xs"
                >
                  Select Date <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Select Date */}
          {step === 3 && (
            <div>
              <h2 className="text-lg font-extrabold text-[#203247]">
                Step 3: Select Appointment Date
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Pick a convenient upcoming date or enter a custom date.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {upcomingDates.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setSelectedDate(d)}
                    className={`rounded-2xl border p-3.5 text-center transition ${
                      selectedDate === d
                        ? 'border-[#19B5A9] bg-[#19B5A9] text-white shadow-sm'
                        : 'border-[#E5EEEC] bg-[#F8FCFB] text-[#203247] hover:border-[#19B5A9]'
                    }`}
                  >
                    <p className="text-xs font-bold">{formatDate(d)}</p>
                  </button>
                ))}
              </div>

              <div className="mt-4 max-w-xs">
                <FormInput
                  label="Or pick another date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>

              <div className="mt-6 flex justify-between">
                <button type="button" onClick={() => setStep(2)} className="btn-outline-mint text-xs">
                  <ChevronLeft className="h-4 w-4" /> Back
                </button>
                <button type="button" onClick={() => setStep(4)} className="btn-teal text-xs">
                  Select Time Slot <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Select Time Slot */}
          {step === 4 && (
            <div>
              <h2 className="text-lg font-extrabold text-[#203247]">
                Step 4: Choose Available Time Slot
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Available slots for {selectedDoctor?.name} on {formatDate(selectedDate)}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {(selectedDoctor?.timeSlots || ['09:30 AM', '11:00 AM', '02:30 PM', '04:30 PM']).map(
                  (slot) => {
                    const active = (selectedTime || selectedDoctor?.timeSlots?.[0]) === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`flex items-center justify-center gap-2 rounded-2xl border py-3 text-xs font-bold transition ${
                          active
                            ? 'border-[#19B5A9] bg-[#19B5A9] text-white shadow-sm'
                            : 'border-[#E5EEEC] bg-white text-[#203247] hover:border-[#19B5A9]'
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5" /> {slot}
                      </button>
                    );
                  }
                )}
              </div>

              <div className="mt-6 flex justify-between">
                <button type="button" onClick={() => setStep(3)} className="btn-outline-mint text-xs">
                  <ChevronLeft className="h-4 w-4" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!selectedTime) setSelectedTime(selectedDoctor?.timeSlots?.[0] || '10:00 AM');
                    setStep(5);
                  }}
                  className="btn-teal text-xs"
                >
                  Patient Information <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: Patient Information */}
          {step === 5 && (
            <form onSubmit={handleSubmit(onPatientInfoSubmit)} className="space-y-4">
              <h2 className="text-lg font-extrabold text-[#203247]">
                Step 5: Enter Patient Information
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormInput
                  label="Patient Full Name"
                  required
                  placeholder="e.g., Alex Johnson"
                  error={errors.patientName?.message}
                  {...register('patientName', { required: 'Patient name is required' })}
                />
                <FormInput
                  label="Phone Number"
                  required
                  placeholder="+91 98765 43210"
                  error={errors.patientPhone?.message}
                  {...register('patientPhone', {
                    required: 'Phone number is required',
                    minLength: { value: 8, message: 'Enter a valid phone number' },
                  })}
                />
                <FormInput
                  label="Email Address"
                  type="email"
                  required
                  placeholder="patient@example.com"
                  error={errors.patientEmail?.message}
                  {...register('patientEmail', { required: 'Email address is required' })}
                />
                <FormInput
                  label="Patient Age"
                  type="number"
                  required
                  error={errors.age?.message}
                  {...register('age', {
                    required: 'Age is required',
                    min: { value: 1, message: 'Minimum age 1' },
                    max: { value: 120, message: 'Enter valid age' },
                  })}
                />
              </div>

              <FormInput
                label="Symptoms / Reason for Visit"
                as="textarea"
                rows={3}
                placeholder="Briefly describe symptoms or follow-up reason..."
                {...register('reason')}
              />

              <div className="mt-6 flex justify-between">
                <button type="button" onClick={() => setStep(4)} className="btn-outline-mint text-xs">
                  <ChevronLeft className="h-4 w-4" /> Back
                </button>
                <button type="submit" className="btn-teal text-xs">
                  Review Booking <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 6: Review Booking */}
          {step === 6 && patientDetails && (
            <div>
              <h2 className="text-lg font-extrabold text-[#203247]">
                Step 6: Review Appointment Summary
              </h2>
              <div className="mt-5 space-y-3 rounded-2xl border border-[#BDEBE5] bg-[#F8FCFB] p-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Department</span>
                  <span className="font-bold text-[#203247]">{selectedDoctor.department}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Specialist</span>
                  <span className="font-bold text-[#203247]">{selectedDoctor.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Date & Time</span>
                  <span className="font-bold text-[#078F86]">
                    {formatDate(selectedDate)} at {selectedTime}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Patient Name</span>
                  <span className="font-bold text-[#203247]">
                    {patientDetails.patientName} ({patientDetails.age} yrs)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Contact</span>
                  <span className="font-medium text-[#203247]">{patientDetails.patientPhone}</span>
                </div>
                <div className="flex justify-between border-t border-[#E5EEEC] pt-3">
                  <span className="font-bold text-[#203247]">Consultation Fee</span>
                  <span className="text-lg font-extrabold text-[#078F86]">
                    {formatCurrency(selectedDoctor.consultationFee)}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex justify-between">
                <button type="button" onClick={() => setStep(5)} className="btn-outline-mint text-xs">
                  <ChevronLeft className="h-4 w-4" /> Edit Details
                </button>
                <button type="button" onClick={handleConfirmBooking} className="btn-teal text-sm">
                  <UserCheck className="h-4 w-4" /> Confirm Appointment
                </button>
              </div>
            </div>
          )}

          {/* STEP 7: Confirmation */}
          {step === 7 && confirmedBooking && (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DDF5EF] text-[#078F86]">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h2 className="mt-4 text-2xl font-extrabold text-[#203247]">
                Appointment Confirmed!
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Your demo appointment ID is{' '}
                <span className="font-extrabold text-[#078F86]">{confirmedBooking.id}</span>
              </p>

              <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[#E5EEEC] bg-[#F8FCFB] p-4 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Doctor:</span>
                  <span className="font-bold text-[#203247]">{confirmedBooking.doctorName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Schedule:</span>
                  <span className="font-bold text-[#203247]">
                    {formatDate(confirmedBooking.date)} • {confirmedBooking.time}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Payment Status:</span>
                  <span className="font-bold text-[#078F86]">{confirmedBooking.paymentStatus}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {confirmedBooking.paymentStatus !== 'Paid' && (
                  <button
                    type="button"
                    onClick={() => handlePayForAppointment(confirmedBooking)}
                    className="btn-teal text-xs"
                  >
                    <CreditCard className="h-4 w-4" /> Pay Demo Fee (
                    {formatCurrency(confirmedBooking.fee)})
                  </button>
                )}
                <button type="button" onClick={startNewBooking} className="btn-outline-mint text-xs">
                  Book Another Appointment
                </button>
                {user?.role === 'patient' && (
                  <button
                    type="button"
                    onClick={() => navigate('/dashboard/patient')}
                    className="btn-outline-mint text-xs"
                  >
                    Go to Patient Dashboard
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Live Summary Panel */}
        <div className="card-surface bg-mint-card h-fit p-6 lg:col-span-4">
          <h3 className="flex items-center gap-2 text-base font-extrabold text-[#203247]">
            <Stethoscope className="h-4.5 w-4.5 text-[#19B5A9]" /> Live Booking Summary
          </h3>
          <div className="mt-4 space-y-3 rounded-2xl bg-white/85 p-4 text-xs border border-[#E5EEEC]">
            <div>
              <p className="text-[#64748B]">Department</p>
              <p className="font-bold text-[#203247]">{selectedDept}</p>
            </div>
            <div>
              <p className="text-[#64748B]">Specialist</p>
              <p className="font-bold text-[#203247]">{selectedDoctor?.name || 'Select Doctor'}</p>
            </div>
            <div>
              <p className="text-[#64748B]">Preferred Date & Time</p>
              <p className="font-bold text-[#078F86]">
                {formatDate(selectedDate)} {selectedTime ? `• ${selectedTime}` : ''}
              </p>
            </div>
            <div>
              <p className="text-[#64748B]">Consultation Fee</p>
              <p className="text-base font-extrabold text-[#203247]">
                {selectedDoctor ? formatCurrency(selectedDoctor.consultationFee) : '—'}
              </p>
            </div>
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-[#64748B]">
            Demo appointments are stored in your browser LocalStorage so you can view, reschedule, or
            cancel them below anytime.
          </p>
        </div>
      </div>

      {/* View, Reschedule & Cancel Demo Appointments */}
      <div className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-[#203247]">
              {user?.role === 'patient' ? 'Your Demo Appointments' : 'Recent Demo Appointments'}
            </h2>
            <p className="text-xs text-[#64748B]">
              View status, complete simulated payments, reschedule slots, or cancel bookings.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleAppointments.length === 0 ? (
            <div className="md:col-span-2">
              <EmptyState
                title="No appointments booked yet"
                description="Use the booking steps above to schedule your first demo consultation."
              />
            </div>
          ) : (
            visibleAppointments.map((apt) => (
              <AppointmentCard
                key={apt.id}
                appointment={apt}
                onPayNow={handlePayForAppointment}
                onCancel={(target) => setCancelTarget(target)}
                onReschedule={(target) => {
                  setRescheduleTarget(target);
                  setRescheduleDate(target.date);
                  setRescheduleTime(target.time);
                }}
              />
            ))
          )}
        </div>
      </div>

      {/* Reschedule Modal */}
      <Modal
        isOpen={Boolean(rescheduleTarget)}
        onClose={() => setRescheduleTarget(null)}
        title="Reschedule Demo Appointment"
        subtitle={rescheduleTarget ? `${rescheduleTarget.id} • ${rescheduleTarget.doctorName}` : ''}
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <FormInput
            label="New Date"
            type="date"
            value={rescheduleDate}
            onChange={(e) => setRescheduleDate(e.target.value)}
          />
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#203247]">
              Select New Time Slot
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['09:30 AM', '10:30 AM', '12:00 PM', '03:00 PM', '04:30 PM', '06:00 PM'].map(
                (slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setRescheduleTime(slot)}
                    className={`rounded-xl border py-2 text-xs font-semibold ${
                      rescheduleTime === slot
                        ? 'border-[#19B5A9] bg-[#19B5A9] text-white'
                        : 'border-[#E5EEEC] text-[#203247]'
                    }`}
                  >
                    {slot}
                  </button>
                )
              )}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setRescheduleTarget(null)}
              className="btn-outline-mint text-xs"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                updateAppointment(rescheduleTarget.id, {
                  date: rescheduleDate,
                  time: rescheduleTime,
                  status: 'Confirmed',
                });
                toast.success(`Rescheduled ${rescheduleTarget.id} to ${formatDate(rescheduleDate)} at ${rescheduleTime}`);
                setRescheduleTarget(null);
              }}
              className="btn-teal text-xs"
            >
              Save Schedule
            </button>
          </div>
        </div>
      </Modal>

      {/* Cancel Confirmation */}
      <ConfirmationDialog
        isOpen={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        title="Cancel Demo Appointment?"
        message={`Are you sure you want to cancel appointment ${cancelTarget?.id} with ${cancelTarget?.doctorName}?`}
        confirmLabel="Yes, Cancel Appointment"
        onConfirm={() => {
          cancelAppointment(cancelTarget.id);
          toast.success(`Appointment ${cancelTarget.id} cancelled.`);
        }}
      />
    </div>
  );
}
