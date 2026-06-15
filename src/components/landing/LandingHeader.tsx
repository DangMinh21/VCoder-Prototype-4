"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { landingNav } from "@/data/landingMock";

const hrefFor = (item: string) => `#${item.toLowerCase().replaceAll(" ", "-")}`;

export function LandingHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-primary/10 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-primary text-sm font-semibold text-white shadow-sm">VC</div>
          <div>
            <div className="text-xl font-semibold tracking-tight text-text">VCoder</div>
            <div className="text-xs font-medium uppercase tracking-[0.18em] text-muted">AI-Ready Lab</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-primary/10 bg-white/80 p-1 shadow-sm lg:flex">
          {landingNav.map((item) => (
            <a key={item} href={hrefFor(item)} className="rounded-full px-4 py-2 text-sm font-medium text-muted transition hover:bg-primary hover:text-white">
              {item}
            </a>
          ))}
        </nav>

        <Link href="/tracks/a1/test" className="hidden rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primaryDark lg:inline-flex">
          Start Prototype
        </Link>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="grid h-11 w-11 place-items-center rounded-full border border-primary/15 bg-white text-primary lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-primary/10 bg-white px-5 py-4 lg:hidden">
          <nav className="grid gap-2">
            {landingNav.map((item) => (
              <a key={item} href={hrefFor(item)} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-semibold text-text hover:bg-background">
                {item}
              </a>
            ))}
            <Link href="/tracks/a1/test" className="mt-2 rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-white">
              Start Prototype
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
