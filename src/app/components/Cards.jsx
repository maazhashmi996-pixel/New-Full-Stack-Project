"use client";
import React, { memo } from "react";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 1, ease: "easeOut" },
  }),
};

const Card = memo(({ service, index }) => {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="relative group overflow-hidden rounded-2xl border-2 border-gray-300 cursor-pointer transition-all duration-300"
    >
      {/* Hover Gradient Sweep */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>

      <div className="relative z-10 p-4 sm:p-5 md:p-6 flex items-start gap-4 sm:gap-5 md:gap-6 min-h-[190px]">
        {/* Icon BG */}
        <div
          className={`flex-shrink-0 flex items-center justify-center rounded-xl p-3 sm:p-4 md:p-4 
            ${service.bg} transition-all duration-300 group-hover:bg-white/10`}
        >
          <div className="text-lg sm:text-xl md:text-2xl group-hover:text-white transition duration-300">
            {service.icon}
          </div>
        </div>

        {/* TEXT AREA */}
        <div className="flex-1 flex flex-col">
          <h3 className="text-lg sm:text-xl md:text-xl font-bold text-gray-900 group-hover:text-white transition duration-300">
            {service.title}
          </h3>

          <p className="text-gray-700 text-sm sm:text-base md:text-lg urdu group-hover:text-green-400 transition duration-300">
            {service.urdu}
          </p>

          <p className="text-gray-500 text-xs sm:text-sm md:text-sm mt-1 sm:mt-2 md:mt-2 group-hover:text-gray-300 transition duration-300">
            {service.desc}
          </p>
        </div>
      </div>
    </motion.div>
  );
});

const Cards = () => {
  const services = [
    {
      title: "Food & Meals",
      urdu: "کھانا اور کھانے",
      desc: "Fresh meals delivered fast",
      bg: "bg-gradient-to-br from-orange-400 to-red-500",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="25"
          height="25"
          // viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 14l-1 1M13.75 18.25l-1.25 1.42M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12M18.8 9.3a1 1 0 0 0 2.1 7.7M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z" />
        </svg>
      ),
    },
    {
      title: "Medicine & Healthcare",
      urdu: "دوائیاں اور صحت",
      desc: "Urgent medical supplies",
      bg: "bg-gradient-to-br from-blue-400 to-blue-600",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="25"
          height="25"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10.5 20.5l10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
          <path d="M8.5 8.5l7 7" />
        </svg>
      ),
    },
    {
      title: "Groceries & Daily Needs",
      urdu: "گروسری اور روزمرہ",
      desc: "Daily essentials delivered",
      bg: "bg-gradient-to-br from-green-400 to-green-600",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      ),
    },
    {
      title: "Documents & Parcels",
      urdu: "دستاویزات اور پارسل",
      desc: "Safe and secure document delivery",
      bg: "bg-gradient-to-br from-purple-400 to-purple-600",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-file-text-icon lucide-file-text"
        >
          <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
          <path d="M14 2v5a1 1 0 0 0 1 1h5" />
          <path d="M10 9H8" />
          <path d="M16 13H8" />
          <path d="M16 17H8" />
        </svg>
      ),
    },
    {
      title: "Gifts & Special Items",
      urdu: "تحائف اور خاص اشیاء",
      desc: "Special occasion deliveries",
      bg: "bg-gradient-to-br from-pink-400 to-pink-600",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-gift-icon lucide-gift"
        >
          <rect x="3" y="8" width="18" height="4" rx="1" />
          <path d="M12 8v13" />
          <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
          <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
        </svg>
      ),
    },
    {
      title: "Emergency Items",
      urdu: "ایمرجنسی اشیاء",
      desc: "Immediate urgent item delivery",
      bg: "bg-gradient-to-br from-orange-400 to-orange-600",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-gift-icon lucide-gift"
        >
          <rect x="3" y="8" width="18" height="4" rx="1" />
          <path d="M12 8v13" />
          <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
          <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
        </svg>
      ),
    },
    {
      title: "Electronics and Gadgets",
      urdu: "الیکٹرونکس اور گیجٹس",
      desc: "Small tech items delivered fast",
      bg: "bg-gradient-to-br from-purple-400 to-indigo-600",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="14" rx="2" ry="2" />
          <path d="M7 21h10" />
        </svg>
      ),
    },
    {
      title: "Bakery & Sweets",
      urdu: "بیکری اور مٹھائیاں",
      desc: "Cakes, pastries and desserts",
      bg: "bg-gradient-to-br from-yellow-400 to-yellow-600",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-cake-icon lucide-cake"
        >
          <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
          <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
          <path d="M2 21h20" />
          <path d="M7 8v3" />
          <path d="M12 8v3" />
          <path d="M17 8v3" />
          <path d="M7 4h.01" />
          <path d="M12 4h.01" />
          <path d="M17 4h.01" />
        </svg>
      ),
    },
    {
      title: "Restaurant Pickup",
      urdu: "ریسٹورنٹ پک اپ",
      desc: "We pick up food from any restaurant",
      bg: "bg-gradient-to-br from-pink-400 to-pink-600",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-utensils-icon lucide-utensils"
        >
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
          <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </svg>
      ),
    },
    {
      title: "Clothing & Personal Items",
      urdu: "کپڑے اور ذاتی اشیاء",
      desc: "Clothes, shoes, and accessories",
      bg: "bg-gradient-to-br from-purple-400 to-purple-500",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-shirt-icon lucide-shirt"
        >
          <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
        </svg>
      ),
    },
    {
      title: "Household & Cleaning",
      urdu: "گھریلو اور صفائی کی اشیاء",
      desc: "Cleaning and home essentials",
      bg: "bg-gradient-to-br from-green-400 to-green-500",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-house-icon lucide-house"
        >
          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </svg>
      ),
    },
    {
      title: "Hardware & Tools",
      urdu: "ہارڈ ویئر اور ٹولز",
      desc: "Small tools and hardware items",
      bg: "bg-gradient-to-br from-gray-400 to-gray-500",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-hammer-icon lucide-hammer"
        >
          <path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9" />
          <path d="m18 15 4-4" />
          <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" />
        </svg>
      ),
    },
    {
      title: "Pet Care Items",
      urdu: "پالتو جانوروں کا سامان",
      desc: "Pet food and basic supplies",
      bg: "bg-gradient-to-br from-orange-500 to-orange-500",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-paw-print-icon lucide-paw-print"
        >
          <circle cx="11" cy="4" r="2" />
          <circle cx="18" cy="8" r="2" />
          <circle cx="20" cy="16" r="2" />
          <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" />
        </svg>
      ),
    },
    {
      title: "Baby Products",
      urdu: "بے بی پراڈکٹس",
      desc: "Diapers, milk and baby essentials",
      bg: "bg-gradient-to-br from-purple-400 to-purple-500",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-baby-icon lucide-baby"
        >
          <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
          <path d="M15 12h.01" />
          <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
          <path d="M9 12h.01" />
        </svg>
      ),
    },
    {
      title: "Salon & Personal Care",
      urdu: "ذاتی دیکھ بھال",
      desc: "Beauty and grooming essentials",
      bg: "bg-gradient-to-br from-purple-400 to-purple-500",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-sparkles-icon lucide-sparkles"
        >
          <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
          <path d="M20 2v4" />
          <path d="M22 4h-4" />
          <circle cx="4" cy="20" r="2" />
        </svg>
      ),
    },
    {
      title: "Stationery & Office Supplies",
      urdu: "اسٹیٹشنری اور آفس سامان",
      desc: "Registers, pens and printer ink",
      bg: "bg-gradient-to-br from-blue-400 to-blue-500",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-briefcase-icon lucide-briefcase"
        >
          <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          <rect width="20" height="14" x="2" y="6" rx="2" />
        </svg>
      ),
    },
    {
      title: "Repair & Spare Items",
      urdu: "اسپیئر پارٹس",
      desc: "Small parts for bike or car",
      bg: "bg-gradient-to-br from-gray-400 to-gray-500",
      icon: (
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
          className="lucide lucide-settings-icon lucide-settings"
        >
          <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ),
    },
    {
      title: "Custom Errands",
      urdu: "خاص کام",
      desc: "Anything the customer requests",
      bg: "bg-gradient-to-br from-green-400 to-green-500",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-message-square-icon lucide-message-square"
        >
          <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="text-gray-700 body-font">
      <div className="container mx-auto px-15 py-16">
        <div className="text-center  mb-12">
          <h1 className="text-4xl font-bold text-black">
            What Can We Deliver?
          </h1>
          <h2 className="text-xl font-semibold text-green-500 mt-3">
            ہم کیا ڈیلیور کر سکتے ہیں؟
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((s, i) => (
            <Card key={i} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cards;
