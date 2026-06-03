import SectionTitle from "../components/SectionTitle";
import { campuses } from "../data/siteData";

const circuitFeatures = [
  {
    title: "Sedes con identidad propia",
    text: "Cada campus se proyecta como una parada real del circuito, con narrativa, energía visual y potencial de activación propio.",
  },
  {
    title: "Escenarios con vínculo real",
    text: "La propuesta busca conectar música, comunidad educativa y vida universitaria en una experiencia que se sienta auténtica dentro de cada sede.",
  },
  {
    title: "Organiza tu evento",
    text: "Se abre una oportunidad para estudiantes de Ingeniería en Sonido, Producción Musical y áreas afines que quieran impulsar experiencias reales.",
  },
  {
    title: "Mapa y experiencia",
    text: "Cada sede puede incorporar una lógica de recorrido, zonas de activación, sponsors, artistas y encuentro con la comunidad.",
  },
];

export default function CircuitPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1800&q=80"
            alt="Circuito musical universitario"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.68)_46%,rgba(0,0,0,0.38)_100%)]" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-28">
          <div className="max-w-4xl">
            <p className="inline-flex rounded-full border border-white/15 bg-black/30 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-fuchsia-300 backdrop-blur-sm">
              Circuito PlayOnRock Duoc Live
            </p>

            <h1 className="mt-6 text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Las sedes de Duoc UC también pueden convertirse en escenario.
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/80 sm:text-xl">
              Esta página presenta el circuito PlayOnRock como una red de
              sedes, experiencias musicales, comunidad y activaciones en vivo,
              donde cada campus puede transformarse en una parada con identidad
              propia.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#sedes"
                className="rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-2xl shadow-fuchsia-500/30 transition hover:scale-[1.02]"
              >
                Explorar sedes
              </a>

              <a
                href="#organiza"
                className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
              >
                Organiza tu evento
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionTitle
          eyebrow="Visión del circuito"
          title="Un modelo que conecta campus, música en vivo y comunidad"
          text="El circuito no se plantea como una suma de eventos aislados. La idea es proyectar cada sede como una parada con identidad, capaz de activar artistas, estudiantes, producción técnica, sponsors y experiencias memorables dentro de la vida institucional."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {circuitFeatures.map((feature) => (
            <div
              key={feature.title}
              className="rounded-[28px] border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/70">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="sedes" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <SectionTitle
            eyebrow="Sedes destacadas"
            title="Promoción de campus con potencial real de activación"
            text="Cada sede puede albergar experiencias propias, con artistas emergentes, comunidad, producción en vivo y una narrativa visual que fortalezca la identidad del circuito."
          />

          <div className="mt-12 space-y-10">
            {campuses.map((campus) => (
              <article
                key={campus.name}
                className="overflow-hidden rounded-[32px] border border-white/10 bg-neutral-950/80"
              >
                <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
                  <div className="relative min-h-[340px]">
                    <img
                      src={campus.image}
                      alt={campus.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/35 to-transparent" />
                    <div className="absolute bottom-0 left-0 max-w-2xl p-8 lg:p-10">
                      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-fuchsia-300">
                        {campus.city}
                      </p>
                      <h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                        {campus.name}
                      </h3>
                    </div>
                  </div>

                  <div className="grid gap-5 p-8 lg:p-10">
                    <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                      <p className="text-xs uppercase tracking-[0.25em] text-white/45">
                        Próxima activación sugerida
                      </p>
                      <h4 className="mt-3 text-xl font-bold">
                        {campus.nextEvent}
                      </h4>
                      <p className="mt-2 text-sm text-white/65">
                        Experiencia sugerida para fortalecer la vida musical del
                        campus y la participación de la comunidad.
                      </p>
                    </div>

                    <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                      <p className="text-xs uppercase tracking-[0.25em] text-white/45">
                        Propuesta para la sede
                      </p>
                      <ul className="mt-4 space-y-3 text-sm leading-7 text-white/70">
                        <li>• Activación con bandas y artistas emergentes</li>
                        <li>• Participación de estudiantes de sonido y producción</li>
                        <li>• Integración de sponsors y proyectos de la comunidad</li>
                        <li>• Registro visual y contenido para redes institucionales</li>
                      </ul>
                    </div>

                    <div className="rounded-[24px] border border-dashed border-white/15 bg-white/[0.03] p-5">
                      <p className="text-xs uppercase tracking-[0.25em] text-white/45">
                        Mapa de la sede
                      </p>
                      <div className="mt-3 flex h-28 items-center justify-center rounded-2xl bg-neutral-900 text-center text-sm text-white/50">
                        {campus.mapLabel}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="organiza" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-fuchsia-400">
              Organiza tu evento
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
              Una invitación directa para activar experiencias desde la comunidad Duoc
            </h2>
            <p className="mt-5 text-base leading-8 text-white/75">
              Este llamado puede enfocarse especialmente en estudiantes de
              Ingeniería en Sonido, Producción Musical y áreas afines, abriendo
              espacio para que participen en el diseño, producción y ejecución
              de eventos reales dentro de sus sedes.
            </p>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-white/70">
              <li>• Producción técnica de eventos y showcases</li>
              <li>• Coordinación de escenario, sonido y experiencia en vivo</li>
              <li>• Participación en montaje, operación y registro audiovisual</li>
              <li>• Trabajo colaborativo junto a artistas y comunidad</li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-[32px] border border-fuchsia-500/20 bg-gradient-to-br from-fuchsia-500/12 via-white/5 to-cyan-500/10 p-8 shadow-2xl shadow-fuchsia-500/10 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-fuchsia-300">
              Convocatoria interna
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
              ¿Quieres producir una fecha del circuito en tu sede?
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/75 sm:text-lg">
              Súmate a PlayOnRock Duoc Live y ayúdanos a construir una escena
              musical universitaria real, conectando campus, artistas,
              producción y comunidad desde dentro de la institución.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]">
                Postular para organizar
              </button>
              <button className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                Ver requisitos técnicos
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}