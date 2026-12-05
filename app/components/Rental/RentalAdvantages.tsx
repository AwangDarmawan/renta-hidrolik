
// import Image from "next/image";
// import type { RentalItem } from "@/app/data/Rental";

// type Props = {
//   item: RentalItem;
// };

// export default function RentalAdvantages({ item }: Props) {
//   const advantage = item.advantages;

//   return (
//     <section
//       id="rental-advantage"
//       aria-labelledby="rental-advantages-heading"
//       className="scroll-mt-28 sm:scroll-mt-32"
//     >
//       <article className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md sm:rounded-2xl">

//         {/* Header Keunggulan */}
//         <header className="border-b border-neutral-100 p-4 sm:p-6 lg:px-8 lg:py-6">
//           <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4A017] sm:text-xs">
//             Keunggulan Produk Kami
//           </p>

//           <h2
//             id="rental-advantages-heading"
//             className="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl lg:text-3xl"
//           >
//             Keunggulan {item.name}
//           </h2>
//         </header>

//         {/* Konten Keunggulan */}
//         <div className="grid grid-cols-1 items-center gap-6 p-4 sm:gap-8 sm:p-6 lg:grid-cols-2 lg:gap-10 lg:p-8">

//           {/* Gambar Keunggulan */}
//           <figure className="w-full">
//             <div className="group relative aspect-4/3 w-full overflow-hidden rounded-lg border border-neutral-100 bg-neutral-50 sm:rounded-xl">
//               <Image
//                 src={advantage.image}
//                 alt={advantage.alt}
//                 fill
//                 sizes="(max-width: 1023px) 100vw, 50vw"
//                 className="object-contain transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
//               />
//             </div>
//           </figure>

//           {/* Daftar Keunggulan */}
//           <section
//             aria-labelledby="rental-advantage-list-heading"
//             className="flex flex-col justify-center"
//           >
//             <header className="mb-3 flex items-center gap-3 sm:mb-4">
//               <span
//                 aria-hidden="true"
//                 className="h-7 w-1 shrink-0 rounded-full bg-[#D4A017]"
//               />

//               <h3
//                 id="rental-advantage-list-heading"
//                 className="text-lg font-bold text-neutral-900 sm:text-xl lg:text-2xl"
//               >
//                 Keunggulan Produk
//               </h3>
//             </header>

//             <ul className="space-y-3 sm:space-y-4">
//               {advantage.items.map((point, index) => (
//                 <li
//                   key={`${item.slug}-advantage-${index}`}
//                   className="flex items-start gap-3 rounded-lg border border-neutral-100 bg-neutral-50/70 p-3 transition-colors duration-200 hover:border-amber-200 hover:bg-amber-50/60 sm:gap-4 sm:p-4"
//                 >
//                   <span
//                     aria-hidden="true"
//                     className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-[#B8860B] sm:size-7"
//                   >
//                     ✓
//                   </span>

//                   <span className="min-w-0 text-sm font-medium leading-relaxed text-neutral-700 sm:text-base">
//                     {point}
//                   </span>
//                 </li>
//               ))}
//             </ul>
//           </section>
//         </div>
//       </article>
//     </section>
//   );
// }

import Image from "next/image";
import type { RentalItem } from "@/app/data/Rental";

type Props = {
  item: RentalItem;
};

export default function RentalAdvantages({ item }: Props) {
  const advantage = item.advantages;

  // Pastikan data keunggulan tersedia
  if (!advantage) return null;

  // Mendukung satu gambar maupun banyak gambar
  const advantageGroups =
    "images" in advantage
      ? advantage.images ?? []
      : [advantage];

  // Jika tidak ada data gambar, jangan tampilkan section
  if (advantageGroups.length === 0) return null;

  return (
    <section
      id="rental-advantage"
      aria-labelledby="rental-advantages-heading"
      className="scroll-mt-28 sm:scroll-mt-32"
    >
      <article className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md sm:rounded-2xl">

        {/* Header Keunggulan */}
        <header className="border-b border-neutral-100 p-4 sm:p-6 lg:px-8 lg:py-6">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4A017] sm:text-xs">
            Keunggulan Produk Kami
          </p>

          <h2
            id="rental-advantages-heading"
            className="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl lg:text-3xl"
          >
            Keunggulan {item.name}
          </h2>
        </header>

        {/* Konten Keunggulan */}
        <div className="space-y-8 p-4 sm:space-y-10 sm:p-6 lg:space-y-12 lg:p-8">

          {advantageGroups.map((group, groupIndex) => (
            <div
              key={`${item.slug}-advantage-${groupIndex}`}
              className="grid grid-cols-1 items-center gap-5 sm:gap-8 lg:grid-cols-2 lg:gap-10"
            >

              {/* Gambar Keunggulan */}
              <figure className="w-full">
                <div className="group relative aspect-4/3 w-full overflow-hidden rounded-lg border border-neutral-100 bg-neutral-50 sm:rounded-xl">
                  <Image
                    src={group.image}
                    alt={group.alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    loading="lazy"
                    decoding="async"
                    className="object-contain transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
                  />
                </div>
              </figure>

              {/* Daftar Keunggulan */}
              <div className="flex flex-col justify-center">

                <header className="mb-3 flex items-center gap-3 sm:mb-4">
                  <span
                    aria-hidden="true"
                    className="h-7 w-1 shrink-0 rounded-full bg-[#D4A017]"
                  />

                  <h3 className="text-lg font-bold text-neutral-900 sm:text-xl lg:text-2xl">
                    {advantageGroups.length > 1
                      ? `Keunggulan ${item.name} ${groupIndex + 1}`
                      : "Keunggulan Produk"}
                  </h3>
                </header>

                {/* List Keunggulan */}
                {group.items.length > 0 && (
                  <ul className="space-y-3 sm:space-y-4">
                    {group.items.map((point, index) => (
                      <li
                        key={`${item.slug}-advantage-${groupIndex}-${index}`}
                        className="flex items-start gap-3 rounded-lg border border-neutral-100 bg-neutral-50/70 p-3 transition-colors duration-200 hover:border-amber-200 hover:bg-amber-50/60 sm:gap-4 sm:p-4"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-[#B8860B] sm:size-7"
                        >
                          ✓
                        </span>

                        <span className="min-w-0 text-sm font-medium leading-relaxed text-neutral-700 sm:text-base">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
