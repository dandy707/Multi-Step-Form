export default function SideBar({ currentStep, setCurrentStep }) {
  const steps = [
    { id: 1, label: "YOUR INFO" },
    { id: 2, label: "SELECT PLAN" },
    { id: 3, label: "ADD-ONS" },
    { id: 4, label: "SUMMARY" },
  ];
  return (
    <div>
      {/*Mobile View Sidebar*/}
      <div className="relative flex w-full flex-col items-center sm:hidden">
        <div
          className="flex h-40 w-full items-start rounded-none bg-cover bg-center p-4"
          style={{
            backgroundImage: 'url("/assets/images/bg-sidebar-mobile.svg")',
          }}
        >
          {/*Number Circles on mobile */}
          <div className="mx-auto mt-4 flex gap-4">
            {steps.map((step) => (
              <span
                key={step.id}
                tabIndex={0}
                className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white font-semibold transition-all duration-200 ${
                  currentStep === step.id
                    ? "bg-blue-200 text-blue-950"
                    : "text-white hover:bg-blue-400/20"
                }`}
                onClick={() => setCurrentStep(step.id)}
              >
                {step.id}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop View */}
      <div
        className="hidden h-full flex-col justify-between bg-cover bg-[position:1rem_1rem] bg-center bg-no-repeat p-6 text-white sm:flex"
        style={{
          backgroundImage: 'url("/assets/images/bg-sidebar-desktop.svg")',
        }}
      >
        <div className="space-y-4">
          {steps.map((step) => (
            <button
              key={step.id}
              onClick={() => setCurrentStep(step.id)}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left"
            >
              <div className="flex items-center gap-3">
                <span
                  tabIndex={0}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border border-white font-semibold transition-all duration-200 ${
                    currentStep === step.id
                      ? "bg-blue-200 text-blue-950"
                      : "text-white hover:bg-blue-400/20"
                  }`}
                >
                  {step.id}
                </span>

                <div className="flex flex-col">
                  <span className="text-[12px] tracking-widest text-gray-300">
                    STEP {step.id}
                  </span>
                  <span className="text-sm font-semibold uppercase">
                    {step.label}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
