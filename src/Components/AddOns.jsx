export default function AddOns({
  handlePrev,
  handleNext,
  selectedAddOns,
  setSelectedAddOns,
  billingType,
}) {
  const handleAddonSelect = (addon) => {
    setSelectedAddOns((prev) => {
      const exists = prev.find((item) => item.name === addon.name);

      if (exists) {
        return prev.filter((item) => item.name !== addon.name);
      }

      return [...prev, addon];
    });
  };
  return (
    <div>
      {/*Mobile View */}
      <div className="relative flex h-[70vh] w-full flex-col overflow-visible bg-[hsl(206,80%,93%)] p-6 sm:hidden">
        <div className="relative z-20 -mt-23 w-full max-w-md rounded-lg bg-white p-6 shadow-md">
          {/*Header Mobile */}
          <div className="mt-2 space-y-1">
            <h1 className="text-3xl font-bold text-blue-950">Pick add-ons</h1>
            <p className="text-base text-gray-400">
              Add-ons help enhance your gaming experience.
            </p>
          </div>

          {/*Add-Ons List */}
          <div className="mt-4 space-y-3">
            {/*Online Services */}
            <label
              tabIndex={0}
              onClick={() =>
                handleAddonSelect({
                  name: "Online service",
                  price: billingType === "monthly" ? 1 : 10,
                })
              }
              className="flex cursor-pointer items-center gap-4 rounded-lg border border-gray-300 p-2 focus-within:border-blue-900 focus-within:bg-[hsl(206,97%,98%)] hover:border-blue-600 focus:outline-none sm:p-4"
            >
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={selectedAddOns.some(
                  (item) => item.name === "Online service",
                )}
              />
              <div className="flex-1">
                <h2 className="text-base font-semibold text-blue-900">
                  Online service
                </h2>
                <p className="text-sm text-gray-400">
                  Access to multiplayer games
                </p>
              </div>
              <p className="text-sm text-blue-800">
                +$
                {billingType === "monthly" ? 1 : 10}/
                {billingType === "monthly" ? "mo" : "yr"}
              </p>
            </label>

            {/*Larger storage */}
            <label
              tabIndex={0}
              onClick={() =>
                handleAddonSelect({
                  name: "Larger storage",
                  price: billingType === "monthly" ? 2 : 20,
                })
              }
              className="flex cursor-pointer items-center gap-4 rounded-lg border border-gray-300 p-2 focus-within:border-blue-900 focus-within:bg-[hsl(206,97%,98%)] hover:border-blue-600 focus:outline-none sm:p-4"
            >
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={selectedAddOns.some(
                  (item) => item.name === "Larger storage",
                )}
              />
              <div className="flex-1">
                <h2 className="text-base font-semibold text-blue-900">
                  Larger Storage
                </h2>
                <p className="text-sm text-gray-400">Extra 1TB of cloud save</p>
              </div>
              <p className="text-sm text-blue-800">
                ${billingType === "monthly" ? 2 : 20}/
                {billingType === "monthly" ? "mo" : "yr"}
              </p>
            </label>

            {/*Customizable profile */}
            <label
              tabIndex={0}
              onClick={() =>
                handleAddonSelect({
                  name: "Customizable profile",
                  price: billingType === "monthly" ? 2 : 20,
                })
              }
              className="flex cursor-pointer items-center gap-4 rounded-lg border border-gray-300 p-2 focus-within:border-blue-900 focus-within:bg-[hsl(206,97%,98%)] hover:border-blue-600 focus:outline-none sm:p-4"
            >
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={selectedAddOns.some(
                  (item) => item.name === "Customizable profile",
                )}
              />
              <div className="flex-1">
                <h2 className="text-base font-semibold text-blue-900">
                  Customizable Profile
                </h2>
                <p className="text-sm text-gray-400">
                  Custom theme on your profile
                </p>
              </div>
              <p className="text-sm text-blue-800">
                ${billingType === "monthly" ? 2 : 20}/
                {billingType === "monthly" ? "mo" : "yr"}
              </p>
            </label>
          </div>
        </div>
      </div>

      {/*Navigation Button */}
      <div className="mt-10 flex justify-between bg-white px-2 py-2 pt-3 sm:hidden">
        <button
          onClick={handlePrev}
          type="button"
          className="cursor-pointer rounded-md border border-gray-50 px-2 py-2 text-gray-500 hover:text-blue-950"
        >
          Go Back
        </button>

        <button
          onClick={handleNext}
          type="button"
          className="cursor-pointer rounded-md bg-blue-950 px-3 py-1 text-white hover:bg-blue-800"
        >
          Next Step
        </button>
      </div>

      {/*Desktop View */}
      <div className="hidden sm:block">
        <div className="space-y-6">
          {/*Header */}
          <div className="mt-2 space-y-1">
            <h1 className="text-3xl font-bold text-blue-950">Pick add-ons</h1>
            <p className="text-base text-gray-400">
              Add-ons help enhance your gaming experience.
            </p>
          </div>

          {/*Add-Ons List */}
          <div className="space-y-3">
            {/*Online Services */}
            <label
              tabIndex={0}
              onClick={() =>
                handleAddonSelect({
                  name: "Online service",
                  price: billingType === "monthly" ? 1 : 10,
                })
              }
              className="flex cursor-pointer items-center gap-4 rounded-lg border border-gray-300 p-4 focus-within:border-blue-900 focus-within:bg-[hsl(206,97%,98%)] hover:border-blue-600 focus:outline-none"
            >
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={selectedAddOns.some(
                  (item) => item.name === "Online service",
                )}
              />
              <div className="flex-1">
                <h2 className="text-base font-semibold text-blue-900">
                  Online service
                </h2>
                <p className="text-sm text-gray-400">
                  Access to multiplayer games
                </p>
              </div>
              <p className="text-sm text-blue-800">
                +$
                {billingType === "monthly" ? 1 : 10}/
                {billingType === "monthly" ? "mo" : "yr"}
              </p>
            </label>

            {/*Larger storage */}
            <label
              tabIndex={0}
              onClick={() =>
                handleAddonSelect({
                  name: "Larger storage",
                  price: billingType === "monthly" ? 2 : 20,
                })
              }
              className="flex cursor-pointer items-center gap-4 rounded-lg border border-gray-300 p-4 focus-within:border-blue-900 focus-within:bg-[hsl(206,97%,98%)] hover:border-blue-600 focus:outline-none"
            >
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={selectedAddOns.some(
                  (item) => item.name === "Larger storage",
                )}
              />
              <div className="flex-1">
                <h2 className="text-base font-semibold text-blue-900">
                  Larger Storage
                </h2>
                <p className="text-sm text-gray-400">Extra 1TB of cloud save</p>
              </div>
              <p className="text-sm text-blue-800">
                ${billingType === "monthly" ? 2 : 20}/
                {billingType === "monthly" ? "mo" : "yr"}
              </p>
            </label>

            {/*Customizable profile */}
            <label
              tabIndex={0}
              onClick={() =>
                handleAddonSelect({
                  name: "Customizable profile",
                  price: billingType === "monthly" ? 2 : 20,
                })
              }
              className="flex cursor-pointer items-center gap-4 rounded-lg border border-gray-300 p-4 focus-within:border-blue-900 focus-within:bg-[hsl(206,97%,98%)] hover:border-blue-600 focus:outline-none"
            >
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={selectedAddOns.some(
                  (item) => item.name === "Customizable profile",
                )}
              />
              <div className="flex-1">
                <h2 className="text-base font-semibold text-blue-900">
                  Customizable Profile
                </h2>
                <p className="text-sm text-gray-400">
                  Custom theme on your profile
                </p>
              </div>
              <p className="text-sm text-blue-800">
                ${billingType === "monthly" ? 2 : 20}/
                {billingType === "monthly" ? "mo" : "yr"}
              </p>
            </label>
          </div>
          {/*Navigation Button */}
          <div className="mt-10 flex justify-between">
            <button
              onClick={handlePrev}
              type="button"
              className="cursor-pointer rounded-md border border-gray-50 px-2 py-2 text-gray-500 hover:text-blue-950"
            >
              Go Back
            </button>

            <button
              onClick={handleNext}
              type="button"
              className="cursor-pointer rounded-md bg-blue-950 px-3 py-1 text-white hover:bg-blue-800"
            >
              Next Step
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
