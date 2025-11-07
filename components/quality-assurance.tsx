"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function QualityAssurance() {
  const ref = useRef(null)
  const isInView = useInView(ref)

  const processes = [
    {
      number: "01",
      title: "Source Selection",
      description: "Carefully select premium milk from certified farms with highest hygiene standards",
    },
    {
      number: "02",
      title: "Quality Testing",
      description: "Rigorous laboratory testing for safety, purity, and nutritional content",
    },
    {
      number: "03",
      title: "Production Control",
      description: "State-of-the-art facilities with strict temperature and contamination controls",
    },
    {
      number: "04",
      title: "Final Inspection",
      description: "Final quality check before packaging to ensure perfection in every batch",
    },
    {
      number: "05",
      title: "Cold Chain",
      description: "Maintained throughout transport and storage for optimal freshness",
    },
    {
      number: "06",
      title: "Customer Safety",
      description: "Post-sale tracking system for complete traceability and customer confidence",
    },
  ]

  return (
    <section ref={ref} className="py-20 bg-card/30 relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-primary text-lg font-semibold mb-4">Safety First</p>
          <h2 className="text-4xl md:text-5xl font-bold">Quality Assurance Process</h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Every Yovena hub product goes through rigorous quality checks to ensure your complete satisfaction and safety
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-6" />
        </div>

        {/* Process flow */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {processes.map((process, index) => (
            <div
              key={index}
              className={`relative group transition-all duration-500 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* Number circle */}
              <div className="absolute -top-6 -left-6 w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                {process.number}
              </div>

              {/* Card */}
              <div className="p-8 bg-background rounded-xl border border-border hover:border-primary transition-all ml-6 mt-6 group-hover:shadow-lg group-hover:shadow-primary/20">
                <h3 className="text-xl font-bold mb-3">{process.title}</h3>
                <p className="text-muted-foreground">{process.description}</p>

                {/* Connection line */}
                {index < processes.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-9 w-8 h-1 bg-gradient-to-r from-primary to-transparent" />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="bg-background border border-border rounded-2xl p-12">
          <h3 className="text-2xl font-bold text-center mb-8">Our Certifications & Recognitions</h3>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="p-6 hover:bg-primary/5 rounded-lg transition-all">
              <p className="text-3xl mb-2">✓</p>
              <p className="font-semibold mb-2">ISO 9001:2015</p>
              <p className="text-xs text-muted-foreground">Quality Management</p>
            </div>
            <div className="p-6 hover:bg-primary/5 rounded-lg transition-all">
              <p className="text-3xl mb-2">✓</p>
              <p className="font-semibold mb-2">HACCP Certified</p>
              <p className="text-xs text-muted-foreground">Food Safety System</p>
            </div>
            <div className="p-6 hover:bg-primary/5 rounded-lg transition-all">
              <p className="text-3xl mb-2">✓</p>
              <p className="font-semibold mb-2">FDA Approved</p>
              <p className="text-xs text-muted-foreground">Food Standards</p>
            </div>
            <div className="p-6 hover:bg-primary/5 rounded-lg transition-all">
              <p className="text-3xl mb-2">✓</p>
              <p className="font-semibold mb-2">Organic Certified</p>
              <p className="text-xs text-muted-foreground">Natural Products</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
