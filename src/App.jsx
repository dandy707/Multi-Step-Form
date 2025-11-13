import ThankYou from "./Components/ThankYou";
import YourInfo from "./Components/YourInfo";
import SelectPlan from "./Components/SelectPlans";
import AddOns from "./Components/AddOns";
import FinishingUp from "./Components/FinishingUp";
import SideBar from "./Components/SideBar";
import { useState } from "react";

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    plan: "",
    addOns: [],
  });

  const [errors, setErrors] = useState({});

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "This field is required";
    if (!formData.email) newErrors.email = "This field is required";
    if (!formData.phone) newErrors.phone = "This field is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    // Validate only on Step 1 for now
    if (currentStep === 1 && !validateStep1()) return;

    if (currentStep < 4) setCurrentStep((prev) => prev + 1); // Prevent going beyond ThankYou
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };

  const handleConfirm = () => {
    setCurrentStep(5);
  };

  // GLOBAL STATE
  const [billingType, setBillingType] = useState("monthly");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedAddOns, setSelectedAddOns] = useState([]);

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <YourInfo
            formData={formData}
            setFormData={setFormData}
            errors={errors}
            handleNext={handleNext}
          />
        );
      case 2:
        return (
          <SelectPlan
            handleNext={handleNext}
            handlePrev={handlePrev}
            billingType={billingType}
            setBillingType={setBillingType}
            selectedPlan={selectedPlan}
            setSelectedPlan={setSelectedPlan}
          />
        );
      case 3:
        return (
          <AddOns
            handleNext={handleNext}
            handlePrev={handlePrev}
            billingType={billingType}
            selectedAddOns={selectedAddOns}
            setSelectedAddOns={setSelectedAddOns}
            selectedPlan={selectedPlan}
          />
        );
      case 4:
        return (
          <FinishingUp
            handlePrev={handlePrev}
            handleConfirm={handleConfirm}
            selectedPlan={selectedPlan}
            selectedAddOns={selectedAddOns}
            billingType={billingType}
            setCurrentStep={setCurrentStep}
          />
        );
      case 5:
        return <ThankYou />;
      default:
        return null;
    }
  };
  return (
    <div className="min-h-screen bg-[hsl(206,97%,93%)]">
      {/* Desktop Card Layout */}
      <div className="hidden min-h-screen items-center justify-center sm:flex">
        <div className="flex w-full max-w-[900px] overflow-hidden rounded-lg bg-white shadow-lg sm:min-h-[500px] sm:flex-row">
          <SideBar currentStep={currentStep} setCurrentStep={setCurrentStep} />
          <div className="flex-1 p-10">{renderStep()}</div>
        </div>
      </div>

      {/* Mobile Full Screen Layout */}
      <div className="sm:hidden">
        <SideBar currentStep={currentStep} setCurrentStep={setCurrentStep} />
        {renderStep()}
      </div>
    </div>
  );
}
