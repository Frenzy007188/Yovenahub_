"use client"

import { useRef, useState } from "react"
import { useInView } from "@/hooks/use-in-view"
import ProductDetailModal from "./product-detail-modal"

export default function ProductGallery() {
  const ref = useRef(null)
  const isInView = useInView(ref)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedProduct, setSelectedProduct] = useState(null)

  const galleryItems = [
    {
      id: 1,
      name: "Strawberry Bliss",
      category: "yogurt",
      image: "/strawberry-yogurt-parfait-bliss.jpg",
      alt: "Strawberry Bliss Yogurt",
      description:
        "Smooth and creamy strawberry yogurt with real fruit pieces, bursting with natural sweetness and vibrant flavor. Made from premium dairy and fresh strawberries.",
    },
    {
      id: 2,
      name: "Vanilla Crunch",
      category: "yogurt",
      image: "/vanilla-crunch-yogurt-granola.jpg",
      alt: "Vanilla Crunch Yogurt",
      description:
        "Classic vanilla yogurt topped with delicious granola clusters for a perfect crunch. The ideal balance of creamy texture and crunchy goodness.",
    },
    {
      id: 3,
      name: "Tropical Mix",
      category: "yogurt",
      image: "/tropical-mix-mango-pineapple-yogurt.jpg",
      alt: "Tropical Mix Yogurt",
      description:
        "A refreshing blend of mango, pineapple, and coconut flavors. Transport your taste buds to a tropical paradise with every spoonful.",
    },
    {
      id: 4,
      name: "Honey Nut Delight",
      category: "yogurt",
      image: "/honey-nut-delight-yogurt.jpg",
      alt: "Honey Nut Delight",
      description:
        "Rich honey-infused yogurt blended with roasted nuts for a luxurious treat. Perfect for those who appreciate sophisticated flavors.",
    },
    {
      id: 5,
      name: "Blueberry Dream",
      category: "premium",
      image: "/blueberry-dream-yogurt-chocolate.jpg",
      alt: "Blueberry Dream",
      description:
        "Premium blueberry yogurt swirled with dark chocolate. Antioxidant-rich blueberries meet decadent chocolate in perfect harmony.",
    },
    {
      id: 6,
      name: "Mango Paradise",
      category: "premium",
      image: "/mango-paradise-cashew-yogurt.jpg",
      alt: "Mango Paradise",
      description:
        "Creamy mango yogurt with cashew cream topping. A premium experience that combines tropical fruit with rich, nutty flavors.",
    },
    {
      id: 7,
      name: "Pistachio Elegance",
      category: "premium",
      image: "/pistachio-elegance-rose-water-yogurt.jpg",
      alt: "Pistachio Elegance",
      description:
        "Sophisticated pistachio yogurt with a hint of rose water. An elegant option for the most discerning palates.",
    },
    {
      id: 8,
      name: "Choco Crisps",
      category: "premium",
      image: "/chocolate-crisps-muesli-yogurt.jpg",
      alt: "Choco Crisps",
      description:
        "Chocolate-infused yogurt with premium muesli and cocoa crisps. For chocolate lovers who demand quality and taste.",
    },
    {
      id: 9,
      name: "Pomegranate Plus",
      category: "premium",
      image: "/pomegranate-white-chocolate-yogurt.jpg",
      alt: "Pomegranate Plus",
      description:
        "Tart pomegranate yogurt with white chocolate elements. A perfect balance of fruity tartness and sweet indulgence.",
    },
    {
      id: 10,
      name: "Berry Blend",
      category: "seasonal",
      image: "/mixed-berries-yogurt.jpg",
      alt: "Berry Blend",
      description:
        "A harmonious mix of raspberries, blackberries, and strawberries. Seasonal favorite packed with natural antioxidants.",
    },
    {
      id: 11,
      name: "Coconut Dream",
      category: "seasonal",
      image: "/coconut-cream-yogurt.jpg",
      alt: "Coconut Dream",
      description:
        "Tropical coconut yogurt with real coconut flakes. Experience the beach-like sensation with every creamy bite.",
    },
    {
      id: 12,
      name: "Caramel Swirl",
      category: "seasonal",
      image: "/caramel-swirl-yogurt.jpg",
      alt: "Caramel Swirl",
      description:
        "Sweet caramel-infused yogurt with caramel ribbon swirls. A decadent seasonal treat for caramel enthusiasts.",
    },
  ]

  const filteredItems =
    selectedCategory === "all" ? galleryItems : galleryItems.filter((item) => item.category === selectedCategory)

  const categories = [
    { id: "all", label: "All Products" },
    { id: "yogurt", label: "Classic Yogurts" },
    { id: "premium", label: "Premium Flavors" },
    { id: "seasonal", label: "Seasonal" },
  ]

  return (
    <>
      <section id="gallery" ref={ref} className="py-16 md:py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-primary text-base md:text-lg font-semibold mb-3 md:mb-4">Gallery</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">Our Product Collection</h2>
            <p className="text-muted-foreground text-base md:text-lg mt-4 max-w-2xl mx-auto">
              Explore our beautiful range of yogurt products with stunning photography
            </p>
            <div className="w-16 md:w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-6 md:mt-8" />
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-3 md:gap-4 justify-center mb-12 md:mb-16">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 md:px-6 py-2 md:py-3 rounded-full font-semibold transition-all text-sm md:text-base ${
                  selectedCategory === cat.id
                    ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/50"
                    : "bg-secondary/50 text-foreground hover:bg-secondary border border-border/50"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Gallery grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className={`group relative overflow-hidden rounded-2xl border border-border/50 transition-all duration-500 h-80 cursor-pointer ${
                  isInView ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
                style={{
                  transitionDelay: `${index * 50}ms`,
                }}
                onClick={() => setSelectedProduct(item)}
              >
                {/* Image */}
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl md:text-2xl font-bold text-white">{item.name}</h3>
                  <p className="text-purple-200 text-sm capitalize mt-1">{item.category}</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedProduct(item)
                    }}
                    className="mt-4 w-full py-2 px-4 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg transition-all text-sm"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedProduct && <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
    </>
  )
}
