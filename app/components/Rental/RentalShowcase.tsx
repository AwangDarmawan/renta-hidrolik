
import Image from "next/image";
import Link from "next/link";

import { RentalProduk } from "@/app/data/Rental/RentalProduk";

import RentalFilter from "@/app/components/Rental/RentalFilter";

import {
  createWhatsAppUrl,
  whatsappNumbers,
} from "@/app/components/utils/WhatsappNumber";

import {
  createRentalFilterStyles,
  toCategorySlug,
} from "@/app/components/utils/RentalUtils";

export default function RentalShowcase() {
  return (
    <section
      id="rental-showcase"
      aria-labelledby="rental-heading"
      className="scroll-mt-24 bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header katalog */}
        <header className="mb-8 text-center sm:mb-10 lg:mb-12">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A017] sm:text-sm">
            Indonesia Projek Logistik
          </p>

          <h2
            id="rental-heading"
            className="text-2xl font-extrabold uppercase tracking-tight text-neutral-950 sm:text-3xl lg:text-4xl"
          >
            Rental Hidrolik Kami
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 italic sm:text-base">
            Temukan peralatan rental hidrolik untuk mendukung
            kebutuhan industri dan proyek Anda.
          </p>

          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-0.5 w-20 bg-[#D4A017]"
          />
        </header>

        {/* Filter kategori */}
        <RentalFilter />

        {/* Katalog rental */}
        <div
          id="rental-grid"
          aria-label="Daftar peralatan rental hidrolik"
          className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
        >
          {RentalProduk.map((item) => {
            const message =
              `Halo Bapak/Ibu, saya ingin bertanya mengenai ${item.name} dengan model ${item.code}. Mohon informasi detail dan ketersediaannya.`;

            return (
              <article
                key={item.slug}
                data-category={toCategorySlug(item.category)}
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-md border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A017] hover:shadow-lg"
              >
                {/* Gambar rental */}
                <Link
                  href={`/rental/${item.slug}`}
                  aria-label={`Lihat detail ${item.name}`}
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4A017]"
                >
                  <figure className="relative aspect-square w-full overflow-hidden bg-white">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 639px) 50vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                      className="object-contain p-2 transition-transform duration-500 group-hover:scale-105 sm:p-4"
                    />

                    {item.badge && (
                      <span className="absolute right-0 top-0 bg-[#D4A017] px-2 py-1 text-[10px] font-semibold text-white sm:px-3 sm:text-xs">
                        {item.badge}
                      </span>
                    )}
                  </figure>
                </Link>

                {/* Informasi rental */}
                <div className="flex flex-1 flex-col px-2 pb-3 pt-3 text-center sm:px-4 sm:pb-4">

                  <h3 className="line-clamp-2 min-h-10 text-sm font-bold leading-relaxed text-neutral-950 sm:min-h-12 sm:text-base">
                    <Link
                      href={`/rental/${item.slug}`}
                      className="rounded-sm transition-colors hover:text-[#B8860B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] focus-visible:ring-offset-2"
                    >
                      {item.name}
                    </Link>
                  </h3>

                  {/* Model produk */}
                  <p className="text-sm font-semibold italic text-neutral-600 sm:text-base">
                    Model:{" "}
                    <span className="font-bold text-neutral-700">
                      {item.code}
                    </span>
                  </p>

                  {/* Ketersediaan */}
                  <p className="mt-2 text-sm italic leading-relaxed sm:text-base">
                    <span className="font-semibold text-green-600">
                      <span aria-hidden="true">✔ </span>
                      {item.availability}
                    </span>
                  </p>

                  {/* Tombol aksi */}
                  <div className="mt-auto flex items-center gap-2 pt-4">

                    {/* Tombol detail */}
                    <Link
                      href={`/rental/${item.slug}`}
                      className="inline-flex min-h-10 flex-1 items-center justify-center rounded-3xl border border-[#D4A017] px-2 py-2 text-xs font-bold italic text-neutral-800 transition-colors hover:bg-[#D4A017] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] focus-visible:ring-offset-2 sm:text-sm"
                    >
                      Lihat Detail
                    </Link>

                    {/* Dropdown WhatsApp */}
                    <details className="group/whatsapp relative shrink-0">

                      {/* Tombol WhatsApp */}
                      <summary
                        aria-label={`Pilih nomor WhatsApp untuk ${item.name}`}
                        className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full bg-[#25D366] text-white transition-colors hover:bg-[#20BD5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden"
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="size-5"
                        >
                          <path d="M12.04 2a9.87 9.87 0 0 0-8.45 14.98L2 22l5.18-1.36A9.92 9.92 0 1 0 12.04 2Zm0 18.1a8.17 8.17 0 0 1-4.16-1.14l-.3-.18-3.08.81.82-3-.2-.31A8.18 8.18 0 1 1 12.04 20.1Zm4.49-6.13c-.25-.13-1.47-.73-1.7-.81-.23-.08-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.52.12-.12.25-.3.38-.44.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.88-.2-.49-.41-.42-.57-.43h-.49c-.17 0-.44.06-.67.32-.23.25-.88.86-.88 2.1s.9 2.44 1.02 2.61c.13.17 1.78 2.72 4.31 3.82.6.26 1.07.42 1.44.54.61.19 1.16.16 1.6.1.49-.08 1.47-.6 1.68-1.19.21-.58.21-1.09.15-1.19-.06-.1-.23-.16-.48-.29Z" />
                        </svg>
                      </summary>

                      {/* Menu pilihan nomor */}
                      <div className="invisible absolute bottom-full right-0 z-50 mb-2 w-44 translate-y-2 rounded-lg border border-neutral-200 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover/whatsapp:visible group-hover/whatsapp:translate-y-0 group-hover/whatsapp:opacity-100 group-focus-within/whatsapp:visible group-focus-within/whatsapp:translate-y-0 group-focus-within/whatsapp:opacity-100 group-open/whatsapp:visible group-open/whatsapp:translate-y-0 group-open/whatsapp:opacity-100">

                        <p className="px-2 py-1.5 text-xs font-semibold text-neutral-500">
                          Pilih Hubungi Admin 
                        </p>

                        {whatsappNumbers.map((wa) => (
                          <a
                            key={wa.number}
                            href={createWhatsAppUrl(
                              wa.number,
                              message
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Hubungi ${item.name} melalui ${wa.label}`}
                            className="block rounded-md px-3 py-2 text-sm font-medium text-neutral-800 transition-colors hover:bg-green-50 hover:text-green-700 focus-visible:bg-green-50 focus-visible:outline-none"
                          >
                            {wa.label}
                          </a>
                        ))}

                      </div>
                    </details>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* CSS filter kategori */}
      <style>{createRentalFilterStyles()}</style>
    </section>
  );
}
