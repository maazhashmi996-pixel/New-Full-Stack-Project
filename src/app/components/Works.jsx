import React from "react";

const Works = () => {
  return (
    <section className="text-gray-600 body-font bg-white px-6 md:px-20 py-20">
      <div className="container mx-auto">
        <div className="flex flex-col text-center w-full mb-20">
          <h1 className="sm:text-4xl text-3xl font-bold text-gray-900">
            How It Works
          </h1>
          <p className="text-xl mt-2 text-blue-600">یہ کیسے کام کرتا ہے؟</p>
        </div>

        {/* Three Steps in ONE Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center">
            <span className="text-5xl font-extrabold text-blue-200 mb-3">
              01
            </span>
            <div className="w-24 h-24 bg-blue-600 rounded-full flex justify-center items-center shadow-xl mb-5 transition-transform duration-300 hover:scale-110">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Order via WhatsApp
            </h2>
            <p className="leading-relaxed mt-2 text-blue-600 font-semibold">
              واتس ایپ پر آرڈر کریں
            </p>
            <p className="leading-relaxed mt-2 text-gray-700">
              Send us your order details through WhatsApp
            </p>
            <p className="leading-relaxed mt-2 text-gray-700 font-semibold">
              واٹس ایپ کے ذریعے آرڈر کی تفصیلات بھیجیں
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center">
            <span className="text-5xl font-extrabold text-blue-200 mb-3">
              02
            </span>
            <div className="w-24 h-24 bg-blue-600 rounded-full flex justify-center items-center shadow-xl mb-5 transition-transform duration-300 hover:scale-110">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 10a4 4 0 0 1-8 0" />
                <path d="M3.103 6.034h17.794" />
                <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900">
              We Shop for You
            </h2>
            <p className="leading-relaxed mt-2 font-semibold text-blue-600">
              ہم آپ کے لیے خریداری کریں گے
            </p>
            <p className="leading-relaxed mt-2 text-gray-700">
              Our team purchases your items with care
            </p>
            <p className="leading-relaxed mt-2 font-semibold text-gray-600">
              ہماری ٹیم احتیاط سے آپ کا سامان خریدتی ہے
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center">
            <span className="text-5xl font-extrabold text-blue-200 mb-3">
              03
            </span>
            <div className="w-24 h-24 bg-blue-600 rounded-full flex justify-center items-center shadow-xl mb-5 transition-transform duration-300 hover:scale-110">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                <path d="M15 18H9" />
                <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                <circle cx="17" cy="18" r="2" />
                <circle cx="7" cy="18" r="2" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Express Delivery
            </h2>
            <p className="leading-relaxed mt-2 font-semibold text-blue-600">
              تیز ڈیلیوری
            </p>
            <p className="leading-relaxed mt-2 text-gray-700">
              Fast delivery right to your doorstep
            </p>
            <p className="leading-relaxed mt-2 font-semibold text-gray-600">
              آپ کے دروازے تک تیز ڈیلیوری
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Works;
