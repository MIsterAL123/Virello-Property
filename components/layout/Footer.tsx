import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";

const footerLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Unit Rumah", href: "#unit-rumah" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Lokasi", href: "#lokasi" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "FAQ", href: "#faq" },
];

const locations = ["Bekasi", "Bogor", "Depok", "Tangerang", "Jakarta Selatan"];

export default function Footer() {
  return (
    <div className="border-t border-slate-200 bg-navy text-slate-200">
      <div className="container-shell py-14">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Logo Virello Property"
                width={1254}
                height={1254}
                className="h-12 w-12 rounded-xl bg-white object-contain p-1"
              />
              <div>
                <p className="font-bold text-white">Virello Property</p>
                <p className="text-sm text-slate-400">Properti Jabodetabek</p>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-7 text-slate-300">
              Platform properti terpercaya untuk keluarga muda Jabodetabek.
              Temukan rumah impian dengan proses mudah dan transparan.
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold text-white">Menu</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-white focus-visible:text-white focus-visible:outline-none"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold text-white">Lokasi</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {locations.map((location) => (
                <li key={location}>{location}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold text-white">Kontak</h3>
            <ul className="mt-4 space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-primary-light" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-primary-light" />
                <span>info@virelloproperty.id</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-primary-light" />
                <span>Jl. Sudirman No. 88, Jakarta Selatan 12190</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-slate-400">
          © 2026 Aziz Alfatur. Hak Cipta Dilindungi.
        </div>
      </div>
    </div>
  );
}
