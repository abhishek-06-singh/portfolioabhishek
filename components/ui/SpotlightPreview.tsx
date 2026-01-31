import React from "react";
import { cn } from "@/lib/utils";
import { Spotlight } from "./Spotlight";
import { TextGenerateEffects } from "../TextGenerateEffects";

export function SpotlightPreview() {
  return (
    <div className="reletive lg:h-[45rem] md:h-[45rem] h-[45rem]   w-full rounded-md flex md:items-center md:justify-center bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden pt-32  mb-5 md:mb-20 lg:mb-32">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20 "
        fill="white"
      />
      <div className=" p-4 max-w-7xl  mx-auto relative z-10  w-full  md:pt-0 flex flex-col ">
        <span className=" rounded-full px-3 py-1 text-sm  text-gray-400 ring-1 ring-gray-200/40 hover:ring-gray-400/20 w-36 mx-auto justify-center items-center text-center mb-8">
          My name is →
        </span>

        <h1 className="text-5xl md:text-7xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 bg-opacity-50 mb-20 md:mb-0 lg:mb-0">
          Abhishek <br /> I am a Frontend Developer.
        </h1>

        <div className="z-50 w-full flex justify-center  items-center ">
          <TextGenerateEffects />
        </div>
      </div>
    </div>
  );
}
