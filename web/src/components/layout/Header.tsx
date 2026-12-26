"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Navbar from "./Navbar";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link href="/" className="font-heading text-lg font-bold">
          Choki Labs
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Navbar className="flex gap-8" />
          <Link
            href="/contact"
            className="text-primary text-sm font-semibold hover:underline"
          >
            Hire me
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Buka menu"
          aria-expanded={open}
          className="md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <Navbar
          className="flex flex-col gap-4 px-4 pb-5 md:hidden"
          onNavigate={() => setOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;
