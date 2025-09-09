"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
   {
  name: "Farzana Akter",
  role: "Marketing Executive",
  image: "/images (1).jpeg",
  rating: 5,
  text: "OptiHealth's Deep Learning analysis detected early signs of glaucoma that I wasn't even aware of. The accuracy and speed of their diagnosis saved my vision. Highly recommended!",
},
{
  name: "Aslam Ahmed",
  role: "Musician",
  image: "/p1.jpg",
  rating: 5,
  text: "As a fellow eye care professional, I'm impressed by OptiHealth's technology. Their system complements traditional examinations perfectly and provides valuable insights.",
},
{
  name: "Nusrat Jahan",
  role: "Teacher",
  image: "/im.jpeg",
  rating: 5,
  text: "The convenience of getting my eyes analyzed from home was incredible. The detailed report and follow-up care exceeded my expectations. Thank you, OptiHealth!",
},
{
  name: "Mehedi Hasan",
  role: "Software Engineer",
  image: "/ist.jpg",
  rating: 5,
  text: "Working long hours on screens, I was worried about my eye health. OptiHealth's comprehensive analysis gave me peace of mind and practical advice for better eye care.",
},

  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4 text-balance px-2 sm:px-0">
            What Our Patients Say
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty px-4 sm:px-0">
            Real stories from real people who trust OptiHealth with their vision care
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto px-2 sm:px-0">
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 backdrop-blur-sm border border-border/50">
            <Quote className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-primary/30 mb-4 sm:mb-6" />

            <div className="text-center">
              <p className="text-base sm:text-lg md:text-xl text-foreground mb-6 sm:mb-8 leading-relaxed text-pretty px-2 sm:px-0">
                "{testimonials[currentTestimonial].text}"
              </p>

              <div className="flex items-center justify-center mb-3 sm:mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4">
                <img
                  src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                  alt={testimonials[currentTestimonial].name}
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-primary/20"
                />
                <div className="text-center sm:text-left">
                  <h4 className="font-semibold text-foreground text-sm sm:text-base">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-muted-foreground text-xs sm:text-sm">{testimonials[currentTestimonial].role}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center space-x-3 sm:space-x-4 mt-6 sm:mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="rounded-full bg-white/80 backdrop-blur-sm hover:bg-white h-10 w-10 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="rounded-full bg-white/80 backdrop-blur-sm hover:bg-white h-10 w-10 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          </div>

      <div className="flex justify-center space-x-2 mt-4 sm:mt-6">
  {testimonials.map((_, index) => (
    <button
      key={index}
      onClick={() => setCurrentTestimonial(index)}
      aria-label={`Go to testimonial ${index + 1}`}
      className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-200 ${
        index === currentTestimonial
          ? "bg-primary scale-110"
          : "bg-primary/30 hover:bg-primary/50"
      }`}
    />
  ))}
</div>

        </div>
      </div>
    </section>
  )
}
