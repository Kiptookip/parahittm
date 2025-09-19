import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-primary shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <a href="/" className="flex items-center space-x-2">
          <img src="/images/parahit-logo.png" alt="Parahit TM Limited" width={50} height={50} className="h-10 w-auto" />
          <div className="flex flex-col">
            <span className="text-lg font-bold text-white">Parahit TM</span>
            <span className="text-xs text-white/80">Professional Cleaning</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center space-x-6">
          <a href="#services" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
            Services
          </a>
          <a href="#about" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
            About
          </a>
          <a href="#contact" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
            Contact
          </a>
        </nav>

        <Button className="bg-secondary hover:bg-secondary/90 text-primary">Get Quote</Button>
      </div>
    </header>
  )
}
