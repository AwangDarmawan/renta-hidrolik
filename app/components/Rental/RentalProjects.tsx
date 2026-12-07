
import Image from "next/image";
import type { RentalItem } from "@/app/data/Rental";

type Props = {
  item: RentalItem;
};

export default function RentalProjects({ item }: Props) {
  const projects = item.projects ?? [];

  if (projects.length === 0) {
    return null;
  }

  return (
    <section
      id="rental-project"
      aria-labelledby="rental-projects-heading"
      className="scroll-mt-28 sm:scroll-mt-32"
    >
      {/* HEADER */}
      <header className="mb-6 sm:mb-8">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4A017] sm:text-xs">
          Dokumentasi Projek Rental
        </p>

        <h2
          id="rental-projects-heading"
          className="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl lg:text-3xl"
        >
          Projek Kami
        </h2>

        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-neutral-600 sm:text-base">
          Dokumentasi penggunaan {item.name} dalam berbagai
          kebutuhan pekerjaan industri dan konstruksi.
        </p>
      </header>

      {/* PROJECT CARDS */}
      {/* PROJECT CARDS */}
<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:gap-8">
  {projects.map((project, index) => (
    <article
      key={`${item.slug}-${project.name}`}
      className="group overflow-hidden rounded-xl border border-neutral-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A017] hover:shadow-lg sm:rounded-2xl sm:p-6 lg:p-8"
    >
      {/* IMAGE */}
      <figure>
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg bg-neutral-50 sm:rounded-xl">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            priority={index === 0}
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
          />

          <span className="absolute bottom-3 right-3 rounded-md bg-white/90 px-2.5 py-1 text-[10px] font-medium text-neutral-600 shadow-sm sm:text-xs">
            Dokumentasi Proyek
          </span>
        </div>
      </figure>

      {/* CONTENT */}
      <div className="pt-4 sm:pt-5">
        <div className="mb-3 flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-1 h-6 w-1 shrink-0 rounded-full bg-[#D4A017]"
          />

          <h3 className="text-base font-bold leading-snug text-neutral-900 sm:text-lg">
            {project.name}
          </h3>
        </div>

        <p className="text-sm leading-7 text-neutral-600 sm:text-base">
          {project.description}
        </p>
      </div>
    </article>
  ))}
</div>
    </section>
  );
}
