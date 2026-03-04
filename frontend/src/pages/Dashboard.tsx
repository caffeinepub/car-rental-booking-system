import { Plus, RefreshCw, Car } from 'lucide-react';
import { useListBookings } from '../hooks/useQueries';
import BookingCard from '../components/BookingCard';
import EmptyState from '../components/EmptyState';
import { Skeleton } from '@/components/ui/skeleton';

interface DashboardProps {
  onNewBooking: () => void;
}

function BookingCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
      <div className="flex justify-between">
        <div className="space-y-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-5 w-36" />
        </div>
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="space-y-1">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-4 w-24" />
          </div>
        ))}
      </div>
      <Skeleton className="h-px w-full" />
      <div className="flex justify-between">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  );
}

export default function Dashboard({ onNewBooking }: DashboardProps) {
  const { data: bookings, isLoading, isError, refetch, isFetching } = useListBookings();

  return (
    <div className="animate-fade-in">
      {/* Dashboard header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">My Bookings</h2>
          <p className="text-muted-foreground text-sm mt-1">
            {bookings ? `${bookings.length} booking${bookings.length !== 1 ? 's' : ''} total` : 'Loading...'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="btn-secondary flex items-center gap-2 text-sm py-2"
          >
            <RefreshCw className={`w-4 h-4 ${isFetching ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button onClick={onNewBooking} className="btn-primary flex items-center gap-2 text-sm py-2">
            <Plus className="w-4 h-4" />
            New Booking
          </button>
        </div>
      </div>

      {/* Stats bar */}
      {bookings && bookings.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: 'Total Bookings',
              value: bookings.length,
              icon: <Car className="w-4 h-4" />,
            },
            {
              label: 'Confirmed',
              value: bookings.filter(b => b.paymentRecord.transactionStatus === 'Confirmed').length,
              icon: '✓',
            },
            {
              label: 'Total Revenue',
              value: `$${(bookings.reduce((sum, b) => sum + Number(b.paymentRecord.amount), 0) / 100).toFixed(0)}`,
              icon: '💰',
            },
            {
              label: 'Vehicles',
              value: new Set(bookings.map(b => b.vehicleId)).size,
              icon: '🚗',
            },
          ].map((stat, i) => (
            <div key={i} className="bg-card border border-border rounded-xl p-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center text-primary text-sm">
                {stat.icon}
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="text-lg font-bold text-foreground">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => <BookingCardSkeleton key={i} />)}
        </div>
      ) : isError ? (
        <div className="text-center py-16">
          <p className="text-destructive mb-4">Failed to load bookings</p>
          <button onClick={() => refetch()} className="btn-secondary text-sm">
            Try Again
          </button>
        </div>
      ) : bookings && bookings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {bookings.map((booking) => (
            <BookingCard key={booking.bookingId} booking={booking} />
          ))}
        </div>
      ) : (
        <EmptyState onNewBooking={onNewBooking} />
      )}
    </div>
  );
}
