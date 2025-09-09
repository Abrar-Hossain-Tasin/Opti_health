import { Card, CardContent } from "@/components/ui/card"
import { Target, Heart, Award, Users } from "lucide-react"

export function AboutSection() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To provide exceptional eye care services using cutting-edge technology and compassionate care to preserve and enhance our patients' vision.",
    },
    {
      icon: Heart,
      title: "Our Vision",
      description:
        "To be the leading eye care center, setting new standards in ophthalmology through innovation, excellence, and patient-centered care.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "We maintain the highest standards of medical care, continuously updating our knowledge and techniques to provide the best outcomes.",
    },
    {
      icon: Users,
      title: "Patient Care",
      description:
        "Every patient receives personalized attention and care tailored to their unique needs and circumstances.",
    },
  ]

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            About <span className="text-primary">OptiHealth</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            With over 15 years of experience, we are committed to providing world-class eye care services with a
            personal touch
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img src="/modern-eye-care-hospital-facility-with-advanced-eq.jpg" alt="OptiHealth facility" className="rounded-lg shadow-lg w-full" />
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground">Leading Eye Care Innovation</h3>
            <p className="text-muted-foreground text-lg">
              OptiHealth has been at the forefront of eye care innovation, combining traditional expertise with
              cutting-edge technology. Our state-of-the-art facility is equipped with the latest diagnostic and
              treatment equipment, ensuring our patients receive the most advanced care available.
            </p>
            <p className="text-muted-foreground text-lg">
              We believe in a holistic approach to eye health, focusing not just on treating conditions but also on
              prevention and education. Our team of specialists works together to provide comprehensive care for
              patients of all ages.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card
              key={index}
              className="text-center group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/80 backdrop-blur-sm border-border/50"
            >
              <CardContent className="p-6">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
