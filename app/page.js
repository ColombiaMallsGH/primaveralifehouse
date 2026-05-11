import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProyectoSection from './components/ProyectoSection';
import TipologiasSection from './components/TipologiasSection';
import AmenidadesSection from './components/AmenidadesSection';
import UbicacionSection from './components/UbicacionSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ProyectoSection />
        <TipologiasSection />
        <AmenidadesSection />
        <UbicacionSection />
      </main>
      <Footer />
    </>
  );
}
