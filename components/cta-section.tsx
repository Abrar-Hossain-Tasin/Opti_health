"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Eye } from "lucide-react"

export function CTASection() {
  const handleAnalyzeEyes = () => {
    const element = document.getElementById("analyze")
    element?.scrollIntoView({ behavior: "smooth" })
  }

  const handleBookAppointment = () => {
    window.location.href = "/book-appointment"
  }

  return (
    <section className="py-20 bg-gradient-to-r from-primary to-accent relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/medical-pattern.png')] opacity-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <div className="bg-white/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-8 backdrop-blur-sm">
            <Eye className="h-10 w-10 text-white" />
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 text-balance">Ready to Protect Your Vision?</h2>

          <p className="text-xl text-white/90 mb-10 max-w-3xl mx-auto text-pretty">
            Join thousands of satisfied patients who trust OptiHealth for their eye care needs. Get started with our
            Deep Learning – Powered eye analysis today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={handleAnalyzeEyes}
              size="lg"
              className="bg-white text-primary hover:bg-white/90 shadow-xl hover:shadow-2xl transition-all duration-300 text-lg px-8 py-4"
            >
              Analyze Your Eyes Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              onClick={handleBookAppointment}
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm text-lg px-8 py-4 bg-transparent"
            >
              Book Consultation
            </Button>
          </div>

          <p className="text-white/70 mt-6 text-sm">
            ✓ Free initial analysis ✓ HIPAA compliant ✓ Expert reviewed results
          </p>
        </div>
      </div>
    </section>
  )
}
