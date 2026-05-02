import { AlertCircle, BadgeCheck } from "lucide-react";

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
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Pendekatan Virello
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Kenapa Beli Rumah Masih Terasa Susah?
          </h2>
          <p className="mt-4 text-base leading-8 text-charcoal">
            Banyak calon pembeli berhenti di tengah jalan karena proses yang
            terasa rumit. Virello menyederhanakan semuanya menjadi langkah yang
            jelas, jujur, dan mudah dipahami.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[1.75rem] border border-rose-100 bg-rose-50/80 p-8">
            <h3 className="text-xl font-semibold text-navy">Masalah Umum</h3>
            <div className="mt-6 space-y-4">
              {problems.map((problem) => (
                <div
                  key={problem}
                  className="flex items-start gap-4 rounded-2xl bg-white/80 p-4 shadow-sm"
                >
                  <div className="mt-0.5 rounded-full bg-orange-100 p-2 text-orange-600">
                    <AlertCircle className="h-5 w-5" />
                  </div>
                  <p className="font-medium text-charcoal">{problem}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-primary/10 bg-primary-light/50 p-8">
            <h3 className="text-xl font-semibold text-navy">Solusi Bersama Virello</h3>
            <div className="mt-6 space-y-4">
              {solutions.map((solution) => (
                <div
                  key={solution}
                  className="flex items-start gap-4 rounded-2xl bg-white/85 p-4 shadow-sm"
                >
                  <div className="mt-0.5 rounded-full bg-primary/15 p-2 text-primary">
                    <BadgeCheck className="h-5 w-5" />
                  </div>
                  <p className="font-medium text-charcoal">{solution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
