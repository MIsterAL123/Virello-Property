const steps = [
  {
    title: "Konsultasi Gratis",
    description: "Hubungi tim kami via WhatsApp",
    numberClass: "bg-emerald-100 text-emerald-700 ring-emerald-200",
    accentClass: "from-emerald-400/50 to-transparent",
  },
  {
    title: "Pilih Unit",
    description: "Temukan rumah sesuai budget & lokasi",
    numberClass: "bg-sky-100 text-sky-700 ring-sky-200",
    accentClass: "from-sky-400/50 to-transparent",
  },
  {
    title: "Survey Lokasi",
    description: "Kunjungi langsung lokasi pilihan",
    numberClass: "bg-violet-100 text-violet-700 ring-violet-200",
    accentClass: "from-violet-400/50 to-transparent",
  },
  {
    title: "Pengajuan KPR",
    description: "Kami bantu proses pengajuan ke bank",
    numberClass: "bg-amber-100 text-amber-700 ring-amber-200",
    accentClass: "from-amber-400/50 to-transparent",
  },
  {
    title: "Akad & Serah Terima",
    description: "Resmi jadi pemilik rumah baru",
    numberClass: "bg-rose-100 text-rose-700 ring-rose-200",
    accentClass: "from-rose-400/50 to-transparent",
  },
];

export default function AlurPembelian() {
  return (
    <section id="alur-pembelian" className="section-padding">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Proses Pembelian
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Cara Mudah Membeli Rumah Lewat Virello
          </h2>
        </div>

        <div className="relative mt-12">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-emerald-200 via-sky-200 via-violet-200 via-amber-200 to-rose-200 lg:block" />
          <div className="flex gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-5 lg:overflow-visible">
            {steps.map((step, index) => (
              <article
                key={step.title}
                className="relative min-w-[250px] overflow-hidden rounded-[1.5rem] border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft lg:min-w-0"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${step.accentClass}`}
                />
                <div
                  className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold ring-4 ${step.numberClass}`}
                >
                  {index + 1}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-navy">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-charcoal">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
