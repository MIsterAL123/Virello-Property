import { ArrowRight, BadgeCheck, MessageCircleMore, ShieldCheck } from "lucide-react";

const whatsappUrl =
  "https://wa.me/6281234567890?text=Halo%2C%20saya%20ingin%20konsultasi%20rumah%20impian%20Virello%20Property.";

const trustPoints = [
  {
    icon: MessageCircleMore,
    label: "Respon cepat via WhatsApp",
  },
  {
    icon: BadgeCheck,
    label: "Konsultasi gratis tanpa tekanan",
  },
  {
    icon: ShieldCheck,
    label: "Rekomendasi unit lebih transparan",
  },
];

export default function FinalCTA() {
  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-[2rem] border border-primary/10 bg-navy px-6 py-12 text-white shadow-soft md:px-10 md:py-14 lg:px-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.26),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(184,150,62,0.18),transparent_24%),linear-gradient(135deg,#0f766e_0%,#12304a_55%,#1e293b_100%)]" />
          <div className="absolute -left-10 top-10 h-40 w-40 rounded-full border border-white/10 bg-white/5 blur-2xl" />
          <div className="absolute -right-16 bottom-0 h-56 w-56 rounded-full border border-gold/20 bg-gold/10 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur">
                Konsultasi properti yang lebih jelas dan masuk akal
              </div>

              <h2 className="mt-6 max-w-2xl text-3xl font-bold leading-tight text-white md:text-5xl">
                Siap Punya Rumah Impian Tahun Ini?
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/82 md:text-lg">
                Konsultasikan budget dan lokasi impianmu sekarang. Tim kami akan
                bantu rekomendasikan unit terbaik tanpa tekanan dan tanpa biaya.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-navy hover:bg-gold-light hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Chat WhatsApp Sekarang
                  <ArrowRight className="h-4 w-4" />
                </a>
                <p className="text-sm font-medium text-white/75">
                  Tanpa biaya booking konsultasi awal
                </p>
              </div>
            </div>

            <div className="grid gap-3">
              {trustPoints.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 px-4 py-4 backdrop-blur"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-semibold leading-6 text-white/92 md:text-base">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
