export default function ArtistProfilePage() {
  const artist = {
    name: "Neón Central",
    subtitle: "Rock alternativo · Duoc UC San Carlos de Apoquindo",
    role: "Estudiantes",
    cover:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1800&q=80",
    profile:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80",
    description:
      "Neón Central es una banda emergente nacida desde el entorno universitario, con una propuesta de rock alternativo marcada por la energía en vivo, la identidad visual y una búsqueda constante de conexión con la comunidad. Su proyecto mezcla guitarras intensas, una puesta en escena vibrante y una estética contemporánea que dialoga con el espíritu de PlayOnRock Duoc Live.",
    campus: "Duoc UC San Carlos de Apoquindo",
    genre: "Rock alternativo",
    social: ["Instagram", "YouTube", "Spotify"],
    tags: ["En vivo", "Portafolio", "Rock universitario", "Showcase"],
  };

  const members = [
    { name: "Tomás Rivera", role: "Voz principal" },
    { name: "Benjamín Soto", role: "Guitarra" },
    { name: "Martín Díaz", role: "Bajo" },
    { name: "Vicente León", role: "Batería" },
  ];

  const gallery = [
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
  ];

  const events = [
    {
      title: "Campus Live: Talento Emergente",
      date: "31 de mayo · 19:00 hrs",
      place: "Duoc UC San Carlos de Apoquindo",
    },
    {
      title: "Azotea Sessions",
      date: "23 de junio · 20:00 hrs",
      place: "Casa Central",
    },
  ];

  const technical = [
    "Batería acústica microfoneada",
    "2 amplificadores de guitarra",
    "1 amplificador de bajo",
    "4 micrófonos vocales",
    "Monitoreo básico en escenario",
  ];

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img
            src={artist.cover}
            alt={artist.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.25)_0%,rgba(0,0,0,0.75)_72%,rgba(10,10,10,1)_100%)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:items-end">
            <div className="mx-auto w-full max-w-[320px] lg:mx-0">
              <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-2xl shadow-black/30 backdrop-blur-sm">
                <img
                  src={artist.profile}
                  alt={artist.name}
                  className="h-[380px] w-full object-cover"
                />
              </div>
            </div>

            <div className="max-w-4xl">
              <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-fuchsia-300 backdrop-blur-sm">
                {artist.role}
              </p>

              <h1 className="mt-6 text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                {artist.name}
              </h1>

              <p className="mt-4 text-lg text-white/75 sm:text-xl">
                {artist.subtitle}
              </p>

              <p className="mt-6 max-w-3xl text-base leading-8 text-white/80 sm:text-lg">
                {artist.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {artist.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <button className="rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-2xl shadow-fuchsia-500/30 transition hover:scale-[1.02]">
                  Contactar artista
                </button>
                <button className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15">
                  Ver redes sociales
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="bio" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-fuchsia-400">
              Biografía
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
              Una propuesta con identidad propia y vocación de escenario
            </h2>
            <p className="mt-6 text-base leading-8 text-white/75">
              {artist.description}
            </p>
            <p className="mt-4 text-base leading-8 text-white/75">
              Su participación dentro del ecosistema PlayOnRock Duoc Live busca
              fortalecer la visibilidad del talento emergente, conectando su
              música con la comunidad educativa, circuitos en vivo y nuevas
              oportunidades de proyección dentro y fuera del campus.
            </p>
          </div>

          <div className="grid gap-6">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-fuchsia-400">
                Ficha rápida
              </p>
              <div className="mt-6 space-y-4 text-sm text-white/75">
                <p>
                  <span className="font-semibold text-white">Género:</span>{" "}
                  {artist.genre}
                </p>
                <p>
                  <span className="font-semibold text-white">Vínculo:</span>{" "}
                  {artist.role}
                </p>
                <p>
                  <span className="font-semibold text-white">Sede:</span>{" "}
                  {artist.campus}
                </p>
                <p>
                  <span className="font-semibold text-white">Redes:</span>{" "}
                  {artist.social.join(" · ")}
                </p>
              </div>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-fuchsia-400">
                Contacto y contratación
              </p>
              <p className="mt-4 text-base leading-8 text-white/75">
                Disponible para showcases, encuentros universitarios, circuitos
                internos, activaciones culturales y experiencias en vivo
                impulsadas por PlayOnRock.
              </p>
              <button className="mt-6 rounded-full border border-fuchsia-500/40 bg-fuchsia-500/10 px-5 py-3 text-sm font-semibold text-fuchsia-200 transition hover:bg-fuchsia-500/20">
                Solicitar contratación
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="integrantes" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-fuchsia-400">
              Integrantes
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Quiénes dan vida al proyecto
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {members.map((member) => (
              <div
                key={member.name}
                className="rounded-[28px] border border-white/10 bg-neutral-900/80 p-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-fuchsia-500/15 text-lg font-black text-fuchsia-300">
                  {member.name.charAt(0)}
                </div>
                <h3 className="mt-5 text-xl font-bold">{member.name}</h3>
                <p className="mt-2 text-sm text-white/65">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="galeria" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-fuchsia-400">
            Galería
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Imágenes promocionales y registro en vivo
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {gallery.map((image, index) => (
            <div
              key={image}
              className="overflow-hidden rounded-[28px] border border-white/10 bg-white/5"
            >
              <img
                src={image}
                alt={`Galería ${index + 1} de ${artist.name}`}
                className="h-72 w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      <section id="eventos" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-fuchsia-400">
              Próximos eventos
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Escenarios donde podrás ver a {artist.name}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {events.map((event) => (
              <div
                key={event.title}
                className="rounded-[28px] border border-white/10 bg-neutral-900/80 p-6"
              >
                <p className="text-xs uppercase tracking-[0.28em] text-white/45">
                  Evento
                </p>
                <h3 className="mt-4 text-2xl font-bold">{event.title}</h3>
                <div className="mt-6 space-y-3 text-sm text-white/70">
                  <p>
                    <span className="font-semibold text-white">Fecha:</span>{" "}
                    {event.date}
                  </p>
                  <p>
                    <span className="font-semibold text-white">Lugar:</span>{" "}
                    {event.place}
                  </p>
                </div>
                <button className="mt-8 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:scale-[1.02]">
                  Ver evento
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-fuchsia-400">
              Requerimientos técnicos
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
              Base para presentaciones en vivo
            </h2>
            <ul className="mt-6 space-y-3 text-base leading-8 text-white/75">
              {technical.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-[32px] border border-fuchsia-500/20 bg-gradient-to-br from-fuchsia-500/12 via-white/5 to-cyan-500/10 p-8 shadow-2xl shadow-fuchsia-500/10 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-fuchsia-300">
              ¿Quieres sumar este proyecto a tu evento?
            </p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
              Conecta a {artist.name} con nuevos escenarios
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/75 sm:text-lg">
              Esta ficha permite presentar al artista de forma profesional,
              facilitando su participación en eventos universitarios, showcases,
              activaciones y futuras oportunidades dentro del circuito
              PlayOnRock.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]">
                Contactar ahora
              </button>
              <button className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                Compartir perfil
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}