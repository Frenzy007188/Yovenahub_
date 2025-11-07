"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function YoAndMore() {
  const ref = useRef(null)
  const isInView = useInView(ref)

  return (
    <section id="yo-and-more" ref={ref} className="py-20 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div
            className={`transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <p className="text-primary text-lg font-semibold mb-4">🥛 Our Premium Brand</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Yo and More</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              <span className="text-primary font-semibold">Yo and More</span> is Yovena Hub's premium yogurt and dairy
              products division, dedicated to bringing you the finest hand-crafted parfait yogurts.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Every spoonful is a testament to our commitment to quality, innovation, and customer satisfaction. Made
              from the finest natural ingredients sourced from certified organic farms, blended with authentic
              international flavors.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">100% Natural Ingredients</h3>
                  <p className="text-muted-foreground">No artificial colors, flavors, or preservatives added</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Authentic Flavors</h3>
                  <p className="text-muted-foreground">Carefully crafted taste profiles for every preference</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Probiotic Rich</h3>
                  <p className="text-muted-foreground">Billions of beneficial cultures for gut health</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Certified Quality</h3>
                  <p className="text-muted-foreground">ISO 9001 and HACCP certified production</p>
                </div>
              </div>
            </div>

            <button className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all transform hover:scale-105">
              Explore Yo and More →
            </button>
          </div>

          {/* Right image */}
          <div
            className={`transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
              <img
                src="/images/design-mode/yo-and-more-yogurt-products.jpg"
                alt="Yo and More Premium Yogurt"
                className="w-full rounded-2xl border-2 border-primary/30 group-hover:border-primary/50 transition-all object-cover relative z-10"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
