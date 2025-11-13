export default function selectPlan({
  handleNext,
  handlePrev,
  billingType,
  setBillingType,
  setSelectedPlan,
}) {
  return (
    <div>
      {/*Mobile View */}
      <div className="relative flex h-[70vh] w-full flex-col overflow-visible bg-[hsl(206,80%,93%)] p-6 sm:hidden">
        <div className="relative z-20 -mt-23 w-full max-w-md rounded-lg bg-white p-6 shadow-md">
          {/*Header Mobile */}
          <div className="mt-2 space-y-1">
            <h1 className="font-ubuntu text-3xl font-bold text-[hsl(213,96%,18%)]">
              Select your plan
            </h1>
            <p className="text-base text-gray-400">
              You have the option of monthly or yearly billing.
            </p>
          </div>

          {/*Plan Card*/}
          <div className="mt-4 flex flex-col gap-4 sm:flex-row">
            {/*Arcade Plan */}
            <div
              tabIndex={0}
              className={`flex flex-1 cursor-pointer flex-row items-center gap-3 rounded-lg border border-gray-300 p-2 hover:border-blue-600 focus:border-purple-900 focus:bg-[hsl(206,97%,98%)] focus:outline-none sm:flex-col sm:items-start sm:gap-0 sm:p-4 ${
                billingType === "monthly" ? "h-40" : "h-45"
              }`}
              onClick={() =>
                setSelectedPlan({
                  name: "Arcade",
                  price: billingType === "monthly" ? 9 : 90,
                })
              }
            >
              <div
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 bg-contain bg-center bg-no-repeat"
                style={{
                  backgroundImage: 'url("/assets/images/icon-arcade.svg")',
                }}
              ></div>
              {/* Title */}
              <div className="flex flex-col">
                <h2 className="mb-1 text-base font-semibold text-blue-950">
                  Arcade
                </h2>
                <p className="text-sm text-gray-400">
                  ${billingType === "monthly" ? 9 : 90}/
                  {billingType === "monthly" ? "mo" : "yr"}
                </p>
                {billingType === "yearly" && (
                  <p className="text-xs font-medium text-blue-900">
                    2 months free
                  </p>
                )}
              </div>
            </div>
            {/*Advanced Plan */}
            <div
              tabIndex={0}
              className={`flex flex-1 cursor-pointer flex-row items-center gap-3 rounded-lg border border-gray-300 p-2 hover:border-blue-600 focus:border-purple-900 focus:bg-[hsl(206,97%,98%)] focus:outline-none sm:flex-col sm:items-start sm:gap-0 sm:p-4 ${
                billingType === "monthly" ? "h-40" : "h-45"
              }`}
              onClick={() =>
                setSelectedPlan({
                  name: "  Advanced",
                  price: billingType === "monthly" ? 12 : 120,
                })
              }
            >
              <div
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 bg-contain bg-center bg-no-repeat"
                style={{
                  backgroundImage: 'url("/assets/images/icon-advanced.svg")',
                }}
              ></div>
              {/* Title */}
              <div className="flex flex-col">
                <h2 className="mb-1 text-base font-semibold text-blue-950">
                  Advanced
                </h2>
                <p className="text-sm text-gray-400">
                  ${billingType === "monthly" ? 12 : 120}/
                  {billingType === "monthly" ? "mo" : "yr"}
                </p>

                {billingType === "yearly" && (
                  <p className="text-xs font-medium text-blue-900">
                    2 months free
                  </p>
                )}
              </div>
            </div>
            {/*Pro Plan */}

            <div
              tabIndex={0}
              className={`flex flex-1 cursor-pointer flex-row items-center gap-3 rounded-lg border border-gray-300 p-2 hover:border-blue-600 focus:border-purple-900 focus:bg-[hsl(206,97%,98%)] focus:outline-none sm:flex-col sm:items-start sm:gap-0 sm:p-4 ${
                billingType === "monthly" ? "h-40" : "h-45"
              }`}
              onClick={() =>
                setSelectedPlan({
                  name: "Pro",
                  price: billingType === "monthly" ? 15 : 150,
                })
              }
            >
              <div
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 bg-contain bg-center bg-no-repeat"
                style={{
                  backgroundImage: 'url("/assets/images/icon-pro.svg")',
                }}
              ></div>
              {/* Title */}
              <div className="flex flex-col">
                <h2 className="mb-1 text-base font-semibold text-blue-950">
                  Pro
                </h2>
                <p className="text-sm text-gray-400">
                  ${billingType === "monthly" ? 15 : 150}/
                  {billingType === "monthly" ? "mo" : "yr"}
                </p>

                {billingType === "yearly" && (
                  <p className="text-xs font-medium text-blue-900">
                    2 months free
                  </p>
                )}
              </div>
            </div>
          </div>
          {/*Monthly/Yearly Toggle Button */}
          <div className="rounded-full-w-[200px] mt-4 flex items-center justify-center rounded-lg bg-gray-100 p-5">
            <span
              className={`text-sm font-medium ${
                billingType === "monthly" ? "text-blue-950" : "text-gray-500"
              }`}
            >
              Monthly
            </span>
            <div
              className={`relative mx-5 h-5 w-10 cursor-pointer rounded-full ${
                billingType === "monthly" ? "bg-blue-950" : "bg-gray-300"
              }`}
              onClick={() =>
                setBillingType(billingType === "monthly" ? "yearly" : "monthly")
              }
            >
              <span
                className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-md transition-all duration-300 ${
                  billingType === "monthly" ? "left-0.5" : "right-0.5"
                }`}
              ></span>
            </div>
            <span
              className={`text-sm font-medium ${
                billingType === "yearly" ? "text-blue-950" : "text-gray-500"
              }`}
            >
              Yearly
            </span>
          </div>
        </div>
      </div>

      {/*Navigation Button */}
      <div className="mt-15 flex justify-between bg-white px-2 py-2 pt-3 sm:hidden">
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
            <h1 className="font-ubuntu text-3xl font-bold text-[hsl(213,96%,18%)]">
              Select your plan
            </h1>
            <p className="text-base text-gray-400">
              You have the option of monthly or yearly billing.
            </p>
          </div>

          {/*Plan Card*/}
          <div className="flex flex-col gap-4 sm:flex-row">
            {/*Arcade Plan */}

            <div
              tabIndex={0}
              className={`flex flex-1 cursor-pointer flex-row items-center gap-3 rounded-lg border border-gray-300 p-2 hover:border-blue-600 focus:border-purple-900 focus:bg-[hsl(206,97%,98%)] focus:outline-none sm:flex-col sm:items-start sm:gap-0 sm:p-4 ${
                billingType === "monthly" ? "h-40" : "h-45"
              }`}
              onClick={() =>
                setSelectedPlan({
                  name: "  Arcade",
                  price: billingType === "monthly" ? 9 : 90,
                })
              }
            >
              <div
                className="mb-8 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 bg-contain bg-center bg-no-repeat"
                style={{
                  backgroundImage: 'url("/assets/images/icon-arcade.svg")',
                }}
              ></div>
              {/* Title */}
              <h2 className="mb-1 text-base font-semibold text-blue-950">
                Arcade
              </h2>
              {/* Price */}
              <p className="mb-1 text-sm text-gray-400">
                ${billingType === "monthly" ? 9 : 90}/
                {billingType === "monthly" ? "mo" : "yr"}
              </p>
              {billingType === "yearly" && (
                <p className="text-xs font-medium text-blue-900">
                  2 months free
                </p>
              )}
            </div>
            {/*Advanced Plan */}
            <div
              tabIndex={0}
              className={`flex flex-1 cursor-pointer flex-row items-center gap-3 rounded-lg border border-gray-300 p-2 hover:border-blue-600 focus:border-purple-900 focus:bg-[hsl(206,97%,98%)] focus:outline-none sm:flex-col sm:items-start sm:gap-0 sm:p-4 ${
                billingType === "monthly" ? "h-40" : "h-45"
              }`}
              onClick={() =>
                setSelectedPlan({
                  name: "Advanced",
                  price: billingType === "monthly" ? 12 : 120,
                })
              }
            >
              <div
                className="mb-8 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 bg-contain bg-center bg-no-repeat"
                style={{
                  backgroundImage: 'url("/assets/images/icon-advanced.svg")',
                }}
              ></div>
              {/* Title */}
              <h2 className="mb-1 text-base font-semibold text-blue-950">
                Advanced
              </h2>
              {/* Price */}
              <p className="mb-1 text-sm text-gray-400">
                ${billingType === "monthly" ? 12 : 120}/
                {billingType === "monthly" ? "mo" : "yr"}
              </p>

              {billingType === "yearly" && (
                <p className="text-xs font-medium text-blue-900">
                  2 months free
                </p>
              )}
            </div>
            {/*Pro Plan */}
            <div
              tabIndex={0}
              className={`flex flex-1 cursor-pointer flex-row items-center gap-3 rounded-lg border border-gray-300 p-2 hover:border-blue-600 focus:border-purple-900 focus:bg-[hsl(206,97%,98%)] focus:outline-none sm:flex-col sm:items-start sm:gap-0 sm:p-4 ${
                billingType === "monthly" ? "h-40" : "h-45"
              }`}
              onClick={() =>
                setSelectedPlan({
                  name: "Pro",
                  price: billingType === "monthly" ? 15 : 150,
                })
              }
            >
              <div
                className="mb-8 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 bg-contain bg-center bg-no-repeat"
                style={{
                  backgroundImage: 'url("/assets/images/icon-pro.svg")',
                }}
              ></div>
              {/* Title */}
              <h2 className="mb-1 text-base font-semibold text-blue-950">
                Pro
              </h2>
              {/* Price */}
              <p className="mb-1 text-sm text-gray-400">
                ${billingType === "monthly" ? 15 : 150}/
                {billingType === "monthly" ? "mo" : "yr"}
              </p>

              {billingType === "yearly" && (
                <p className="text-xs font-medium text-blue-900">
                  2 months free
                </p>
              )}
            </div>
          </div>
          {/*Monthly/Yearly Toggle Button */}
          <div className="rounded-full-w-[200px] mt-4 flex items-center justify-center rounded-lg bg-gray-100 p-5">
            <span className="text-sm font-medium text-blue-950">Monthly</span>
            <div
              className={`relative mx-5 h-5 w-10 cursor-pointer rounded-full ${
                billingType === "monthly" ? "bg-blue-950" : "bg-gray-300"
              }`}
              onClick={() =>
                setBillingType(billingType === "monthly" ? "yearly" : "monthly")
              }
            >
              <span
                className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-md transition-all duration-300 ${
                  billingType === "monthly" ? "left-0.5" : "right-0.5"
                }`}
              ></span>
            </div>
            <span className="text-sm font-medium text-gray-500">Yearly</span>
          </div>

          {/*Navigation Button */}
          <div className="mt-15 flex justify-between">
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
