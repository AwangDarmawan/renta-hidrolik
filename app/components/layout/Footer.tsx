
import Image from "next/image";
import Link from "next/link";

const navigationLinks = [
  { href: "#tentang", label: "Tentang" },
  { href: "#rental-showcase", label: " Jacking & power pack" },
  { href: "#projek", label: "Projek" },
  { href: "#media-sosial", label: "Media Sosial" },
];

const address =
  "Komplek CBD Sentrakota Jatibening Blok F2 No. 21-22, Jl. Raya Jatibening, Jatibening Baru, Pondok Gede, Kota Bekasi, Indonesia – 17412";

const mapsUrl =
   "https://maps.app.goo.gl/XH77FSvhUjqrSCRJ7?g_st=aw";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-neutral-950 text-white">

      {/* Background Image */}
      <Image
        src="/Images/PT PAL.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />

      {/* Background Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#1A160B]/80"
      />

      {/* Footer Container */}
      <div className="relative mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-14">

          {/* Company Information */}
          <section aria-labelledby="footer-company-heading">

            {/* IPL Logo */}
           <Link
          href="https://indonesiaprojects.co.id/"
          aria-label="IPL - Beranda"
          className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] focus-visible:ring-offset-4 focus-visible:ring-offset-neutral-950"
        >
          <span className="inline-flex w-fit rounded-lg bg-linear-to-r from-[#78350F] via-[#B8860B] to-[#D4A017] p-1.5 shadow-md transition-all duration-300 ease-in-out hover:scale-[1.05] hover:shadow-lg hover:brightness-110 sm:p-2">
            <Image
              src="/Images/ipl.webp"
              alt="IPL - Indonesia Projek Logistik"
              width={100}
              height={43}
              sizes="(max-width: 640px) 112px, 128px"
              className="h-9 w-auto object-contain sm:h-10"
            />
          </span>
        </Link>

            <h2
              id="footer-company-heading"
              className="mt-6 text-lg font-bold leading-snug text-white"
            >
              PT Indonesia Projek Logistik
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-7 text-neutral-300">
              PT Indonesia Projek Logistik menyediakan layanan rental peralatan hydraulic
              jacking dengan pilihan kapasitas 50 hingga 500 ton, EVO823180 W 
              Lifting System, dan ZG6 elektrical power pack. Didukung peralatan berkualitas
              serta pelayanan profesional, kami siap menunjang kebutuhan lifting dan
              jacking untuk proyek industri, konstruksi, dan infrastruktur.
            </p>

          </section>

          {/* Navigation */}
          <nav aria-labelledby="footer-navigation-heading">

            <h2
              id="footer-navigation-heading"
              className="text-base font-bold text-white"
            >
              Navigasi
            </h2>

            <ul className="mt-5 space-y-3 text-sm text-neutral-300">

              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex transition-colors duration-200 hover:text-[#D4A017] focus-visible:text-[#D4A017] focus-visible:outline-none"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}

            </ul>

          </nav>

          {/* Contact Information */}
          <section aria-labelledby="footer-contact-heading">

            <h2
              id="footer-contact-heading"
              className="text-base font-bold text-white"
            >
              Hubungi Kami
            </h2>

            <address className="mt-5 space-y-5 not-italic">

              {/* Google Maps */}
              <div className="flex items-start gap-3">

                <span
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-lg text-[#D4A017]"
                >
                  📍
                </span>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Lihat lokasi kantor IPL di Google Maps"
                  className="text-sm leading-6 text-neutral-300 transition-colors duration-200 hover:text-[#D4A017] focus-visible:text-[#D4A017] focus-visible:outline-none"
                >
                  {address}
                  <span className="mt-1 block text-xs font-semibold text-[#D4A017] hover:scale-[1.05]">
                    Lihat lokasi di Google Maps →
                  </span>
                </a>

              </div>

              {/* Email */}
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-lg text-[#D4A017]"
              >
                ✉
              </span>

              <div className="flex flex-col gap-2 text-sm leading-6">
                <a
                  href="mailto:putranov@indonesiaprojects.co.id"
                  className="break-all text-neutral-300 transition-colors duration-200 hover:text-[#D4A017] focus-visible:text-[#D4A017] focus-visible:outline-none"
                >
                  putranov@indonesiaprojects.co.id
                </a>

                <a
                  href="mailto:biovitagricultureequipment@gmail.com"
                  className="break-all text-neutral-300 transition-colors duration-200 hover:text-[#D4A017] focus-visible:text-[#D4A017] focus-visible:outline-none"
                >
                  imam@indonesiaprojects.co.id
                </a>
              </div>
            </div>

              {/* Phone */}
              <div className="flex items-start gap-3">

                <span
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-lg text-[#D4A017]"
                >
                  ☎
                </span>

                <a
                  href="tel:+622185507657"
                  className="text-sm leading-6 text-neutral-300 transition-colors duration-200 hover:text-[#D4A017] focus-visible:text-[#D4A017] focus-visible:outline-none"
                >
                 (+62) 021 8550 7657
                </a>

              </div>

            </address>

          </section>

        </div>
    

      </div>
    </footer>
  );
}
