"use client";
import React from "react";
import { ContainerScroll } from "./ui/container-scroll-animation";
import Image from "next/image";
import githubImage from "../app/screenshot (34).png";

export function About() {
  return (
    <div className="flex flex-col overflow-hidden bg-black/[0.96]">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-white">
              I Like to build amazing UI/UX <br />
              <span className="text-4xl md:text-[5rem] font-bold mt-1 leading-none">
                Experience for humans
              </span>
            </h1>
          </>
        }
      >
        <Image
          src={githubImage}
          alt="hero"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-left-top"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
}
