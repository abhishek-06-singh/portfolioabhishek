import { cn } from "@/lib/utils";
import Marquee from "./ui/Marquee";
import Image, { StaticImageData } from "next/image";
import nitesh from "../app/nitesh.png";
import ambuj from "../app/ambuj.png";
import shubham from "../app/shunham.jpg";
import vivek from "../app/vivek.png";
import soham from "../app/soham.png";

interface Review {
  name: string;
  username: string;
  body: string;
  img: StaticImageData;
}

const reviews: Review[] = [
  {
    name: "Nitesh",
    username: "@kumarnitesh891@gmail.com",
    body: "Abhishek created an amazing gym website that has significantly enhanced my fitness business.",
    img: nitesh,
  },
  {
    name: "Ambuj Dubey",
    username: "@dambuj007@gmail.com",
    body: "I had an amazing experience working with Abhishek on my personal portfolio. I highly recommend him for anyone looking to elevate their online presence.",
    img: ambuj,
  },
  {
    name: "Vivek Khare",
    username: "@vivekkhare130@gmail.com",
    body: "Abhishek made an awesome portfolio template for me, that dark mode feature is something I was looking for, thank you.",
    img: vivek,
  },
  {
    name: "Soham Ganmote",
    username: "@sohamganmote@gmail.com",
    body: "Worked with Abhishek as an intern at Oyelabs, he is a great co-worker, learned a lot from him, wish him the very best for the future.",
    img: soham,
  },
  {
    name: "Shubham Singh Kushwaha",
    username: "@Shu91Kushwaha@gmail.com",
    body: "Learning frontend development for the last 3 months and I must say your ReactBreeze component library made my learning easy.",
    img: shubham,
  },
];

const firstRow = reviews.slice(0, Math.ceil(reviews.length / 2));
const secondRow = reviews.slice(Math.ceil(reviews.length / 2));

const ReviewCard: React.FC<Review> = ({ img, name, username, body }) => {
  return (
    <figure
      className={cn(
        "relative w-64 cursor-pointer overflow-hidden rounded-xl  p-4",
        // light styles
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        // dark styles
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <Image
          className="rounded-full"
          width={32}
          height={32}
          alt={name}
          src={img}
        />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  );
};

export function MarqueeDemo() {
  return (
    <div className="relative flex h-[500px] w-full flex-col items-center justify-center overflow-hidden rounded-lg border-none bg-background md:shadow-xl bg-black/[0.96] text-white">
      <Marquee pauseOnHover className="[--duration:20s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:20s]">
        {secondRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-black dark:from-background"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-black dark:from-background"></div>
    </div>
  );
}
