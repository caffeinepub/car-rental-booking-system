interface CardPreviewProps {
  cardNumber: string;
  cardHolder: string;
  expiryMonth: string;
  expiryYear: string;
  isFlipped: boolean;
  cvv: string;
}

function formatCardNumber(num: string): string {
  const cleaned = num.replace(/\D/g, '');
  const padded = cleaned.padEnd(16, '•');
  return `${padded.slice(0, 4)} ${padded.slice(4, 8)} ${padded.slice(8, 12)} ${padded.slice(12, 16)}`;
}

export default function CardPreview({
  cardNumber,
  cardHolder,
  expiryMonth,
  expiryYear,
  isFlipped,
  cvv,
}: CardPreviewProps) {
  const displayNumber = formatCardNumber(cardNumber);
  const displayHolder = cardHolder || 'FULL NAME';
  const displayMonth = expiryMonth || 'MM';
  const displayYear = expiryYear ? expiryYear.slice(-2) : 'YY';

  return (
    <div className="w-full flex justify-center mb-6">
      <div
        className="relative w-full max-w-sm"
        style={{ perspective: '1000px', height: '200px' }}
      >
        <div
          className="relative w-full h-full transition-transform duration-700"
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 rounded-2xl overflow-hidden"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <img
              src="/assets/generated/payment-card-bg.dim_600x380.png"
              alt="Card background"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-black/60" />
            <div className="relative h-full p-6 flex flex-col justify-between">
              {/* Top row */}
              <div className="flex justify-between items-start">
                <div className="w-10 h-7 rounded bg-amber-400/80 flex items-center justify-center">
                  <div className="w-6 h-4 rounded-sm bg-amber-300/60 border border-amber-200/40" />
                </div>
                <div className="text-right">
                  <p className="text-white/60 text-xs uppercase tracking-widest">LuxeDrive</p>
                  <p className="text-white/80 text-xs">Premium</p>
                </div>
              </div>

              {/* Card number */}
              <div>
                <p className="text-white font-mono text-lg tracking-widest drop-shadow-lg">
                  {displayNumber}
                </p>
              </div>

              {/* Bottom row */}
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-widest mb-0.5">Card Holder</p>
                  <p className="text-white font-medium text-sm uppercase tracking-wider truncate max-w-[160px]">
                    {displayHolder}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-white/50 text-xs uppercase tracking-widest mb-0.5">Expires</p>
                  <p className="text-white font-medium text-sm">
                    {displayMonth}/{displayYear}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 rounded-2xl overflow-hidden"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <img
              src="/assets/generated/payment-card-bg.dim_600x380.png"
              alt="Card background"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/70" />
            <div className="relative h-full flex flex-col justify-center">
              {/* Magnetic stripe */}
              <div className="w-full h-10 bg-black/80 mb-6" />
              {/* CVV strip */}
              <div className="mx-6">
                <div className="bg-white/90 rounded px-4 py-2 flex justify-end">
                  <span className="font-mono text-gray-800 tracking-widest text-sm">
                    {cvv ? cvv.replace(/./g, '•') : '•••'}
                  </span>
                </div>
                <p className="text-white/50 text-xs mt-1 text-right">CVV</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
