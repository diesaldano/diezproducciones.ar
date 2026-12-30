import Image from 'next/image';
import Link from 'next/link';

export function EslavosFeature() {
  return (
    <section
      id="eslavos-archivo"
      data-home-reveal
      className="relative isolate overflow-hidden border-y border-white/10 bg-[#09090b] px-5 py-16 sm:px-8 sm:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-fuchsia-600/10 blur-[110px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_24px_90px_rgba(0,0,0,0.55)]">
          <Image
            src="/images/editorial/eslavos/afiche-29-agosto.jpeg"
            alt="Flyer original de Eslavos, fecha del 29 de agosto de 2026 en La Gesta Cultural."
            fill
            priority={false}
            sizes="(max-width: 768px) 85vw, 340px"
            quality={88}
            className="object-contain"
          />
        </div>
        <div className="mx-auto max-w-xl text-center md:mx-0 md:text-left">
          <p className="mb-4 inline-flex items-center gap-2 font-montserrat text-[10px] font-semibold uppercase tracking-[0.24em] text-fuchsia-400">
            <span className="h-px w-7 bg-fuchsia-500" />
            Archivo destacado · DIEZ
          </p>
          <h2 className="font-bebas text-5xl leading-[0.9] tracking-wide text-white sm:text-6xl">
            ESLAVOS
          </h2>
          <p className="mt-5 font-montserrat text-sm leading-7 text-zinc-300 sm:text-base">
            Una fecha para guardar en el recorrido de la escena tucumana.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <span className="inline-flex items-center rounded-full border border-sky-300/40 bg-sky-300/10 px-4 py-2 font-montserrat text-xs font-bold uppercase tracking-[0.16em] text-sky-200">
              29 de agosto · 2026
            </span>
            <span className="font-montserrat text-xs text-zinc-400">La Gesta Cultural · Tucumán</span>
          </div>
          <Link
            href="/editorial#archivo"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full border border-fuchsia-500/70 px-6 py-3 font-montserrat text-xs font-semibold uppercase tracking-[0.16em] text-fuchsia-300 transition-colors hover:bg-fuchsia-500 hover:text-black"
          >
            Ver en el archivo <span aria-hidden="true" className="ml-3">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
