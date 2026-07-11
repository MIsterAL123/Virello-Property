"use client";

import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Badge from "@/components/ui/Badge";

const whatsappUrl =
  "https://wa.me/6281234567890?text=Halo%2C%20saya%20tertarik%20dengan%20properti%20Virello.%20Boleh%20konsultasi%3F";

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className="h-5 w-5 fill-current"
    >
      <path d="M19.11 17.54c-.27-.14-1.58-.78-1.82-.87-.24-.09-.42-.14-.6.14s-.69.87-.84 1.05c-.16.18-.31.2-.58.07-.27-.14-1.12-.41-2.14-1.3-.79-.7-1.32-1.56-1.47-1.82-.16-.27-.02-.41.11-.55.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.14-.6-1.45-.82-1.98-.22-.54-.44-.47-.6-.47h-.51c-.18 0-.47.07-.71.34-.24.27-.93.91-.93 2.22s.96 2.57 1.09 2.75c.13.18 1.88 2.86 4.56 4.02.64.27 1.14.43 1.53.55.64.2 1.22.17 1.68.1.51-.08 1.58-.65 1.8-1.27.22-.63.22-1.16.16-1.27-.07-.11-.25-.18-.52-.32Z" />
      <path d="M16 3.2c-7.05 0-12.8 5.73-12.8 12.8 0 2.25.59 4.45 1.7 6.39L3 29l6.82-1.78a12.75 12.75 0 0 0 6.18 1.58h.01c7.05 0 12.79-5.73 12.79-12.8 0-3.42-1.33-6.63-3.76-9.04A12.66 12.66 0 0 0 16 3.2Zm0 23.42h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.04 1.05 1.08-3.94-.25-.41a10.56 10.56 0 0 1-1.62-5.61c0-5.85 4.76-10.61 10.62-10.61 2.83 0 5.49 1.1 7.49 3.1a10.5 10.5 0 0 1 3.1 7.5c0 5.86-4.77 10.62-10.58 10.62Z" />
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section id="beranda" className="section-padding bg-hero-grid overflow-hidden">
      <div className="container-shell">
        <div className="grid items-center gap-8 md:gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex max-w-full items-center gap-2 sm:gap-3 rounded-full border border-primary/15 bg-white/90 px-3 py-2 pr-4 shadow-sm backdrop-blur hover:shadow-md hover:border-primary/25 transition-all"
            >
              <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary">
                <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </div>
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <span className="hidden h-px w-6 sm:w-8 bg-gradient-to-r from-gold to-primary/30 sm:block" />
                <p className="text-xs sm:text-sm font-semibold tracking-[0.01em] text-navy leading-relaxed">
                  Rumah pertama yang terasa aman, jelas, dan masuk akal
                </p>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-3xl text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-navy"
            >
              Miliki Rumah Impian di Lokasi Strategis Mulai{" "}
              <span className="bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
                300 Jutaan
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-4 sm:mt-5 max-w-2xl text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-charcoal"
            >
              Temukan hunian modern untuk keluarga muda dengan DP ringan,
              cicilan terjangkau, dan proses KPR yang mudah. Bekasi, Bogor,
              Depok, Tangerang - semua ada di sini.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 sm:mt-8 flex flex-col gap-3 sm:gap-4 sm:flex-row"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-11 sm:min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white shadow-md hover:shadow-lg hover:bg-primary-dark hover:scale-[1.02] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <WhatsAppIcon />
                <span>Chat WhatsApp Sekarang</span>
              </a>
              <a
                href="#unit-rumah"
                className="group inline-flex min-h-11 sm:min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-primary/25 bg-white px-6 py-3 font-semibold text-primary hover:border-primary hover:bg-primary-light/50 hover:scale-[1.02] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span>Lihat Unit Rumah</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4"
            >
              {[
                "Konsultasi awal tanpa biaya",
                "Dibantu survei sampai akad",
                "Pilihan unit di Jabodetabek",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  className="group rounded-2xl border border-white/70 bg-white/80 p-3.5 sm:p-4 shadow-sm backdrop-blur hover:shadow-md hover:border-primary/20 hover:bg-white/95 transition-all"
                >
                  <p className="text-xs sm:text-sm font-semibold text-navy leading-relaxed">
                    {item}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative mt-8 lg:mt-0"
          >
            <div className="absolute -left-4 top-10 h-32 w-32 sm:h-40 sm:w-40 rounded-full bg-primary/10 blur-3xl animate-slow-pulse" />
            <div className="absolute -right-6 bottom-0 h-40 w-40 sm:h-48 sm:w-48 rounded-full bg-gold/10 blur-3xl animate-slow-pulse" />
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] border border-white/70 bg-white p-2 sm:p-3 shadow-soft hover:shadow-lg transition-shadow"
            >
              <div className="relative overflow-hidden rounded-[1rem] sm:rounded-[1.5rem]">
                <Image
                  src="/images/hero-house.jpg"
                  alt="Rumah minimalis modern Virello Property dengan taman asri"
                  width={1344}
                  height={768}
                  priority
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                  className="h-auto w-full object-cover"
                />
              </div>
              <Badge className="absolute left-4 sm:left-6 top-4 sm:top-6 shadow-md">
                DP Ringan
              </Badge>
              <Badge className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 shadow-md">
                KPR Mudah
              </Badge>
              <Badge className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 shadow-md">
                Lokasi Strategis
              </Badge>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
