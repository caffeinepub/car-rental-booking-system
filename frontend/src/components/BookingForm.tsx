import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import StepIndicator from './StepIndicator';
import CustomerDetailsStep from './CustomerDetailsStep';
import LicenseDetailsStep from './LicenseDetailsStep';
import PaymentStep from './PaymentStep';
import BookingSuccess from './BookingSuccess';
import { useBookingForm } from '../hooks/useBookingForm';
import { useCreateBooking } from '../hooks/useQueries';

interface BookingFormProps {
  onViewDashboard: () => void;
}

function generateBookingId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BK-${timestamp}-${random}`;
}

export default function BookingForm({ onViewDashboard }: BookingFormProps) {
  const {
    step,
    customerData,
    licenseData,
    paymentData,
    customerErrors,
    licenseErrors,
    paymentErrors,
    updateCustomer,
    updateLicense,
    updatePayment,
    validatePayment,
    goNext,
    goBack,
    reset,
  } = useBookingForm();

  const [successBookingId, setSuccessBookingId] = useState<string | null>(null);
  const createBooking = useCreateBooking();

  const handleSubmit = async () => {
    if (!validatePayment()) return;

    const bookingId = generateBookingId();

    try {
      await createBooking.mutateAsync({
        bookingId,
        vehicleId: paymentData.vehicleId,
        rentalStartDate: paymentData.rentalStartDate,
        rentalEndDate: paymentData.rentalEndDate,
        customerDetails: {
          fullName: customerData.fullName,
          email: customerData.email,
          phoneNumber: customerData.phoneNumber,
          address: customerData.address,
        },
        licenseDetails: {
          licenseNumber: licenseData.licenseNumber,
          issuingStateCountry: licenseData.issuingStateCountry,
          expiryDate: licenseData.expiryDate,
        },
        paymentRecord: {
          amount: BigInt(Math.round(Number(paymentData.amount) * 100)),
          paymentMethod: 'Credit Card',
          transactionStatus: 'Confirmed',
        },
      });
      setSuccessBookingId(bookingId);
    } catch (err) {
      console.error('Booking failed:', err);
    }
  };

  const handleNewBooking = () => {
    setSuccessBookingId(null);
    reset();
  };

  if (successBookingId) {
    return (
      <div className="step-card">
        <BookingSuccess
          bookingId={successBookingId}
          customerName={customerData.fullName}
          amount={paymentData.amount}
          onNewBooking={handleNewBooking}
          onViewDashboard={onViewDashboard}
        />
      </div>
    );
  }

  return (
    <div className="step-card">
      <StepIndicator currentStep={step} />

      <div className="min-h-[400px]">
        {step === 0 && (
          <CustomerDetailsStep
            data={customerData}
            errors={customerErrors}
            onChange={updateCustomer}
          />
        )}
        {step === 1 && (
          <LicenseDetailsStep
            data={licenseData}
            errors={licenseErrors}
            onChange={updateLicense}
          />
        )}
        {step === 2 && (
          <PaymentStep
            data={paymentData}
            errors={paymentErrors}
            onChange={updatePayment}
          />
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center mt-8 pt-6 border-t border-border">
        <button
          onClick={goBack}
          disabled={step === 0}
          className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
        >
          ← Back
        </button>

        <div className="flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === step ? 'bg-primary w-6' : i < step ? 'bg-primary/60' : 'bg-border'
              }`}
            />
          ))}
        </div>

        {step < 2 ? (
          <button onClick={goNext} className="btn-primary">
            Next →
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={createBooking.isPending}
            className="btn-primary flex items-center gap-2"
          >
            {createBooking.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                Confirm Booking ✓
              </>
            )}
          </button>
        )}
      </div>

      {createBooking.isError && (
        <div className="mt-4 p-3 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm text-center">
          Failed to create booking. Please try again.
        </div>
      )}
    </div>
  );
}
