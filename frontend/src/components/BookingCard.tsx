import { Calendar, CreditCard, User, FileText } from 'lucide-react';
import type { Booking } from '../backend';

interface BookingCardProps {
  booking: Booking;
}

function formatAmount(amount: bigint): string {
  return (Number(amount) / 100).toFixed(2);
}

function formatDate(dateStr: string): string {
  if (!dateStr) return '—';
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

export default function BookingCard({ booking }: BookingCardProps) {
  const statusColor =
    booking.paymentRecord.transactionStatus === 'Confirmed'
      ? 'bg-primary/20 text-primary'
      : booking.paymentRecord.transactionStatus === 'Pending'
      ? 'bg-yellow-500/20 text-yellow-400'
      : 'bg-destructive/20 text-destructive';

  return (
    <div className="bg-card border border-border rounded-2xl p-5 shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300 group">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-xs text-muted-foreground font-mono mb-1">{booking.bookingId}</p>
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
            {booking.customerDetails.fullName}
          </h3>
        </div>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColor}`}>
          {booking.paymentRecord.transactionStatus}
        </span>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="flex items-center gap-2">
          <FileText className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">License</p>
            <p className="text-sm font-mono text-foreground">{booking.licenseDetails.licenseNumber}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <User className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Vehicle</p>
            <p className="text-sm text-foreground">{booking.vehicleId}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Rental Period</p>
            <p className="text-sm text-foreground">
              {formatDate(booking.rentalStartDate)} – {formatDate(booking.rentalEndDate)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <CreditCard className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Amount</p>
            <p className="text-sm font-bold text-primary">${formatAmount(booking.paymentRecord.amount)}</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-3 border-t border-border flex justify-between items-center">
        <p className="text-xs text-muted-foreground">{booking.customerDetails.email}</p>
        <p className="text-xs text-muted-foreground">{booking.paymentRecord.paymentMethod}</p>
      </div>
    </div>
  );
}
