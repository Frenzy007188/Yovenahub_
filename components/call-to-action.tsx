"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function CallToAction() {
  const ref = useRef(null)
  const isInView = useInView(ref)

  return (
    <section id="cta" ref={ref} className="py-12 md:py-20 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div
          className={`text-center transition-all duration-1000 ${
            isInView ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <h2 className="text-3xl md:text-6xl font-bold mb-4 md:mb-6">Taste the Difference of Quality</h2>
          <p className="text-base md:text-xl text-muted-foreground mb-6 md:mb-8 leading-relaxed">
            Experience premium yogurt from Yovena hub - crafted with natural ingredients, passion, and a commitment to excellence. Join thousands of satisfied customers enjoying pure, delicious nutrition every day.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-6 justify-center mb-8 md:mb-16">
            <button className="px-6 md:px-8 py-2.5 md:py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all transform hover:scale-105 text-sm md:text-base">
              Order Now
            </button>
            <a
              href="https://wa.me/2347014591929"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 md:px-8 py-2.5 md:py-4 bg-card border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all transform hover:scale-105 text-sm md:text-base text-center"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>

        {/* Feature boxes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
          <div className="p-4 md:p-6 bg-card/50 rounded-xl border border-border hover:border-primary transition-all transform hover:scale-105">
            <div className="text-3xl md:text-4xl mb-3">🥗</div>
            <h3 className="text-base md:text-lg font-bold mb-2">Natural Ingredients</h3>
            <p className="text-xs md:text-sm text-muted-foreground">
              100% natural, no artificial additives or preservatives
            </p>
          </div>
          <div className="p-4 md:p-6 bg-card/50 rounded-xl border border-border hover:border-primary transition-all transform hover:scale-105">
            <div className="text-3xl md:text-4xl mb-3">✨</div>
            <h3 className="text-base md:text-lg font-bold mb-2">Premium Quality</h3>
            <p className="text-xs md:text-sm text-muted-foreground">
              Certified production with rigorous quality controls
            </p>
          </div>
          <div className="p-4 md:p-6 bg-card/50 rounded-xl border border-border hover:border-primary transition-all transform hover:scale-105">
            <div className="text-3xl md:text-4xl mb-3">💚</div>
            <h3 className="text-base md:text-lg font-bold mb-2">Health & Wellness</h3>
            <p className="text-xs md:text-sm text-muted-foreground">
              Rich probiotics and essential nutrients for your health
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
