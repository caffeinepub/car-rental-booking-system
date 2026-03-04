import { AlertCircle } from 'lucide-react';

export interface CustomerFormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  address: string;
}

export interface CustomerFormErrors {
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  address?: string;
}

interface CustomerDetailsStepProps {
  data: CustomerFormData;
  errors: CustomerFormErrors;
  onChange: (field: keyof CustomerFormData, value: string) => void;
}

export default function CustomerDetailsStep({ data, errors, onChange }: CustomerDetailsStepProps) {
  return (
    <div className="animate-slide-in-right space-y-5">
      <div>
        <h2 className="text-xl font-display font-bold text-foreground mb-1">Customer Details</h2>
        <p className="text-muted-foreground text-sm">Please provide your personal information</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Full Name */}
        <div className="md:col-span-2">
          <label className="form-label" htmlFor="fullName">
            Full Name <span className="text-destructive">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            className={`form-input ${errors.fullName ? 'border-destructive focus:ring-destructive' : ''}`}
            placeholder="John Doe"
            value={data.fullName}
            onChange={(e) => onChange('fullName', e.target.value)}
          />
          {errors.fullName && (
            <p className="form-error">
              <AlertCircle className="w-3 h-3" />
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="form-label" htmlFor="email">
            Email Address <span className="text-destructive">*</span>
          </label>
          <input
            id="email"
            type="email"
            className={`form-input ${errors.email ? 'border-destructive focus:ring-destructive' : ''}`}
            placeholder="john@example.com"
            value={data.email}
            onChange={(e) => onChange('email', e.target.value)}
          />
          {errors.email && (
            <p className="form-error">
              <AlertCircle className="w-3 h-3" />
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="form-label" htmlFor="phoneNumber">
            Phone Number <span className="text-destructive">*</span>
          </label>
          <input
            id="phoneNumber"
            type="tel"
            className={`form-input ${errors.phoneNumber ? 'border-destructive focus:ring-destructive' : ''}`}
            placeholder="+1 (555) 000-0000"
            value={data.phoneNumber}
            onChange={(e) => onChange('phoneNumber', e.target.value)}
          />
          {errors.phoneNumber && (
            <p className="form-error">
              <AlertCircle className="w-3 h-3" />
              {errors.phoneNumber}
            </p>
          )}
        </div>

        {/* Address */}
        <div className="md:col-span-2">
          <label className="form-label" htmlFor="address">
            Address <span className="text-destructive">*</span>
          </label>
          <textarea
            id="address"
            rows={3}
            className={`form-input resize-none ${errors.address ? 'border-destructive focus:ring-destructive' : ''}`}
            placeholder="123 Main Street, City, State, ZIP"
            value={data.address}
            onChange={(e) => onChange('address', e.target.value)}
          />
          {errors.address && (
            <p className="form-error">
              <AlertCircle className="w-3 h-3" />
              {errors.address}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
