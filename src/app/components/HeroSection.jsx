"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Link from "next/link";

const Counter = ({ from = 0, to, duration = 2, className, afterText }) => {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.floor(latest));
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const controls = animate(count, to, {
      duration,
      onComplete: () => setFinished(true),
    });
    return controls.stop;
  }, [count, to, duration]);

  return (
    <motion.span className={className}>
      {finished ? `${to}${afterText || ""}` : rounded}
    </motion.span>
  );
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
  const typedText = useTypewriter(["آپ کا حکم، ہماری ذمہ داری!"], 100, 1500);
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
      <div className="absolute inset-0 bg-black/80"></div>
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
              className="lucide lucide-crown text-green-500 animate-pulse"
            >
              <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
              <path d="M5 21h14" />
            </svg>
          </span>
          <motion.span className="tracking-wide animate-pulse">
            حکم ایکسپریس
          </motion.span>
        </motion.h1>
        <h2 className="text-lg md:text-2xl font-semibold text-white tracking-wider mb-3">
          <span className="font-mono pr-2 ">HukamExpress.com</span>
        </h2>
        <motion.p
          className="text-3xl md:text-3xl font-bold text-green-500 mt-3 font-mono"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <span className="border-l-2 pr-2 animate-pulse">{typedText}</span>
        </motion.p>

        <motion.p
          className="text-base md:text-xl text-gray-200 py-5"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          Your Command, Our Responsibility!
        </motion.p>

        <div className="flex  md:flex-row gap-5 justify-center items-center pb-10">
          <Link href="https://wa.me/+923117016894" target="_blank">
            <button className="cursor-pointer flex gap-2.5 bg-gradient-to-b from-green-400 to-green-700 px-3 py-3  md:px-6 md:py-3 rounded-xl border-[1px] border-white text-white font-medium group">
              <MessageCircle />
              <div className="relative overflow-hidden">
                <p className="group-hover:-translate-y-7 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)]">
                  Order via Whatsapp
                </p>
                <p className="absolute top-7 left-0 group-hover:top-0 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)]">
                  Order via Whatsapp
                </p>
              </div>
            </button>
          </Link>

          <button className="h-12 rounded-lg border px-3 py-1  md:px-8 md:py-3 cursor-pointer text-white border-white hover:bg-white hover:text-black transition-all duration-300">
            Learn More
          </button>
        </div>
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-10 text-white  text-center pb-10">
          <div>
            <Counter
              to={24}
              duration={2}
              afterText="/7"
              className="text-5xl text-white"
            />

            <p className="text-xl text-green-500 mt-3">Available</p>
          </div>

          <div>
            <p className="text-5xl text-white">Express</p>
            <p className="text-xl text-green-500 mt-3">Delivery</p>
          </div>

          <div>
            <Counter
              to={100}
              duration={2}
              afterText="%"
              className="text-5xl text-white"
            />

            <p className="text-xl text-green-500 mt-3">Reliable</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
