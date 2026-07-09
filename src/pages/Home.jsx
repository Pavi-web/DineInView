import HeroSection from '../components/sections/HeroSection'
import SignatureDishesSection from '../components/sections/SignatureDishesSection'
import ChefSignatureSection from '../components/sections/ChefSignatureSection'
import FeaturedMenuSection from '../components/sections/FeaturedMenuSection'
import FineDiningExperienceSection from '../components/sections/FineDiningExperienceSection'
import DiningGallerySection from '../components/sections/DiningGallerySection'
import EventsSection from '../components/sections/EventsSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import ReservationSection from '../components/sections/ReservationSection'
import NewsletterSection from '../components/sections/NewsletterSection'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <SignatureDishesSection />
      <ChefSignatureSection />
      <FeaturedMenuSection />
      <FineDiningExperienceSection />
      <DiningGallerySection />
      <EventsSection />
      <TestimonialsSection />
      <ReservationSection />
      <NewsletterSection />
    </main>
  )
}
