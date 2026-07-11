"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const stats = [
  { value: 500, suffix: "+", label: "Calon Pembeli Terbantu" },
  { value: 20, suffix: "+", label: "Lokasi Properti" },
  { value: 95, suffix: "%", label: "Konsultasi Positif" },
  { value: 24, suffix: " Jam", label: "Respon WhatsApp" },
];

export default function TrustBar() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    if (!isInView) {
      return;
    }

    const start = performance.now();
    const duration = 1200;

    const animate = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      setCounts(stats.map((stat) => Math.round(stat.value * progress)));

      if (progress < 1) {
        window.requestAnimationFrame(animate);
      }
    };

    const frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [isInView]);

  return (
    <section className="pb-8 md:pb-12">
      <div className="container-shell">
        <div
          ref={ref}
          className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="group rounded-2xl border border-slate-100 bg-white p-4 sm:p-6 shadow-sm hover:shadow-md hover:border-primary/20 hover:scale-[1.02] transition-all"
            >
              <p className="text-2xl sm:text-3xl font-bold text-primary">
                {counts[index]}
                {stat.suffix}
              </p>
              <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm font-medium text-charcoal leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
