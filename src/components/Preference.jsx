import Reacts from "react";
import { Settings } from "lucide-react";
import { useFormContext } from "../context/FormContext";

const Preferences = () => {
  const { formData, errors, handleOnChange, toggle } = useFormContext();

  const { newsletter, pushNotification, theme, language } = formData.preference;
  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center mb-10 text-center">
        <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg mb-4">
          <Settings className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Preferences</h2>
        <p className="text-gray-600 mt-2 max-w-md">
          Customize your experience by setting your preferences below.
        </p>
      </div>

      {/* Preferences Box */}
      <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100">
        {/* Section Title */}
        <h3 className="font-semibold text-lg text-gray-800 mb-6 flex items-center">
          <span className="text-indigo-600 mr-2">💬</span> Communication
          Preferences
        </h3>

        {/* Newsletter Subscription */}
        <div className="flex justify-between items-center border-b border-gray-200 py-4">
          <div>
            <p className="font-medium text-gray-800">Newsletter Subscription</p>
            <p className="text-gray-500 text-sm">
              Receive our weekly newsletter with updates and tips.
            </p>
          </div>
          <button
            onClick={() => toggle("newsletter")}
            className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
              newsletter ? "bg-green-500" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${
                newsletter ? "translate-x-6" : ""
              }`}
            ></span>
          </button>
        </div>

        {/* Push Notifications */}
        <div className="flex justify-between items-center border-b border-gray-200 py-4">
          <div>
            <p className="font-medium text-gray-800">Push Notifications</p>
            <p className="text-gray-500 text-sm">
              Get notified about important updates and messages.
            </p>
          </div>
          <button
            onClick={() => toggle("pushNotification")}
            className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
              pushNotification ? "bg-green-500" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${
                pushNotification ? "translate-x-6" : ""
              }`}
            ></span>
          </button>
        </div>

        {/* Preferences Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
          {/* Theme Preference */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-700 mb-2">
              Theme Preference
            </label>
            <select
              value={theme}
              onChange={handleOnChange}
              name="theme"
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
            >
              <option value="">Select Theme</option>
              <option value="light">Light Mode</option>
              <option value="dark">Dark Mode</option>
            </select>
            {errors.theme && (
              <div className="text-red-500 text-sm">{errors.theme}</div>
            )}
          </div>

          {/* Language */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-700 mb-2">Language</label>
            <select
              value={language}
              name="language"
              onChange={handleOnChange}
              className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
            >
              <option value="">Select Language</option>
              <option value="english">English</option>
              <option value="urdu">Urdu</option>
            </select>
            {errors.language && (
              <div className="text-red-500 text-sm">{errors.language}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preferences;
