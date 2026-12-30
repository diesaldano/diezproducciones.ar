import Image from 'next/image';

export function LaGreciaFeature() {
  return (
    <section className="relative border-y border-white/10 bg-[#101010] px-5 py-14 sm:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-7 md:grid-cols-[0.8fr_1.2fr]">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[320px] overflow-hidden border border-white/10 bg-black">
          <Image
            src="/images/editorial/por-identificar/IMG_1665.jpeg"
            alt="Afiche original de La Grecia, 4 de septiembre de 2026. La sede final fue La Gesta Cultural."
            fill
            sizes="(max-width: 768px) 85vw, 320px"
            quality={80}
            className="object-contain"
          />
        </div>
        <div className="max-w-xl">
          <p className="font-montserrat text-[10px] uppercase tracking-[0.22em] text-red-400">Archivo destacado · DIEZ</p>
          <h2 className="mt-3 font-bebas text-5xl text-white sm:text-6xl">LA GRECIA</h2>
          <p className="mt-4 font-montserrat text-sm leading-7 text-white/65">
            4 de septiembre de 2026 · Tucumán. La fecha se realizó finalmente en La Gesta Cultural, luego de un cambio de sede por capacidad.
          </p>
          <p className="mt-2 font-montserrat text-xs text-white/40">
            El afiche conserva la sede anunciada inicialmente; la información de esta ficha refleja la sede final.
          </p>
          <a href="/editorial#archivo" className="mt-7 inline-flex border border-red-400/70 px-5 py-3 font-montserrat text-[10px] uppercase tracking-[0.16em] text-red-300 transition hover:bg-red-400 hover:text-black">
            Ver en el archivo ↗
          </a>
        </div>
      </div>
    </section>
  );
}
