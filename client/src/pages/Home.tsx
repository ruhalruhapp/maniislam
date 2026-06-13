import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Topics from '@/components/Topics';
import AgeLevels from '@/components/AgeLevels';
import Story from '@/components/Story';
import Activities from '@/components/Activities';
import Parents from '@/components/Parents';
import BigCta from '@/components/BigCta';
import Footer from '@/components/Footer';
import Confetti from '@/components/Confetti';

export default function Home() {
  return (
    <>
      <Confetti />
      <main id="top">
        <Navbar />
        <Hero />
        <Topics />
        <AgeLevels />
        <Story />
        <Activities />
        <Parents />
        <BigCta />
      </main>
      <Footer />
    </>
  );
}
