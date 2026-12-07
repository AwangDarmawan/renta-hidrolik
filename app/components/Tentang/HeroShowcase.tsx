
import Image from "next/image";

import {
  createWhatsAppUrl,
  whatsappNumbers,
} from "@/app/components/utils/WhatsappNumber";

type WhatsAppActionProps = {
  label: string;
  message: string;
};

function WhatsAppAction({
  label,
  message,
}: WhatsAppActionProps) {
  return (
    <details className="group/action relative">
      <summary
        aria-label={`Pilih admin WhatsApp untuk ${label}`}
        className="inline-flex min-h-12 cursor-pointer list-none items-center justify-center rounded-full bg-linear-to-b from-[#D4A017] via-[#B8860B] to-[#D4A017] px-7 py-3 text-center text-sm font-bold uppercase text-neutral-950 shadow-md transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:shadow-xl hover:brightness-110 active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 [&::-webkit-details-marker]:hidden"
      >
        {label}
      </summary>

      {/* WHATSAPP OPTIONS */}
    <div className="invisible absolute bottom-full left-0 z-30 mb-3 w-48 -translate-y-2 rounded-xl border border-neutral-200 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover/action:visible group-hover/action:translate-y-0 group-hover/action:opacity-100 group-focus-within/action:visible group-focus-within/action:translate-y-0 group-focus-within/action:opacity-100 group-open/action:visible group-open/action:translate-y-0 group-open/action:opacity-100">
        <p className="px-3 py-2 text-xs font-semibold text-neutral-500">
          Pilih Admin WhatsApp
        </p>

        <ul className="space-y-1">
          {whatsappNumbers.map((wa) => (
            <li key={wa.number}>
              <a
                href={createWhatsAppUrl(wa.number, message)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} melalui ${wa.label}`}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:bg-green-50 hover:text-green-700 focus-visible:bg-green-50 focus-visible:outline-none"
              >
                {wa.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

export default function HeroShowcase() {
  const pelayananMessage =
    "Halo Bapak/Ibu, saya ingin bertanya mengenai pelayanan IPL, khususnya jasa rental alat jacking dan hydraulic jack. Mohon informasi lebih lanjut.";

  const konsultasiMessage =
    "Halo Bapak/Ibu, saya ingin melakukan konsultasi gratis mengenai kebutuhan rental alat jacking dan hydraulic jack untuk proyek saya. Mohon informasi lebih lanjut.";

  return (
    <section
      aria-labelledby="hero-title"
      id="tentang"
      className="relative isolate flex min-h-120 items-center overflow-hidden bg-neutral-950 sm:min-h-136.25 lg:min-h-160"
    >
      {/* BACKGROUND IMAGE */}
      <Image
        src="/Images/tentang-4.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
      />

      {/* IMAGE OVERLAY */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-black/90 via-black/50 to-black/35"
      />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="max-w-2xl text-white">

          {/* BRAND */}
          <p className="mb-4 text-sm font-bold uppercase tracking-wide text-[#D4A017] sm:text-base">
            Indonesia Projek Logistik
          </p>

          {/* MAIN HEADING */}
          <h1
            id="hero-title"
            className="max-w-xl text-3xl font-extrabold uppercase leading-tight tracking-tight sm:text-4xl lg:text-5xl "
          >
            Rental Alat Jacking &amp; Hydraulic Jack
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-5 text-base font-medium  leading-relaxed text-white sm:text-lg">
            Wujudkan pekerjaan pengangkatan beban berat dengan dukungan peralatan hidrolik yang tepat bersama PT Indonesia Projek Logistik. Kami menyediakan layanan rental berbagai peralatan hydraulic jacking, mulai dari Hydraulic Jack kapasitas 50 hingga 500 ton, Evo Series Synchronous Lifting System untuk pengangkatan serentak dengan kontrol presisi, hingga Gasoline Hydraulic Pump untuk kebutuhan operasional hidrolik bertekanan tinggi. Dengan pilihan peralatan yang mendukung berbagai skala pekerjaan industri, konstruksi, dan infrastruktur, IPL siap menjadi partner profesional dalam menunjang kelancaran proyek lifting dan jacking Anda.
          </p>

          {/* CALL TO ACTION */}
          <div className="mt-8 flex flex-wrap items-center gap-4">

            <WhatsAppAction
              label="Pelayanan"
              message={pelayananMessage}
            />

            <WhatsAppAction
              label="Konsultasi Gratis"
              message={konsultasiMessage}
            />

          </div>
        </div>
      </div>
    </section>
  );
}
