"use client"

import { useEffect, useState } from "react"
import { Eye, Users, Award, Clock } from "lucide-react"

export function StatisticsSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("statistics")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const stats = [
    {
      icon: Eye,
      number: "50,000+",
      label: "Eyes Analyzed",
      description: "Successful Deep Learning – Powered eye examinations",
    },
    {
      icon: Users,
      number: "25,000+",
      label: "Happy Patients",
      description: "Satisfied customers worldwide",
    },
    {
      icon: Award,
      number: "98%",
      label: "Accuracy Rate",
      description: "Diagnosis precision",
    },
    {
      icon: Clock,
      number: "24/7",
      label: "Available",
      description: "Round-the-clock eye care support",
    },
  ]

  return (
    <section id="statistics" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4 text-balance px-2 sm:px-0">
            Trusted by Thousands Worldwide
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty px-4 sm:px-0">
            Our advanced technology and expert care have helped thousands of patients maintain healthy vision
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 px-2 sm:px-0">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center p-4 sm:p-6 md:p-8 bg-white/80 backdrop-blur-sm rounded-2xl border border-border/50 shadow-lg hover:shadow-xl transition-all duration-500 ${
                isVisible ? "animate-in slide-in-from-bottom-4" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-primary/10 rounded-full w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <stat.icon className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-primary" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">{stat.number}</h3>
              <h4 className="text-base sm:text-lg font-semibold text-foreground mb-1 sm:mb-2">{stat.label}</h4>
              <p className="text-xs sm:text-sm text-muted-foreground px-1">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
