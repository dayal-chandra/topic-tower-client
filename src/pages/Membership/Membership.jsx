import React from "react";
import { FaCrown } from "react-icons/fa";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "./CheckoutForm";

const stripePromise = loadStripe(import.meta.env.VITE_payment_key);

const Membership = () => {
  return (
    <div className="flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-gradient-to-r from-blue-100 to-green-100 p-8 rounded-2xl shadow-xl border space-y-6">
        <div className="text-center">
          <FaCrown className="text-yellow-500 text-5xl mx-auto mb-2" />
          <h2 className="text-2xl font-bold text-gray-800">
            Become a Gold Member
          </h2>
          <p className="text-gray-600 mt-2">
            Unlock full access and enjoy posting beyond the 5-post limit.
          </p>
        </div>

        <div className="text-center text-lg font-semibold text-gray-700">
          💰 Only <span className="text-yellow-600 font-bold">$5</span> to join!
        </div>

        <Elements stripe={stripePromise}>
          <CheckoutForm />
        </Elements>

        <div className="text-sm text-gray-500 text-center mt-4">
          You will be awarded the{" "}
          <span className="font-bold text-yellow-600">Gold Badge</span> after
          successful payment.
        </div>
      </div>
    </div>
  );
};

export default Membership;
