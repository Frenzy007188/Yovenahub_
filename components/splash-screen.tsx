"use client"

import { useEffect, useState } from "react"

export default function SplashScreen() {
  const [logoScale, setLogoScale] = useState(0)
  const [textOpacity, setTextOpacity] = useState(0)

  useEffect(() => {
    // Logo animation
    const logoTimer = setTimeout(() => {
      setLogoScale(1)
    }, 200)

    // Text animation
    const textTimer = setTimeout(() => {
      setTextOpacity(1)
    }, 800)

    return () => {
      clearTimeout(logoTimer)
      clearTimeout(textTimer)
    }
  }, [])

  return (
    <div className="fixed inset-0 bg-background flex flex-col items-center justify-center z-50 overflow-hidden">
      {/* Background animation */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-30" />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center space-y-8">
        {/* Logo container with animation */}
        <div
          className="transform transition-all duration-1000 ease-out"
          style={{
            transform: `scale(${logoScale})`,
            opacity: logoScale,
          }}
        >
          <div className="relative">
            {/* Animated glow circles */}
            <div className="absolute inset-0 animate-pulse-glow rounded-full" />

            {/* Logo placeholder - will be replaced with actual logo */}
            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center shadow-2xl">
              <img
                src="/images/design-mode/logo1-removebg-preview%20%281%29.png"
                alt="Yovena Hub Logo"
                className="w-40 h-40 object-contain filter drop-shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Company name */}
        <div className="text-center transition-opacity duration-1000" style={{ opacity: textOpacity }}>
          <h1 className="text-4xl md:text-5xl font-bold tracking-wider mb-4">
            <span className="text-primary">Yo And More</span>
          </h1>
          <p className="text-xl text-muted-foreground tracking-widest">ENTERPRISES</p>
          <p className="text-primary mt-4 text-lg font-light">Yovena Hub</p>
        </div>

        {/* Loading indicator */}
        <div className="mt-12 transition-opacity duration-1000" style={{ opacity: textOpacity }}>
          <div className="flex space-x-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
            <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0.2s" }} />
            <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0.4s" }} />
          </div>
        </div>
      </div>
    </div>
  )
}
