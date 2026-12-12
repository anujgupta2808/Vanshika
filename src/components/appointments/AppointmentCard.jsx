import { Calendar, Clock, RefreshCw, XCircle } from 'lucide-react';
import { formatCurrency, formatDate, getStatusBadgeClasses } from '../../utils/formatters';

export default function AppointmentCard({
  appointment,
  onCancel,
  onReschedule,
  onPayNow,
}) {
  const canModify = !['Cancelled', 'Completed'].includes(appointment.status);

  return (
    <div className="card-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold tracking-wide text-[#078F86]">{appointment.id}</span>
          <h4 className="mt-0.5 text-base font-bold text-[#203247]">{appointment.doctorName}</h4>
          <p className="text-xs font-medium text-[#64748B]">{appointment.department}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${getStatusBadgeClasses(appointment.status)}`}>
            {appointment.status}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${getStatusBadgeClasses(
              appointment.paymentStatus
            )}`}
          >
            {appointment.paymentStatus}
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2 rounded-2xl bg-[#F7FBFA] p-3 text-xs sm:grid-cols-3 border border-[#E5EEEC]">
        <div className="flex items-center gap-2 text-[#203247]">
          <Calendar className="h-4 w-4 text-[#19B5A9]" />
          <span className="font-semibold">{formatDate(appointment.date)}</span>
        </div>
        <div className="flex items-center gap-2 text-[#203247]">
          <Clock className="h-4 w-4 text-[#19B5A9]" />
          <span className="font-semibold">{appointment.time}</span>
        </div>
        <div className="font-semibold text-[#203247] sm:text-right">
          Fee: <span className="text-[#078F86]">{formatCurrency(appointment.fee)}</span>
        </div>
      </div>

      {appointment.reason && (
        <p className="mt-3 text-xs text-[#64748B]">
          <span className="font-semibold text-[#203247]">Visit Note:</span> {appointment.reason}
        </p>
      )}

      {canModify && (onCancel || onReschedule || onPayNow) && (
        <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-[#E5EEEC] pt-3">
          {appointment.paymentStatus !== 'Paid' && onPayNow && (
            <button
              type="button"
              onClick={() => onPayNow(appointment)}
              className="btn-teal px-3.5 py-1.5 text-xs"
            >
              Pay Demo Fee
            </button>
          )}
          {onReschedule && (
            <button
              type="button"
              onClick={() => onReschedule(appointment)}
              className="btn-outline-mint px-3.5 py-1.5 text-xs"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Reschedule
            </button>
          )}
          {onCancel && (
            <button
              type="button"
              onClick={() => onCancel(appointment)}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
            >
              <XCircle className="h-3.5 w-3.5" /> Cancel
            </button>
          )}
        </div>
      )}
    </div>
  );
}
