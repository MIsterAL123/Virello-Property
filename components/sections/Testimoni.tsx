import { Quote } from "lucide-react";
import StarRating from "@/components/ui/StarRating";
import { testimonials } from "@/data/testimonials";

export default function Testimoni() {
  return (
    <section id="testimoni" className="section-padding bg-white">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Cerita Pelanggan
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Apa Kata Mereka yang Sudah Memilih Virello?
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-[1.5rem] border border-slate-100 bg-offwhite p-7 shadow-sm"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-base font-bold text-white">
                    {testimonial.initials}
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy">{testimonial.name}</h3>
                    <p className="text-sm text-charcoal">{testimonial.profession}</p>
                  </div>
                </div>
                <Quote className="h-6 w-6 text-gold" />
              </div>

              <div className="mt-5">
                <StarRating rating={testimonial.rating} />
              </div>

              <p className="mt-5 text-base italic leading-8 text-charcoal">
                &ldquo;{testimonial.comment}&rdquo;
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
