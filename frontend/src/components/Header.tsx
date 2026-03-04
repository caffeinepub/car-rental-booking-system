import { Car } from 'lucide-react';

interface HeaderProps {
  onNavigateDashboard?: () => void;
}

export default function Header({ onNavigateDashboard }: HeaderProps) {
  return (
    <header className="relative w-full overflow-hidden">
      {/* Hero banner image */}
      <div className="relative h-40 md:h-56 w-full">
        <img
          src="/assets/generated/car-rental-hero.dim_1200x400.png"
          alt="Luxury car rental"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background/80" />
        <div className="absolute inset-0 flex flex-col justify-between p-4 md:p-8">
          {/* Brand */}
          <button
            onClick={onNavigateDashboard}
            className="flex items-center gap-3 group w-fit"
          >
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-gold">
              <Car className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="text-left">
              <h1 className="font-display text-xl md:text-2xl font-bold text-gradient-gold leading-tight">
                LuxeDrive
              </h1>
              <p className="text-xs text-muted-foreground tracking-widest uppercase">
                Premium Car Rentals
              </p>
            </div>
          </button>

          {/* Tagline */}
          <div>
            <p className="text-foreground/80 text-sm md:text-base font-light tracking-wide">
              Experience the road in style
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
