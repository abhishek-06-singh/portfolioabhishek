"use client";
import { TextGenerateEffect } from "./ui/text-generate-effect";

const words =
  " I Like to build amazing UI/UX experience for humans 🚀. Currently, I'm working as a React Developer  @OyeLabs. With nearly one year of experience, I am a Front-End/UI Developer specializing in React, Redux,JavaScript, and Tailwind CSS. My passion lies in creating visually appealing and responsive web applications. I bring a keen eye for design and a commitment to clean, efficient code to every project.";

export function TextGenerateEffects() {
  return <TextGenerateEffect words={words} />;
}
