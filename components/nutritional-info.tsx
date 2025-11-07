"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function NutritionalInfo() {
  const ref = useRef(null)
  const isInView = useInView(ref)

  const nutritionFacts = [
    {
      label: "Protein",
      value: "12g",
      percentage: "24%",
      description: "Builds and repairs muscles",
    },
    {
      label: "Calcium",
      value: "380mg",
      percentage: "29%",
      description: "Strengthens bones and teeth",
    },
    {
      label: "Probiotics",
      value: "1B+",
      percentage: "CFU",
      description: "Supports digestive health",
    },
    {
      label: "Vitamin D",
      value: "45IU",
      percentage: "11%",
      description: "Enhances calcium absorption",
    },
  ]

  return (
    <section id="nutrition" ref={ref} className="py-12 md:py-20 bg-background relative overflow-hidden px-4 md:px-0">
      {/* Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left - Image */}
          <div
            className={`transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
              <img
                src="/images/design-mode/nutritional-information-yogurt-facts.jpg"
                alt="Nutritional Information"
                className="w-full rounded-2xl border-2 border-primary/30"
              />
            </div>
          </div>

          {/* Right - Content */}
          <div
            className={`transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="mb-8">
              <p className="text-primary text-base md:text-lg font-semibold mb-4">Nutritional Excellence</p>
              <h2 className="text-2xl md:text-5xl font-bold mb-6">Complete Nutrition Facts</h2>
              <p className="text-muted-foreground text-sm md:text-lg leading-relaxed">
                Every serving of Yovena Hub yogurt is packed with essential nutrients your body needs for optimal health and wellness.
              </p>
            </div>

            {/* Nutrition grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
              {nutritionFacts.map((fact, index) => (
                <div
                  key={index}
                  className={`p-4 md:p-6 bg-card rounded-lg border border-border hover:border-primary transition-all duration-500 ${
                    isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                  }`}
                  style={{
                    transitionDelay: `${index * 100}ms`,
                  }}
                >
                  <p className="text-xs md:text-sm text-muted-foreground mb-2 break-words">{fact.label}</p>
                  <p className="text-2xl md:text-3xl font-bold text-primary mb-1 break-words">{fact.value}</p>
                  <p className="text-xs text-muted-foreground mb-3 break-words">{fact.percentage} Daily Value</p>
                  <p className="text-xs leading-relaxed text-muted-foreground break-words">{fact.description}</p>
                </div>
              ))}
            </div>

            {/* Allergens */}
            <div className="p-4 md:p-6 bg-primary/5 rounded-lg border border-primary/20">
              <h3 className="font-bold mb-3 text-sm md:text-base">Allergen Information</h3>
              <p className="text-xs md:text-sm text-muted-foreground mb-3 break-words">Contains: Milk</p>
              <p className="text-xs leading-relaxed text-muted-foreground break-words">
                May contain traces of: Tree nuts, peanuts, sesame. Produced in a facility that processes these
                allergens.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
