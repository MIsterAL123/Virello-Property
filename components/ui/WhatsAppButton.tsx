"use client";

const whatsappUrl =
  "https://wa.me/6281234567890?text=Halo%2C%20saya%20tertarik%20dengan%20properti%20Virello.%20Boleh%20konsultasi%3F";

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className="h-6 w-6 fill-current"
    >
      <path d="M19.11 17.54c-.27-.14-1.58-.78-1.82-.87-.24-.09-.42-.14-.6.14s-.69.87-.84 1.05c-.16.18-.31.2-.58.07-.27-.14-1.12-.41-2.14-1.3-.79-.7-1.32-1.56-1.47-1.82-.16-.27-.02-.41.11-.55.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.14-.6-1.45-.82-1.98-.22-.54-.44-.47-.6-.47h-.51c-.18 0-.47.07-.71.34-.24.27-.93.91-.93 2.22s.96 2.57 1.09 2.75c.13.18 1.88 2.86 4.56 4.02.64.27 1.14.43 1.53.55.64.2 1.22.17 1.68.1.51-.08 1.58-.65 1.8-1.27.22-.63.22-1.16.16-1.27-.07-.11-.25-.18-.52-.32Z" />
      <path d="M16 3.2c-7.05 0-12.8 5.73-12.8 12.8 0 2.25.59 4.45 1.7 6.39L3 29l6.82-1.78a12.75 12.75 0 0 0 6.18 1.58h.01c7.05 0 12.79-5.73 12.79-12.8 0-3.42-1.33-6.63-3.76-9.04A12.66 12.66 0 0 0 16 3.2Zm0 23.42h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.04 1.05 1.08-3.94-.25-.41a10.56 10.56 0 0 1-1.62-5.61c0-5.85 4.76-10.61 10.62-10.61 2.83 0 5.49 1.1 7.49 3.1a10.5 10.5 0 0 1 3.1 7.5c0 5.86-4.77 10.62-10.58 10.62Z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  return (
    <div className="group fixed bottom-6 right-6 z-50">
      <span className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping" />
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Hubungi kami via WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft outline-none ring-offset-2 hover:scale-105 hover:bg-[#20ba59] focus-visible:ring-2 focus-visible:ring-[#25D366]"
      >
        <WhatsAppIcon />
      </a>
      <span className="pointer-events-none absolute right-16 top-1/2 hidden -translate-y-1/2 rounded-full bg-navy px-3 py-1 text-sm font-medium text-white shadow-lg md:block md:translate-x-2 md:opacity-0 md:transition md:duration-200 group-hover:md:translate-x-0 group-hover:md:opacity-100">
        Chat WhatsApp
      </span>
    </div>
  );
}
