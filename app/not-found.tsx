"use client"

import { Button } from "@/components/ui/button"
import { Eye, Home, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto text-center">
        {/* Eye Care Themed 404 Image */}
        <div className="relative mb-8">
          <img
            src="/eye-care-404-illustration.jpg"
            alt="Eye care 404 illustration"
            className="w-64 h-64 sm:w-80 sm:h-80 mx-auto object-contain"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-full p-6 shadow-lg">
              <Eye className="h-16 w-16 text-primary" />
            </div>
          </div>
        </div>

        {/* Error Content */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 sm:p-12 border border-border/50 shadow-xl">
          <h1 className="text-6xl sm:text-8xl font-bold text-primary mb-4">404</h1>

          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 text-balance">Page Not Found</h2>

          <p className="text-lg text-muted-foreground mb-8 text-pretty max-w-lg mx-auto">
            We can't seem to find the page you're looking for. It might have been moved, deleted, or you entered the
            wrong URL.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Link href="/">
              <Button size="lg" className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
                <Home className="mr-2 h-5 w-5" />
                Go Home
              </Button>
            </Link>

            <Button variant="outline" size="lg" onClick={() => window.history.back()} className="w-full sm:w-auto">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Go Back
            </Button>
          </div>

          {/* Quick Links */}
          <div className="border-t border-border/50 pt-6">
            <p className="text-sm text-muted-foreground mb-4">Or try one of these popular pages:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              <Link href="/#services">
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                  Our Services
                </Button>
              </Link>
              <Link href="/#analyze">
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                  Eye Analysis
                </Button>
              </Link>
              <Link href="/#doctors">
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                  Our Doctors
                </Button>
              </Link>
              <Link href="/#contact">
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Additional Help */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Need help? Contact our support team at{" "}
            <a href="mailto:support@optihealth.com" className="text-primary hover:underline">
              support@optihealth.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
