import React from "react";
import { MessageCircle } from "lucide-react";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { FaTiktok } from "react-icons/fa6";
import Link from "next/link";
const Footer = () => {
  return (
    <footer className="bg-[#0B1221] text-white py-16 px-6 md:px-16">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-15">
        {/* Logo & Tagline */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-red-500"
            >
              <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
              <path d="M5 21h14" />
            </svg>

            <div>
              <h1 className="text-2xl font-bold">حکم ایکسپریس</h1>
              <p className="text-gray-300 text-sm">HukamExpress.com</p>
            </div>
          </div>

          <p className="text-lg mb-2">آپ کا حکم، ہماری ذمہ داری!</p>
          <p className="text-gray-400">Your Command, Our Responsibility!</p>
        </div>
        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold mb-4">Quick Links</h2>
          <ul className="space-y-1 text-gray-300">
            <li className="hover:text-white cursor-pointer">Services</li>
            <li className="hover:text-white cursor-pointer">How It Works</li>
            <li className="hover:text-white cursor-pointer">Order Now</li>
            <li className="hover:text-white cursor-pointer">Contact Us</li>
          </ul>
        </div>
        {/* Contact Us */}
        <div>
          <h2 className="text-xl font-bold mb-4">Contact Us</h2>

          <div className="space-y-3 text-gray-300">
            <p>WhatsApp: +92 300 1234567</p>
            <p>Phone: +92 300 1234567</p>
            <Link href=" hukamexpress0@gmail.com">
              {" "}
              @hukamexpress0@gmail.com
            </Link>
          </div>

          <a
            href="https://wa.me/+923117016894"
            className="mt-5 inline-flex items-center gap-5 bg-green-500 text-white font-semibold px-6 py-1 rounded-lg hover:bg-green-600 transition-all"
          >
            <MessageCircle /> Chat on WhatsApp
          </a>
        </div>
        {/* Sell On */}
        <div>
          <h2 className="text-xl font-bold mb-4">Sell On</h2>
          <ul className="space-y-1 text-gray-300">
            <li className="hover:text-white cursor-pointer">Services</li>
            <li className="hover:text-white cursor-pointer">How It Works</li>
            <li className="hover:text-white cursor-pointer">Order Now</li>
            <li className="hover:text-white cursor-pointer">Contact Us</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Socials</h2>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-white cursor-pointer flex items-center gap-2">
              <Facebook size={18} /> Facebook
            </li>
            <li className="hover:text-white cursor-pointer flex items-center gap-2">
              <Instagram size={18} /> Instagram
            </li>
            <li className="hover:text-white cursor-pointer flex items-center gap-2">
              <Twitter size={18} /> Twitter
            </li>
            <Link
              href=""
              className="hover:text-white cursor-pointer flex items-center gap-2"
            >
              <FaTiktok size={18} /> YouTube
            </Link>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">
        <p>© 2024 HukamExpress.com. All rights reserved.</p>
        <p className="mt-1">Professional Delivery Service - Available 24/7</p>
      </div>
    </footer>
  );
};

export default Footer;
