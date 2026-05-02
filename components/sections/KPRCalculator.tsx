"use client";

import { Calculator, CreditCard, Landmark, Percent } from "lucide-react";
import { useMemo, useState } from "react";

const whatsappUrl =
  "https://wa.me/6281234567890?text=Halo%2C%20saya%20ingin%20konsultasi%20simulasi%20KPR%20Virello%20Property.";

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat("id-ID");

export default function KPRCalculator() {
  const [hargaRumah, setHargaRumah] = useState(500000000);
  const [dp, setDp] = useState(100000000);
  const [tenor, setTenor] = useState(20);
  const [bungaPerTahun, setBungaPerTahun] = useState(9.5);

  const { loanAmount, monthlyPayment, totalPayment } = useMemo(() => {
    const loanAmountValue = Math.max(hargaRumah - dp, 0);
    const monthlyRate = bungaPerTahun / 100 / 12;
    const n = tenor * 12;

    if (loanAmountValue === 0 || n === 0) {
      return { loanAmount: loanAmountValue, monthlyPayment: 0, totalPayment: 0 };
    }

    if (monthlyRate === 0) {
      const monthly = loanAmountValue / n;
      return {
        loanAmount: loanAmountValue,
        monthlyPayment: monthly,
        totalPayment: monthly * n,
      };
    }

    const powered = Math.pow(1 + monthlyRate, n);
    const monthly =
      loanAmountValue * ((monthlyRate * powered) / (powered - 1));

    return {
      loanAmount: loanAmountValue,
      monthlyPayment: monthly,
      totalPayment: monthly * n,
    };
  }, [bungaPerTahun, dp, hargaRumah, tenor]);

  const inputClassName =
    "min-h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-charcoal shadow-sm outline-none transition duration-200 focus:border-primary focus:ring-4 focus:ring-primary/10";

  return (
    <section id="simulasi-kpr" className="section-padding bg-white">
      <div className="container-shell">
        <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2rem] border border-slate-100 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm md:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-light text-primary">
                <Calculator className="h-6 w-6" />
              </div>
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                  Kalkulator KPR
                </p>
                <h2 className="mt-2 text-3xl font-bold md:text-4xl">
                  Simulasi Cicilan KPR Anda
                </h2>
                <p className="mt-4 text-base leading-8 text-charcoal">
                  Hitung estimasi cicilan rumah sesuai budget Anda. Ubah harga
                  rumah, uang muka, tenor, dan bunga untuk melihat simulasi
                  paling realistis.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Harga Rumah
                </p>
                <p className="mt-2 text-sm font-semibold text-navy">
                  {currencyFormatter.format(hargaRumah)}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  DP Saat Ini
                </p>
                <p className="mt-2 text-sm font-semibold text-navy">
                  {currencyFormatter.format(dp)}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Estimasi Pinjaman
                </p>
                <p className="mt-2 text-sm font-semibold text-navy">
                  {currencyFormatter.format(loanAmount)}
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="harga-rumah"
                  className="mb-2 block text-sm font-semibold text-navy"
                >
                  Harga Rumah (IDR)
                </label>
                <input
                  id="harga-rumah"
                  type="number"
                  min={0}
                  value={hargaRumah}
                  onChange={(event) => setHargaRumah(Number(event.target.value) || 0)}
                  className={inputClassName}
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="uang-muka"
                  className="mb-2 block text-sm font-semibold text-navy"
                >
                  Uang Muka / DP (IDR)
                </label>
                <input
                  id="uang-muka"
                  type="number"
                  min={0}
                  value={dp}
                  onChange={(event) => setDp(Number(event.target.value) || 0)}
                  className={inputClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="tenor"
                  className="mb-2 block text-sm font-semibold text-navy"
                >
                  Tenor (Tahun)
                </label>
                <select
                  id="tenor"
                  value={tenor}
                  onChange={(event) => setTenor(Number(event.target.value))}
                  className={inputClassName}
                >
                  {[5, 10, 15, 20, 25, 30].map((option) => (
                    <option key={option} value={option}>
                      {option} Tahun
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="bunga"
                  className="mb-2 block text-sm font-semibold text-navy"
                >
                  Bunga Per Tahun (%)
                </label>
                <input
                  id="bunga"
                  type="number"
                  min={0}
                  step="0.1"
                  value={bungaPerTahun}
                  onChange={(event) =>
                    setBungaPerTahun(Number(event.target.value) || 0)
                  }
                  className={inputClassName}
                />
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-navy/5 bg-navy p-6 text-white shadow-soft md:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(184,150,62,0.16),transparent_24%),linear-gradient(145deg,#0f766e_0%,#12304a_48%,#1e293b_100%)]" />
            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/75">
                Hasil Simulasi
              </p>

              <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
                <p className="text-sm font-medium text-white/75">Estimasi cicilan</p>
                <p className="mt-3 break-words text-[clamp(2rem,6vw,3.5rem)] font-bold leading-[1.05] text-white">
                  {currencyFormatter.format(monthlyPayment)}
                  <span className="block text-lg font-medium text-white/75 md:mt-1">
                    per bulan
                  </span>
                </p>
              </div>

              <div className="mt-5 grid gap-4 min-[520px]:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/8 p-5">
                  <div className="flex items-center gap-3 text-white/80">
                    <Landmark className="h-4 w-4 text-gold" />
                    <p className="text-sm font-medium">Total pembayaran</p>
                  </div>
                  <p className="mt-3 break-words text-xl font-semibold leading-tight text-white md:text-2xl">
                    {currencyFormatter.format(totalPayment)}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/8 p-5">
                  <div className="flex items-center gap-3 text-white/80">
                    <CreditCard className="h-4 w-4 text-gold" />
                    <p className="text-sm font-medium">Plafon pinjaman</p>
                  </div>
                  <p className="mt-3 break-words text-xl font-semibold leading-tight text-white md:text-2xl">
                    {currencyFormatter.format(loanAmount)}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/8 p-5">
                  <div className="flex items-center gap-3 text-white/80">
                    <Calculator className="h-4 w-4 text-gold" />
                    <p className="text-sm font-medium">Durasi cicilan</p>
                  </div>
                  <p className="mt-3 break-words text-xl font-semibold leading-tight text-white md:text-2xl">
                    {numberFormatter.format(tenor * 12)} bulan
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/8 p-5">
                  <div className="flex items-center gap-3 text-white/80">
                    <Percent className="h-4 w-4 text-gold" />
                    <p className="text-sm font-medium">Bunga tahunan</p>
                  </div>
                  <p className="mt-3 break-words text-xl font-semibold leading-tight text-white md:text-2xl">
                    {bungaPerTahun}%
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-7 text-white/78">
                Simulasi ini bersifat estimasi. Cicilan aktual dapat berbeda
                sesuai kebijakan bank, profil kredit, dan biaya administrasi.
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-white px-6 py-3 font-semibold text-navy hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Konsultasi KPR Sekarang
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
