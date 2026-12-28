import HeroSection from "@/components/shadcn-studio/blocks/hero-section-44/hero-section-44";
import About from "@/components/sections/About";

export default function Home() {
  return (
    <main>
      <div className="bg-surface-light">
        <HeroSection />
      </div>
      <About />
    </main>
  );
}
