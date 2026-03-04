import { Car, Plus } from 'lucide-react';

interface EmptyStateProps {
  onNewBooking: () => void;
}

export default function EmptyState({ onNewBooking }: EmptyStateProps) {
  return (
    <div className="animate-fade-in flex flex-col items-center justify-center py-20 text-center">
      <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center mb-6 border border-border">
        <Car className="w-10 h-10 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-display font-bold text-foreground mb-2">No Bookings Yet</h3>
      <p className="text-muted-foreground text-sm max-w-xs mb-8">
        Start your journey by creating your first car rental booking. It only takes a few minutes.
      </p>
      <button onClick={onNewBooking} className="btn-primary flex items-center gap-2">
        <Plus className="w-4 h-4" />
        Create First Booking
      </button>
    </div>
  );
}
