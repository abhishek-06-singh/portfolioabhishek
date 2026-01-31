import React from "react";
import { FlipWords } from "./ui/flip-words";

export function FlipWordsProjectsHeading() {
  const words = ["Awesome", "Stunning", "beautiful", "modern"];

  return (
    <div className="h-auto mb-10">
      <div className="text-4xl md:text-6xl lg:text-6xl mx-auto font-normal text-neutral-400 ">
        Some
        <FlipWords words={words} /> <br />
        Projects i have worked on.
      </div>
    </div>
  );
}
