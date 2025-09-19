import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Users, Calendar, DollarSign } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6">Why Choose Parahit TM?</h2>
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
              At <strong className="text-primary">Parahit TM</strong>, we understand that a sparkling, clean environment
              not only creates a lasting impression but also supports the health and wellbeing of your employees. Our
              goal is to deliver a consistently clean and hygienic working or living space, tailored to your needs while
              ensuring minimal disruption to your daily operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="border-0 bg-card">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-secondary/10 rounded-full">
                    <CheckCircle className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-2">Quality Commitment</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Parahit TM is committed to making{" "}
                      <strong>high-quality cleaning services affordable and accessible</strong>. Our professional team
                      works hand in hand with you to design a customised cleaning plan.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-card">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-secondary/10 rounded-full">
                    <Users className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-2">Trusted Contractors</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      If daily upkeep feels overwhelming, you can count on us as your trusted cleaning contractors. We
                      ensure a pristine environment with minimal impact on your daily activities.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-card">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-secondary/10 rounded-full">
                    <Calendar className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-2">Flexible Scheduling</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      We offer <strong>flexible scheduling options</strong> that align with your requirements and
                      budget, ensuring our services fit seamlessly into your routine.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-card">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-secondary/10 rounded-full">
                    <DollarSign className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-2">Affordable Packages</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Our <strong>affordable pricing packages</strong> are designed to suit every client, making
                      professional cleaning services accessible to all.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
