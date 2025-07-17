import React from "react";
import { FaCrown } from "react-icons/fa";

const Membership = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-yellow-100 to-white px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-yellow-300 space-y-6">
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
          💰 Only <span className="text-yellow-600 font-bold">N Taka</span> to
          join!
        </div>

        <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-2 px-4 rounded-lg transition">
          Proceed to Payment
        </button>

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
