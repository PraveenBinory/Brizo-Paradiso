
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[100svh] overflow-hidden"
    >
      {/* Full hero background */}
      <Image
        src="/images/hero/hero-background.png"
        alt="Brizo Paradiso hotel and swimming pool"
        fill
        sizes="100vw"
        fetchPriority="high"
        className="object-cover object-center"
      />

      {/* Navbar readability gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0
        top-0 h-32 bg-linear-to-b from-black/25
        to-transparent"
      />

      {/* Navigation */}
      <Navbar />

      {/* Hero content */}
      <div
        className="relative z-20 mx-auto flex max-w-5xl
        flex-col items-center px-6 pt-32 text-center
        md:pt-36 lg:pt-40"
      >
        <h1
          id="hero-heading"
          className="text-[44px] font-normal leading-[1.05]
          tracking-tight text-white sm:text-[56px]
          md:text-[72px] lg:text-[88px]"
        >
          Exhale Now,
          <br />
          Check In.
        </h1>

        <Link
          href="/accommodation"
          className="mt-7 inline-flex items-center
          justify-center rounded-full bg-white
          px-7 py-3 text-sm font-semibold text-primary
          transition-all duration-300
          hover:-translate-y-0.5 hover:bg-primary
          hover:text-white motion-reduce:transform-none"
        >
          Explore More
        </Link>
      </div>

      {/* Bottom fading effect */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0
        bottom-0 z-10 h-32 bg-linear-to-t
        from-[var(--color-background)] to-transparent
        md:h-40"
      />
    </section>
  );
}
