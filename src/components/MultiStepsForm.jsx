import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";
import { useFormContext } from "../context/FormContext";
import { stepsIcons } from "../utils/Icons";
import PersonalInfo from "./PersonalInfo";
import ContactInfo from "./ContactInfo";
import Preference from "./Preference";
import Review from "./Review";

const MultiStepsForm = () => {
  const { steps, currentStep, handleNextStep, handlePrevStep, handleSubmit } =
    useFormContext();

  const progressbarwidth = ((currentStep - 1) / (steps.length - 1)) * 100;

  const renderContent = () => {
    switch (currentStep) {
      case 1:
        return <PersonalInfo />;
      case 2:
        return <ContactInfo />;
      case 3:
        return <Preference />;
      case 4:
        return <Review />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-5xl p-6 mx-auto">
      {/* Steps Section */}
      <div className="mb-12 relative">
        <div className="flex items-center justify-between mb-8 relative z-10">
          {steps.map((step) => {
            const Icon = stepsIcons[step.id];
            const isActive = currentStep === Number(step.id);
            const isCompleted = currentStep > Number(step.id);

            return (
              <div className="flex flex-col items-center" key={step.id}>
                <div
                  className={`flex items-center justify-center w-16 h-16 rounded-2xl border transition-all duration-200 ${
                    isCompleted
                      ? "bg-gradient-to-r from-green-600 to-emerald-600 border-green-500 shadow text-white scale-105"
                      : isActive
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 border-blue-600 text-white shadow-lg scale-105"
                      : "bg-white border-gray-300 text-gray-400"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Icon className="w-7 h-7" />
                  )}
                </div>
                <span
                  className={`hidden sm:block sm:mt-3 text-sm font-medium ${
                    isActive || isCompleted
                      ? "text-gray-900 font-bold"
                      : "text-gray-500"
                  }`}
                >
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>

        {/* Mobile Progress Bar */}
        <div className="sm:hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-black text-gray-700">
              Steps Length
            </span>
            <span className="text-sm font-medium text-gray-600">
              Steps Title
            </span>
          </div>
          <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-[width] duration-500 ease-in-out"
              style={{ width: `${progressbarwidth}%` }}
            />
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white/80 border border-gray-200/20 shadow-2xl backdrop-blur-2xl rounded-2xl p-10 mb-10">
        {renderContent()}
      </div>

      {/* Form Navigation */}
      <div className="flex items-center justify-between">
        {/* Previous Button */}
        <button
          onClick={handlePrevStep}
          className={`group flex items-center justify-center px-8 py-4 rounded-2xl font-semibold transition-all duration-300 ${
            currentStep === 1
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md hover:shadow-lg hover:translate-y-[-2px]"
          }`}
          disabled={currentStep === 1}
        >
          <ChevronLeft
            className={`w-4 h-4 mr-2 transform transition-transform duration-300 ${
              currentStep !== 1 ? "group-hover:-translate-x-1" : ""
            }`}
          />
          Previous
        </button>

        {/* Next or Submit Button */}
        {currentStep < steps.length ? (
          <button
            onClick={handleNextStep}
            className={`group flex items-center justify-center px-8 py-4 rounded-2xl font-semibold transition-all duration-300 ${
              currentStep === steps.length
                ? "bg-gray-400 text-gray-200"
                : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md hover:shadow-lg hover:translate-y-[-2px]"
            }`}
          >
            Save && Next
            <ChevronRight className="w-4 h-4 ml-2 transform transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="flex items-center justify-center bg-gradient-to-r from-gray-600 to-emerald-600 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 text-white"
          >
            Submit Registration
          </button>
        )}
      </div>
    </div>
  );
};

export default MultiStepsForm;
