import { Button } from "@/components/ui/button"
import { Sparkles, Shield, Clock } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/cleaning-spray.png"
          alt="Professional cleaning service in action"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/70 via-background/60 to-primary/10 backdrop-blur-[1px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="flex items-center space-x-2 bg-secondary/20 px-4 py-2 rounded-full backdrop-blur-sm border border-secondary/30">
              <Sparkles className="h-5 w-5 text-secondary" />
              <span className="text-sm font-medium text-secondary">Professional Cleaning Services</span>
            </div>
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold text-balance mb-6">
            <span className="text-primary">Sparkling Clean</span> Environments for Your{" "}
            <span className="text-secondary">Peace of Mind</span>
          </h1>

          <p className="text-xl text-foreground/90 text-balance mb-8 max-w-2xl mx-auto leading-relaxed font-medium">
            At Parahit TM, we deliver consistently clean and hygienic spaces tailored to your needs, ensuring minimal
            disruption to your daily operations while supporting health and wellbeing.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 shadow-lg">
              Get Free Quote
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 bg-background/80 backdrop-blur-sm border-2 hover:bg-background/90"
            >
              View Services
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="flex items-center justify-center space-x-2 text-sm backdrop-blur-sm bg-background/30 rounded-lg p-4 border border-background/40">
              <Shield className="h-5 w-5 text-secondary" />
              <span className="font-medium">Fully Insured & Bonded</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-sm backdrop-blur-sm bg-background/30 rounded-lg p-4 border border-background/40">
              <Clock className="h-5 w-5 text-secondary" />
              <span className="font-medium">Flexible Scheduling</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-sm backdrop-blur-sm bg-background/30 rounded-lg p-4 border border-background/40">
              <Sparkles className="h-5 w-5 text-secondary" />
              <span className="font-medium">Quality Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
