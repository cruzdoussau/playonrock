import SectionTitle from "../components/SectionTitle";
import {
  featuredArtists,
  events,
  circuitSteps,
  sponsors,
  venues,
} from "../data/siteData";

export default function HomePage({ setCurrentPage }) {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.22),transparent_25%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.2),transparent_25%)]" />
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1600&q=80"
            alt="Escenario en vivo"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-fuchsia-300">
              Ecosistema musical para educación superior
            </p>
            <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              El escenario donde el <span className="text-fuchsia-400">talento de Duoc</span> se vuelve visible.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75 sm:text-xl">
              Descubre artistas emergentes, vive eventos en vivo, conecta con referentes del mundo musical y forma parte del nuevo circuito universitario impulsado por PlayOnRock Duoc Live.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => setCurrentPage("eventos")}
                className="rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white"
              >
                Ver próximos eventos
              </button>
              <button
                onClick={() => setCurrentPage("circuito")}
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white"
              >
                Explorar el circuito
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionTitle
          eyebrow="Artistas destacados"
          title="Talento emergente que ya está haciendo ruido"
          text="Descubre bandas y artistas de estudiantes, titulados y docentes que forman parte del nuevo ecosistema musical de Duoc UC."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredArtists.slice(0, 3).map((artist) => (
            <article
              key={artist.name}
              className="overflow-hidden rounded-[28px] border border-white/10 bg-white/5"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-3 p-6">
                <h3 className="text-2xl font-bold">{artist.name}</h3>
                <p className="text-sm text-fuchsia-300">{artist.genre}</p>
                <p className="text-sm leading-7 text-white/70">{artist.campus}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <SectionTitle
            eyebrow="Próximos eventos"
            title="Shows, encuentros y experiencias que activan la comunidad"
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {events.slice(0, 3).map((event) => (
              <div key={event.title} className="rounded-[28px] border border-white/10 bg-neutral-900/80 p-6">
                <h3 className="text-2xl font-bold">{event.title}</h3>
                <p className="mt-4 text-sm text-white/70">{event.date} · {event.place}</p>
                <p className="mt-4 text-sm leading-7 text-white/65">{event.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionTitle
          eyebrow="Circuito Duoc Live"
          title="Unimos sedes, artistas y escenarios bajo una misma identidad"
          text="PlayOnRock Duoc Live propone un circuito musical institucional que convierta a Duoc UC en un escenario vivo."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {circuitSteps.map((step, index) => (
            <div key={step.title} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-black text-fuchsia-400">0{index + 1}</p>
              <h3 className="mt-3 text-xl font-bold">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/70">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <SectionTitle
            eyebrow="Música en vivo en locales aliados"
            title="Bares y espacios que apoyan el movimiento PlayOnRock"
            text="Estos locales aliados permiten seguir conectando la música en vivo con nuevas audiencias."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {venues.map((venue) => (
              <article key={venue.name} className="overflow-hidden rounded-[28px] border border-white/10 bg-white/5">
                <div className="relative h-64">
                  <img src={venue.image} alt={venue.name} className="h-full w-full object-cover" />
                </div>
                <div className="p-6">
                  <p className="text-sm font-semibold text-fuchsia-300">{venue.type}</p>
                  <h3 className="mt-2 text-2xl font-bold">{venue.name}</h3>
                  <p className="mt-2 text-sm text-white/60">{venue.city}</p>
                  <p className="mt-4 text-sm leading-7 text-white/70">{venue.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-gradient-to-b from-neutral-950 to-black">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <SectionTitle
            eyebrow="Sponsors y emprendimientos"
            title="Una vitrina para proyectos que también quieren estar en escena"
            text="Cada encuentro musical puede integrar emprendimientos de la comunidad Duoc."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sponsors.slice(0, 4).map((name) => (
              <div
                key={name}
                className="rounded-[24px] border border-white/10 bg-white/5 px-6 py-8 text-center text-lg font-semibold text-white/80"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}