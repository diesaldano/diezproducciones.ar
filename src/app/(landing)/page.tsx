import { HeroSection } from '@/components/landing/hero-section';
import { GaleriaSection } from '@/components/landing/galeria-section';
import { SobreNosotrosSection } from '@/components/landing/sobre-nosotros-section';
import { InfoEventoSection } from '@/components/landing/info-evento-section';
import { ContactFormSection } from '@/components/landing/contact-form-section';
import { LandingFooter } from '@/components/landing/footer';

export default function LandingPage() {
  return (
    <main className="w-full bg-black">
      <HeroSection />
      <GaleriaSection />
      <SobreNosotrosSection />
      <InfoEventoSection />
      <ContactFormSection />
      <LandingFooter />
    </main>
  );
}
