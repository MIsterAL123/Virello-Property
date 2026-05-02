import {
  Building2,
  Droplets,
  Heart,
  Lock,
  MapPin,
  ShieldCheck,
  Trees,
  Wallet,
} from "lucide-react";

const benefits = [
  {
    icon: Wallet,
    label: "DP Ringan Mulai 5%",
    iconClass: "text-emerald-700",
    iconBgClass: "bg-emerald-100",
    hoverClass: "group-hover:bg-emerald-200",
    borderClass: "hover:border-emerald-200",
  },
  {
    icon: Building2,
    label: "Bisa KPR Semua Bank",
    iconClass: "text-sky-700",
    iconBgClass: "bg-sky-100",
    hoverClass: "group-hover:bg-sky-200",
    borderClass: "hover:border-sky-200",
  },
  {
    icon: ShieldCheck,
    label: "Legalitas Aman & Jelas",
    iconClass: "text-violet-700",
    iconBgClass: "bg-violet-100",
    hoverClass: "group-hover:bg-violet-200",
    borderClass: "hover:border-violet-200",
  },
  {
    icon: MapPin,
    label: "Dekat Tol & Stasiun",
    iconClass: "text-rose-700",
    iconBgClass: "bg-rose-100",
    hoverClass: "group-hover:bg-rose-200",
    borderClass: "hover:border-rose-200",
  },
  {
    icon: Trees,
    label: "Lingkungan Asri & Nyaman",
    iconClass: "text-lime-700",
    iconBgClass: "bg-lime-100",
    hoverClass: "group-hover:bg-lime-200",
    borderClass: "hover:border-lime-200",
  },
  {
    icon: Lock,
    label: "Security 24 Jam",
    iconClass: "text-amber-700",
    iconBgClass: "bg-amber-100",
    hoverClass: "group-hover:bg-amber-200",
    borderClass: "hover:border-amber-200",
  },
  {
    icon: Droplets,
    label: "Bebas Banjir",
    iconClass: "text-cyan-700",
    iconBgClass: "bg-cyan-100",
    hoverClass: "group-hover:bg-cyan-200",
    borderClass: "hover:border-cyan-200",
  },
  {
    icon: Heart,
    label: "Cocok untuk Keluarga Muda",
    iconClass: "text-pink-700",
    iconBgClass: "bg-pink-100",
    hoverClass: "group-hover:bg-pink-200",
    borderClass: "hover:border-pink-200",
  },
];

export default function Keunggulan() {
  return (
    <section id="keunggulan" className="section-padding">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Nilai Utama
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Mengapa Memilih Virello Property?
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {benefits.map(
            ({ borderClass, hoverClass, icon: Icon, iconBgClass, iconClass, label }) => (
            <div
              key={label}
              className={`group rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft ${borderClass}`}
            >
              <div
                className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full transition duration-300 ${iconBgClass} ${iconClass} ${hoverClass}`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm font-semibold leading-6 text-navy md:text-base">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
