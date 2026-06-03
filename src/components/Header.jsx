export default function Header({ currentPage, setCurrentPage }) {
  const navItems = [
    { key: "home", label: "Home" },
    { key: "artistas", label: "Artistas" },
    { key: "circuito", label: "Circuito" },
    { key: "eventos", label: "Eventos" },
    { key: "sponsors", label: "Sponsors" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <button onClick={() => setCurrentPage("home")} className="text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-fuchsia-400">
            PlayOnRock Duoc Live
          </p>
          <p className="text-sm text-white/70">
            Donde el talento de Duoc se sube al escenario
          </p>
        </button>

        <nav className="hidden items-center gap-8 text-sm md:flex">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setCurrentPage(item.key)}
              className={`transition ${
                currentPage === item.key
                  ? "text-white"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => setCurrentPage("circuito")}
          className="rounded-full border border-fuchsia-500/50 bg-fuchsia-500/10 px-5 py-2 text-sm font-semibold text-fuchsia-200 transition hover:bg-fuchsia-500/20"
        >
          Explorar circuito
        </button>
      </div>
    </header>
  );
}