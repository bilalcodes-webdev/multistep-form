import React from "react";
import { Phone, ZapIcon } from "lucide-react";
import { useFormContext } from "../context/FormContext";

const ContactInfo = () => {
  const { formData, errors, handleOnChange,  } = useFormContext();

  const { phoneNumber, email, address, city, zipCode } = formData.contactInfo;

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center mb-10 text-center">
        <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg mb-4">
          <Phone className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">
          Contact Information
        </h2>
        <p className="text-gray-600 mt-2 max-w-md">
          Please provide your contact details so we can reach out when
          necessary.
        </p>
      </div>

      {/* Form */}
      <form className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Email */}
          <div className="flex flex-col">
            <label htmlFor="email" className="font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={handleOnChange}
              placeholder="Enter your email"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
            />
            {errors.email && (
              <div className="text-red-500 text-sm">{errors.email}</div>
            )}
          </div>

          {/* Phone Number */}
          <div className="flex flex-col">
            <label htmlFor="phone" className="font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              value={phoneNumber}
              onChange={handleOnChange}
              name="phoneNumber"
              placeholder="Enter your phone number"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
            />
            {errors.phoneNumber && (
              <div className="text-red-500 text-sm">{errors.phoneNumber}</div>
            )}
          </div>
        </div>

        {/* Address */}
        <div className="flex flex-col">
          <label htmlFor="address" className="font-medium text-gray-700 mb-2">
            Address
          </label>
          <input
            type="text"
            id="address"
            name="address"
            value={address}
            onChange={handleOnChange}
            placeholder="Enter your address"
            className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
          />
          {errors.address && (
            <div className="text-red-500 text-sm">{errors.address}</div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* City */}
          <div className="flex flex-col">
            <label htmlFor="city" className="font-medium text-gray-700 mb-2">
              City
            </label>
            <input
              type="text"
              id="city"
              name="city"
              value={city}
              onChange={handleOnChange}
              placeholder="Enter your city"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
            />
            {errors.city && (
              <div className="text-red-500 text-sm">{errors.city}</div>
            )}
          </div>

          {/* Zip Code */}
          <div className="flex flex-col">
            <label htmlFor="zip" className="font-medium text-gray-700 mb-2">
              ZIP / Postal Code
            </label>
            <input
              type="text"
              id="zip"
              name="zipCode"
              value={zipCode}
              onChange={handleOnChange}
              placeholder="Enter ZIP code"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
            />
            {errors.zipCode && (
              <div className="text-red-500 text-sm">{errors.zipCode}</div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default ContactInfo;
