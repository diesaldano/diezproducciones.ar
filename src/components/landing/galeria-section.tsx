import Image from 'next/image';

const images = [
  { src: '/fotos/gallery-uno.jpg', alt: 'DIEZ Producciones · Registro de evento 1' },
  { src: '/fotos/gallery-dos.jpg', alt: 'DIEZ Producciones · Registro de evento 2' },
  { src: '/fotos/gallery-tres.jpg', alt: 'DIEZ Producciones · Registro de evento 3' },
  { src: '/fotos/gallery-cuatro.jpg', alt: 'DIEZ Producciones · Registro de evento 4' },
  { src: '/fotos/gallery-cinco.jpg', alt: 'DIEZ Producciones · Registro de evento 5' },
  { src: '/fotos/gallery-seis.jpg', alt: 'DIEZ Producciones · Registro de evento 6' },
];

export function GaleriaSection() {
  return (
    <section id="galeria" data-home-reveal className="w-full bg-black px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col items-center text-center">
          <p className="mb-3 font-montserrat text-xs font-semibold uppercase tracking-[0.3em] text-amber-500">
            Lo que compartimos
          </p>
          <h2 className="font-bebas text-4xl tracking-wide text-white sm:text-5xl md:text-6xl">
            MOMENTOS EN VIVO
          </h2>
          <p className="mt-3 max-w-xl font-montserrat text-sm leading-relaxed text-zinc-400 sm:text-base">
            Una selección de imágenes de los encuentros y espectáculos que formaron parte de nuestro recorrido.
          </p>
        </div>

        <div data-home-gallery className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
          {images.map((image, index) => (
            <figure
              key={image.src}
              className={`group relative aspect-[4/5] overflow-hidden bg-zinc-900 ${index === 0 ? 'col-span-2 aspect-[8/5] md:col-span-1 md:aspect-[4/5]' : ''}`}
            >
              <div data-home-photo className="absolute inset-0 will-change-transform">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  quality={78}
                  loading="lazy"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-80" />
              <span className="absolute bottom-3 left-3 font-montserrat text-[9px] uppercase tracking-[0.18em] text-white/70">DIEZ · Archivo visual</span>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
