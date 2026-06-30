import { SEOHead } from '@/components/ui/SEOHead'
import { HeroSection } from '@/components/home/HeroSection'
import { FeaturedCollections } from '@/components/home/FeaturedCollections'
import { NewArrivals } from '@/components/home/NewArrivals'
import { BestSellers } from '@/components/home/BestSellers'
import { BenefitsSection } from '@/components/home/BenefitsSection'
import { AllProducts } from '@/components/home/AllProducts'
import { AboutBrand } from '@/components/home/AboutBrand'
import { Statistics } from '@/components/home/Statistics'
import { ReviewsSection } from '@/components/home/ReviewsSection'
import { GallerySection } from '@/components/home/GallerySection'
import { TelegramCTA } from '@/components/home/TelegramCTA'

export function HomePage() {
  return (
    <>
      <SEOHead />
      <HeroSection />
      <FeaturedCollections />
      <NewArrivals />
      <BestSellers />
      <BenefitsSection />
      <AllProducts />
      <AboutBrand />
      <Statistics />
      <ReviewsSection />
      <GallerySection />
      <TelegramCTA />
    </>
  )
}
