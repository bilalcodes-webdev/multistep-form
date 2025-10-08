import React from "react";
import MultiStepsForm from "./components/MultiStepsForm";
import { FormContexProvider } from "./context/FormContext";

const App = () => {
  return (
    <FormContexProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 md:px-8">
        <MultiStepsForm />
      </div>
    </FormContexProvider>
  );
};

export default App;
