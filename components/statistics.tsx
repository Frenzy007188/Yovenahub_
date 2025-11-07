"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef, useEffect, useState } from "react"

export default function Statistics() {
  const ref = useRef(null)
  const isInView = useInView(ref)
  const [stats, setStats] = useState([
    { value: 0, label: "Happy Customers", target: 10000 },
    { value: 0, label: "Products Sold", target: 10000 },
    { value: 0, label: "Years Excellence", target: 14 },
    { value: 0, label: "Yogurt Flavors", target: 9 },
  ])

  useEffect(() => {
    if (!isInView) return

    const intervals = stats.map((stat, index) => {
      return setInterval(() => {
        setStats((prev) => {
          const newStats = [...prev]
          if (newStats[index].value < newStats[index].target) {
            newStats[index].value += Math.ceil(newStats[index].target / 30)
          }
          return newStats
        })
      }, 50)
    })

    return () => intervals.forEach(clearInterval)
  }, [isInView])

  return (
    <section ref={ref} className="py-20 bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`p-4 md:p-8 bg-card rounded-xl border border-border hover:border-primary transition-all text-center transform hover:scale-105 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div className="text-3xl md:text-5xl font-bold text-primary mb-2">
                {Math.min(stat.value, stat.target).toLocaleString()}
                {stat.target >= 10 ? "+" : ""}
              </div>
              <p className="text-muted-foreground font-medium text-xs md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
