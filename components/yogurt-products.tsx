"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef, useState } from "react"
import ProductDetailModal from "./product-detail-modal"

export default function YogurtProducts() {
  const ref = useRef(null)
  const isInView = useInView(ref)
  const [selectedProduct, setSelectedProduct] = useState(null)

  const yogurtProducts = [
    {
      id: 1,
      name: "Strawberry Bliss",
      description: "Sweet strawberry flavored parfait yogurt with real fruit pieces",
      gradient: "from-red-900/40 via-pink-800/40 to-rose-900/40",
      textGradient: "from-pink-300 to-rose-300",
      icon: "🍓",
      features: ["Fresh Strawberries", "Creamy Texture", "Rich Flavor"],
      image: "/strawberry-yogurt-parfait-bliss.jpg",
      alt: "Strawberry Bliss Yogurt",
      category: "yogurt",
      fullDescription:
        "Smooth and creamy strawberry yogurt with real fruit pieces, bursting with natural sweetness and vibrant flavor. Made from premium dairy and fresh strawberries.",
    },
    {
      id: 2,
      name: "Vanilla Crunch",
      description: "Classic vanilla with granola and honey crunch layers",
      gradient: "from-amber-900/40 via-yellow-800/40 to-orange-900/40",
      textGradient: "from-amber-300 to-yellow-300",
      icon: "🍦",
      features: ["Premium Vanilla", "Honey Granola", "Perfectly Layered"],
      image: "/vanilla-crunch-yogurt-granola.jpg",
      alt: "Vanilla Crunch Yogurt",
      category: "yogurt",
      fullDescription:
        "Classic vanilla yogurt topped with delicious granola clusters for a perfect crunch. The ideal balance of creamy texture and crunchy goodness.",
    },
    {
      id: 3,
      name: "Tropical Mix",
      description: "Exotic blend of mango, pineapple, and coconut flavors",
      gradient: "from-orange-900/40 via-amber-800/40 to-yellow-900/40",
      textGradient: "from-orange-300 to-amber-300",
      icon: "🥭",
      features: ["Mango & Pineapple", "Coconut Blend", "Tropical"],
      image: "/tropical-mix-mango-pineapple-yogurt.jpg",
      alt: "Tropical Mix Yogurt",
      category: "yogurt",
      fullDescription:
        "A refreshing blend of mango, pineapple, and coconut flavors. Transport your taste buds to a tropical paradise with every spoonful.",
    },
    {
      id: 4,
      name: "Honey Nut Delight",
      description: "Smooth yogurt with premium honey and roasted nuts",
      gradient: "from-amber-900/40 via-orange-800/40 to-red-900/40",
      textGradient: "from-amber-300 to-orange-300",
      icon: "🍯",
      features: ["Pure Honey", "Mixed Nuts", "Crunchy"],
      image: "/honey-nut-delight-yogurt.jpg",
      alt: "Honey Nut Delight",
      category: "yogurt",
      fullDescription:
        "Rich honey-infused yogurt blended with roasted nuts for a luxurious treat. Perfect for those who appreciate sophisticated flavors.",
    },
    {
      id: 5,
      name: "Blueberry Dream",
      description: "Antioxidant-rich blueberry yogurt with dark chocolate bits",
      gradient: "from-blue-900/40 via-purple-800/40 to-indigo-900/40",
      textGradient: "from-blue-300 to-purple-300",
      icon: "🫐",
      features: ["Organic Blueberries", "Dark Chocolate", "Rich Flavor"],
      image: "/blueberry-dream-yogurt-chocolate.jpg",
      alt: "Blueberry Dream",
      category: "premium",
      fullDescription:
        "Premium blueberry yogurt swirled with dark chocolate. Antioxidant-rich blueberries meet decadent chocolate in perfect harmony.",
    },
    {
      id: 6,
      name: "Mango Paradise",
      description: "Pure mango goodness with cashew cream and dry fruits",
      gradient: "from-yellow-900/40 via-orange-800/40 to-amber-900/40",
      textGradient: "from-yellow-300 to-orange-300",
      icon: "🥭",
      features: ["Fresh Mango", "Cashew Cream", "Dry Fruits"],
      image: "/mango-paradise-cashew-yogurt.jpg",
      alt: "Mango Paradise",
      category: "premium",
      fullDescription:
        "Creamy mango yogurt with cashew cream topping. A premium experience that combines tropical fruit with rich, nutty flavors.",
    },
    {
      id: 7,
      name: "Pistachio Elegance",
      description: "Sophisticated pistachio flavor with a hint of rose water",
      gradient: "from-green-900/40 via-emerald-800/40 to-teal-900/40",
      textGradient: "from-green-300 to-emerald-300",
      icon: "🥜",
      features: ["Premium Pistachios", "Rose Water", "Elegant"],
      image: "/pistachio-elegance-rose-water-yogurt.jpg",
      alt: "Pistachio Elegance",
      category: "premium",
      fullDescription:
        "Sophisticated pistachio yogurt with a hint of rose water. An elegant option for the most discerning palates.",
    },
    {
      id: 8,
      name: "Choco Crisps",
      description: "Rich chocolate yogurt with crispy muesli and cocoa nibs",
      gradient: "from-amber-900/40 via-red-900/40 to-brown-900/40",
      textGradient: "from-amber-200 to-orange-200",
      icon: "🍫",
      features: ["Premium Chocolate", "Crispy Muesli", "Cocoa Nibs"],
      image: "/chocolate-crisps-muesli-yogurt.jpg",
      alt: "Choco Crisps",
      category: "premium",
      fullDescription:
        "Chocolate-infused yogurt with premium muesli and cocoa crisps. For chocolate lovers who demand quality and taste.",
    },
    {
      id: 9,
      name: "Pomegranate Plus",
      description: "Tart pomegranate with white chocolate and seeds",
      gradient: "from-red-900/40 via-pink-800/40 to-purple-900/40",
      textGradient: "from-red-300 to-pink-300",
      icon: "🍇",
      features: ["Fresh Pomegranate", "White Chocolate", "Seeds"],
      image: "/pomegranate-white-chocolate-yogurt.jpg",
      alt: "Pomegranate Plus",
      category: "premium",
      fullDescription:
        "Tart pomegranate yogurt with white chocolate elements. A perfect balance of fruity tartness and sweet indulgence.",
    },
  ]

  return (
    <>
      <section
        id="yogurt-products"
        ref={ref}
        className="py-16 md:py-24 bg-gradient-to-br from-background via-secondary/20 to-background relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-500/10 to-blue-500/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-primary text-base md:text-lg font-semibold mb-3 md:mb-4">Yo and More Products</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">Delicious Yogurt Varieties</h2>
            <p className="text-muted-foreground text-base md:text-lg mt-4 max-w-2xl mx-auto">
              Indulge in our premium collection of parfait yogurts, each carefully crafted with natural ingredients
            </p>
            <div className="w-16 md:w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-6 md:mt-8" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {yogurtProducts.map((product, index) => (
              <div
                key={product.id}
                className={`group relative overflow-hidden rounded-2xl border border-border/50 hover:border-primary transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 h-full ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{
                  transitionDelay: `${index * 60}ms`,
                }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient}`} />

                {/* Overlay glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content */}
                <div className="relative p-6 md:p-8 h-full flex flex-col justify-between">
                  {/* Top section */}
                  <div>
                    <div className="text-5xl md:text-6xl mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                      {product.icon}
                    </div>
                    <h3
                      className={`text-xl md:text-2xl font-bold mb-2 bg-gradient-to-r ${product.textGradient} bg-clip-text text-transparent`}
                    >
                      {product.name}
                    </h3>
                    <p className="text-muted-foreground text-sm md:text-base mb-6">{product.description}</p>
                  </div>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent" />
                        <span className="text-xs md:text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Button - Added onClick handler to open product detail modal */}
                  <button
                    onClick={() =>
                      setSelectedProduct({
                        name: product.name,
                        category: product.category,
                        image: product.image,
                        alt: product.alt,
                        description: product.fullDescription,
                      })
                    }
                    className="w-full py-2 md:py-3 px-4 bg-gradient-to-r from-primary/20 to-accent/20 text-primary rounded-xl font-semibold hover:from-primary hover:to-accent hover:text-primary-foreground transition-all group-hover:translate-x-0 text-sm md:text-base"
                  >
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-12 md:mt-16 p-8 md:p-12 bg-gradient-to-r from-purple-900/30 via-pink-900/20 to-purple-900/30 rounded-2xl border border-primary/20 text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Where to Find Yovena Hub</h3>
            <p className="text-muted-foreground mb-6 md:mb-8 max-w-2xl mx-auto text-sm md:text-base">
              Available at premium supermarkets and specialty health stores across Nigeria. Order online for home
              delivery.
            </p>
            <button className="px-6 md:px-8 py-2 md:py-3 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all text-sm md:text-base">
              Order Now
            </button>
          </div>
        </div>
      </section>

      {selectedProduct && <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
    </>
  )
}
