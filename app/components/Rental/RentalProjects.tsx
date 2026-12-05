
import Image from "next/image";
import type { RentalItem } from "@/app/data/Rental";

type Props = {
  item: RentalItem;
};

export default function RentalProjects({ item }: Props) {
  const projects = item.projects;

  if (projects.length === 0) {
    return null;
  }

  return (
    <section
      id="rental-project"
      aria-labelledby="rental-projects-heading"
      className="scroll-mt-28 sm:scroll-mt-32"
    >
      <article className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md sm:rounded-2xl">

        {/* Header Proyek */}
        <header className="border-b border-neutral-100 p-4 sm:p-6 lg:px-8 lg:py-6">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4A017] sm:text-xs">
              Dokumentasi Proyek Rental
            </p>

            <h2
              id="rental-projects-heading"
              className="text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl lg:text-3xl"
            >
              Proyek Kami
            </h2>

            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              Dokumentasi penggunaan {item.name} dalam berbagai
              kebutuhan pekerjaan industri dan konstruksi.
            </p>
          </div>
        </header>

        {/* Konten Proyek */}
        <div className="space-y-6 p-4 sm:space-y-8 sm:p-6 lg:space-y-10 lg:p-8">
          {projects.map((project, index) => (
            <section
              key={`${item.slug}-${project.name}`}
              aria-labelledby={`rental-project-heading-${index}`}
              className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-10"
            >
              {/* Gambar Proyek */}
              <figure>
                <div className="group relative aspect-4/3 w-full overflow-hidden rounded-lg border border-neutral-100 bg-neutral-50 sm:rounded-xl">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
                  />

                  <span className="absolute bottom-3 right-3 rounded-md bg-white/90 px-2.5 py-1 text-[10px] font-medium text-neutral-600 shadow-sm sm:bottom-4 sm:right-4 sm:px-3 sm:py-1.5 sm:text-xs">
                    Dokumentasi Proyek
                  </span>
                </div>
              </figure>

              {/* Deskripsi Proyek */}
              <div className="flex flex-col justify-center">
                <header className="mb-3 flex items-center gap-3 sm:mb-4">
                  <span
                    aria-hidden="true"
                    className="h-7 w-1 shrink-0 rounded-full bg-[#D4A017]"
                  />

                  <h3
                    id={`rental-project-heading-${index}`}
                    className="text-lg font-bold leading-snug text-neutral-900 sm:text-xl lg:text-2xl"
                  >
                    {project.name}
                  </h3>
                </header>

                <p className="max-w-prose text-sm leading-7 text-neutral-600 sm:text-base sm:leading-8">
                  {project.description}
                </p>
              </div>
            </section>
          ))}
        </div>
      </article>
    </section>
  );
}
