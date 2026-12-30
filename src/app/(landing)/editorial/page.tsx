import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Home, BookOpen, Images, CalendarDays, Mail } from 'lucide-react';
import { EditorialMotion } from '@/components/editorial/editorial-motion';

export const metadata: Metadata = {
  title: 'Editorial | DIEZ — Cultura, música y experiencias',
  description:
    'Historias, escenas y experiencias culturales contadas desde Tucumán. Una mirada de DIEZ sobre quienes hacen posible la cultura.',
  alternates: {
    canonical: 'https://diezproducciones.ar/editorial',
  },
  openGraph: {
    type: 'website',
    title: 'Editorial | DIEZ',
    description:
      'Historias, escenas y experiencias culturales contadas desde Tucumán.',
    url: 'https://diezproducciones.ar/editorial',
    siteName: 'DIEZ',
  },
};

const archiveItems = [
  {
    title: 'Autos Robados',
    edition: '01',
    date: '24 de abril de 2026',
    venue: 'Diva Rock · Tucumán',
    image: '/images/editorial/autos-robados/publico-con-remera-01.jpeg',
    imageAlt: 'Público durante una fecha de Autos Robados; fotografía del archivo DIEZ.',
    source: 'https://diezproducciones.ar/',
    sourceLabel: 'Archivo histórico de DIEZ',
  },
  {
    title: 'Eslavos',
    edition: '02',
    date: '29 de agosto de 2026',
    venue: 'La Gesta Cultural · Tucumán',
    image: '/images/editorial/eslavos/afiche-29-agosto.jpeg',
    imageAlt: 'Afiche de la fecha de Eslavos del 29 de agosto de 2026.',
    source: 'https://www.lagaceta.com.ar/nota/1151125/espectaculos/eslavos-llega-primera-vez-tucuman-todo-sobre-show-marcos-lescano.html',
    sourceLabel: 'Cobertura de La Gaceta',
  },
  {
    title: 'La Grecia',
    edition: '03',
    date: '4 de septiembre de 2026',
    venue: 'La Gesta Cultural · Tucumán (sede final)',
    image: '/images/editorial/por-identificar/IMG_1665.jpeg',
    imageAlt: 'Afiche original de La Grecia para el 4 de septiembre de 2026. La fecha se realizó finalmente en La Gesta Cultural, tras un cambio de sede.',
    source: 'https://www.setlist.fm/setlists/la-grecia-2beecc3a.html',
    sourceLabel: 'Registro público de la fecha',
  },
  {
    title: 'Autos Robados',
    edition: '04',
    date: '16 de octubre de 2026',
    venue: 'Diva Rock · Tucumán',
    image: '/images/editorial/autos-robados/afiche-16-octubre.jpeg',
    imageAlt: 'Afiche de Autos Robados en Diva Rock del 16 de octubre de 2026.',
    source: 'https://www.lagaceta.com.ar/nota/1158253/cultura/fenomeno-autos-robados-suma-otro-capitulo-tucuman.html',
    sourceLabel: 'Cobertura de La Gaceta',
  },
];

export default function EditorialPage() {
  return (
    <main className="editorial-page min-h-screen overflow-clip bg-[#0b0b0b] pb-24 text-[#f3f0e9] sm:pb-0">
      <EditorialMotion />
      <div className="border-b border-white/10 bg-[#151515] px-4 py-2 text-center font-montserrat text-[10px] uppercase tracking-[0.22em] text-amber-500">
        Prototipo editorial · contenido y material sujetos a verificación
      </div>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b0b0b]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-4">
          <a href="#portada" aria-label="DIEZ, ir al inicio de Editorial" className="shrink-0 font-bebas text-3xl tracking-[0.16em] text-white">
            DIEZ<span className="text-amber-400">.</span>
          </a>
          <nav aria-label="Navegación de esta página" className="scrollbar-hide hidden min-w-0 max-w-[calc(100vw-7rem)] flex-1 flex-nowrap items-center gap-3 overflow-x-auto whitespace-nowrap font-montserrat text-[9px] uppercase tracking-[0.12em] sm:flex sm:max-w-none sm:gap-6 sm:text-[10px] sm:tracking-[0.16em]">
            <a href="#portada" className="shrink-0 px-1 py-2 text-white/60 transition hover:text-amber-400">Inicio</a>
            <a href="#historia" className="shrink-0 px-1 py-2 text-amber-500 transition hover:text-amber-400">Editorial</a>
            <a href="#agenda" className="shrink-0 px-1 py-2 text-white/60 transition hover:text-amber-400">Agenda</a>
            <a href="#archivo" className="shrink-0 px-1 py-2 text-white/60 transition hover:text-amber-400">Archivo</a>
            <a href="#contacto" className="shrink-0 px-1 py-2 text-white/60 transition hover:text-amber-400">Contacto</a>
          </nav>
        </div>
      </header>

      <section id="portada" className="scroll-mt-24 mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
        <div className="mb-8 flex items-center gap-3 font-montserrat text-[10px] uppercase tracking-[0.28em] text-amber-500">
          <span className="h-px w-8 bg-amber-400" />
          Edición piloto · Tucumán
        </div>
        <div className="grid items-end gap-9 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10" data-hero-copy>
            <p className="mb-5 font-montserrat text-xs uppercase tracking-[0.22em] text-white/45">Cultura · Música · Experiencias</p>
            <h1 className="max-w-3xl font-bebas text-[clamp(4.5rem,10vw,9rem)] leading-[0.82] tracking-[0.015em]">
              La escena<br />se <span className="text-amber-500">construye.</span>
            </h1>
            <p className="mt-8 max-w-xl font-montserrat text-base leading-8 text-white/65 sm:text-lg">
              Una mirada sobre las personas, los espacios y las ideas que hacen posible la cultura. Lo que sucede arriba del escenario y todo lo que empieza mucho antes.
            </p>
            <a href="#historia" className="mt-9 inline-flex border border-amber-500 px-6 py-4 font-montserrat text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-400 transition hover:bg-amber-500 hover:text-black">
              Explorar la edición <span aria-hidden="true" className="ml-5">↘</span>
            </a>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#242424] sm:aspect-[5/4] lg:aspect-[4/5]" data-parallax-frame>
            <Image
              src="/images/editorial/autos-robados/banda-en-vivo-01.jpeg"
              alt="Autos Robados en vivo, fotografía del archivo de DIEZ."
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              quality={80}
              className="object-cover will-change-transform"
              data-parallax-image
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 font-montserrat text-[9px] uppercase tracking-[0.18em] text-white/80">Archivo fotográfico DIEZ</span>
          </div>
        </div>
      </section>

      <section id="historia" data-reveal className="scroll-mt-24 border-y border-white/10 bg-[#131313]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="font-montserrat text-[10px] uppercase tracking-[0.25em] text-amber-500">01 / Historia principal</p>
            <p className="mt-5 font-bebas text-5xl leading-none sm:text-6xl">UNA ESCENA<br />EN MOVIMIENTO.</p>
          </div>
          <div className="max-w-3xl">
            <p className="font-montserrat text-xl leading-9 text-white/85 sm:text-2xl">
              La cultura no aparece de un día para otro. Se construye con artistas, productores, espacios, equipos y públicos que deciden encontrarse.
            </p>
            <p className="mt-6 font-montserrat text-sm leading-7 text-white/55">
              Esta primera edición toma como punto de partida cuatro fechas producidas durante 2026: dos encuentros con Autos Robados, la llegada de Eslavos a Tucumán y la presentación de La Grecia. No busca contar solamente quién subió al escenario, sino recuperar el trabajo, los vínculos y las decisiones que hacen posible cada encuentro. La crónica final se completará con testimonios y fotografías del equipo.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 font-montserrat text-[9px] uppercase tracking-[0.16em] text-white/40">
              <span className="border border-white/15 px-3 py-2">Archivo 2026</span>
              <span className="border border-white/15 px-3 py-2">Fuentes identificadas</span>
              <span className="border border-white/15 px-3 py-2">Fotografías pendientes</span>
            </div>
          </div>
        </div>
      </section>

      <section id="archivo" data-reveal className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-montserrat text-[10px] uppercase tracking-[0.25em] text-amber-500">02 / Memoria visual</p>
            <h2 className="mt-4 font-bebas text-6xl leading-none sm:text-7xl">Lo que nos reúne.</h2>
          </div>
          <p className="max-w-sm font-montserrat text-sm leading-6 text-white/50">
            Cuatro fechas del recorrido de DIEZ durante 2026. Las fotografías originales, los créditos y los detalles de producción se completarán con el material del equipo.
          </p>
        </div>
        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [-webkit-overflow-scrolling:touch] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4" data-archive-grid>
          {archiveItems.map((item) => (
            <article key={item.edition} data-archive-card className="group min-w-[82vw] snap-center [transform-style:preserve-3d] sm:min-w-0">
              <div className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#242424]">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    quality={75}
                    className="object-cover transition duration-700 group-hover:scale-105"
                    data-editorial-photo
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[linear-gradient(135deg,#292929,#1b1b1b)] text-center">
                    <span aria-hidden="true" className="text-3xl text-white/20">＋</span>
                    <span className="font-montserrat text-[9px] uppercase tracking-[0.18em] text-white/45">Afiche original · sede modificada</span>
                  </div>
                )}
                <span className="absolute left-4 top-4 font-montserrat text-[9px] uppercase tracking-[0.2em] text-white/70">0{item.edition}</span>
              </div>
              <h3 className="mt-4 font-bebas text-3xl tracking-wide">{item.title}</h3>
              <p className="mt-1 font-montserrat text-[10px] text-amber-400">{item.date}</p>
              <p className="mt-1 font-montserrat text-[10px] text-white/45">{item.venue}</p>
              <a href={item.source} target="_blank" rel="noreferrer" className="mt-3 inline-block font-montserrat text-[9px] uppercase tracking-[0.14em] text-white/45 underline decoration-white/20 underline-offset-4 transition hover:text-amber-400">
                {item.sourceLabel} ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="agenda" data-reveal className="scroll-mt-24 border-y border-white/10 bg-[#131313]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-[1fr_1fr] md:items-center">
          <div>
            <p className="font-montserrat text-[10px] uppercase tracking-[0.25em] text-amber-500">03 / Agenda curada</p>
            <h2 className="mt-4 font-bebas text-6xl leading-none sm:text-7xl">Hay cosas<br />por descubrir.</h2>
          </div>
          <div className="border-l border-amber-500/50 pl-6">
            <p className="font-montserrat text-sm leading-7 text-white/60">
              La agenda reunirá propuestas culturales con fecha, lugar y fuente oficial confirmados. En este prototipo no se muestran eventos futuros hasta contar con información vigente.
            </p>
            <p className="mt-5 font-montserrat text-[9px] uppercase tracking-[0.18em] text-amber-400">Próximamente · Agenda verificada</p>
          </div>
        </div>
      </section>

      <section id="contacto" data-reveal className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="font-montserrat text-[10px] uppercase tracking-[0.25em] text-amber-500">04 / Conectar</p>
            <h2 className="mt-4 font-bebas text-6xl leading-none sm:text-7xl">Hagamos que<br />suceda.</h2>
          </div>
          <div className="grid gap-4">
            <a href="mailto:diez.producciones.arg@gmail.com?subject=Consulta%20editorial%20DIEZ" className="border border-white/20 p-6 transition hover:border-amber-500">
              <span className="font-montserrat text-[9px] uppercase tracking-[0.2em] text-amber-500">Audiencia · artistas · comunidad</span>
              <span className="mt-3 block font-bebas text-3xl">Proponer una historia o colaborar ↗</span>
              <span className="mt-2 block font-montserrat text-xs text-white/45">Contacto editorial y cultural</span>
            </a>
            <a href="mailto:diez.producciones.arg@gmail.com?subject=Produccion%20y%20colaboraciones%20DIEZ" className="border border-white/20 p-6 transition hover:border-amber-500">
              <span className="font-montserrat text-[9px] uppercase tracking-[0.2em] text-amber-500">Marcas · espacios · productores</span>
              <span className="mt-3 block font-bebas text-3xl">Consultar por producción ↗</span>
              <span className="mt-2 block font-montserrat text-xs text-white/45">Proyectos, alianzas y experiencias</span>
            </a>
          </div>
        </div>
      </section>

      <nav
        aria-label="Navegación rápida móvil"
        className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-5 gap-1 rounded-2xl border border-white/10 bg-[#171717]/90 p-2 shadow-[0_12px_50px_rgba(0,0,0,0.55)] backdrop-blur-2xl [padding-bottom:max(0.5rem,env(safe-area-inset-bottom))] sm:hidden"
      >
        <a href="#portada" className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-white/65 transition active:bg-white/10">
          <Home size={17} strokeWidth={1.8} />
          <span className="font-montserrat text-[8px] uppercase tracking-[0.08em]">Inicio</span>
        </a>
        <a href="#historia" className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-white/65 transition active:bg-white/10">
          <BookOpen size={17} strokeWidth={1.8} />
          <span className="font-montserrat text-[8px] uppercase tracking-[0.08em]">Historia</span>
        </a>
        <a href="#archivo" className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-amber-400 transition active:bg-white/10">
          <Images size={17} strokeWidth={1.8} />
          <span className="font-montserrat text-[8px] uppercase tracking-[0.08em]">Archivo</span>
        </a>
        <a href="#agenda" className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-white/65 transition active:bg-white/10">
          <CalendarDays size={17} strokeWidth={1.8} />
          <span className="font-montserrat text-[8px] uppercase tracking-[0.08em]">Agenda</span>
        </a>
        <a href="#contacto" className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-white/65 transition active:bg-white/10">
          <Mail size={17} strokeWidth={1.8} />
          <span className="font-montserrat text-[8px] uppercase tracking-[0.08em]">Contacto</span>
        </a>
      </nav>

      <footer className="border-t border-white/10 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 font-montserrat text-[9px] uppercase tracking-[0.18em] text-white/35 sm:flex-row">
          <span>DIEZ · Cultura, música y experiencias</span>
          <Link href="/" className="transition hover:text-white">Volver a DIEZ Producciones ↗</Link>
        </div>
      </footer>
    </main>
  );
}
