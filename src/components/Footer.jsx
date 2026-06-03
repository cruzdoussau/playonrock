export default function Footer() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-8 pt-4 lg:px-8">
        <div className="overflow-hidden rounded-[32px] border border-cyan-400/20 bg-gradient-to-r from-cyan-500/15 via-sky-500/10 to-fuchsia-500/15 p-8 shadow-2xl shadow-cyan-500/10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">
                AE Radio
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Escucha online aquí la radio de Duoc UC
              </h2>
              <p className="mt-4 text-base leading-8 text-white/75">
                Sigue conectado con la música, las novedades y el pulso de la comunidad universitaria a través de AE Radio.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-black">
                Escuchar online
              </button>
              <button className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white">
                Conocer AE Radio
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/45 lg:px-8">
        <p>PlayOnRock Duoc Live · Donde el talento de Duoc se sube al escenario</p>
      </footer>
    </>
  );
}