import React, { useEffect } from "react";

export default function FinishingUp({
  handlePrev,
  handleConfirm,
  selectedPlan,
  selectedAddOns,
  billingType,
  setCurrentStep,
}) {
  useEffect(() => {
    // If no plan is selected, go back to SelectPlan (step 2)
    if (!selectedPlan) {
      setCurrentStep(2);
    }
    // If plan is selected but no add-ons, go to AddOns (step 3)
    else if (selectedPlan && (!selectedAddOns || selectedAddOns.length === 0)) {
      setCurrentStep(3);
    }
    // Otherwise, stay on FinishingUp (step 4)
  }, [selectedPlan, selectedAddOns, setCurrentStep]);

  // Render nothing while redirecting
  if (!selectedPlan || !selectedAddOns) return null;

  const addonsTotal = selectedAddOns.reduce((sum, addon) => {
    return sum + addon.price;
  }, 0);
  const total = selectedPlan.price + addonsTotal;
  return (
    <div>
      {/*Mobile View */}
      <div className="relative flex h-[70vh] w-full flex-col overflow-visible bg-[hsl(206,80%,93%)] p-6 sm:hidden">
        <div className="relative z-20 -mt-18 w-full max-w-md rounded-lg bg-white p-6 shadow-md">
          {/*Header Mobile */}
          <div className="mt-2 space-y-1">
            <h1 className="text-3xl font-bold text-blue-950">Finishing up</h1>
            <p className="text-base text-gray-400">
              Double-check everything looks OK before confirming.
            </p>
          </div>
          {/*Summary Box */}
          <div className="mt-4 rounded-lg bg-blue-50 p-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-md font-semibold text-blue-950">
                  {selectedPlan.name} (
                  {billingType === "monthly" ? "Monthly" : "Yearly"})
                </h2>
                <button className="text-xs text-gray-400 underline hover:text-blue-600">
                  Change
                </button>
              </div>
              <span className="font-semibold text-blue-900">
                ${selectedPlan.price}/{billingType === "monthly" ? "mo" : "yr"}
              </span>
            </div>

            {/* Divider inside this summary box */}
            <div className="mt-4 h-[1px] w-full bg-gray-300"></div>

            {/*Online service */}
            <div className="mt-3 flex justify-between text-gray-400">
              <span>{selectedAddOns[0].name}</span>
              <span className="text-blue-950">
                +${selectedAddOns[0].price}/
                {billingType === "monthly" ? "mo" : "yr"}
              </span>
            </div>

            {/*Larger storage */}
            <div className="mt-3 flex justify-between text-gray-400">
              <span>{selectedAddOns[1].name}</span>
              <span className="text-blue-950">
                +${selectedAddOns[1].price}/
                {billingType === "monthly" ? "mo" : "yr"}
              </span>
            </div>
          </div>

          {/*Total Amount */}
          <div className="mt-5 flex justify-between">
            <span className="font-normal text-gray-400">
              Total({billingType === "monthly" ? "per month" : "per year"})
            </span>
            <span className="font-semibold text-blue-900">
              +${total}/{billingType === "monthly" ? "mo" : "yr"}
            </span>
          </div>
        </div>
      </div>

      {/*Navigation Button */}
      <div className="mt-20 flex justify-between bg-white px-2 py-2 pt-3 sm:hidden">
        <button
          onClick={handlePrev}
          type="button"
          className="cursor-pointer rounded-md border border-gray-50 px-2 py-2 text-gray-500 hover:text-blue-950"
        >
          Go Back
        </button>

        <button
          onClick={handleConfirm}
          type="button"
          className="cursor-pointer rounded-md bg-blue-950 px-3 py-1 text-white hover:bg-blue-800"
        >
          Confirm
        </button>
      </div>

      {/*Desktop View */}
      <div className="hidden sm:block">
        <div className="space-y-6">
          {/*Header */}
          <div className="mt-2 space-y-1">
            <h1 className="text-3xl font-bold text-blue-950">Finishing up</h1>
            <p className="text-base text-gray-400">
              Double-check everything looks OK before confirming.
            </p>
          </div>
          {/*Summary Box */}
          <div className="rounded-lg bg-blue-50 p-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-md font-semibold text-blue-950">
                  {selectedPlan.name} (
                  {billingType === "monthly" ? "Monthly" : "Yearly"})
                </h2>
                <button
                  onClick={() => setCurrentStep(2)}
                  className="cursor-pointer text-xs text-gray-400 underline hover:text-blue-600"
                >
                  Change
                </button>
              </div>
              <span className="font-semibold text-blue-900">
                ${selectedPlan.price}/{billingType === "monthly" ? "mo" : "yr"}
              </span>
            </div>

            {/* Divider inside this summary box */}
            <div className="mt-4 h-[1px] w-full bg-gray-300"></div>

            {/*AddOns service */}
            {selectedAddOns.length > 0 ? (
              selectedAddOns.map((addon, index) => (
                <div
                  key={index}
                  className="mt-3 flex justify-between text-gray-400"
                >
                  <span>{addon.name}</span>
                  <span className="text-blue-950">
                    +${addon.price}/{billingType === "monthly" ? "mo" : "yr"}
                  </span>
                </div>
              ))
            ) : (
              <span className="mt-3 text-gray-400">No add-ons selected</span>
            )}
          </div>

          {/*Total Amount */}
          <div className="flex justify-between">
            <span className="font-normal text-gray-400">
              Total({billingType === "monthly" ? "per month" : "per year"})
            </span>
            <span className="font-semibold text-blue-900">
              +${total}/{billingType === "monthly" ? "mo" : "yr"}
            </span>
          </div>
          {/*Navigation Button */}
          <div className="mt-20 flex justify-between">
            <button
              onClick={handlePrev}
              type="button"
              className="cursor-pointer rounded-md border border-gray-50 px-2 py-2 text-gray-500 hover:text-blue-950"
            >
              Go Back
            </button>

            <button
              onClick={handleConfirm}
              type="button"
              className="cursor-pointer rounded-md bg-blue-950 px-3 py-1 text-white hover:bg-blue-800"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
