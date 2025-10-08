import { createContext, useContext, useState } from "react";

const FormContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useFormContext = () => useContext(FormContext);

export const FormContexProvider = ({ children }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);

  //   Initial Form Data
  const [formData, setFormData] = useState({
    personalInfo: {
      firstName: "",
      lastName: "",
      dob: "",
      gender: "male",
    },
    contactInfo: {
      email: "",
      phoneNumber: "",
      zipCode: "",
      city: "",
      address: "",
    },
    preference: {
      newsletter: false,
      pushNotification: false,
      theme: "",
      language: "",
    },
  });

  // Error State
  const [errors, setErrors] = useState({});

  //   Steps
  const stepMap = {
    1: "personalInfo",
    2: "contactInfo",
    3: "preference",
  };

  // Handle input change based on current step
  const handleOnChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;

    const sectionKey = stepMap[currentStep];
    if (!sectionKey) return;

    setFormData((prev) => ({
      ...prev,
      [sectionKey]: {
        ...prev[sectionKey],
        [name]: fieldValue,
      },
    }));
  };

  // Validate only the current step
  const validate = () => {
    const newErrors = {};

    if (currentStep === 1) {
      const { firstName, lastName, dob } = formData.personalInfo;
      if (!firstName.trim()) newErrors.firstName = "First name is required";
      if (!lastName.trim()) newErrors.lastName = "Last name is required";
      if (!dob.trim()) newErrors.dob = "Date of birth is required";
    }

    if (currentStep === 2) {
      const { email, phoneNumber, zipCode, city, address } =
        formData.contactInfo;
      if (!email.trim()) newErrors.email = "Email is required";
      if (!phoneNumber.trim())
        newErrors.phoneNumber = "Phone number is required";
      if (!zipCode.trim()) newErrors.zipCode = "Zip code is required";
      if (!city.trim()) newErrors.city = "City is required";
      if (!address.trim()) newErrors.address = "Address is required";
    }

    if (currentStep === 3) {
      const { theme, language } = formData.preference;
      if (!theme.trim()) newErrors.theme = "Theme selection is required";
      if (!language.trim())
        newErrors.language = "Language selection is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  //Toglle Preferences On Off
  const toggle = (key) => {
    setFormData((prev) => ({
      ...prev,
      preference: {
        ...prev.preference,
        // preference : preference true hai to false
        [key]: !prev.preference[key],
      },
    }));
  };

  //Move to the next step after validation
  const handleNextStep = () => {
    const isValid = validate();
    if (!isValid) {
      return;
    }

    //Mark current step as completed
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps((prev) => [...prev, currentStep]);
    }

    //Move to next step if not last
    if (currentStep < Object.keys(stepMap).length + 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  //Go back to previous step
  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  //Final form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const isValid = validate();
    if (!isValid) {
      console.log("❌ Validation failed:", errors);
      return;
    }

    // Mark last step as completed
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps((prev) => [...prev, currentStep]);
    }

    alert("Form Submitted See Console For Data");
    console.log("✅ Final Form Data:", formData);
  };

  const steps = [
    {
      id: "1",
      title: "Personal Information",
      description: "Enter your basic details like name and date of birth.",
    },
    {
      id: "2",
      title: "Contact Information",
      description: "Provide your phone number, email, and address details.",
    },
    {
      id: "3",
      title: "Preference",
      description: "Select your communication and account preferences.",
    },
    {
      id: "4",
      title: "Review",
      description: "Verify your information before submitting the form.",
    },
  ];

  const values = {
    steps,
    currentStep,
    setCurrentStep,
    completedSteps,
    formData,
    setFormData,
    handleOnChange,
    handleNextStep,
    handlePrevStep,
    handleSubmit,
    errors,
    validate,
    toggle,
  };

  return <FormContext.Provider value={values}>{children}</FormContext.Provider>;
};
