"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function FarmStory() {
  const ref = useRef(null)
  const isInView = useInView(ref)

  const milestones = [
    { year: "2010", event: "Founded Yovena Hub with vision for quality" },
    { year: "2015", event: "Launched Yo and More yogurt line" },
    { year: "2018", event: "Achieved ISO 9001 certification" },
    { year: "2021", event: "Expanded to 8 yogurt varieties" },
    { year: "2023", event: "Reached 10,000+ satisfied customers" },
    { year: "2024", event: "Introduced sustainable packaging" },
  ]

  return (
    <section id="story" ref={ref} className="py-20 bg-card/30 relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-primary text-lg font-semibold mb-4">Our Journey</p>
          <h2 className="text-4xl md:text-5xl font-bold">From Farm to Table</h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Discover the story behind Yovena Hub and our commitment to excellence
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - Timeline */}
          <div
            className={`transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="space-y-6">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex gap-6 transition-all duration-500 transform hover:translate-x-2 ${
                    isInView ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    transitionDelay: `${index * 100}ms`,
                  }}
                >
                  {/* Timeline dot */}
                  <div className="flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-background" />
                    </div>
                    {index < milestones.length - 1 && <div className="w-1 h-16 bg-primary/30 mt-4" />}
                  </div>

                  {/* Content */}
                  <div className="pt-1">
                    <p className="text-sm font-bold text-primary">{milestone.year}</p>
                    <p className="text-muted-foreground">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Content */}
          <div
            className={`transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  At Yovena Hub, we believe that quality food is a foundation for healthy living. Through Yo and More,
                  we bring you yogurts crafted with passion, made from the finest ingredients, and produced with the
                  highest standards of food safety and hygiene.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-3">Our Values</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    <span>Quality without compromise</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    <span>Natural ingredients always</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    <span>Customer satisfaction first</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    <span>Sustainable practices</span>
                  </li>
                </ul>
              </div>

              <button className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all transform hover:scale-105">
                Learn More About Us →
              </button>
            </div>
          </div>
        </div>

        {/* Company info cards */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 bg-background rounded-xl border border-border text-center hover:border-primary transition-all">
            <p className="text-4xl mb-3">📍</p>
            <h3 className="font-bold mb-2">Location</h3>
            <p className="text-sm text-muted-foreground">17, Adaramodu Street, Enterprise District</p>
          </div>

          <div className="p-8 bg-background rounded-xl border border-border text-center hover:border-primary transition-all">
            <p className="text-4xl mb-3">📞</p>
            <h3 className="font-bold mb-2">Contact</h3>
            <p className="text-sm text-muted-foreground">07014591929 | yovenahub@gmail.com</p>
          </div>

          <div className="p-8 bg-background rounded-xl border border-border text-center hover:border-primary transition-all">
            <p className="text-4xl mb-3">🏢</p>
            <h3 className="font-bold mb-2">Company</h3>
            <p className="text-sm text-muted-foreground">Yo And More Enterprises</p>
          </div>
        </div>
      </div>
    </section>
  )
}
