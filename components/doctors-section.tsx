import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Calendar } from "lucide-react"

export function DoctorsSection() {
  const doctors = [
    {
  name: "Dr. Ayesha Rahman",
  specialty: "Retinal Specialist",
  experience: "15+ years",
  image: "/30.jpg",
  rating: 4.9,
  description: "Specialized in retinal disorders, macular degeneration, and diabetic retinopathy treatment.",
},
{
  name: "Dr. Tanvir Hossain",
  specialty: "Cataract Surgeon",
  experience: "12+ years",
  image: "/image.png",
  rating: 4.8,
  description: "Expert in advanced cataract surgery techniques and premium intraocular lens implantation.",
},
{
  name: "Dr. Nusrat Jahan",
  specialty: "Pediatric Ophthalmologist",
  experience: "10+ years",
  image: "/22.png",
  rating: 4.9,
  description: "Dedicated to children's eye health, specializing in pediatric eye conditions and vision therapy.",
},

  ]

  return (
    <section id="doctors" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Meet Our <span className="text-primary">Specialists</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Our team of experienced ophthalmologists dedicated to preserving and improving your vision
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card/80 backdrop-blur-sm border-border/50"
            >
              <CardHeader className="text-center pb-4">
                <div className="relative mx-auto mb-4">
                  <img
                    src={doctor.image || "/placeholder.svg"}
                    alt={doctor.name}
                    className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-primary/20 group-hover:border-primary/40 transition-colors"
                  />
                </div>
                <CardTitle className="text-xl font-semibold">{doctor.name}</CardTitle>
                <CardDescription className="text-primary font-medium">{doctor.specialty}</CardDescription>
                <div className="flex items-center justify-center space-x-1 mt-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{doctor.rating}</span>
                  <span className="text-sm text-muted-foreground">• {doctor.experience}</span>
                </div>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-muted-foreground text-sm">{doctor.description}</p>
                <Button className="w-full bg-accent hover:bg-accent/90">
                  <Calendar className="mr-2 h-4 w-4" />
                  Book Appointment
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
