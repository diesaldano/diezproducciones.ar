import { HeroSection } from '@/components/landing/hero-section';
import { EslavosFeature } from '@/components/landing/eslavos-feature';
import { LaGreciaFeature } from '@/components/landing/la-grecia-feature';
import { GaleriaSection } from '@/components/landing/galeria-section';
import { SobreNosotrosSection } from '@/components/landing/sobre-nosotros-section';
import { InfoEventoSection } from '@/components/landing/info-evento-section';
import { ContactFormSection } from '@/components/landing/contact-form-section';
import { LandingFooter } from '@/components/landing/footer';
import { LandingMotion } from '@/components/landing/landing-motion';

export default function LandingPage() {
  return (
    <main className="landing-page w-full overflow-clip bg-black">
      <LandingMotion />
      <HeroSection />
      <EslavosFeature />
      <LaGreciaFeature />
      <GaleriaSection />
      <SobreNosotrosSection />
      <InfoEventoSection />
      <ContactFormSection />
      <LandingFooter />
    </main>
  );
}
