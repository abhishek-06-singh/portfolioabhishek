"use client";
import { TypewriterEffectSmooth } from "./ui/typewriter-effect";

export function TypewriterEffectSmoothDemo() {
  const words = [
    {
      text: "Build",
    },
    {
      text: "awesome",
    },
    {
      text: "apps",
    },
    {
      text: "with",
    },
    {
      text: "Abhishek.",
      className: "text-orange-500 dark:text-orange-500",
    },
  ];
  return (
    <div className="flex flex-col items-center justify-center h-[40rem] bg-black/[0.96] text-white  ">
      <p className="text-neutral-600 dark:text-neutral-200 text-xs sm:text-base  ">
        Mail me @abhi7000201383@gmail.com
      </p>
      <TypewriterEffectSmooth words={words} />
      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 space-x-0 md:space-x-4">
        <a
          href="https://drive.google.com/file/d/142CiJnSgFWIA8axEc-5byhZz6l5m8L2L/view"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="w-40 h-10 rounded-xl bg-black border dark:border-white border-transparent text-white text-sm">
            Resume
          </button>
        </a>

        <a
          href="https://github.com/abhishek-06-singh"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="w-40 h-10 rounded-xl bg-white text-black border border-black  text-sm">
            Github
          </button>
        </a>
      </div>
    </div>
  );
}
