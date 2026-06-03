import { useMemo, useState } from "react";
import SectionTitle from "../components/SectionTitle";
import { featuredArtists } from "../data/siteData";

export default function ArtistsPage() {
  const [selectedCampus, setSelectedCampus] = useState("Todas las sedes");
  const [selectedType, setSelectedType] = useState("Todos");

  const campusOptions = useMemo(
    () => ["Todas las sedes", ...new Set(featuredArtists.map((artist) => artist.campus))],
    []
  );

  const typeOptions = ["Todos", "Banda", "Solista", "Rockstar"];

  const filteredArtists = featuredArtists.filter((artist) => {
    const campusMatch =
      selectedCampus === "Todas las sedes" || artist.campus === selectedCampus;

    const normalizedType =
      artist.type === "Bandas" ? "Banda" : artist.type === "Solistas" ? "Solista" : artist.type;

    const typeMatch =
      selectedType === "Todos" || normalizedType === selectedType;

    return campusMatch && typeMatch;
  });

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1800&q=80"
            alt="Bandas tocando en vivo con comunidad disfrutando"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.58)_45%,rgba(0,0,0,0.35)_100%)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-28">
          <div className="max-w-4xl">
            <p className="inline-flex rounded-full border border-white/15 bg-black/30 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-fuchsia-300 backdrop-blur-sm">
              Artistas PlayOnRock Duoc Live
            </p>
            <h1 className="mt-6 text-5xl font-black leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
              Bandas, escenario y comunidad en una misma vitrina.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">
              Explora los proyectos musicales de estudiantes, titulados, docentes y
              rockstars vinculados a Duoc UC. Descubre quiénes están haciendo vibrar
              el circuito y encuentra nuevas bandas para cada experiencia en vivo.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#vitrina"
                className="rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-2xl shadow-fuchsia-500/30 transition hover:scale-[1.02]"
              >
                Ver artistas
              </a>
              <a
                href="#postula"
                className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
              >
                Postula tu proyecto
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="vitrina" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <SectionTitle
              eyebrow="Artistas"
              title="Una vitrina pensada para mostrar identidad, talento y proyección"
              text="Cada perfil busca presentar de forma atractiva a bandas y artistas vinculados con Duoc UC, fortaleciendo su visibilidad dentro del circuito PlayOnRock."
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.25em] text-white/45">
                Filtrar por sede
              </label>
              <select
                value={selectedCampus}
                onChange={(e) => setSelectedCampus(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-neutral-900 px-4 py-3 text-sm text-white outline-none"
              >
                {campusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.25em] text-white/45">
                Filtrar por vínculo
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-neutral-900 px-4 py-3 text-sm text-white outline-none"
              >
                {typeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredArtists.map((artist) => {
            const normalizedType =
              artist.type === "Bandas"
                ? "Banda"
                : artist.type === "Solistas"
                ? "Solista"
                : artist.type;

            return (
              <article
                key={artist.name}
                className="group overflow-hidden rounded-[30px] border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-fuchsia-500/40"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={artist.image}
                    alt={artist.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
                  <div className="absolute left-5 top-5 inline-flex rounded-full bg-black/55 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-300 backdrop-blur-sm">
                    {normalizedType}
                  </div>
                </div>

                <div className="space-y-4 p-6">
                  <div>
                    <h3 className="text-2xl font-bold">{artist.name}</h3>
                    <p className="mt-2 text-sm text-fuchsia-300">{artist.genre}</p>
                    <p className="mt-2 text-sm text-white/60">{artist.campus}</p>
                  </div>

                  {artist.linkLabel ? (
                    <div className="inline-flex rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-2 text-sm font-semibold text-fuchsia-200">
                      {artist.linkLabel}
                    </div>
                  ) : null}

                  <p className="text-sm leading-7 text-white/70">{artist.description}</p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button className="rounded-full bg-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-[1.02]">
                      Ver perfil completo
                    </button>
                    <button className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-fuchsia-400 hover:text-fuchsia-300">
                      Ver redes
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="postula" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="overflow-hidden rounded-[32px] border border-fuchsia-500/20 bg-gradient-to-br from-fuchsia-500/12 via-white/5 to-cyan-500/10 p-8 shadow-2xl shadow-fuchsia-500/10 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-fuchsia-300">
            Convocatoria abierta
          </p>
          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
            ¿Tienes una banda o proyecto musical en Duoc UC?
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/75 sm:text-lg">
            Súmate a la vitrina oficial de PlayOnRock Duoc Live y haz visible tu
            propuesta artística dentro de una plataforma pensada para conectar
            talento, comunidad y escenarios reales.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]">
              Postular ahora
            </button>
            <button className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Conocer requisitos
            </button>
          </div>
        </div>
      </section>
    </>
  );
}