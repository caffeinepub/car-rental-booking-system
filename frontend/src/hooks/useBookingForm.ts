import { useState, useCallback } from 'react';
import type { CustomerFormData, CustomerFormErrors } from '../components/CustomerDetailsStep';
import type { LicenseFormData, LicenseFormErrors } from '../components/LicenseDetailsStep';
import type { PaymentFormData, PaymentFormErrors } from '../components/PaymentStep';

export type BookingStep = 0 | 1 | 2;

const initialCustomer: CustomerFormData = {
  fullName: '',
  email: '',
  phoneNumber: '',
  address: '',
};

const initialLicense: LicenseFormData = {
  licenseNumber: '',
  issuingStateCountry: '',
  expiryDate: '',
};

const initialPayment: PaymentFormData = {
  cardNumber: '',
  cardHolder: '',
  expiryMonth: '',
  expiryYear: '',
  cvv: '',
  amount: '',
  rentalStartDate: '',
  rentalEndDate: '',
  vehicleId: '',
};

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone: string): boolean {
  return /^[\d\s\+\-\(\)]{7,20}$/.test(phone);
}

function validateCardNumber(num: string): boolean {
  return num.replace(/\s/g, '').length === 16;
}

export function useBookingForm() {
  const [step, setStep] = useState<BookingStep>(0);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');

  const [customerData, setCustomerData] = useState<CustomerFormData>(initialCustomer);
  const [licenseData, setLicenseData] = useState<LicenseFormData>(initialLicense);
  const [paymentData, setPaymentData] = useState<PaymentFormData>(initialPayment);

  const [customerErrors, setCustomerErrors] = useState<CustomerFormErrors>({});
  const [licenseErrors, setLicenseErrors] = useState<LicenseFormErrors>({});
  const [paymentErrors, setPaymentErrors] = useState<PaymentFormErrors>({});

  const updateCustomer = useCallback((field: keyof CustomerFormData, value: string) => {
    setCustomerData(prev => ({ ...prev, [field]: value }));
    setCustomerErrors(prev => ({ ...prev, [field]: undefined }));
  }, []);

  const updateLicense = useCallback((field: keyof LicenseFormData, value: string) => {
    setLicenseData(prev => ({ ...prev, [field]: value }));
    setLicenseErrors(prev => ({ ...prev, [field]: undefined }));
  }, []);

  const updatePayment = useCallback((field: keyof PaymentFormData, value: string) => {
    setPaymentData(prev => ({ ...prev, [field]: value }));
    setPaymentErrors(prev => ({ ...prev, [field]: undefined }));
  }, []);

  const validateCustomer = useCallback((): boolean => {
    const errors: CustomerFormErrors = {};
    if (!customerData.fullName.trim()) errors.fullName = 'Full name is required';
    if (!customerData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!validateEmail(customerData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!customerData.phoneNumber.trim()) {
      errors.phoneNumber = 'Phone number is required';
    } else if (!validatePhone(customerData.phoneNumber)) {
      errors.phoneNumber = 'Please enter a valid phone number';
    }
    if (!customerData.address.trim()) errors.address = 'Address is required';
    setCustomerErrors(errors);
    return Object.keys(errors).length === 0;
  }, [customerData]);

  const validateLicense = useCallback((): boolean => {
    const errors: LicenseFormErrors = {};
    if (!licenseData.licenseNumber.trim()) errors.licenseNumber = 'License number is required';
    if (!licenseData.issuingStateCountry.trim()) errors.issuingStateCountry = 'Issuing state/country is required';
    if (!licenseData.expiryDate) {
      errors.expiryDate = 'Expiry date is required';
    } else if (new Date(licenseData.expiryDate) <= new Date()) {
      errors.expiryDate = 'License must not be expired';
    }
    setLicenseErrors(errors);
    return Object.keys(errors).length === 0;
  }, [licenseData]);

  const validatePayment = useCallback((): boolean => {
    const errors: PaymentFormErrors = {};
    if (!paymentData.vehicleId.trim()) errors.vehicleId = 'Vehicle ID is required';
    if (!paymentData.rentalStartDate) errors.rentalStartDate = 'Start date is required';
    if (!paymentData.rentalEndDate) {
      errors.rentalEndDate = 'End date is required';
    } else if (paymentData.rentalStartDate && paymentData.rentalEndDate <= paymentData.rentalStartDate) {
      errors.rentalEndDate = 'End date must be after start date';
    }
    if (!paymentData.cardNumber.trim()) {
      errors.cardNumber = 'Card number is required';
    } else if (!validateCardNumber(paymentData.cardNumber)) {
      errors.cardNumber = 'Card number must be 16 digits';
    }
    if (!paymentData.cardHolder.trim()) errors.cardHolder = 'Cardholder name is required';
    if (!paymentData.expiryMonth) errors.expiryMonth = 'Required';
    if (!paymentData.expiryYear) errors.expiryYear = 'Required';
    if (!paymentData.cvv.trim()) {
      errors.cvv = 'CVV is required';
    } else if (paymentData.cvv.length < 3) {
      errors.cvv = 'CVV must be 3-4 digits';
    }
    if (!paymentData.amount) {
      errors.amount = 'Amount is required';
    } else if (Number(paymentData.amount) <= 0) {
      errors.amount = 'Amount must be greater than 0';
    }
    setPaymentErrors(errors);
    return Object.keys(errors).length === 0;
  }, [paymentData]);

  const goNext = useCallback(() => {
    let valid = false;
    if (step === 0) valid = validateCustomer();
    else if (step === 1) valid = validateLicense();
    if (valid && step < 2) {
      setDirection('forward');
      setStep((s) => (s + 1) as BookingStep);
    }
  }, [step, validateCustomer, validateLicense]);

  const goBack = useCallback(() => {
    if (step > 0) {
      setDirection('backward');
      setStep((s) => (s - 1) as BookingStep);
    }
  }, [step]);

  const reset = useCallback(() => {
    setStep(0);
    setCustomerData(initialCustomer);
    setLicenseData(initialLicense);
    setPaymentData(initialPayment);
    setCustomerErrors({});
    setLicenseErrors({});
    setPaymentErrors({});
  }, []);

  return {
    step,
    direction,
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
  };
}
