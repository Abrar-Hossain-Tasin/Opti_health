"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Award, Users } from "lucide-react"

export function HeroSection() {
  const handleAnalyzeEyes = () => {
    const element = document.getElementById("analyze")
    element?.scrollIntoView({ behavior: "smooth" })
  }

  const handleBookAppointment = () => {
    window.location.href = "/book-appointment"
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/modern-eye-care-hospital-interior-with-medical-pro.jpg"
          alt="Eye care professionals"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-8 sm:py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 text-balance leading-tight">
            We Care For Your <span className="text-accent">Vision</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-6 sm:mb-8 text-pretty px-2 sm:px-0">
            Advanced eye care with cutting-edge AI technology for precise diagnosis and personalized treatment
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 sm:mb-12 px-4 sm:px-0">
            <Button
              onClick={handleAnalyzeEyes}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white w-full sm:w-auto text-base sm:text-lg py-3 sm:py-4 px-6 sm:px-8"
            >
              Analyze Your Eyes <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
            <Button
              onClick={handleBookAppointment}
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent w-full sm:w-auto text-base sm:text-lg py-3 sm:py-4 px-6 sm:px-8"
            >
              Book Consultation
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-12 md:mt-16 px-2 sm:px-0">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 sm:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-accent mx-auto mb-3 sm:mb-4" />
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-2">15+ Years</h3>
              <p className="text-sm sm:text-base text-white/80">Experience in Eye Care</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 sm:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <Award className="h-6 w-6 sm:h-8 sm:w-8 text-accent mx-auto mb-3 sm:mb-4" />
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-2">50,000+</h3>
              <p className="text-sm sm:text-base text-white/80">Successful Treatments</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 sm:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 sm:col-span-2 md:col-span-1">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-accent mx-auto mb-3 sm:mb-4" />
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-2">Expert Team</h3>
              <p className="text-sm sm:text-base text-white/80">Certified Specialists</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
