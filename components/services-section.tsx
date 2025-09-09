import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, Zap, Stethoscope, Microscope, Heart, Shield } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Eye,
      title: "Comprehensive Eye Exam",
      description: "Complete eye health assessment with advanced diagnostic equipment",
    },
    {
      icon: Zap,
      title: "Retina Care",
      description: "Specialized treatment for retinal disorders and macular degeneration",
    },
    {
      icon: Stethoscope,
      title: "Cataract Surgery",
      description: "Advanced microsurgical techniques for cataract removal",
    },
    {
      icon: Microscope,
      title: "Glaucoma Treatment",
      description: "Early detection and management of glaucoma to preserve vision",
    },
    {
      icon: Heart,
      title: "Pediatric Eye Care",
      description: "Specialized eye care services for children and adolescents",
    },
    {
      icon: Shield,
      title: "Emergency Eye Care",
      description: "24/7 emergency services for urgent eye conditions",
    },
  ]

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Comprehensive eye care services using the latest technology and techniques
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/80 backdrop-blur-sm border-border/50"
            >
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-muted-foreground">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
