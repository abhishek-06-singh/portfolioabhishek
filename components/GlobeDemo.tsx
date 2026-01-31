"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { SparklesCore } from "./ui/SparklesCore";

const World = dynamic(() => import("./ui/globe").then((m) => m.World), {
  ssr: false,
});

interface GlobeDemoProps {
  hideGlobe: () => void;
}

export function GlobeDemo({ hideGlobe }: GlobeDemoProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [showMessages, setShowMessages] = useState(false);
  const messages = [
    "While you navigate my portfolio...",
    "I have hired a cat for your entertainment.",
  ];

  const handleContinueClick = () => {
    setShowMessages(true);
    let i = 0;

    const interval = setInterval(() => {
      i++;
      if (i < messages.length) {
        setMessageIndex(i);
      } else {
        clearInterval(interval);
        setTimeout(() => {
          hideGlobe(); // Call after all messages are shown
        }, 1000); // slight delay before hiding
      }
    }, 3000); // show each message with 2s gap
  };

  return (
    <div
      className="h-screen relative w-full bg-black flex flex-col items-center justify-center overflow-hidden rounded-md"
      onClick={() => {}}
    >
      <div className="w-full absolute inset-0 h-screen">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={100}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />
      </div>

      {!showMessages && (
        <h1 className="md:text-8xl text-5xl lg:text-8xl font-bold text-center bg-gradient-to-b from-slate-50 to-zinc-700 bg-clip-text text-transparent relative z-20 mb-6">
          Explore My Creative Journey
        </h1>
      )}

      {showMessages && (
        <motion.p
          key={messageIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="md:text-8xl text-5xl lg:text-8xl font-bold text-center bg-gradient-to-b from-slate-50 to-zinc-700 bg-clip-text text-transparent relative z-20 mb-6"
        >
          {messages[messageIndex]}
        </motion.p>
      )}

      {!showMessages && (
        <div className="relative z-20">
          <button
            onClick={handleContinueClick}
            className="bg-gradient-to-b from-zinc-700 to-stone-400 text-black font-semibold py-2 px-6 rounded-lg shadow-lg hover:bg-gray-200 transition duration-300"
          >
            Continue
          </button>
        </div>
      )}
    </div>
  );
}
