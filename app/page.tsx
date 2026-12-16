import { ThemeProvider } from '@/components/ThemeContext';
import { AudioPlayerProvider } from '@/components/AudioPlayerContext';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { MusicPlayerSection } from '@/components/MusicPlayerSection';
import { GallerySection } from '@/components/GallerySection';
import { AboutSection } from '@/components/AboutSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { FloatingMiniPlayer } from '@/components/FloatingMiniPlayer';

export default function HomePage() {
  return (
    <ThemeProvider>
      <AudioPlayerProvider>
        <div className="relative min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <HeroSection />
            <GallerySection />
            <MusicPlayerSection />
            <AboutSection />
            <ContactSection />
          </main>
          <Footer />
          <FloatingMiniPlayer />
        </div>
      </AudioPlayerProvider>
    </ThemeProvider>
  );
}
