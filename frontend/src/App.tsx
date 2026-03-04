import { useState } from 'react';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import BookingForm from './components/BookingForm';
import { Heart } from 'lucide-react';

type View = 'dashboard' | 'booking';

export default function App() {
  const [view, setView] = useState<View>('dashboard');

  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'car-rental-booking'
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <Header onNavigateDashboard={() => setView('dashboard')} />

      {/* Main content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8">
        {view === 'dashboard' ? (
          <Dashboard onNewBooking={() => setView('booking')} />
        ) : (
          <div className="max-w-2xl mx-auto">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <button
                onClick={() => setView('dashboard')}
                className="hover:text-primary transition-colors"
              >
                Dashboard
              </button>
              <span>/</span>
              <span className="text-foreground">New Booking</span>
            </div>
            <BookingForm onViewDashboard={() => setView('dashboard')} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} LuxeDrive. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with{' '}
            <Heart className="w-3.5 h-3.5 text-primary fill-primary" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
