export default function ThankYou() {
  return (
    <div>
      {/*Mobile View */}
      <div className="relative flex h-[70vh] w-full flex-col overflow-visible bg-[hsl(206,80%,93%)] p-6 sm:hidden">
        <div className="relative z-20 -mt-23 w-full max-w-md rounded-lg bg-white p-6 shadow-md">
          {/*Icon Placement */}
          <div className="mt-10 flex flex-col items-center space-y-4 px-4 py-5 text-center">
            {/*Icon Placement */}
            <div
              className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 bg-cover bg-[position:1rem_1rem] bg-center bg-no-repeat"
              style={{
                backgroundImage: 'url("/assets/images/icon-thank-you.svg")',
              }}
            ></div>
            {/*Thank You Message */}
            <h1 className="text-3xl font-bold text-blue-950">Thank You!</h1>
            <p className="max-w-sm text-sm text-gray-400">
              Thanks for confirming your subscription! We hope you have found
              our service useful. If you ever need support, please feel free to
              email us at support@example.com.
            </p>
          </div>
        </div>
      </div>
      {/*Desktop View */}
      <div className="hidden sm:block">
        <div className="mt-10 flex flex-col items-center space-y-4 px-4 py-20 text-center">
          {/*Icon Placement */}
          <div
            className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 bg-cover bg-[position:1rem_1rem] bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url("/assets/images/icon-thank-you.svg")',
            }}
          ></div>
          {/*Thank You Message */}
          <h1 className="text-3xl font-bold text-blue-950">Thank You!</h1>
          <p className="max-w-sm text-sm text-gray-400">
            Thanks for confirming your subscription! We hope you have found our
            service useful. If you ever need support, please feel free to email
            us at support@example.com.
          </p>
        </div>
      </div>
    </div>
  );
}
