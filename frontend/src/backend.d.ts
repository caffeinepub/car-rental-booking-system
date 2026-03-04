import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LicenseDetails {
    expiryDate: string;
    issuingStateCountry: string;
    licenseNumber: string;
}
export interface Booking {
    paymentRecord: PaymentRecord;
    bookingId: string;
    licenseDetails: LicenseDetails;
    rentalStartDate: string;
    rentalEndDate: string;
    customerDetails: CustomerDetails;
    vehicleId: string;
}
export interface PaymentRecord {
    paymentMethod: string;
    transactionStatus: string;
    amount: bigint;
}
export interface CustomerDetails {
    fullName: string;
    email: string;
    address: string;
    phoneNumber: string;
}
export interface backendInterface {
    createBooking(bookingId: string, vehicleId: string, rentalStartDate: string, rentalEndDate: string, customerDetails: CustomerDetails, licenseDetails: LicenseDetails, paymentRecord: PaymentRecord): Promise<void>;
    getBooking(bookingId: string): Promise<Booking>;
    listBookings(): Promise<Array<Booking>>;
}
