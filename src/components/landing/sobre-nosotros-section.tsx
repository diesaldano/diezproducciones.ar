import Image from 'next/image';

export function SobreNosotrosSection() {
  return (
    <section data-home-reveal className="w-full border-y border-zinc-800 bg-zinc-950 px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div className="flex items-center justify-center">
          <Image
            src="/diez.png"
            alt="DIEZ Producciones"
            width={360}
            height={360}
            className="h-52 w-52 object-contain sm:h-64 sm:w-64"
          />
        </div>

        <div className="max-w-2xl">
          <p className="mb-4 font-montserrat text-xs font-semibold uppercase tracking-[0.3em] text-amber-500">
            Sobre nosotros
          </p>
          <h2 className="font-bebas text-4xl leading-tight tracking-wide text-white sm:text-5xl md:text-6xl">
            HACEMOS QUE LOS ENCUENTROS SUCEDAN.
          </h2>
          <div className="mt-6 space-y-4 font-montserrat text-sm leading-7 text-zinc-300 sm:text-base">
            <p>
              Somos DIEZ Producciones, un equipo dedicado a la producción de espectáculos y experiencias en vivo.
            </p>
            <p>
              Trabajamos junto a artistas, espacios y colaboradores para transformar ideas en encuentros reales, cuidando cada detalle y poniendo la música y la cultura en el centro.
            </p>
            <p className="text-zinc-400">
              Gracias a quienes fueron parte de este año, arriba y abajo del escenario. Seguimos preparando lo que viene.
            </p>
          </div>
          <p className="mt-8 border-l-2 border-amber-500 pl-4 font-montserrat text-lg font-semibold text-amber-400">
            Nos vemos en 2027.
          </p>
        </div>
      </div>
    </section>
  );
}
