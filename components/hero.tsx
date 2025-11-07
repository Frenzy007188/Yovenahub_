"use client"

import { useEffect, useState } from "react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="home" className="min-h-screen pt-20 md:pt-24 pb-8 md:pb-12 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center min-h-[calc(100vh-120px)]">
          {/* Left content */}
          <div
            className={`space-y-6 md:space-y-8 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="space-y-3 md:space-y-4">
              <p className="text-primary text-sm md:text-lg font-semibold tracking-wide">🥗 Welcome to Yovena Hub</p>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                Premium Food &<span className="block text-primary">Dairy Excellence</span>
              </h1>
            </div>

            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg">
              Experience the finest hand-crafted yogurts and dairy products from Yo and More. Made with natural
              ingredients, passion, and a commitment to quality that you can taste in every spoonful.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-4 md:pt-8">
              <a
                href="#products"
                className="px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/50 text-center text-xs sm:text-sm md:text-base whitespace-nowrap"
              >
                Explore Products
              </a>
              <a
                href="#contact"
                className="px-5 sm:px-6 md:px-6 py-2.5 sm:py-3 md:py-4 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all text-center text-xs sm:text-sm md:text-base whitespace-nowrap"
              >
                Get in Touch
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 md:gap-6 pt-6 md:pt-12">
              <div>
                <p className="text-lg md:text-3xl font-bold text-primary">10K+</p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">Happy Customers</p>
              </div>
              <div>
                <p className="text-lg md:text-3xl font-bold text-primary">8</p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">Flavors</p>
              </div>
              <div>
                <p className="text-lg md:text-3xl font-bold text-primary">100%</p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">Natural</p>
              </div>
            </div>
          </div>

          {/* Right content - Image/Graphic */}
          <div
            className={`relative transition-all duration-1000 hidden md:block ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="relative">
              {/* Animated border */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/20 rounded-2xl" />

              <div className="relative bg-card rounded-2xl p-8 overflow-hidden">
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,primary_25%,primary_50%,transparent_50%,transparent_75%,primary_75%,primary)] bg-[length:20px_20px]" />
                </div>

                {/* Main visual */}
                <div className="relative z-10 flex items-center justify-center h-96">
                  <div className="relative w-64 h-64">
                    {/* Orbiting circles */}
                    <div className="absolute inset-0 rounded-full border border-primary/30 animate-spin-slow" />
                    <div
                      className="absolute inset-8 rounded-full border border-primary/20 animate-spin-slow"
                      style={{ animationDirection: "reverse", animationDuration: "10s" }}
                    />

                    {/* Center image */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <img
                        src="/images/design-mode/logo1-removebg-preview%20%281%29.png"
                        alt="Yovena Hub"
                        className="w-40 h-40 object-contain animate-float"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
