"use client";

import Image, { StaticImageData } from "next/image";
import { Tabs } from "./ui/tabs";
import GenieCraftImg from "../app/geniecraft.png";
import vibebot from "../app/vibebot.png";
import vertualvogue from "../app/vertualvogue.png";
import reactbreeze from "../app/reactbreeze.jpg";
import fitquest from "../app/fitquest.png";
import { FlipWordsProjectsHeading } from "./FlipWordsProjectsHeading";

type TabContentProps = {
  file: StaticImageData;
};

const DummyContent = ({ file }: TabContentProps) => {
  return (
    <Image
      src={file}
      alt="dummy image"
      width={1000}
      height={1000}
      className="object-cover object-left-top h-[60%] md:h-[90%] absolute lg:-bottom-10 md:-bottom-10 bottom-5 inset-x-0 w-[90%] rounded-xl mx-auto"
    />
  );
};

export function ProjectTabs() {
  const tabs = [
    {
      title: "Genie Craft",
      value: "Genie Craft",
      content: (
        <div className="w-full overflow-hidden relative h-full rounded-2xl p-10 text-xl md:text-4xl font-bold text-white bg-gradient-to-br from-orange-400 to-orange-600">
          <p className="text-white tracking-tighter">
            AI Driven content generator
          </p>
          <a
            href="https://github.com/abhishek-06-singh/GenieCraft?tab=readme-ov-file"
            target="_blank"
            rel="noopener noreferrer"
          >
            <DummyContent file={GenieCraftImg} />
          </a>
        </div>
      ),
    },
    {
      title: "Vibe Bot",
      value: "Vibe Bot",
      content: (
        <div className="w-full overflow-hidden relative h-full rounded-2xl p-10 text-xl md:text-4xl font-bold text-white bg-gradient-to-br from-orange-400 to-orange-600">
          <p className="text-white tracking-tighter">Vibe Bot</p>
          <a
            href="https://github.com/abhishek-06-singh/vibebot-ai"
            target="_blank"
            rel="noopener noreferrer"
          >
            <DummyContent file={vibebot} />
          </a>
        </div>
      ),
    },
    {
      title: "Virtual Vogue",
      value: "Virtual Vogue",
      content: (
        <div className="w-full overflow-hidden relative h-full rounded-2xl p-10 text-xl md:text-4xl font-bold text-white bg-gradient-to-br from-orange-400 to-orange-600">
          <p className="text-white tracking-tighter">Virtual Vogue</p>
          <a
            href="https://github.com/abhishek-06-singh/virtual-vogue-store"
            target="_blank"
            rel="noopener noreferrer"
          >
            <DummyContent file={vertualvogue} />
          </a>
        </div>
      ),
    },
    {
      title: "ReactBreeze",
      value: "ReactBreeze",
      content: (
        <div className="w-full overflow-hidden relative h-full rounded-2xl p-10 text-xl md:text-4xl font-bold text-white bg-gradient-to-br from-orange-400 to-orange-600">
          <p className="text-white tracking-tighter">ReactBreeze UI Library</p>
          <a
            href="https://github.com/abhishek-06-singh/ReactBreeze-UI-Library"
            target="_blank"
            rel="noopener noreferrer"
          >
            <DummyContent file={reactbreeze} />
          </a>
        </div>
      ),
    },
    {
      title: "FitQuest",
      value: "FitQuest",
      content: (
        <div className="w-full overflow-hidden relative h-full rounded-2xl lg:p-10 text-xl md:text-4xl font-bold text-white bg-gradient-to-br from-orange-400 to-orange-600">
          <p className="text-white tracking-tighter">FitQuest fitness app</p>
          <a
            href="https://github.com/abhishek-06-singh/fitquest-fitness"
            target="_blank"
            rel="noopener noreferrer"
          >
            <DummyContent file={fitquest} />
          </a>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-black/[0.96] text-white h-[40rem] md:h-[50rem] [perspective:1000px] relative flex flex-col max-w-5xl mx-auto w-full items-start justify-start my-40">
      <FlipWordsProjectsHeading />
      <Tabs tabs={tabs} />
    </div>
  );
}
