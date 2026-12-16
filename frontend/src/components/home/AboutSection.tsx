
import Image from "next/image";
import Link from "next/link";
import { Manrope,Plus_Jakarta_Sans } from "next/font/google";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import CoastalDecorations from "@/components/ui/CoastalDecorations";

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

const stats = [
  { value: "5423+", label: "Satisfied Guests" },
  { value: "500+", label: "Awards Won" },
  { value: "20+", label: "Years of Experience" },
];

export default function AboutSection() {
  return (
  <section
  id="about"
  aria-labelledby="about-heading"
  className="relative isolate w-full overflow-hidden
  bg-white px-6 py-16
  sm:px-10 lg:px-16 lg:py-24"
  >
  {/* Coastal background decorations */}
  <CoastalDecorations />
      {/* Main Centered Container */}
      <div
      className="relative z-10 mx-auto grid max-w-[1600px]
        items-center gap-10
        lg:grid-cols-[1.15fr_1fr] lg:gap-12
        xl:gap-14"
      >
        {/* Left Side - Hotel Photograph */}
        <div
          className="relative isolate min-h-[520px]
          overflow-hidden rounded-t-[32px]
          sm:min-h-[680px]
          lg:min-h-[840px]"
        >
          {/* Hotel Image */}
          <Image
            src="/images/about/about-image-v2.png"
            alt="Brizo Paradiso Hotel and swimming pool"
            fill
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover object-center"
          />

          {/* Bottom Image Fading Effect */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute
            inset-x-0 bottom-0 z-10 h-[40%]"
            style={{
              background: `linear-gradient(
                to top,
                #ffffff 0%,
                rgba(255,255,255,0.95) 25%,
                rgba(255,255,255,0.65) 55%,
                transparent 100%
              )`,
            }}
          />

          {/* Hotel Statistics */}
          <div
            className="absolute inset-x-0 bottom-0
            z-20 px-4 pb-8 sm:px-6 lg:pb-10"
          >
            <div className="grid grid-cols-3 gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center"
                >
                  <p
                    className="text-[clamp(1.6rem,3.2vw,3.5rem)]
                    font-medium leading-none
                    tracking-tight text-black"
                  >
                    {stat.value}
                  </p>

                  <p
                    className="mt-3 text-xs font-medium
                    text-black sm:text-sm"
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Hotel Introduction */}
        <div className="w-full max-w-2xl">

          {/* Main Heading */}
          <h2
            id="about-heading"
            className={`${manrope.className}
            text-[clamp(2rem,3vw,3.5rem)]
            font-semibold leading-[1.15]
            tracking-tight text-neutral-900`}
          >
            Hello from

            <span className="block text-primary">
              Brizo Paradiso Hotel
            </span>
          </h2>

          {/* Hotel Description */}
            <div
            className={`${jakarta.className}
            mt-7 space-y-5 text-[16px]
            font-medium leading-[1.8]
            tracking-[0.005em] text-[#404040]`}
            >
            <p>
              Brizo Paradiso Hotel is a charming boutique
              hotel nestled within walking distance of
              the beach, just 300 metres from Madiha
              Beach and 600 metres from the pristine
              Polhena Beach.
            </p>

            <p>
              Our intimate seven-bedroom hotel offers
              a personalized experience, combining
              luxury, local charm and high-quality food.
            </p>

            <p>
              The hotel is situated in a calm
              neighbourhood, while popular attractions
              such as Mirissa Coconut Hill, Mirissa
              Beach and whale-watching experiences
              are just a short journey away by taxi
              or public transport.
            </p>

            <p>
              Whether you are seeking a peaceful family
              holiday, a romantic stay, a solo adventure
              or a digital nomad workation, our rooftop
              sun terrace, sparkling swimming pool and
              authentic restaurant with our talented
              chef create the perfect setting for
              unforgettable memories.
            </p>

            <p>
              Experience the warmth of Sri Lankan
              hospitality in a serene, locally rooted
              environment where every detail is
              crafted with care.
            </p>
          </div>

          {/* Shadcn Discover Our Story Button */}
          <Button
            asChild
            size="lg"
            className="group mt-8 h-12 rounded-full
            bg-primary px-7 text-base font-medium
            text-primary-foreground
            transition-colors duration-300
            hover:bg-[#08494D]"
          >
            <Link href="/about">
              Discover Our Story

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
    </section>
  );
}
