
export default function MemberLoginForm() {
  return (
    <section
      aria-labelledby="member-login-heading"
      className="w-full"
    >
      <div className="mb-5">
        <h2
          id="member-login-heading"
          className="text-lg font-bold text-neutral-900"
        >
          Area Anggota
        </h2>

        <p className="mt-1 text-sm leading-relaxed text-neutral-500">
          Silakan masukkan email dan password Anda.
        </p>
      </div>

      <form>
        <div className="space-y-4">
          {/* EMAIL */}
          <div>
            <label
              htmlFor="member-email"
              className="mb-1.5 block text-sm font-medium text-neutral-700"
            >
              Email
            </label>

            <input
              id="member-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="nama@email.com"
              className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-[#B8860B] focus:ring-2 focus:ring-[#D4A017]/20"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label
              htmlFor="member-password"
              className="mb-1.5 block text-sm font-medium text-neutral-700"
            >
              Password
            </label>

            <input
              id="member-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Masukkan password"
              className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-[#B8860B] focus:ring-2 focus:ring-[#D4A017]/20"
            />
          </div>

          {/* LOGIN BUTTON */}
          <button
            type="button"
            className="w-full rounded-lg bg-[#B8860B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#98700A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] focus-visible:ring-offset-2"
          >
            Masuk
          </button>
        </div>
      </form>

      <p className="mt-4 text-center text-xs leading-relaxed text-neutral-400">
        Akses khusus anggota Indonesia Projek Logistik.
      </p>
    </section>
  );
}
