
import Image from "next/image";
import Link from "next/link";
import { Manrope } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[100svh] overflow-hidden"
    >
      {/* Background Image */}
      <Image
        src="/images/hero/hero-background.png"
        alt="Brizo Paradiso hotel and swimming pool"
        fill
        sizes="100vw"
        fetchPriority="high"
        className="object-cover object-center"
      />

      {/* Navbar Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0
        top-0 h-32 bg-linear-to-b
        from-black/25 to-transparent"
      />

      {/* Left Side Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0
        bg-black/45 lg:bg-transparent
        lg:bg-linear-to-r lg:from-black/45
        lg:via-black/5 lg:to-transparent"
      />

      {/* Navbar */}
      <Navbar />

      {/* Hero Content Container */}
      <div
        className="relative z-20 mx-auto flex
        min-h-[100svh] w-full max-w-[1800px]
        items-center px-6 pb-40 pt-24
        sm:px-10 lg:px-14 xl:px-16 2xl:px-20"
      >
        {/* Left Aligned Content */}
        <div
          className="w-full max-w-[460px]
          text-left lg:max-w-[30vw]
          xl:max-w-[29vw]"
        >
          {/* Main Heading */}
          <h1
            id="hero-heading"
            className={`${manrope.className}
            text-[32px] font-semibold
            leading-[1.15] tracking-[-0.035em]
            text-white sm:text-[40px]
            lg:text-[clamp(32px,3vw,48px)]`}
          >
            <span className="block">
              A Boutique Hotel
            </span>

            <span className="block">
              Near Matara,
            </span>

            <span className="block">
              Polhena Beach
            </span>
          </h1>

          {/* Description */}
          <p
            className="mt-6 text-base font-medium
            leading-[1.75] text-white
            sm:text-lg lg:text-[18px]"
          >
            Enjoy easy access to a family-friendly
            local beach, just a few minutes away
            from popular attractions such as
            Doctor House, Shimaguni, Madiha Beach,
            Mirissa and Weligama.
          </p>

          {/* Shadcn Contact Us Button */}
          <Button
            asChild
            size="lg"
            className="group mt-8 h-12 rounded-full
            bg-white px-7 text-base font-medium
            text-primary transition-colors duration-300
            hover:bg-primary hover:text-white"
          >
            <Link href="/contact">
              Contact Us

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
      </div>

      {/* Existing Bottom Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        inset-x-0 bottom-0 z-10 h-24
        bg-linear-to-t from-white to-transparent
        md:h-32"
      />
    </section>
  );
}
