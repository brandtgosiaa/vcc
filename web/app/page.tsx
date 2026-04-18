import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { MapSection } from "@/components/map-section";
import { StatsSection } from "@/components/stats-section";
import { AboutSection } from "@/components/about-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MapSection />
        <StatsSection />
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
