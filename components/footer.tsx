import Image from "next/image"
import Link from "next/link"
import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Image
                src="/images/parahit-logo.png"
                alt="Parahit TM Limited"
                width={40}
                height={40}
                className="h-10 w-auto brightness-0 invert"
              />
              <div className="flex flex-col">
                <span className="text-lg font-bold">Parahit TM Limited</span>
                <span className="text-sm opacity-80">Professional Cleaning Services</span>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed max-w-md">
              Delivering consistently clean and hygienic spaces tailored to your needs. Professional, reliable, and
              affordable cleaning services you can trust.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link href="#" className="hover:opacity-100 transition-opacity">
                  Office Cleaning
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition-opacity">
                  House Cleaning
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition-opacity">
                  Carpet Cleaning
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition-opacity">
                  Post-Construction
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition-opacity">
                  Fumigation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm opacity-80">
              <li>0720870218</li>
              <li>sales@parahittm.co.ke</li>
              <li>Mon-Fri: 8AM-6PM</li>
              <li>Sat: 9AM-4PM</li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/20" />

        <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-80">
          <p>&copy; 2024 Parahit TM Limited. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="#" className="hover:opacity-100 transition-opacity">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:opacity-100 transition-opacity">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
