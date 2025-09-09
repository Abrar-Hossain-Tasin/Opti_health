import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { FeaturesSection } from "@/components/features-section"
import { StatisticsSection } from "@/components/statistics-section"
import { AnalyzeEyeSection } from "@/components/analyze-eye-section"
import { DoctorsSection } from "@/components/doctors-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { AboutSection } from "@/components/about-section"
import { CTASection } from "@/components/cta-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <FeaturesSection />
      <StatisticsSection />
      <AnalyzeEyeSection />
      <DoctorsSection />
      <TestimonialsSection />
      <AboutSection />
      <CTASection />
      <ContactSection />
      <Footer />
      <ScrollToTop />
    </main>
  )
}
