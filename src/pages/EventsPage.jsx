import SectionTitle from "../components/SectionTitle";
import { events } from "../data/siteData";

export default function EventsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80"
            alt="Evento musical en vivo"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-28">
          <div className="max-w-4xl">
            <p className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-fuchsia-300">
              Eventos PlayOnRock
            </p>
            <h1 className="mt-6 text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Vive la programación musical de PlayOnRock Duoc Live
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75 sm:text-xl">
              Aquí se reúnen los shows, encuentros, showcases, activaciones y experiencias en vivo del ecosistema musical de Duoc UC.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionTitle
          eyebrow="Cartelera"
          title="Todos los eventos en un solo lugar"
          text="Explora la agenda musical vinculada a artistas emergentes, comunidad, sedes y referentes."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <article
              key={event.title}
              className="rounded-[28px] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-fuchsia-500/30"
            >
              <p className="text-xs uppercase tracking-[0.28em] text-fuchsia-300">
                Evento destacado
              </p>
              <h3 className="mt-4 text-2xl font-bold">{event.title}</h3>
              <div className="mt-6 space-y-3 text-sm text-white/70">
                <p>
                  <span className="font-semibold text-white">Fecha:</span> {event.date}
                </p>
                <p>
                  <span className="font-semibold text-white">Lugar:</span> {event.place}
                </p>
              </div>
              <p className="mt-5 text-sm leading-7 text-white/65">{event.description}</p>
              <button className="mt-8 rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:border-fuchsia-400 hover:text-fuchsia-300">
                Ver evento
              </button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}