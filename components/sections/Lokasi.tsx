import {
  CheckCircle2,
  MapPinned,
} from "lucide-react";
import { locations } from "@/data/locations";
import PropertyMap from "@/components/ui/PropertyMap";

const locationStyles = [
  {
    iconClass: "text-emerald-700",
    iconBgClass: "bg-emerald-100",
    bulletClass: "text-emerald-600",
    borderClass: "hover:border-emerald-200",
  },
  {
    iconClass: "text-sky-700",
    iconBgClass: "bg-sky-100",
    bulletClass: "text-sky-600",
    borderClass: "hover:border-sky-200",
  },
  {
    iconClass: "text-violet-700",
    iconBgClass: "bg-violet-100",
    bulletClass: "text-violet-600",
    borderClass: "hover:border-violet-200",
  },
  {
    iconClass: "text-amber-700",
    iconBgClass: "bg-amber-100",
    bulletClass: "text-amber-600",
    borderClass: "hover:border-amber-200",
  },
  {
    iconClass: "text-rose-700",
    iconBgClass: "bg-rose-100",
    bulletClass: "text-rose-600",
    borderClass: "hover:border-rose-200",
  },
];

export default function Lokasi() {
  return (
    <section id="lokasi" className="section-padding">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Area Strategis
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Area Properti Strategis di Jabodetabek
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
          {locations.map((location, index) => {
            const style = locationStyles[index % locationStyles.length];

            return (
              <article
                key={location.area}
                className={`rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft ${style.borderClass}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`rounded-full p-2 ${style.iconBgClass} ${style.iconClass}`}
                  >
                    <MapPinned className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-navy">{location.area}</h3>
                </div>
                <ul className="mt-5 space-y-3">
                  {location.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm leading-6 text-charcoal"
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${style.bulletClass}`}
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-10">
          <PropertyMap locations={locations} />
        </div>
      </div>
    </section>
  );
}
