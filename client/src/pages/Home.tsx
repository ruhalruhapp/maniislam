import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Topics from '@/components/Topics';
import AgeLevels from '@/components/AgeLevels';
import Features from '@/components/Features';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Topics />
        <AgeLevels />
        <Features />
      </main>
      <Footer />
    </div>
  );
}
