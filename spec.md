# Specification

## Summary
**Goal:** Build a car rental booking system (DriveEase Rentals) with a Motoko backend and a polished multi-step booking form UI, plus a bookings dashboard.

**Planned changes:**
- Create a Motoko backend actor with a `Booking` type containing customer, license, and payment sub-records; expose `createBooking`, `getBooking`, and `listBookings` functions with stable storage
- Build a 3-step booking form with a progress indicator: Step 1 (customer details: name, email, phone, address), Step 2 (license details: license number, issuing authority, expiry date), Step 3 (payment: card number, cardholder name, expiry, CVV, amount display)
- Add per-step field validation, disabled Next button on invalid input, Back navigation without data loss, and a success confirmation screen on submit
- Build a bookings dashboard listing all bookings (customer name, license number, date, amount, status) with a "New Booking" button and empty state message
- Apply a dark charcoal + amber/gold luxury theme with card-based layouts, rounded inputs, focus states, red inline validation errors, animated step transitions, animated credit card preview on the payment step, and mobile responsiveness
- Display a hero banner image in the app header and a decorative credit card illustration in the payment step

**User-visible outcome:** Users can fill out a 3-step car rental booking form (customer info, license, payment), submit it to the backend, and view all past bookings on a styled dashboard — all within a luxury-themed, responsive UI.
