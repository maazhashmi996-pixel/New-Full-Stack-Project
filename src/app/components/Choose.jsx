import React from "react";

const Choose = () => {
  return (
    <section className="text-gray-600 body-font bg-white px-20 py-20">
      <div className="container mx-auto px-5">
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-bold text-black mb-4">
            Why Choose HukamExpress?
          </h1>
          <p className="mt-2 text-2xl font-semibold text-green-500">
            کیوں حکم ایکسپریس کا انتخاب کریں؟
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg   transition-transform duration-300 hover:scale-110 cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-shield-icon lucide-shield"
              >
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              </svg>
            </div>
            <h2 className="mt-5 text-xl font-bold text-black">100% Reliable</h2>
            <h2 className=" text-lg font-bold text-green-600">
              100% قابل اعتماد
            </h2>
            <p className="text-gray-500 mt-2">
              Professional service with guaranteed delivery
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center text-center cursor-pointer">
            <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg  transition-transform duration-300 hover:scale-110 cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-clock-icon lucide-clock"
              >
                <path d="M12 6v6l4 2" />
                <circle cx="12" cy="12" r="10" />
              </svg>
            </div>
            <h2 className="mt-5 text-xl font-semibold text-black">
              Express Delivery
            </h2>
            <h2 className=" text-xl font-semibold text-green-500">
              تیز ڈیلیوری
            </h2>
            <p className="text-gray-500 mt-2">
              Fast delivery options for urgent needs
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg transition-transform duration-300 hover:scale-110 cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-dollar-sign-icon lucide-dollar-sign"
              >
                <line x1="12" x2="12" y1="2" y2="22" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <h2 className="mt-5 text-xl font-semibold text-black">
              Cash on Delivery
            </h2>
            <h2 className="text-xl font-semibold text-green-500">
              تیز رفتار کام
            </h2>
            <p className="text-gray-500 mt-2">
              Pay when you receive your order
            </p>
          </div>

          {/* Card 4 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg  transition-transform duration-300 hover:scale-110 cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-map-pin-icon lucide-map-pin"
              >
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h2 className="mt-5 text-xl font-semibold text-black">
              Real-time Tracking
            </h2>
            <h2 className=" text-xl font-semibold text-green-500">
              ریئل ٹائم ٹریکنگ
            </h2>
            <p className="text-gray-500 mt-2">
              Track your order every step of the way
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Choose;
