import * as React from "react";
import Link from "next/link";

// Same geometry as public/voxpop-mbg-mark.svg.
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d="M52.16 19.08 A31 31 0 0 1 73.75 69.93"
        stroke="#43a85a"
        strokeWidth="11"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M70.74 73.04 A31 31 0 0 1 23.15 65.50"
        stroke="#c9a24a"
        strokeWidth="11"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M21.26 61.61 A31 31 0 0 1 47.84 19.08"
        stroke="#d9543b"
        strokeWidth="11"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M39 50 C43 41 57 41 61 50 Z" fill="#c9a24a" />
      <path d="M36.5 50 a13.5 11 0 0 0 27 0 Z" fill="#ffffff" />
      <line
        x1="34.5"
        y1="50"
        x2="65.5"
        y2="50"
        stroke="#ffffff"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Brand({ meta }: { meta?: string }) {
  return (
    <Link href="/brief" className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy">
        <BrandMark className="h-7 w-7" />
      </span>
      <span className="min-w-0">
        <span className="block text-base font-extrabold leading-tight tracking-tight text-navy">VoxPop MBG</span>
        {meta ? (
          <span className="mt-1 block text-[11px] font-medium leading-tight text-ink/72">
            {meta}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
