import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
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
    <section id="beranda" className="section-padding bg-hero-grid">
      <div className="container-shell">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-2xl">
            <div className="inline-flex max-w-full items-center gap-3 rounded-full border border-primary/15 bg-white/90 px-3 py-2 pr-4 shadow-sm backdrop-blur">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="flex min-w-0 items-center gap-3">
                <span className="hidden h-px w-8 bg-gradient-to-r from-gold to-primary/30 sm:block" />
                <p className="truncate text-sm font-semibold tracking-[0.01em] text-navy sm:whitespace-normal">
                  Rumah pertama yang terasa aman, jelas, dan masuk akal
                </p>
              </div>
            </div>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-navy md:text-5xl">
              Miliki Rumah Impian di Lokasi Strategis Mulai 300 Jutaan
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-charcoal md:text-lg">
              Temukan hunian modern untuk keluarga muda dengan DP ringan,
              cicilan terjangkau, dan proses KPR yang mudah. Bekasi, Bogor,
              Depok, Tangerang - semua ada di sini.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white shadow-sm hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <WhatsAppIcon />
                Chat WhatsApp Sekarang
              </a>
              <a
                href="#unit-rumah"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-primary/25 bg-white px-6 py-3 font-semibold text-primary hover:border-primary hover:bg-primary-light/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Lihat Unit Rumah
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                "Konsultasi awal tanpa biaya",
                "Dibantu survei sampai akad",
                "Pilihan unit di Jabodetabek",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur"
                >
                  <p className="text-sm font-semibold text-navy">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-4 top-10 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -right-6 bottom-0 h-40 w-40 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white p-3 shadow-soft">
              <div className="relative overflow-hidden rounded-[1.5rem]">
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
              <Badge className="absolute left-6 top-6">DP Ringan</Badge>
              <Badge className="absolute bottom-6 left-6">KPR Mudah</Badge>
              <Badge className="absolute right-6 top-1/2 -translate-y-1/2">
                Lokasi Strategis
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
