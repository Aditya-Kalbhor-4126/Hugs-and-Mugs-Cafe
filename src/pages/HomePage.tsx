import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import FeaturedMenu from '../components/FeaturedMenu';
import MenuPreviewBand from '../components/MenuPreviewBand';
import GallerySection from '../components/GallerySection';
import TestimonialsSection from '../components/TestimonialsSection';
import VisitSection from '../components/VisitSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <FeaturedMenu />
      <MenuPreviewBand />
      <GallerySection />
      <TestimonialsSection />
      <VisitSection />
    </>
  );
}
