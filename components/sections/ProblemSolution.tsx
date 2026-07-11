"use client";

import { AlertCircle, BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";

const problems = [
  "Bingung cari rumah terpercaya",
  "Takut proses KPR yang rumit",
  "Tidak tahu lokasi yang cocok",
  "Khawatir harga tidak transparan",
];

const solutions = [
  "Konsultasi gratis tanpa tekanan",
  "Rekomendasi unit sesuai budget",
  "Informasi harga transparan & jelas",
  "Dibantu mulai konsultasi hingga survey",
];

export default function ProblemSolution() {
  return (
    <section id="keunggulan-kami" className="section-padding">
      <div className="container-shell">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Pendekatan Virello
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
            Kenapa Beli Rumah Masih Terasa Susah?
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-7 sm:leading-8 text-charcoal">
            Banyak calon pembeli berhenti di tengah jalan karena proses yang
            terasa rumit. Virello menyederhanakan semuanya menjadi langkah yang
            jelas, jujur, dan mudah dipahami.
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-12 grid gap-4 sm:gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl sm:rounded-[1.75rem] border border-rose-100 bg-rose-50/80 p-5 sm:p-8"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-navy">Masalah Umum</h3>
            <div className="mt-5 sm:mt-6 space-y-3 sm:space-y-4">
              {problems.map((problem, index) => (
                <motion.div
                  key={problem}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-3 sm:gap-4 rounded-xl sm:rounded-2xl bg-white/80 p-3 sm:p-4 shadow-sm hover:shadow-md hover:bg-white transition-all"
                >
                  <div className="mt-0.5 rounded-full bg-orange-100 p-1.5 sm:p-2 text-orange-600 shrink-0">
                    <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <p className="text-sm sm:text-base font-medium text-charcoal leading-relaxed">{problem}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl sm:rounded-[1.75rem] border border-primary/10 bg-primary-light/50 p-5 sm:p-8"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-navy">Solusi Bersama Virello</h3>
            <div className="mt-5 sm:mt-6 space-y-3 sm:space-y-4">
              {solutions.map((solution, index) => (
                <motion.div
                  key={solution}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-3 sm:gap-4 rounded-xl sm:rounded-2xl bg-white/85 p-3 sm:p-4 shadow-sm hover:shadow-md hover:bg-white transition-all"
                >
                  <div className="mt-0.5 rounded-full bg-primary/15 p-1.5 sm:p-2 text-primary shrink-0">
                    <BadgeCheck className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <p className="text-sm sm:text-base font-medium text-charcoal leading-relaxed">{solution}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
