
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ExploreButtonProps {
  href: string;
  label: string;
}

export default function ExploreButton({
  href,
  label,
}: ExploreButtonProps) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-5
      rounded-full bg-[#0E5D62] py-2 pl-6 pr-2
      text-sm font-medium text-white
      transition-colors duration-300
      hover:bg-[#08494D]
      focus-visible:outline-2
      focus-visible:outline-offset-4
      focus-visible:outline-[#0E5D62]"
    >
      <span>{label}</span>

      <span
        className="flex h-10 w-10 items-center
        justify-center rounded-full bg-white
        text-[#0E5D62]"
      >
        <ArrowUpRight
          size={19}
          strokeWidth={1.8}
          aria-hidden="true"
          className="transition-transform duration-300
          group-hover:translate-x-0.5
          group-hover:-translate-y-0.5
          motion-reduce:transform-none"
        />
      </span>
    </Link>
  );
}
