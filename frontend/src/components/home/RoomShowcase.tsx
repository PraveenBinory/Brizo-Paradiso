
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import { motion, useReducedMotion } from "motion/react";

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Users,
  Pause,
  Play,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { rooms } from "../../data/rooms";
import "./RoomShowcase.css";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export default function RoomShowcase() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);

  const reduceMotion = useReducedMotion();

  const totalRooms = rooms.length;

  // Move to the next room
  const nextRoom = () => {
    setActiveIndex(
      (previous) => (previous + 1) % totalRooms
    );
  };

  // Move to the previous room
  const previousRoom = () => {
    setActiveIndex(
      (previous) =>
        (previous - 1 + totalRooms) % totalRooms
    );
  };

  // Automatic carousel movement
  useEffect(() => {
    if (
      !isPlaying ||
      isHovered ||
      hasFocus ||
      reduceMotion !== false
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIndex(
        (previous) => (previous + 1) % totalRooms
      );
    }, 3500);

    return () => window.clearInterval(interval);
  }, [
    isPlaying,
    isHovered,
    hasFocus,
    reduceMotion,
    totalRooms,
  ]);

  // Calculate the position of each room
  const getPosition = (index: number) => {
    let position =
      (index - activeIndex + totalRooms) % totalRooms;

    if (position > Math.floor(totalRooms / 2)) {
      position -= totalRooms;
    }

    return position;
  };

  return (
    <section
      id="rooms"
      aria-labelledby="rooms-heading"
      className="room-showcase"
    >
      {/* Section Heading */}
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2
          id="rooms-heading"
          className={`${manrope.className}
          text-[clamp(2rem,3.5vw,3.5rem)]
          font-semibold leading-tight
          tracking-tight text-neutral-900`}
        >
          Find Your
          <span className="text-primary">
            {" "}Perfect Stay
          </span>
        </h2>

        <p
          className={`${jakarta.className}
          mx-auto mt-5 max-w-2xl text-[16px]
          font-medium leading-[1.8]
          text-neutral-600`}
        >
          Discover our thoughtfully designed rooms,
          where comfort, local charm and coastal
          living come together.
        </p>
      </div>

      {/* Room Carousel */}
      <div
        className="room-stage"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setHasFocus(true)}
        onBlurCapture={(event) => {
          if (
            !event.currentTarget.contains(
              event.relatedTarget
            )
          ) {
            setHasFocus(false);
          }
        }}
      >
        {rooms.map((room, index) => {
          const position = getPosition(index);

          const isActive = position === 0;
          const isOuter = Math.abs(position) === 2;

          const positionClass =
            position === -2
              ? "outer-left"
              : position === -1
                ? "side-left"
                : position === 0
                  ? "active-center"
                  : position === 1
                    ? "side-right"
                    : "outer-right";

          return (
            <motion.article
              key={room.id}
              layout
              initial={false}
              transition={{
                layout: {
                  duration: reduceMotion ? 0 : 0.8,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
              className={`showcase-card
                ${positionClass}
                ${isActive ? "is-active" : ""}
                ${isOuter ? "is-outer" : ""}`}
              style={{
                borderRadius: 26,
                zIndex: isActive ? 10 : isOuter ? 1 : 5,
              }}
              aria-hidden={isOuter}
            >
              {/* Room Photograph */}
              <motion.div
                layout
                className="showcase-photo"
                style={{
                  borderRadius:
                    isActive || isOuter ? 0 : 15,
                }}
              >
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  sizes="(max-width: 640px) 82vw, 420px"
                  className="object-cover"
                />
              </motion.div>

              {/* Dark Gradient */}
              <div
                aria-hidden="true"
                className="showcase-overlay"
              />

              {/* Room Details */}
              {!isOuter && (
                <motion.div
                  layout="position"
                  className={`${jakarta.className}
                  showcase-details`}
                >
                  <h3
                    className={`${manrope.className}
                    text-xl font-semibold`}
                  >
                    {room.name}
                  </h3>

                  <div
                    className="mt-3 flex items-center
                    gap-2 text-sm font-medium"
                  >
                    <Users
                      size={17}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />

                    Up to {room.guests} guests
                  </div>

                  <p className="mt-3">
                    <span className="text-2xl font-semibold">
                      ${room.price}
                    </span>

                    <span className="text-sm">
                      {" "}/ night
                    </span>
                  </p>
                </motion.div>
              )}

              {/* Arrow Button */}
              {!isOuter && (
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={`View ${room.name}`}
                  onClick={() => setActiveIndex(index)}
                  className="showcase-arrow size-10
                  rounded-full border-neutral-200
                  bg-white text-neutral-900
                  hover:bg-primary hover:text-white"
                >
                  <ArrowUpRight size={17} />
                </Button>
              )}
            </motion.article>
          );
        })}
      </div>

      {/* Navigation Controls */}
      <div
        className={`${jakarta.className}
        mx-auto mt-6 flex items-center
        justify-center gap-3 sm:gap-5`}
      >
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Previous room"
          onClick={previousRoom}
          className="size-10 rounded-full
          border-neutral-200
          hover:bg-primary hover:text-white"
        >
          <ChevronLeft size={19} />
        </Button>

        {/* Current Room Number */}
        <span className="text-sm font-medium">
          {String(activeIndex + 1).padStart(2, "0")}
        </span>

        {/* Progress Line */}
        <div
          className="h-[2px] w-24
          overflow-hidden rounded-full
          bg-neutral-200 sm:w-40"
        >
          <motion.div
            className="h-full bg-primary"
            initial={false}
            animate={{
              width: `${
                ((activeIndex + 1) / totalRooms) * 100
              }%`,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
            }}
          />
        </div>

        {/* Total Room Count */}
        <span className="text-sm font-medium">
          {String(totalRooms).padStart(2, "0")}
        </span>

        <Button
          type="button"
          size="icon"
          aria-label="Next room"
          onClick={nextRoom}
          className="size-10 rounded-full
          bg-primary text-white
          hover:bg-[#08494D]"
        >
          <ChevronRight size={19} />
        </Button>

        {/* Pause / Play */}
        {!reduceMotion && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={
              isPlaying
                ? "Pause slideshow"
                : "Play slideshow"
            }
            onClick={() =>
              setIsPlaying((previous) => !previous)
            }
            className="size-9 rounded-full text-primary"
          >
            {isPlaying ? (
              <Pause size={16} />
            ) : (
              <Play size={16} />
            )}
          </Button>
        )}
      </div>

      {/* View Rooms Button */}
      <div className="mt-9 flex justify-center">
        <Button
          asChild
          size="lg"
          className="group h-12 rounded-full
          bg-primary px-8 text-base
          font-medium text-white
          hover:bg-[#08494D]"
        >
          <Link href="/accommodation">
            View Rooms

            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform
              duration-300
              group-hover:translate-x-0.5
              group-hover:-translate-y-0.5
              motion-reduce:transform-none"
            />
          </Link>
        </Button>
      </div>
    </section>
  );
}
