"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { MessageCircle } from "lucide-react";

const Counter = ({ from = 0, to, duration = 2, className }) => {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.floor(latest));

  useEffect(() => {
    const controls = animate(count, to, { duration });
    return controls.stop;
  }, [count, to, duration]);

  return <motion.span className={className}>{rounded}</motion.span>;
};

const useTypewriter = (words, speed = 120, pause = 1500) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    const currentWord = words[index];

    const handler = setTimeout(
      () => {
        setText(
          deleting
            ? currentWord.substring(0, subIndex - 1)
            : currentWord.substring(0, subIndex + 1)
        );

        setSubIndex((prev) => (deleting ? prev - 1 : prev + 1));

        if (!deleting && subIndex === currentWord.length) {
          setTimeout(() => setDeleting(true), pause);
        }

        if (deleting && subIndex === 0) {
          setDeleting(false);
          setIndex((prev) => (prev + 1) % words.length);
        }
      },
      deleting ? speed / 2 : speed
    );

    return () => clearTimeout(handler);
  }, [subIndex, deleting, index, words, speed, pause]);

  return text;
};

const HeroSection = () => {
  const typedText = useTypewriter(["HukamExpress.com"], 100, 1500);
  return (
    <section
      className="relative w-full min-h-screen flex items-center justify-center text-center overflow-hidden"
      style={{
        backgroundImage:
          "url('https://www.shutterstock.com/image-photo/person-wearing-orange-tshirt-delivering-600nw-1154715967.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-blue-600/70"></div>

      <div className="relative z-10 px-6 flex flex-col items-center justify-center max-w-5xl mx-auto">
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 flex justify-center items-center gap-4 text-white mt-10"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="50"
              height="50"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-crown text-red-500"
            >
              <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
              <path d="M5 21h14" />
            </svg>
          </span>

          <motion.span className="tracking-wide">حکم ایکسپریس</motion.span>
        </motion.h1>

        <h2 className="text-lg md:text-2xl font-semibold text-white tracking-wider mb-3">
          <span className="font-mono border-r-2 pr-2 animate-pulse">
            {typedText}
          </span>
        </h2>

        <motion.p
          className="text-3xl md:text-4xl font-bold text-red-500"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          آپ کا حکم، ہماری ذمہ داری!
        </motion.p>

        <motion.p
          className="text-base md:text-xl text-gray-200 py-5"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          Your Command, Our Responsibility!
        </motion.p>

        <div className="flex flex-col md:flex-row gap-5 justify-center items-center pb-10">
          <motion.a
            href="https://wa.me/+923117016894"
            className="bg-green-600 hover:bg-green-500 text-white font-bold px-6 py-3 rounded-lg text-lg shadow-lg flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle />
            Order via WhatsApp
          </motion.a>

          <button className="h-12 rounded-lg border px-8 py-2 cursor-pointer text-white border-white hover:bg-white hover:text-black transition-all duration-300">
            Learn More
          </button>
        </div>

        {/* STATS BOTTOM */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-10 text-white font-bold text-center pb-10">
          <div>
            <Counter to={24} duration={2} className="text-5xl text-green-500" />
            <p className="text-xl">Available</p>
          </div>

          <div>
            <p className="text-5xl text-green-500">Express</p>
            <p className="text-xl">Delivery</p>
          </div>

          <div>
            <Counter
              to={100}
              duration={2}
              className="text-5xl text-green-500"
            />
            <p className="text-xl">Reliable</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
