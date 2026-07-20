import { Navbar } from '@/qrflow/Navbar';
import { Hero } from '@/qrflow/Hero';
import { GeneratorSection } from '@/qrflow/generator/GeneratorSection';
import { TemplatesSection } from '@/qrflow/TemplatesSection';
import { Features } from '@/qrflow/Features';
import { HowItWorks } from '@/qrflow/HowItWorks';
import { FaqSection } from '@/qrflow/FaqSection';
import { Footer } from '@/qrflow/Footer';
import { ToastProvider } from '@/qrflow/ToastContext';
import { ThemeProvider } from '@/qrflow/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <div className="min-h-screen bg-background text-ink">
          <Navbar />
          <main>
            <Hero />
            <GeneratorSection />
            <TemplatesSection />
            <Features />
            <HowItWorks />
            <FaqSection />
          </main>
          <Footer />
        </div>
      </ToastProvider>
    </ThemeProvider>
  );
}
