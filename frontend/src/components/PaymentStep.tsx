import { useState } from 'react';
import { AlertCircle, DollarSign } from 'lucide-react';
import CardPreview from './CardPreview';

export interface PaymentFormData {
  cardNumber: string;
  cardHolder: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  amount: string;
  rentalStartDate: string;
  rentalEndDate: string;
  vehicleId: string;
}

export interface PaymentFormErrors {
  cardNumber?: string;
  cardHolder?: string;
  expiryMonth?: string;
  expiryYear?: string;
  cvv?: string;
  amount?: string;
  rentalStartDate?: string;
  rentalEndDate?: string;
  vehicleId?: string;
}

interface PaymentStepProps {
  data: PaymentFormData;
  errors: PaymentFormErrors;
  onChange: (field: keyof PaymentFormData, value: string) => void;
}

function formatCardInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

const MONTHS = ['01','02','03','04','05','06','07','08','09','10','11','12'];
const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 12 }, (_, i) => String(currentYear + i));

export default function PaymentStep({ data, errors, onChange }: PaymentStepProps) {
  const [cvvFocused, setCvvFocused] = useState(false);

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardInput(e.target.value);
    onChange('cardNumber', formatted);
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 4);
    onChange('cvv', val);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="animate-slide-in-right space-y-5">
      <div>
        <h2 className="text-xl font-display font-bold text-foreground mb-1">Payment Details</h2>
        <p className="text-muted-foreground text-sm">Enter your payment and rental information</p>
      </div>

      {/* Card Preview */}
      <CardPreview
        cardNumber={data.cardNumber.replace(/\s/g, '')}
        cardHolder={data.cardHolder}
        expiryMonth={data.expiryMonth}
        expiryYear={data.expiryYear}
        isFlipped={cvvFocused}
        cvv={data.cvv}
      />

      {/* Rental Info */}
      <div className="bg-secondary/50 border border-border rounded-xl p-4">
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <span>🚗</span> Rental Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="form-label" htmlFor="vehicleId">
              Vehicle ID <span className="text-destructive">*</span>
            </label>
            <input
              id="vehicleId"
              type="text"
              className={`form-input ${errors.vehicleId ? 'border-destructive' : ''}`}
              placeholder="e.g. CAR-001"
              value={data.vehicleId}
              onChange={(e) => onChange('vehicleId', e.target.value)}
            />
            {errors.vehicleId && (
              <p className="form-error"><AlertCircle className="w-3 h-3" />{errors.vehicleId}</p>
            )}
          </div>
          <div>
            <label className="form-label" htmlFor="rentalStartDate">
              Start Date <span className="text-destructive">*</span>
            </label>
            <input
              id="rentalStartDate"
              type="date"
              min={today}
              className={`form-input ${errors.rentalStartDate ? 'border-destructive' : ''}`}
              value={data.rentalStartDate}
              onChange={(e) => onChange('rentalStartDate', e.target.value)}
              style={{ colorScheme: 'dark' }}
            />
            {errors.rentalStartDate && (
              <p className="form-error"><AlertCircle className="w-3 h-3" />{errors.rentalStartDate}</p>
            )}
          </div>
          <div>
            <label className="form-label" htmlFor="rentalEndDate">
              End Date <span className="text-destructive">*</span>
            </label>
            <input
              id="rentalEndDate"
              type="date"
              min={data.rentalStartDate || today}
              className={`form-input ${errors.rentalEndDate ? 'border-destructive' : ''}`}
              value={data.rentalEndDate}
              onChange={(e) => onChange('rentalEndDate', e.target.value)}
              style={{ colorScheme: 'dark' }}
            />
            {errors.rentalEndDate && (
              <p className="form-error"><AlertCircle className="w-3 h-3" />{errors.rentalEndDate}</p>
            )}
          </div>
        </div>
      </div>

      {/* Card Details */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <span>💳</span> Card Information
        </h3>

        {/* Card Number */}
        <div>
          <label className="form-label" htmlFor="cardNumber">
            Card Number <span className="text-destructive">*</span>
          </label>
          <input
            id="cardNumber"
            type="text"
            inputMode="numeric"
            className={`form-input card-number-input ${errors.cardNumber ? 'border-destructive focus:ring-destructive' : ''}`}
            placeholder="1234 5678 9012 3456"
            value={data.cardNumber}
            onChange={handleCardNumberChange}
            maxLength={19}
          />
          {errors.cardNumber && (
            <p className="form-error"><AlertCircle className="w-3 h-3" />{errors.cardNumber}</p>
          )}
        </div>

        {/* Card Holder */}
        <div>
          <label className="form-label" htmlFor="cardHolder">
            Cardholder Name <span className="text-destructive">*</span>
          </label>
          <input
            id="cardHolder"
            type="text"
            className={`form-input uppercase ${errors.cardHolder ? 'border-destructive focus:ring-destructive' : ''}`}
            placeholder="JOHN DOE"
            value={data.cardHolder}
            onChange={(e) => onChange('cardHolder', e.target.value.toUpperCase())}
          />
          {errors.cardHolder && (
            <p className="form-error"><AlertCircle className="w-3 h-3" />{errors.cardHolder}</p>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4">
          {/* Expiry Month */}
          <div>
            <label className="form-label" htmlFor="expiryMonth">
              Month <span className="text-destructive">*</span>
            </label>
            <select
              id="expiryMonth"
              className={`form-input ${errors.expiryMonth ? 'border-destructive' : ''}`}
              value={data.expiryMonth}
              onChange={(e) => onChange('expiryMonth', e.target.value)}
              style={{ colorScheme: 'dark' }}
            >
              <option value="">MM</option>
              {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            {errors.expiryMonth && (
              <p className="form-error"><AlertCircle className="w-3 h-3" />{errors.expiryMonth}</p>
            )}
          </div>

          {/* Expiry Year */}
          <div>
            <label className="form-label" htmlFor="expiryYear">
              Year <span className="text-destructive">*</span>
            </label>
            <select
              id="expiryYear"
              className={`form-input ${errors.expiryYear ? 'border-destructive' : ''}`}
              value={data.expiryYear}
              onChange={(e) => onChange('expiryYear', e.target.value)}
              style={{ colorScheme: 'dark' }}
            >
              <option value="">YYYY</option>
              {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
            {errors.expiryYear && (
              <p className="form-error"><AlertCircle className="w-3 h-3" />{errors.expiryYear}</p>
            )}
          </div>

          {/* CVV */}
          <div>
            <label className="form-label" htmlFor="cvv">
              CVV <span className="text-destructive">*</span>
            </label>
            <input
              id="cvv"
              type="text"
              inputMode="numeric"
              className={`form-input text-center tracking-widest ${errors.cvv ? 'border-destructive focus:ring-destructive' : ''}`}
              placeholder="•••"
              value={data.cvv}
              onChange={handleCvvChange}
              onFocus={() => setCvvFocused(true)}
              onBlur={() => setCvvFocused(false)}
              maxLength={4}
            />
            {errors.cvv && (
              <p className="form-error"><AlertCircle className="w-3 h-3" />{errors.cvv}</p>
            )}
          </div>
        </div>

        {/* Amount */}
        <div>
          <label className="form-label" htmlFor="amount">
            Rental Amount (USD) <span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              id="amount"
              type="number"
              min="1"
              className={`form-input pl-9 ${errors.amount ? 'border-destructive focus:ring-destructive' : ''}`}
              placeholder="0.00"
              value={data.amount}
              onChange={(e) => onChange('amount', e.target.value)}
            />
          </div>
          {errors.amount && (
            <p className="form-error"><AlertCircle className="w-3 h-3" />{errors.amount}</p>
          )}
        </div>
      </div>

      {/* Security note */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>🔐</span>
        <span>This is a demo payment form. No real transactions are processed.</span>
      </div>
    </div>
  );
}
