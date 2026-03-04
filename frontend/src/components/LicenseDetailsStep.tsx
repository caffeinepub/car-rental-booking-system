import { AlertCircle } from 'lucide-react';

export interface LicenseFormData {
  licenseNumber: string;
  issuingStateCountry: string;
  expiryDate: string;
}

export interface LicenseFormErrors {
  licenseNumber?: string;
  issuingStateCountry?: string;
  expiryDate?: string;
}

interface LicenseDetailsStepProps {
  data: LicenseFormData;
  errors: LicenseFormErrors;
  onChange: (field: keyof LicenseFormData, value: string) => void;
}

export default function LicenseDetailsStep({ data, errors, onChange }: LicenseDetailsStepProps) {
  // Get today's date for min expiry validation
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="animate-slide-in-right space-y-5">
      <div>
        <h2 className="text-xl font-display font-bold text-foreground mb-1">License Details</h2>
        <p className="text-muted-foreground text-sm">Provide your valid driver's license information</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* License Number */}
        <div className="md:col-span-2">
          <label className="form-label" htmlFor="licenseNumber">
            License Number <span className="text-destructive">*</span>
          </label>
          <input
            id="licenseNumber"
            type="text"
            className={`form-input uppercase tracking-widest ${errors.licenseNumber ? 'border-destructive focus:ring-destructive' : ''}`}
            placeholder="DL-1234567890"
            value={data.licenseNumber}
            onChange={(e) => onChange('licenseNumber', e.target.value.toUpperCase())}
          />
          {errors.licenseNumber && (
            <p className="form-error">
              <AlertCircle className="w-3 h-3" />
              {errors.licenseNumber}
            </p>
          )}
        </div>

        {/* Issuing State/Country */}
        <div>
          <label className="form-label" htmlFor="issuingStateCountry">
            Issuing State / Country <span className="text-destructive">*</span>
          </label>
          <input
            id="issuingStateCountry"
            type="text"
            className={`form-input ${errors.issuingStateCountry ? 'border-destructive focus:ring-destructive' : ''}`}
            placeholder="e.g. California, USA"
            value={data.issuingStateCountry}
            onChange={(e) => onChange('issuingStateCountry', e.target.value)}
          />
          {errors.issuingStateCountry && (
            <p className="form-error">
              <AlertCircle className="w-3 h-3" />
              {errors.issuingStateCountry}
            </p>
          )}
        </div>

        {/* Expiry Date */}
        <div>
          <label className="form-label" htmlFor="expiryDate">
            Expiry Date <span className="text-destructive">*</span>
          </label>
          <input
            id="expiryDate"
            type="date"
            min={today}
            className={`form-input ${errors.expiryDate ? 'border-destructive focus:ring-destructive' : ''}`}
            value={data.expiryDate}
            onChange={(e) => onChange('expiryDate', e.target.value)}
            style={{ colorScheme: 'dark' }}
          />
          {errors.expiryDate && (
            <p className="form-error">
              <AlertCircle className="w-3 h-3" />
              {errors.expiryDate}
            </p>
          )}
        </div>
      </div>

      {/* Info box */}
      <div className="bg-secondary/50 border border-border rounded-xl p-4 flex gap-3">
        <span className="text-xl">🔒</span>
        <div>
          <p className="text-sm font-medium text-foreground">Your data is secure</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            License information is encrypted and stored securely on the blockchain.
          </p>
        </div>
      </div>
    </div>
  );
}
