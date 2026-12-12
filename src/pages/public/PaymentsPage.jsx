import { useState } from 'react';
import { toast } from 'sonner';
import {
  CheckCircle2,
  CreditCard,
  Info,
  Receipt,
  ShieldCheck,
  Smartphone,
  XCircle,
} from 'lucide-react';
import { useHospitalData } from '../../hooks/useHospitalData';
import { formatCurrency, formatDate, getStatusBadgeClasses } from '../../utils/formatters';
import FormInput from '../../components/common/FormInput';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';

export default function PaymentsPage() {
  const { payments, appointments, recordPayment, auth } = useHospitalData();

  const [patientName, setPatientName] = useState(auth.user?.name || 'Alex Johnson');
  const [service, setService] = useState('Outpatient Specialist Consultation');
  const [amount, setAmount] = useState(900);
  const [method, setMethod] = useState('UPI');
  const [simulateResult, setSimulateResult] = useState('Paid');
  const [paymentModal, setPaymentModal] = useState(null);

  const unpaidAppointments = appointments.filter(
    (a) => a.paymentStatus === 'Unpaid' && a.status !== 'Cancelled'
  );

  const handlePaySubmit = (e) => {
    e.preventDefault();
    const txn = recordPayment({
      patientId: auth.user?.patientId || 'PAT-1001',
      patientName,
      service,
      category: 'Hospital Bill',
      amount: Number(amount) || 500,
      method,
      status: simulateResult,
    });
    setPaymentModal(txn);
    if (txn.status === 'Paid') {
      toast.success(`Simulated payment ${txn.id} completed!`);
    } else {
      toast.error(`Simulated payment ${txn.id} failed as configured.`);
    }
  };

  const payPendingAppointment = (apt) => {
    const txn = recordPayment({
      patientId: apt.patientId,
      patientName: apt.patientName,
      service: `${apt.department} (${apt.doctorName})`,
      category: 'Appointment',
      amount: apt.fee,
      method,
      status: simulateResult,
      appointmentId: apt.id,
    });
    setPaymentModal(txn);
    if (txn.status === 'Paid') {
      toast.success(`Bill for ${apt.id} settled (Simulated)!`);
    } else {
      toast.error(`Simulated payment failed for ${apt.id}.`);
    }
  };

  const columns = [
    { key: 'id', label: 'Transaction ID', render: (r) => <span className="font-mono text-xs font-bold">{r.id}</span> },
    { key: 'patientName', label: 'Patient' },
    { key: 'service', label: 'Service / Description' },
    { key: 'method', label: 'Method' },
    {
      key: 'amount',
      label: 'Amount',
      render: (r) => <span className="font-bold text-[#203247]">{formatCurrency(r.amount)}</span>,
    },
    { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
    {
      key: 'status',
      label: 'Status',
      render: (r) => (
        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getStatusBadgeClasses(r.status)}`}>
          {r.status}
        </span>
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-hero-gradient p-6 sm:p-8 border border-[#E5EEEC] shadow-card">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#078F86] shadow-sm">
          <CreditCard className="h-3.5 w-3.5" /> Simulated Billing & Payments
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-[#203247] sm:text-4xl">
          Online Payments & Billing Portal
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#64748B]">
          Pay pending appointment fees or test simulated payment success and failure flows.
        </p>

        <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#BDEBE5] bg-white/85 px-4 py-3 text-xs text-[#64748B]">
          <Info className="h-4 w-4 shrink-0 text-[#078F86]" />
          <span>
            <strong className="text-[#203247]">Simulation Notice:</strong> All transactions on this
            page are simulated frontend demonstrations. No real financial or card processing occurs.
          </span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Simulated Payment Form */}
        <form onSubmit={handlePaySubmit} className="card-surface p-6 sm:p-8 lg:col-span-6 space-y-4">
          <h2 className="text-lg font-extrabold text-[#203247]">Make a Simulated Payment</h2>

          <FormInput
            label="Patient Name"
            required
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
          />
          <FormInput
            label="Service / Invoice Description"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
          />
          <FormInput
            label="Amount (INR)"
            type="number"
            min={50}
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#203247]">
              Payment Method (Simulated)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'UPI', label: 'UPI', icon: Smartphone },
                { id: 'Card', label: 'Debit / Credit', icon: CreditCard },
                { id: 'NetBanking', label: 'NetBanking', icon: ShieldCheck },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition ${
                      method === m.id
                        ? 'border-[#19B5A9] bg-[#DDF5EF] text-[#078F86]'
                        : 'border-[#E5EEEC] text-[#64748B]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" /> {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#203247]">
              Demo Outcome Mode
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSimulateResult('Paid')}
                className={`rounded-xl border py-2 text-xs font-bold ${
                  simulateResult === 'Paid'
                    ? 'border-[#19B5A9] bg-[#19B5A9] text-white'
                    : 'border-[#E5EEEC] text-[#64748B]'
                }`}
              >
                Simulate Success
              </button>
              <button
                type="button"
                onClick={() => setSimulateResult('Failed')}
                className={`rounded-xl border py-2 text-xs font-bold ${
                  simulateResult === 'Failed'
                    ? 'border-rose-500 bg-rose-500 text-white'
                    : 'border-[#E5EEEC] text-[#64748B]'
                }`}
              >
                Simulate Failure
              </button>
            </div>
          </div>

          <button type="submit" className="btn-teal w-full py-3 text-xs">
            Process Simulated Payment ({formatCurrency(amount)})
          </button>
        </form>

        {/* Pending Appointment Bills */}
        <div className="card-surface bg-mint-card p-6 sm:p-8 lg:col-span-6">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#203247]">
            <Receipt className="h-5 w-5 text-[#19B5A9]" /> Pending Appointment Bills
          </h2>
          <p className="mt-1 text-xs text-[#64748B]">
            Quickly settle unpaid consultation invoices using the selected demo outcome mode.
          </p>

          <div className="mt-4 space-y-3">
            {unpaidAppointments.length === 0 ? (
              <div className="rounded-2xl bg-white/80 p-6 text-center text-xs text-[#64748B]">
                All scheduled appointments are currently settled!
              </div>
            ) : (
              unpaidAppointments.slice(0, 4).map((apt) => (
                <div
                  key={apt.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5EEEC] bg-white p-4"
                >
                  <div>
                    <p className="text-xs font-bold text-[#078F86]">{apt.id}</p>
                    <p className="text-sm font-bold text-[#203247]">
                      {apt.doctorName} ({apt.department})
                    </p>
                    <p className="text-xs text-[#64748B]">
                      Patient: {apt.patientName} • {formatDate(apt.date)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-base font-extrabold text-[#203247]">
                      {formatCurrency(apt.fee)}
                    </span>
                    <button
                      type="button"
                      onClick={() => payPendingAppointment(apt)}
                      className="btn-teal px-3.5 py-2 text-xs"
                    >
                      Pay Now
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="mt-8 card-surface p-6">
        <h2 className="text-lg font-extrabold text-[#203247]">Billing & Transaction History (Demo)</h2>
        <p className="mb-4 mt-0.5 text-xs text-[#64748B]">
          All simulated receipts and transaction logs.
        </p>
        <DataTable columns={columns} data={payments} pageSize={6} />
      </div>

      {/* Result Modal */}
      <Modal
        isOpen={Boolean(paymentModal)}
        onClose={() => setPaymentModal(null)}
        title={paymentModal?.status === 'Paid' ? 'Simulated Payment Successful' : 'Simulated Payment Failed'}
        maxWidth="max-w-md"
      >
        {paymentModal && (
          <div className="text-center">
            <div
              className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${
                paymentModal.status === 'Paid'
                  ? 'bg-[#DDF5EF] text-[#078F86]'
                  : 'bg-rose-50 text-rose-600'
              }`}
            >
              {paymentModal.status === 'Paid' ? (
                <CheckCircle2 className="h-8 w-8" />
              ) : (
                <XCircle className="h-8 w-8" />
              )}
            </div>
            <p className="mt-3 text-lg font-extrabold text-[#203247]">
              {formatCurrency(paymentModal.amount)}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              Reference: <span className="font-mono font-bold text-[#203247]">{paymentModal.id}</span> •{' '}
              {paymentModal.method}
            </p>
            <p className="mt-2 text-xs text-[#64748B]">{paymentModal.service}</p>
            <button
              type="button"
              onClick={() => setPaymentModal(null)}
              className="btn-teal mt-5 text-xs"
            >
              Close Receipt
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
