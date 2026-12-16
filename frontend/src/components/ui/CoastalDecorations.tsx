
import Image from "next/image";

const decorations = [
  {
    src: "/images/decorations/coral-top.svg",
    position: "-top-8 -right-8",
    size: "w-48 lg:w-64 xl:w-80",
    rotation: "-rotate-12",
    opacity: "opacity-20",
  },
  {
    src: "/images/decorations/coral-bottom.svg",
    position: "-bottom-8 right-20",
    size: "w-40 lg:w-56",
    rotation: "-rotate-12",
    opacity: "opacity-20",
  },

];

export default function CoastalDecorations() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0
      z-0 hidden overflow-hidden lg:block"
    >
      {decorations.map((item) => (
        <Image
          key={item.src}
          src={item.src}
          alt=""
          width={400}
          height={400}
          className={`absolute h-auto select-none
            object-contain
            ${item.position}
            ${item.size}
            ${item.rotation}
            ${item.opacity}`}
        />
      ))}
    </div>
  );
}
