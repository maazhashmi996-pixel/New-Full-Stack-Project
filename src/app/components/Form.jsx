"use client";
import { useState } from "react";
import { Box, MapPin, Phone, Clock } from "lucide-react";

const Form = () => {
  const [formData, setFormData] = useState({
    item: "",
    quantity: 1,
    address: "",
    phone: "",
    deliveryTime: "normal", // default
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleDeliveryTime = (time) => {
    setFormData({ ...formData, deliveryTime: time });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Order submitted:", formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-400 to-blue-600 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-lg p-8 w-full max-w-lg mt-10 mb-10"
      >
        <h1 className="text-2xl font-bold text-center text-gray-900">
          Quick Order Form
        </h1>
        <p className="text-center text-gray-600 mt-2">فوری آرڈر فارم</p>

        {/* Item Field */}
        <div className="mt-6">
          <label className="block font-medium text-gray-800 mb-1 flex items-center gap-2">
            <Box className="w-5 h-5" /> What do you need?
          </label>
          <textarea
            name="item"
            value={formData.item}
            onChange={handleChange}
            placeholder="Describe the item you want to order..."
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows={4}
          />
        </div>

        {/* Quantity Field */}
        <div className="mt-4">
          <label className="block font-medium text-gray-800 mb-1">
            Quantity (Optional)
          </label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Address Field */}
        <div className="mt-4">
          <label className="block font-medium text-gray-800 mb-1 flex items-center gap-2">
            <MapPin className="w-5 h-5" /> Delivery Address
          </label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter your complete delivery address..."
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows={3}
          />
        </div>

        {/* Phone Number Field */}
        <div className="mt-4">
          <label className="block font-medium text-gray-800 mb-1 flex items-center gap-2">
            <Phone className="w-5 h-5" /> Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number..."
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Delivery Time Field */}
        <div className="mt-4">
          <label className="block font-medium text-gray-800 mb-2 flex items-center gap-2">
            <Clock className="w-5 h-5" /> Delivery Time
          </label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => handleDeliveryTime("normal")}
              className={`flex-1 py-2 rounded-lg border ${
                formData.deliveryTime === "normal"
                  ? "bg-blue-500 text-white"
                  : "bg-white text-gray-800 border-gray-300"
              } transition-colors`}
            >
              Normal (1-2 hours)
            </button>
            <button
              type="button"
              onClick={() => handleDeliveryTime("express")}
              className={`flex-1 py-2 rounded-lg border ${
                formData.deliveryTime === "express"
                  ? "bg-blue-500 text-white"
                  : "bg-white text-gray-800 border-gray-300"
              } transition-colors`}
            >
              Express (30-45 minutes)
            </button>
          </div>
        </div>
        <button
          type="submit"
          className="mt-6 w-full bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-500 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-message-circle-icon lucide-message-circle"
          >
            <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
          </svg>{" "}
          Complete Order On Whatsapp
        </button>
      </form>
    </div>
  );
};

export default Form;
