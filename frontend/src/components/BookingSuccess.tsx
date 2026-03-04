import { CheckCircle, ArrowLeft, Plus } from 'lucide-react';

interface BookingSuccessProps {
  bookingId: string;
  customerName: string;
  amount: string;
  onNewBooking: () => void;
  onViewDashboard: () => void;
}

export default function BookingSuccess({
  bookingId,
  customerName,
  amount,
  onNewBooking,
  onViewDashboard,
}: BookingSuccessProps) {
  return (
    <div className="animate-scale-in text-center space-y-6 py-4">
      {/* Success icon */}
      <div className="flex justify-center">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center shadow-gold">
            <CheckCircle className="w-12 h-12 text-primary" />
          </div>
          <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping" />
        </div>
      </div>

      {/* Message */}
      <div>
        <h2 className="text-2xl font-display font-bold text-foreground mb-2">
          Booking Confirmed!
        </h2>
        <p className="text-muted-foreground">
          Your car rental has been successfully booked.
        </p>
      </div>

      {/* Booking details card */}
      <div className="bg-secondary/50 border border-border rounded-2xl p-6 text-left space-y-3 max-w-sm mx-auto">
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground text-sm">Booking ID</span>
          <span className="text-primary font-mono font-semibold text-sm">{bookingId}</span>
        </div>
        <div className="h-px bg-border" />
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground text-sm">Customer</span>
          <span className="text-foreground font-medium text-sm">{customerName}</span>
        </div>
        <div className="h-px bg-border" />
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground text-sm">Amount</span>
          <span className="text-primary font-bold">${amount}</span>
        </div>
        <div className="h-px bg-border" />
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground text-sm">Status</span>
          <span className="bg-primary/20 text-primary text-xs font-semibold px-3 py-1 rounded-full">
            ✓ Confirmed
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button onClick={onViewDashboard} className="btn-secondary flex items-center justify-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          View Dashboard
        </button>
        <button onClick={onNewBooking} className="btn-primary flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" />
          New Booking
        </button>
      </div>
    </div>
  );
}
