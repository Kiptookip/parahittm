import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building2, Home, Sofa, HardHat, Carrot as Carpet, Bed, Bug, Briefcase, Sparkles } from "lucide-react"
import Image from "next/image"

const services = [
  {
    icon: Building2,
    title: "Office Cleaning",
    description: "Professional office cleaning services to maintain a productive work environment.",
    image: "/images/office-cleaning-professional.png",
  },
  {
    icon: Home,
    title: "House Cleaning",
    description: "Comprehensive residential cleaning services for your home comfort.",
    image: "/images/office-cleaning-floor.png",
  },
  {
    icon: Sofa,
    title: "Sofa Set Cleaning",
    description: "Deep cleaning and sanitization of upholstered furniture and sofas.",
    image: "/images/sofa-cleaning.png",
  },
  {
    icon: HardHat,
    title: "Post-Construction Cleaning",
    description: "Thorough cleanup after construction or renovation projects.",
    image: "/images/cleaning-spray.png",
  },
  {
    icon: Carpet,
    title: "Carpet Cleaning",
    description: "Professional carpet cleaning using advanced techniques and equipment.",
    image: "/images/carpet-cleaning.png",
  },
  {
    icon: Bed,
    title: "Mattress Cleaning",
    description: "Deep sanitization and cleaning of mattresses for better sleep hygiene.",
    image: "/images/mattress-cleaning.png",
  },
  {
    icon: Bug,
    title: "Fumigation Services",
    description: "Safe and effective pest control and fumigation solutions.",
    image: "/images/cleaning-spray.png",
  },
  {
    icon: Briefcase,
    title: "Janitorial Services",
    description: "Regular janitorial services for commercial and office spaces.",
    image: "/images/office-cleaning-professional.png",
  },
  {
    icon: Sparkles,
    title: "Window Cleaning",
    description: "Crystal clear window cleaning for residential and commercial properties.",
    image: "/images/cleaning-spray.png",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">Our Comprehensive Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            We specialize in a wide range of cleaning services, ensuring every space receives the attention it deserves.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 border-0 bg-card overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="p-2 bg-secondary/90 rounded-full backdrop-blur-sm">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>

                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl text-card-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center text-primary mb-8">Featured Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="relative group cursor-pointer">
              <div className="relative h-64 rounded-lg overflow-hidden">
                <Image
                  src="/images/office-cleaning-floor.png"
                  alt="Professional Floor Cleaning"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h4 className="text-lg font-semibold">Floor Cleaning</h4>
                  <p className="text-sm opacity-90">Professional floor maintenance</p>
                </div>
              </div>
            </div>

            <div className="relative group cursor-pointer">
              <div className="relative h-64 rounded-lg overflow-hidden">
                <Image
                  src="/images/mattress-cleaning.png"
                  alt="Professional Mattress Cleaning"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h4 className="text-lg font-semibold">Mattress Cleaning</h4>
                  <p className="text-sm opacity-90">Deep sanitization service</p>
                </div>
              </div>
            </div>

            <div className="relative group cursor-pointer">
              <div className="relative h-64 rounded-lg overflow-hidden">
                <Image
                  src="/images/carpet-cleaning.png"
                  alt="Deep Carpet Cleaning"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h4 className="text-lg font-semibold">Deep Carpet Cleaning</h4>
                  <p className="text-sm opacity-90">Advanced extraction methods</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Request Custom Quote
          </Button>
        </div>
      </div>
    </section>
  )
}
