"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { RetroGridDemo } from "../RetroGridDemo";

export function LampDemo() {
  return (
    <LampContainer>
      <motion.h1
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-8 bg-gradient-to-br from-neutral-100 to-neutral-300 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl"
      >
        Experience <br /> React Developer{" "}
        <span className="text-blue-600">OyeLabs</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-8 bg-gradient-to-br from-neutral-300 to-neutral-500 py-4 bg-clip-text text-center text-lg font-medium tracking-tight text-transparent w-3/4 md:w-1/2 lg:w-1/2 "
      >
        <span className="font-bold text-xl">Since May 2023</span>, I have had
        the privilege of serving as a React Developer at OyeLabs, As a dedicated
        member of the development team, I have contributed my skills and
        expertise to various initiatives, shaping the digital landscape through
        the implementation of cutting-edge React technologies.
      </motion.p>

      <ol className="relative border-s border-neutral-200 dark:border-neutral-700 lg:w-1/2 md:w-1/2 w-3/4">
        <li className="mb-10 ms-4">
          <div className="absolute w-3 h-3 bg-neutral-200 rounded-full mt-1.5 -start-1.5 border border-white dark:border-neutral-900 dark:bg-neutral-700"></div>
          <time className="mb-1 text-sm font-normal leading-none text-neutral-400 dark:text-neutral-500">
            Apr 2024 - Present
          </time>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
            CareConnect Platform
          </h3>
          <p className="mb-4 text-base font-normal text-neutral-500 dark:text-neutral-400">
            CareConnect Platform is a social media platform designed for
            employers and job seekers, built with React. The platform
            facilitates seamless interaction between employers posting job
            opportunities and individuals seeking employment. Key features
            include job listings, profile creation, application tracking, and
            networking capabilities to enhance the job search and recruitment
            experience.
          </p>
        </li>

        <li className="mb-10 ms-4">
          <div className="absolute w-3 h-3 bg-neutral-200 rounded-full mt-1.5 -start-1.5 border border-white dark:border-neutral-900 dark:bg-neutral-700"></div>
          <time className="mb-1 text-sm font-normal leading-none text-neutral-400 dark:text-neutral-500">
            Dec 2023 - Apr 2024
          </time>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
            NovaCommerce Web App
          </h3>
          <p className="text-base font-normal text-neutral-500 dark:text-neutral-400">
            Developed React-based Customer Web App with Redux and Tailwind,
            achieving a 40% increase in loading speed. Integrated Stripe payment
            flow and implemented a dynamic discount system, leading to a 20%
            growth in premium plan subscriptions. Streamlined the subscription
            process, contributing to a 15% increase in user retention.
          </p>
        </li>

        <li className="mb-10 ms-4">
          <div className="absolute w-3 h-3 bg-neutral-200 rounded-full mt-1.5 -start-1.5 border border-white dark:border-neutral-900 dark:bg-neutral-700"></div>
          <time className="mb-1 text-sm font-normal leading-none text-neutral-400 dark:text-neutral-500">
            Sep 2023 - Dec 2023
          </time>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
            OyeLabs Design System
          </h3>
          <p className="text-base font-normal text-neutral-500 dark:text-neutral-400">
            Created a versatile Ui component library with 100+ pre-built
            components. Reduced development time by 30% across projects through
            standardized components. Introduced features for component preview
            and code copying, speeding up development by 25%. Enhanced
            cross-project consistency, leading to a 20% reduction in overall
            project completion time.
          </p>
        </li>

        <li className="ms-4">
          <div className="absolute w-3 h-3 bg-neutral-200 rounded-full mt-1.5 -start-1.5 border border-white dark:border-neutral-900 dark:bg-neutral-700"></div>
          <time className="mb-1 text-sm font-normal leading-none text-neutral-400 dark:text-neutral-500">
            Jun 2023 - Aug 2023
          </time>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
            WanderTrail Platform
          </h3>
          <p className="text-base font-normal text-neutral-500 dark:text-neutral-400">
            Contributed to building Admin Panel and Customer Web App. Developed
            Customer Web App with React, Redux, and Tailwind, achieving a 25%
            improvement in UI responsiveness. Maintained a stellar 95% on-time
            delivery rate, meeting project deadlines consistently. Reduced bugs
            by 40% through rigorous coding best practices.
          </p>
        </li>
      </ol>
    </LampContainer>
  );
}

export const LampContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "relative flex h-[150rem] md:h-[140rem] lg:h-[100rem]  flex-col items-center justify-center overflow-hidden bg-black w-full rounded-md z-0",
        className,
      )}
    >
      <div className="relative flex w-full flex-1 scale-y-125 items-center justify-center isolate z-0 ">
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto right-1/2 h-56 overflow-visible w-[30rem] bg-gradient-conic from-orange-500 via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top]"
        >
          <div className="absolute  w-[100%] left-0 bg-black h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
          <div className="absolute  w-40 h-[100%] left-0 bg-black  bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto left-1/2 h-56 w-[30rem] bg-gradient-conic from-transparent via-transparent to-orange-500 text-white [--conic-position:from_290deg_at_center_top]"
        >
          <div className="absolute  w-40 h-[100%] right-0 bg-black  bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute  w-[100%] right-0 bg-black h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>
        <div className="absolute top-1/2 h-48 w-full translate-y-12 scale-x-150 bg-black blur-2xl"></div>
        <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md"></div>
        <div className="absolute inset-auto z-50 h-36 w-[28rem] -translate-y-1/2 rounded-full bg-orange-500 opacity-50 blur-3xl"></div>
        <motion.div
          initial={{ width: "8rem" }}
          whileInView={{ width: "16rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-30 h-36 w-64 -translate-y-[6rem] rounded-full bg-orange-400 blur-2xl"
        ></motion.div>
        <motion.div
          initial={{ width: "15rem" }}
          whileInView={{ width: "30rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-50 h-0.5 w-[30rem] -translate-y-[7rem] bg-orange-400 "
        ></motion.div>

        <div className="absolute inset-auto z-40 h-44 w-full -translate-y-[12.5rem] bg-black "></div>
      </div>

      <div className="relative z-50 flex -translate-y-80 flex-col items-center px-5">
        {children}
      </div>
    </div>
  );
};
