
import Image from "next/image";
import {
  Manrope,
  Plus_Jakarta_Sans,
} from "next/font/google";

import "./ServicesSection.css";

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

const services = [
  {
    id: 1,
    name: "Swimming Pool",
    image: "/images/services/swimming-pool.jpg",
    description:
      "Relax, refresh and enjoy a peaceful swim in our beautiful swimming pool.",
  },
  {
    id: 2,
    name: "Rooftop Sun Terrace",
    image: "/images/services/rooftop-terrace.jpg",
    description:
      "Soak up the sunshine and unwind on our relaxing rooftop sun terrace.",
  },
  {
    id: 3,
    name: "Restaurant & Kitchen",
    image: "/images/services/restaurant.jpg",
    description:
      "Discover authentic local flavours and delicious meals prepared with care.",
  },
  {
    id: 4,
    name: "Beach Access",
    image: "/images/services/beach-access.jpg",
    description:
      "Explore beautiful beaches and refreshing ocean waters just a short walk away.",
  },
  {
    id: 5,
    name: "Coworking Space",
    image: "/images/services/working.jpg",
    description:
      "Work comfortably and stay inspired in a relaxing coastal environment.",
  },
  {
    id: 6,
    name: "Airport Transfer",
    image: "/images/services/airport-transfer.jpg",
    description:
      "Enjoy convenient airport transfers for a comfortable journey.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="services-section w-full bg-white
      px-6 py-16 sm:px-10 lg:px-16 lg:py-24"
    >
      {/* Main Container */}
      <div className="mx-auto max-w-[1400px]">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="services-heading"
            className={`${manrope.className}
            text-[clamp(2rem,3.5vw,3.5rem)]
            font-semibold leading-tight
            tracking-tight text-neutral-900`}
          >
            More Than
            <span className="text-primary">
              {" "}Just a Stay
            </span>
          </h2>

          {/* Section Description */}
          <p
            className={`${jakarta.className}
            mx-auto mt-5 max-w-2xl text-[16px]
            font-medium leading-[1.8]
            text-neutral-600`}
          >
            Discover our thoughtfully designed
            facilities and services that make
            every moment of your stay memorable.
          </p>
        </div>

        {/* Responsive Services Layout */}
        <div
          className="services-grid mt-12
          lg:mt-16"
        >
          {services.map((service, index) => (
            <article
              key={service.id}
              className="service-card group w-full"
              style={{
                zIndex: index + 1,
              }}
            >
              {/* Service Photograph */}
              <div
                className="service-image relative
                aspect-[4/5] w-full overflow-hidden
                rounded-[24px] bg-neutral-100"
              >
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  sizes="(max-width: 767px) 90vw,
                  (max-width: 1023px) 50vw,
                  33vw"
                  className="object-cover object-center
                  transition-transform duration-700
                  ease-out lg:group-hover:scale-105
                  motion-reduce:transform-none
                  motion-reduce:transition-none"
                />
              </div>

              {/* Service Information */}
              <div className="service-information mt-5">

                {/* Service Name */}
                <h3
                  className={`${manrope.className}
                  text-[22px] font-semibold
                  tracking-tight text-neutral-900`}
                >
                  {service.name}
                </h3>

                {/* Short Description */}
                <p
                  className={`${jakarta.className}
                  mt-2 text-[16px] font-medium
                  leading-[1.75] text-neutral-600`}
                >
                  {service.description}
                </p>

              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
