import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { FaTiktok } from "react-icons/fa6";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="relative text-white py-16 px-6 md:px-16">
      <div className="absolute inset-0">
        <img
          src="https://www.shutterstock.com/image-photo/person-wearing-orange-tshirt-delivering-600nw-1154715967.jpg" // replace with your background image
          alt="Footer Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/80"></div>
      </div>
      <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4 ">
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
              className="text-green-500 animate-pulse"
            >
              <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
              <path d="M5 21h14" />
            </svg>
            <div>
              <h1 className="text-2xl font-bold">حکم ایکسپریس</h1>
              <p className="text-gray-300 text-sm">HukamExpress.com</p>
            </div>
          </div>
          <p className="text-lg mb-2 text-green-500">
            آپ کا حکم، ہماری ذمہ داری!
          </p>
          <p className="text-gray-300">Your Command, Our Responsibility!</p>
        </div>
        <div>
          <h2 className="text-xl font-bold mb-4">Quick Links</h2>
          <ul className="space-y-1 text-gray-300">
            <Link href="" className="hover:text-white cursor-pointer">
              Services
            </Link>
            <Link href="" className="hover:text-white cursor-pointer">
              How It Works
            </Link>
            <Link href="" className="hover:text-white cursor-pointer">
              Order Now
            </Link>
            <Link href="" className="hover:text-white cursor-pointer">
              Contact Us
            </Link>
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-bold mb-4">Contact Us</h2>
          <div className="space-y-10 text-gray-300">
            <Link
              href="https://wa.me/+923001234567"
              className="hover:underline"
            >
              <p className="mb-2">WhatsApp: +92 300 1234567</p>
            </Link>
            <Link href="tel:+923001234567" className="hover:underline">
              <p className="mb-2">Phone: +92 300 1234567</p>
            </Link>
            <Link
              href="mailto:hukamexpress0@gmail.com"
              className="hover:underline "
            >
              @hukamexpress0@gmail.com
            </Link>
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold mb-4">Sell On</h2>
          <ul className="space-y-1 text-gray-300 flex flex-col">
            <Link
              href="https://hukamexpress.com/"
              className="hover:text-white hover:underline"
            >
              Hukamexpress.com
            </Link>
            <Link
              href="https://www.express.com/"
              className="hover:text-white hover:underline"
            >
              express.com
            </Link>
          </ul>
        </div>
        <div className="md:col-span-4 flex justify-center">
          <ul className="flex gap-8 justify-center     ">
            <Link
              href="https://www.facebook.com/share/1CnXpbGQB4/?mibextid=wwXIfr"
              target="_blank"
              className="hover:text-white cursor-pointer"
            >
              <Facebook size={25} />
            </Link>
            <Link
              href="https://www.instagram.com/hukamexpress?igsh=cXFrMjE1ZDlmbG51&utm_source=qr"
              target="_blank"
              className="hover:text-white cursor-pointer"
            >
              <Instagram size={25} />
            </Link>
            <Link
              href="https://x.com/hukamexpress?s=11"
              target="_blank"
              className="hover:text-white cursor-pointer"
            >
              <Twitter size={25} />
            </Link>
            <Link
              href="https://www.tiktok.com/@hukamexpress.com?_r=1&_t=ZS-91TIlcaBVRQ"
              target="_blank"
              className="hover:text-white cursor-pointer"
            >
              <FaTiktok size={25} />
            </Link>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-gray-600 mt-10 pt-6 text-center text-gray-300">
        <p>© 2024 HukamExpress.com. All rights reserved.</p>
        <p className="mt-1">Professional Delivery Service - Available 24/7</p>
      </div>
    </footer>
  );
};

export default Footer;
