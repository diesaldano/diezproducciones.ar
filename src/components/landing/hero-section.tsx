import Image from 'next/image';

export function HeroSection() {
  return (
    <section className="relative min-h-[88svh] w-full overflow-hidden bg-black flex items-center justify-center px-6 py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800/35 via-black to-black" />
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <Image
          src="/diez.png"
          alt="DIEZ Producciones"
          width={420}
          height={420}
          priority
          className="mb-10 h-40 w-40 object-contain sm:h-52 sm:w-52"
        />
        <p className="mb-5 font-montserrat text-xs font-semibold uppercase tracking-[0.35em] text-amber-500 sm:text-sm">
          Tucumán · Argentina
        </p>
        <h1 className="font-bebas text-5xl leading-none tracking-wide text-white sm:text-7xl md:text-8xl">
          PRODUCCIÓN DE ESPECTÁCULOS
        </h1>
        <p className="mt-6 max-w-2xl font-montserrat text-base leading-relaxed text-zinc-300 sm:text-lg">
          Música, cultura y encuentros. Creamos experiencias en vivo y acompañamos cada proyecto de principio a fin.
        </p>
        <a
          href="#galeria"
          className="mt-10 inline-flex min-h-12 items-center justify-center border border-amber-500 px-7 py-3 font-montserrat text-sm font-semibold uppercase tracking-widest text-amber-400 transition-colors hover:bg-amber-500 hover:text-black"
        >
          Ver nuestros eventos
        </a>
      </div>
    </section>
  );
}
