
import Image from "next/image";
import { Project } from "../../data/Rental/Project";

export default function ProjectShowcase() {
  return (
    <section
    id="projek"
      aria-label="Jangkauan nasional dan proyek Indonesia Projek Logistik"
      className="w-full"
    >
      {/* JANGKAUAN NASIONAL */}
      <section
        aria-labelledby="national-heading"
        className="py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">

          {/* Informasi Nasional */}
          <header className="w-full max-w-xl text-center">
             <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#B8860B] sm:text-sm">
              Seluruh Indonesia
            </p>
            <h2
              id="national-heading"
              className="text-2xl font-bold leading-tight text-neutral-950 sm:text-3xl lg:text-4xl"
            >
              Pelanggan Nasional
            </h2>

            <p className="mt-4 text-sm leading-7 text-neutral-600 sm:text-base sm:leading-8">
              Kami menjangkau seluruh Indonesia dengan solusi
              hidrolik terpadu, mulai dari penyediaan peralatan,
              instalasi, hingga layanan teknis dan purnajual
              untuk berbagai kebutuhan industri.
            </p>
          </header>

          {/* Peta Indonesia */}
          <figure className="w-full min-w-0">
            <Image
              src="/Images/Peta.webp"
              alt="Peta jangkauan layanan dan proyek Indonesia Projek Logistik di seluruh Indonesia"
              width={1200}
              height={500}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-auto w-full rounded-2xl object-contain"
            />

            <figcaption className="sr-only">
              Jangkauan pelanggan dan proyek Indonesia Projek Logistik
              di berbagai wilayah Indonesia.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* DAFTAR PROYEK */}
      <section
        aria-labelledby="projects-heading"
        className="py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Judul Proyek */}
          <header className="mb-8 text-center sm:mb-10 lg:mb-12">

            {/* Title */}
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#B8860B] sm:text-sm">
              Proyek Kami
            </p>

            <h2
              id="projects-heading"
              className="text-2xl font-bold leading-tight text-neutral-950 sm:text-3xl lg:text-4xl"
            >
              Proyek yang Telah Kami Kerjakan
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-neutral-600 sm:text-base">
              Dokumentasi berbagai proyek pengangkatan, penimbangan,
              dan penanganan beban berat yang didukung oleh
              peralatan hidrolik profesional Indonesia Projek Logistik.
            </p>
          </header>

          {/* Kartu Proyek */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
            {Project.map((item) => (
              <article
                key={item.slug}
                className="group relative flex h-full min-w-0 flex-col overflow-hidden border border-neutral-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
              >
                {/* Gambar Proyek */}
                <figure className="relative aspect-4/3 w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={800}
                    height={600}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </figure>

                {/* Informasi Proyek */}
                <div className="relative flex flex-1 flex-col p-4 sm:p-5 lg:p-6">

                  <h3 className="text-base font-bold leading-snug text-neutral-900 sm:text-lg">
                    {item.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-neutral-600 sm:text-base">
                    {item.description}
                  </p>

                  {/* Sudut Dekoratif */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 h-0 w-0 border-b-22px border-l-22px border-b-orange-500 border-l-transparent"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}
