import React from "react";
import { Lock } from "lucide-react";
import { useFormContext } from "../context/FormContext";

const Review = () => {
  const { formData } = useFormContext();
  const { personalInfo, contactInfo, preference } = formData;

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center mb-10 text-center">
        <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg mb-4">
          <Lock className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Review Information</h2>
        <p className="text-gray-600 mt-2 max-w-md">
          Please review your details below before submitting your registration.
        </p>
      </div>

      {/* Cards Container */}
      <div className="space-y-6">
        {/* Personal Info Card */}
        <div className="bg-white shadow-md rounded-2xl border border-gray-100 p-6">
          <h3 className="font-semibold text-lg text-gray-800 mb-4">
            Personal Information
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 text-gray-700">
            <p>
              <span className="font-medium text-gray-900">First Name:</span>{" "}
              {personalInfo.firstName || "—"}
            </p>
            <p>
              <span className="font-medium text-gray-900">Last Name:</span>{" "}
              {personalInfo.lastName || "—"}
            </p>
            <p>
              <span className="font-medium text-gray-900">Date of Birth:</span>{" "}
              {personalInfo.dob || "—"}
            </p>
            <p>
              <span className="font-medium text-gray-900">Gender:</span>{" "}
              {personalInfo.gender || "—"}
            </p>
          </div>
        </div>

        {/* Contact Info Card */}
        <div className="bg-white shadow-md rounded-2xl border border-gray-100 p-6">
          <h3 className="font-semibold text-lg text-gray-800 mb-4">
            Contact Information
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 text-gray-700">
            <p>
              <span className="font-medium text-gray-900">Email:</span>{" "}
              {contactInfo.email || "—"}
            </p>
            <p>
              <span className="font-medium text-gray-900">Phone Number:</span>{" "}
              {contactInfo.phoneNumber || "—"}
            </p>
            <p>
              <span className="font-medium text-gray-900">Address:</span>{" "}
              {contactInfo.address || "—"}
            </p>
            <p>
              <span className="font-medium text-gray-900">City:</span>{" "}
              {contactInfo.city || "—"}
            </p>
            <p>
              <span className="font-medium text-gray-900">ZIP Code:</span>{" "}
              {contactInfo.zipCode || "—"}
            </p>
          </div>
        </div>

        {/* Preferences Card */}
        <div className="bg-white shadow-md rounded-2xl border border-gray-100 p-6">
          <h3 className="font-semibold text-lg text-gray-800 mb-4">
            Preferences
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 text-gray-700">
            <p>
              <span className="font-medium text-gray-900">Newsletter:</span>{" "}
              {preference.newsletter ? "Subscribed" : "Not Subscribed"}
            </p>
            <p>
              <span className="font-medium text-gray-900">
                Push Notifications:
              </span>{" "}
              {preference.pushNotification ? "Enabled" : "Disabled"}
            </p>
            <p>
              <span className="font-medium text-gray-900">Theme:</span>{" "}
              {preference.theme || "—"}
            </p>
            <p>
              <span className="font-medium text-gray-900">Language:</span>{" "}
              {preference.language || "—"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Review;
