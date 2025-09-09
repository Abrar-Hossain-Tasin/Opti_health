import { Eye, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-accent rounded-full p-2">
                <Eye className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold">OptiHealth</span>
            </div>
            <p className="text-primary-foreground/80 mb-4 max-w-md">
              Leading eye care center providing comprehensive ophthalmology services with cutting-edge technology and
              compassionate care.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-primary-foreground/80 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-primary-foreground/80 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-primary-foreground/80 hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#analyze" className="text-primary-foreground/80 hover:text-white transition-colors">
                  Analyze Eye
                </a>
              </li>
              <li>
                <a href="#doctors" className="text-primary-foreground/80 hover:text-white transition-colors">
                  Doctors
                </a>
              </li>
              <li>
                <a href="#about" className="text-primary-foreground/80 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-primary-foreground/80 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-primary-foreground/80">Eye Exams</span>
              </li>
              <li>
                <span className="text-primary-foreground/80">Cataract Surgery</span>
              </li>
              <li>
                <span className="text-primary-foreground/80">Retina Care</span>
              </li>
              <li>
                <span className="text-primary-foreground/80">Glaucoma Treatment</span>
              </li>
              <li>
                <span className="text-primary-foreground/80">Pediatric Care</span>
              </li>
              <li>
                <span className="text-primary-foreground/80">Emergency Care</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/80">
            © 2025 OptiHealth. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  )
}
