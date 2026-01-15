import Hero from '@/components/Hero';
import Services from '@/components/Services';
import BeforeAfter from '@/components/BeforeAfter';
import Certifications from '@/components/Certifications';
import Reviews from '@/components/Reviews';
import LocationMap from '@/components/LocationMap';
import QuoteForm from '@/components/QuoteForm';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <BeforeAfter />
      <Certifications />
      <Reviews />
      <LocationMap />
      <QuoteForm />
    </main>
  );
}
