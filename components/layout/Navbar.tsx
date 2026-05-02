"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Beranda", href: "#beranda" },
  { label: "Unit Rumah", href: "#unit-rumah" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Lokasi", href: "#lokasi" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "FAQ", href: "#faq" },
];

const whatsappUrl =
  "https://wa.me/6281234567890?text=Halo%2C%20saya%20tertarik%20dengan%20properti%20Virello.%20Boleh%20konsultasi%3F";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur"
          : "bg-white/80 backdrop-blur"
      }`}
    >
      <nav aria-label="Navigasi utama" className="container-shell">
        <div className="flex min-h-[76px] items-center justify-between gap-4">
          <a
            href="#beranda"
            className="flex items-center gap-3 text-navy outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Image
              src="/logo.png"
              alt="Logo Virello Property"
              width={1254}
              height={1254}
              className="h-12 w-12 rounded-xl object-contain"
            />
            <div>
              <p className="text-base font-bold leading-none">Virello Property</p>
              <p className="mt-1 text-xs text-charcoal">
                Find your space, build your life
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <div className="flex items-center gap-6">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-charcoal hover:text-primary focus-visible:text-primary focus-visible:outline-none"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Konsultasi Gratis
            </a>
          </div>

          <button
            type="button"
            aria-label={isOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy shadow-sm md:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="pb-4 md:hidden"
            >
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
                <div className="flex flex-col gap-2">
                  {links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="rounded-xl px-4 py-3 text-sm font-medium text-charcoal hover:bg-primary-light hover:text-primary focus-visible:bg-primary-light focus-visible:text-primary focus-visible:outline-none"
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="mt-2 inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white"
                  >
                    Konsultasi Gratis
                  </a>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </nav>
    </div>
  );
}
