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
    <div className=" flex items-center justify-center bg-gradient-to-br from-green-400  to-green-600 p-6">
      <form
        onSubmit={handleSubmit}
        className="glass-box rounded-2xl p-8 w-full max-w-lg mt-3 mb-3"
      >
        <h1 className="text-3xl font-bold text-center text-white drop-shadow-lg">
          Quick Order Form
        </h1>
        <p className="text-center text-gray-200 mt-1 text-sm tracking-wide">
          فوری آرڈر فارم
        </p>

        {/* Item Field */}
        <div className="mt-6">
          <label className="block font-medium text-white flex items-center gap-2">
            <Box className="w-5 h-5" /> What do you need?
          </label>
          <textarea
            name="item"
            value={formData.item}
            onChange={handleChange}
            placeholder="Describe the item you want to order..."
            className="input-box"
            rows={4}
          />
        </div>
        <div className="mt-2">
          <label className="block font-medium text-white mb-1">
            Quantity (Optional)
          </label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            className="input-box"
          />
        </div>
        <div className="mt-4">
          <label className="block font-medium text-white mb-2 flex items-center gap-2 ">
            <MapPin className="w-5 h-5" /> Delivery Address{" "}
            <button className="bg-black cursor-pointer delivery-btn !py-1 !px-1 !text-sm ml-2">
              use my current location
            </button>
          </label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter your complete delivery address..."
            className="input-box"
            rows={3}
          />
        </div>

        {/* Phone */}
        <div className="mt-4">
          <label className="block font-medium text-white mb-1 flex items-center gap-2">
            <Phone className="w-5 h-5" /> Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number..."
            className="input-box"
          />
        </div>

        {/* Delivery Time */}
        <div className="mt-4">
          <label className="block font-medium text-white mb-2 flex items-center gap-2">
            <Clock className="w-5 h-5" /> Delivery Time
          </label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => handleDeliveryTime("normal")}
              className={`delivery-btn ${
                formData.deliveryTime === "normal" ? "active-delivery" : ""
              }`}
            >
              Normal (1-2 hours)
            </button>

            <button
              type="button"
              onClick={() => handleDeliveryTime("express")}
              className={`delivery-btn ${
                formData.deliveryTime === "express" ? "active-delivery" : ""
              }`}
            >
              Express (30-45 minutes)
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="submit-btn flex items-center justify-center gap-2 mt-6 w-full"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-message-circle-icon lucide-message-circle"
          >
            <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
          </svg>
          Complete Order On Whatsapp
        </button>
      </form>
    </div>
  );
};

export default Form;
