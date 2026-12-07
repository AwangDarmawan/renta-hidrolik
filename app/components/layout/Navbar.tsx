
import Link from "next/link";
import Image from "next/image";

import WhatsAppIcon from "../../Icons/WhatsAppIcon";
import UserIcon from "../../Icons/UserIcon";


import MemberLoginForm from "../Member/MemberLoginForm";

import {
  createWhatsAppUrl,
  whatsappNumbers,
} from "@/app/components/utils/WhatsappNumber";

const focusStyle =
  "rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2";

const whatsappMessage =
  "Halo Bapak/Ibu, saya ingin bertanya mengenai layanan Rental alat jacking & Hydraulic Jack. Mohon informasi lebih lanjut.";

const dropdownStyle =
  "invisible absolute right-0 top-full z-50 mt-3 w-44 translate-y-2 rounded-lg border border-neutral-200 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover/contact:visible group-hover/contact:translate-y-0 group-hover/contact:opacity-100 group-focus-within/contact:visible group-focus-within/contact:translate-y-0 group-focus-within/contact:opacity-100 group-open/contact:visible group-open/contact:translate-y-0 group-open/contact:opacity-100";

const loginDropdownStyle =
  "invisible absolute right-0 top-full z-50 mt-3 w-[min(20rem,calc(100vw-2rem))] translate-y-2 rounded-xl border border-neutral-200 bg-white p-5 opacity-0 shadow-xl transition-all duration-200 group-hover/login:visible group-hover/login:translate-y-0 group-hover/login:opacity-100 group-focus-within/login:visible group-focus-within/login:translate-y-0 group-focus-within/login:opacity-100 group-open/login:visible group-open/login:translate-y-0 group-open/login:opacity-100";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full">
      {/* TOP BAR */}
      <div className="bg-linear-to-l from-[#D4A017] via-[#B8860B] to-[#D4A017] text-neutral-950">
        <div className="mx-auto flex min-h-14 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* LOGO */}
          <Link
            href="/"
            aria-label="IPL - Beranda"
            className="relative block h-9 w-28 shrink-0 sm:h-10 sm:w-36"
          >
            <Image
              src="/Images/ipl.webp"
              alt="IPL - Indonesia Projek Logistik"
              fill
              priority
              sizes="(max-width: 640px) 112px, 144px"
              className="object-contain object-left"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Navigasi kontak"
            className="hidden md:block"
          >
            <ul className="flex items-center gap-6 text-sm font-medium">

              {/* WHATSAPP */}
              <li>
                <details className="group/contact relative">
                  <summary
                    aria-label="Pilih WhatsApp untuk menghubungi kami"
                    className={`${focusStyle} flex cursor-pointer list-none items-center gap-2 text-neutral-950 hover:text-white [&::-webkit-details-marker]:hidden`}
                  >
                    <WhatsAppIcon />
                    <span>Hubungi Kami</span>
                  </summary>

                  <div className={dropdownStyle}>
                    <p className="px-2 py-1.5 text-xs font-semibold text-neutral-500">
                      Pilih WhatsApp
                    </p>

                    <ul className="space-y-1">
                      {whatsappNumbers.map((wa) => (
                        <li key={wa.number}>
                          <a
                            href={createWhatsAppUrl(
                              wa.number,
                              whatsappMessage
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block rounded-md px-3 py-2 text-sm font-medium text-neutral-800 transition-colors hover:bg-green-50 hover:text-green-700 focus-visible:bg-green-50 focus-visible:outline-none"
                          >
                            {wa.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              </li>

              {/* MEMBER LOGIN */}
              <li>
                <details className="group/login relative">
                  <summary
                    aria-label="Buka formulir login area anggota"
                    className={`${focusStyle} flex cursor-pointer list-none items-center gap-2 text-neutral-950 hover:text-white [&::-webkit-details-marker]:hidden`}
                  >
                    <UserIcon />
                    <span>Area Anggota</span>
                  </summary>

                  <div className={loginDropdownStyle}>
                    <MemberLoginForm />
                  </div>
                </details>
              </li>

            </ul>
          </nav>

          {/* MOBILE NAVIGATION */}
          <nav
            aria-label="Navigasi cepat"
            className="md:hidden"
          >
            <ul className="flex items-center gap-4">

              {/* MOBILE WHATSAPP */}
              <li>
                <details className="group/contact relative">
                  <summary
                    aria-label="Pilih WhatsApp untuk menghubungi kami"
                    className={`${focusStyle} flex cursor-pointer list-none items-center p-1 text-neutral-950 hover:text-white [&::-webkit-details-marker]:hidden`}
                  >
                    <WhatsAppIcon mobile />
                  </summary>

                  <div className={dropdownStyle}>
                    <p className="px-2 py-1.5 text-xs font-semibold text-neutral-500">
                      Pilih WhatsApp
                    </p>

                    <ul className="space-y-1">
                      {whatsappNumbers.map((wa) => (
                        <li key={wa.number}>
                          <a
                            href={createWhatsAppUrl(
                              wa.number,
                              whatsappMessage
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block rounded-md px-3 py-2 text-sm font-medium text-neutral-800 transition-colors hover:bg-green-50 hover:text-green-700 focus-visible:bg-green-50 focus-visible:outline-none"
                          >
                            {wa.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              </li>

              {/* MOBILE MEMBER LOGIN */}
              <li>
                <details className="group/login relative">
                  <summary
                    aria-label="Buka formulir login area anggota"
                    className={`${focusStyle} flex cursor-pointer list-none items-center p-1 text-neutral-950 hover:text-white [&::-webkit-details-marker]:hidden`}
                  >
                    <UserIcon mobile />
                  </summary>

                  <div className={loginDropdownStyle}>
                    <MemberLoginForm />
                  </div>
                </details>
              </li>

            </ul>
          </nav>

        </div>
      </div>

      {/* PRIMARY NAVIGATION */}
      <nav
        aria-label="Navigasi utama"
        className="border-b border-gray-200 bg-white"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <ul className="flex flex-wrap items-center gap-6 py-4 text-sm sm:gap-8 sm:text-base">

            <li className="shrink-0">
              <Link
                href="/#tentang"
                className={`${focusStyle} flex items-center gap-2 font-medium text-gray-800 hover:text-black`}
              >
             
                <span>Tentang</span>
              </Link>
            </li>

            <li className="shrink-0">
              <Link
                href="/#rental-showcase"
                className={`${focusStyle} font-medium text-gray-800 hover:text-black`}
              >
                 Jacking & power pack
              </Link>
            </li>
            <li className="shrink-0">
              <Link
                href="/#projek"
                className={`${focusStyle} flex items-center gap-2 font-medium text-gray-800 hover:text-black`}
              >
                <span>Projek</span>
              </Link>
            </li>

          </ul>
        </div>
      </nav>
    </header>
  );
}
