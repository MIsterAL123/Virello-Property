import Image from "next/image";
import { Bath, BedDouble, MapPin } from "lucide-react";
import { properties } from "@/data/properties";

const locationBadgeStyles = [
  "bg-emerald-100 text-emerald-700",
  "bg-sky-100 text-sky-700",
  "bg-violet-100 text-violet-700",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
  "bg-cyan-100 text-cyan-700",
];

export default function PropertyUnits() {
  return (
    <section id="unit-rumah" className="section-padding bg-white">
      <div className="container-shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Pilihan Cluster
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Pilihan Unit Rumah Terbaik untuk Keluarga Anda
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-charcoal">
            Semua unit dipilih untuk menjawab kebutuhan keluarga muda: lokasi
            masuk akal, proses pembelian jelas, dan spesifikasi yang siap dihuni.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property, index) => {
            const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(
              `Halo, saya tertarik dengan ${property.name}. Boleh minta detail unitnya?`
            )}`;
            const locationBadgeClass =
              locationBadgeStyles[index % locationBadgeStyles.length];

            return (
              <article
                key={property.id}
                className="group overflow-hidden rounded-[1.5rem] border border-slate-100 bg-offwhite shadow-sm transition duration-300 hover:scale-[1.02] hover:shadow-soft"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={property.image}
                    alt={`${property.name} di ${property.location}`}
                    width={1200}
                    height={800}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-navy">{property.name}</h3>
                  <div
                    className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${locationBadgeClass}`}
                  >
                    <MapPin className="h-4 w-4" />
                    {property.location}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-charcoal">Harga mulai</p>
                      <p className="text-lg font-bold text-primary">{property.price}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-navy">
                      Tipe {property.type}
                    </div>
                  </div>

                  <div className="mt-5 flex gap-4 text-sm text-charcoal">
                    <div className="flex items-center gap-2">
                      <BedDouble className="h-4 w-4 text-primary" />
                      {property.bedrooms} Kamar
                    </div>
                    <div className="flex items-center gap-2">
                      <Bath className="h-4 w-4 text-primary" />
                      {property.bathrooms} Kamar Mandi
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2">
                    {property.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-charcoal">
                        <span className="h-2 w-2 rounded-full bg-gold" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-navy px-6 py-3 font-semibold text-white hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Tanya Unit Ini
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
