export default function YourInfo({
  formData,
  setFormData,
  errors,
  handleNext,
}) {
  return (
    <div>
      {/*Mobile View */}
      <div className="relative flex h-[70vh] w-full flex-col overflow-visible bg-[hsl(206,80%,93%)] p-6 sm:hidden">
        <div className="relative z-20 -mt-23 w-full max-w-md rounded-lg bg-white p-6 shadow-md">
          {/*Header */}
          <div className="mt-2 space-y-1">
            <h1 className="font-ubuntu text-3xl font-bold text-[hsl(213,96%,18%)]">
              Personal info
            </h1>
            <p className="text-base text-gray-400">
              Please provide your name, email address, and phone number.
            </p>
          </div>

          {/*Form Inputs*/}

          <form className="mt-5 space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-blue-950">
                  Name
                </label>
                {errors.name && (
                  <p className="ml-3 text-xs whitespace-nowrap text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className={`mt-1 w-full rounded-md border px-3 py-2 font-medium text-blue-950 placeholder-gray-400 placeholder:text-sm focus:outline-none ${
                  errors.name
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-300 focus:border-purple-500"
                }`}
                placeholder="e.g. Stephen King"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-blue-950">
                  Email Address
                </label>
                {errors.email && (
                  <p className="ml-3 text-xs whitespace-nowrap text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className={`mt-1 w-full rounded-md border px-3 py-2 font-medium text-blue-950 placeholder-gray-400 placeholder:text-sm focus:outline-none ${
                  errors.email
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-300 focus:border-purple-500"
                }`}
                placeholder="e.g. stephenking@lorem.com"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="ml-3 text-sm font-medium whitespace-nowrap text-blue-950">
                  Phone Number
                </label>
                {errors.phone && (
                  <p className="text-xs text-red-500">{errors.phone}</p>
                )}
              </div>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className={`mt-1 w-full rounded-md border px-3 py-2 font-medium text-blue-950 placeholder-gray-400 placeholder:text-sm focus:outline-none ${
                  errors.phone
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-300 focus:border-purple-500"
                }`}
                placeholder="e.g. +1 234 567 890"
              />
            </div>
          </form>
        </div>
      </div>
      {/*Next Button */}
      <div className="flex justify-end bg-white px-2 py-2 pt-3 sm:hidden">
        <button
          onClick={handleNext}
          className="cursor-pointer rounded-md bg-blue-950 px-5 py-2 text-sm font-medium text-white hover:bg-blue-800"
        >
          Next Step
        </button>
      </div>

      {/*Desktop view */}
      <div className="hidden sm:block">
        {/*Header */}
        <div className="mt-2 space-y-1">
          <h1 className="font-ubuntu text-3xl font-bold text-[hsl(213,96%,18%)]">
            Personal info
          </h1>
          <p className="text-base text-gray-400">
            Please provide your name, email address, and phone number.
          </p>
        </div>

        {/*Form Inputs*/}

        <form className="space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-blue-950">Name</label>
              {errors.name && (
                <p className="ml-3 text-xs whitespace-nowrap text-red-500">
                  {errors.name}
                </p>
              )}
            </div>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className={`mt-1 w-full rounded-md border px-3 py-2 font-medium text-blue-950 placeholder-gray-400 placeholder:text-sm focus:outline-none ${
                errors.name
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-300 focus:border-purple-500"
              }`}
              placeholder="e.g. Stephen King"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-blue-950">
                Email Address
              </label>
              {errors.email && (
                <p className="ml-3 text-xs whitespace-nowrap text-red-500">
                  {errors.email}
                </p>
              )}
            </div>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className={`mt-1 w-full rounded-md border px-3 py-2 font-medium text-blue-950 placeholder-gray-400 placeholder:text-sm focus:outline-none ${
                errors.email
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-300 focus:border-purple-500"
              }`}
              placeholder="e.g. stephenking@lorem.com"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="ml-3 text-sm font-medium whitespace-nowrap text-blue-950">
                Phone Number
              </label>
              {errors.phone && (
                <p className="text-xs text-red-500">{errors.phone}</p>
              )}
            </div>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className={`mt-1 w-full rounded-md border px-3 py-2 font-medium text-blue-950 placeholder-gray-400 placeholder:text-sm focus:outline-none ${
                errors.phone
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-300 focus:border-purple-500"
              }`}
              placeholder="e.g. +1 234 567 890"
            />
          </div>

          {/*Next Button */}
          <div className="flex justify-end px-2 pt-6">
            <button
              onClick={handleNext}
              className="cursor-pointer rounded-md bg-blue-950 px-5 py-2 text-sm font-medium text-white hover:bg-blue-800"
            >
              Next Step
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
