"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref)

  return (
    <section id="about" ref={ref} className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div
            className={`transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/20 rounded-2xl" />
              <div className="relative bg-card rounded-2xl p-8 overflow-hidden">
                <div className="h-96 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg flex items-center justify-center">
                  <img
                    src="/images/design-mode/logo1-removebg-preview.png"
                    alt="About Yovena Hub"
                    className="w-64 h-64 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div>
              <p className="text-primary text-lg font-semibold mb-4">About Us</p>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Pioneering Enterprise Innovation Since 2008
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Yo And More Enterprises, operating under the trademark Yovena Hub, has been at the forefront of enterprise
              solutions for over 15 years. We're committed to delivering exceptional value through innovative
              technologies and dedicated customer service.
            </p>

            <div className="space-y-6">
              <div className="p-6 bg-card rounded-lg border border-border hover:border-primary transition-colors">
                <h3 className="text-xl font-bold mb-2">Our Mission</h3>
                <p className="text-muted-foreground">
                  To empower businesses with cutting-edge solutions that drive growth, efficiency, and sustainable
                  success in the digital era.
                </p>
              </div>

              <div className="p-6 bg-card rounded-lg border border-border hover:border-primary transition-colors">
                <h3 className="text-xl font-bold mb-2">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the globally recognized leader in enterprise innovation, trusted by organizations worldwide for
                  transformative solutions.
                </p>
              </div>

              <div className="p-6 bg-card rounded-lg border border-border hover:border-primary transition-colors">
                <h3 className="text-xl font-bold mb-2">Our Values</h3>
                <p className="text-muted-foreground">
                  Excellence, Innovation, Integrity, Customer-Focus, and Sustainability guide every decision and action
                  we take.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-primary/10 rounded-lg">
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Happy Clients</p>
              </div>
              <div className="p-4 bg-primary/10 rounded-lg">
                <p className="text-3xl font-bold text-primary">1000+</p>
                <p className="text-sm text-muted-foreground">Projects Delivered</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
