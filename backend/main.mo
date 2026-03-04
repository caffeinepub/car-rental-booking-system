import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Order "mo:core/Order";

actor {
  type CustomerDetails = {
    fullName : Text;
    email : Text;
    phoneNumber : Text;
    address : Text;
  };

  type LicenseDetails = {
    licenseNumber : Text;
    issuingStateCountry : Text;
    expiryDate : Text;
  };

  type PaymentRecord = {
    amount : Nat;
    paymentMethod : Text;
    transactionStatus : Text;
  };

  type Booking = {
    bookingId : Text;
    vehicleId : Text;
    rentalStartDate : Text;
    rentalEndDate : Text;
    customerDetails : CustomerDetails;
    licenseDetails : LicenseDetails;
    paymentRecord : PaymentRecord;
  };

  module Booking {
    public func compare(b1 : Booking, b2 : Booking) : Order.Order {
      Text.compare(b1.bookingId, b2.bookingId);
    };
  };

  let bookings = Map.empty<Text, Booking>();

  public shared ({ caller }) func createBooking(
    bookingId : Text,
    vehicleId : Text,
    rentalStartDate : Text,
    rentalEndDate : Text,
    customerDetails : CustomerDetails,
    licenseDetails : LicenseDetails,
    paymentRecord : PaymentRecord,
  ) : async () {
    let booking : Booking = {
      bookingId;
      vehicleId;
      rentalStartDate;
      rentalEndDate;
      customerDetails;
      licenseDetails;
      paymentRecord;
    };
    bookings.add(bookingId, booking);
  };

  public query ({ caller }) func getBooking(bookingId : Text) : async Booking {
    switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) { booking };
    };
  };

  public query ({ caller }) func listBookings() : async [Booking] {
    bookings.values().toArray().sort();
  };
};
