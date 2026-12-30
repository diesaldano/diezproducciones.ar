export function InfoEventoSection() {
  return (
    <section data-home-reveal id="contacto" className="w-full bg-black px-6 py-16 md:py-20">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <p className="mb-3 font-montserrat text-xs font-semibold uppercase tracking-[0.3em] text-amber-500">
          Contacto institucional
        </p>
        <h2 className="font-bebas text-4xl tracking-wide text-white sm:text-5xl">
          SIGAMOS EN CONTACTO
        </h2>
        <p className="mt-4 max-w-xl font-montserrat text-sm leading-relaxed text-zinc-400 sm:text-base">
          Para propuestas artísticas, producción de eventos, colaboraciones o consultas, escribinos.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="mailto:diez.producciones.arg@gmail.com"
            className="inline-flex min-h-12 items-center justify-center border border-amber-500 px-6 py-3 font-montserrat text-sm font-semibold text-amber-400 transition-colors hover:bg-amber-500 hover:text-black"
          >
            diez.producciones.arg@gmail.com
          </a>
          <a
            href="https://www.instagram.com/diezproducciones.ar/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center border border-zinc-700 px-6 py-3 font-montserrat text-sm font-semibold text-zinc-200 transition-colors hover:border-white"
          >
            Instagram · @diezproducciones.ar
          </a>
        </div>
      </div>
    </section>
  );
}
