import Image from 'next/image';

export function HeroSection() {
  return (
    <section data-home-hero className="relative flex min-h-[88svh] w-full items-center justify-center overflow-hidden bg-black px-6 py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800/45 via-black to-black" />
      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-amber-500/10 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-orange-500/10 blur-[120px]" />
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <Image
          src="/diez.png"
          alt="DIEZ Producciones"
          width={420}
          height={420}
          priority
          data-home-logo
          className="mb-10 h-40 w-40 object-contain sm:h-52 sm:w-52"
        />
        <p data-home-intro className="mb-5 font-montserrat text-xs font-semibold uppercase tracking-[0.35em] text-amber-500 sm:text-sm">
          Tucumán · Argentina
        </p>
        <h1 data-home-intro className="font-bebas text-5xl leading-none tracking-wide text-white sm:text-7xl md:text-8xl">
          PRODUCCIÓN DE ESPECTÁCULOS
        </h1>
        <p data-home-intro className="mt-6 max-w-2xl font-montserrat text-base leading-relaxed text-zinc-300 sm:text-lg">
          Música, cultura y encuentros. Creamos experiencias en vivo y acompañamos cada proyecto de principio a fin.
        </p>
        <a
          data-home-intro
          href="#galeria"
          className="mt-10 inline-flex min-h-12 items-center justify-center border border-amber-500 px-7 py-3 font-montserrat text-sm font-semibold uppercase tracking-widest text-amber-400 transition-colors hover:bg-amber-500 hover:text-black"
        >
          Ver nuestros eventos <span aria-hidden="true" className="ml-4">↘</span>
        </a>
      </div>
    </section>
  );
}
