import { Shield, Zap, Users, Award, Clock, Heart } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: "HIPAA Compliant",
      description: "Your medical data is protected with enterprise-grade security and privacy standards",
    },
    {
      icon: Zap,
      title: "Instant Results",
      description: "Get comprehensive eye analysis results in under 60 seconds with our AI technology",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Board-certified ophthalmologists review and validate all AI-generated reports",
    },
    {
      icon: Award,
      title: "FDA Approved",
      description: "Our diagnostic tools meet the highest medical standards and regulatory requirements",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer support and emergency consultation services available",
    },
    {
      icon: Heart,
      title: "Personalized Care",
      description: "Tailored treatment recommendations based on your unique eye health profile",
    },
  ]

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-accent/5 to-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Why Choose OptiHealth?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Experience the future of eye care with our cutting-edge technology and compassionate service
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-white/80 backdrop-blur-sm rounded-2xl border border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-primary/10 rounded-2xl w-16 h-16 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
