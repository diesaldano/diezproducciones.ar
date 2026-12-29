import Image from 'next/image';

export function LandingFooter() {
  return (
    <footer className="w-full border-t border-zinc-800 bg-black px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
        <Image
          src="/diez.png"
          alt="DIEZ Producciones"
          width={112}
          height={112}
          className="h-16 w-16 object-contain"
        />
        <p className="mt-5 font-montserrat text-xs font-semibold uppercase tracking-[0.25em] text-zinc-300">
          Producción de espectáculos · Tucumán, Argentina
        </p>
        <p className="mt-3 font-bebas text-3xl tracking-wider text-amber-400 sm:text-4xl">
          NOS VEMOS EN 2027
        </p>
        <div className="mt-8 w-full border-t border-zinc-900 pt-5">
          <p className="font-montserrat text-xs text-zinc-600">
            © 2026 DIEZ Producciones. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
