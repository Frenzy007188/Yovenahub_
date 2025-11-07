"use client"

import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

export default function RecipesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref)

  const recipes = [
    {
      id: 1,
      name: "Strawberry Yogurt Parfait Bowl",
      time: "5 mins",
      servings: "1",
      image: "🍓",
      ingredients: ["Strawberry Bliss Yogurt", "Granola", "Fresh Berries", "Honey Drizzle"],
      description: "Classic layered parfait with crunchy granola and fresh strawberries",
    },
    {
      id: 2,
      name: "Tropical Smoothie Blend",
      time: "10 mins",
      servings: "2",
      image: "🥤",
      ingredients: ["Tropical Mix Yogurt", "Mango Pulp", "Coconut Milk", "Ice Cubes"],
      description: "Refreshing tropical smoothie perfect for breakfast or post-workout",
    },
    {
      id: 3,
      name: "Honey Nut Energy Bites",
      time: "15 mins",
      servings: "12 bites",
      image: "🍯",
      ingredients: ["Honey Nut Delight Yogurt", "Almonds", "Dates", "Coconut Flakes"],
      description: "Nutritious energy balls for quick snacking throughout the day",
    },
    {
      id: 4,
      name: "Blueberry Cheesecake Dessert",
      time: "20 mins",
      servings: "4",
      image: "🍰",
      ingredients: ["Blueberry Dream Yogurt", "Cream Cheese", "Graham Cracker", "Blueberry Topping"],
      description: "Decadent dessert that's surprisingly healthy and delicious",
    },
    {
      id: 5,
      name: "Chocolate Banana Smoothie",
      time: "8 mins",
      servings: "2",
      image: "🍌",
      ingredients: ["Choco Crisps Yogurt", "Banana", "Almond Butter", "Milk"],
      description: "Indulgent chocolate smoothie that tastes like a treat",
    },
    {
      id: 6,
      name: "Pistachio Pudding",
      time: "30 mins",
      servings: "4",
      image: "🍮",
      ingredients: ["Pistachio Elegance Yogurt", "Cornstarch", "Sugar", "Pistachio Powder"],
      description: "Creamy pudding with aromatic pistachio flavor",
    },
  ]

  return (
    <section id="recipes" ref={ref} className="py-20 bg-card/30 relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-primary text-lg font-semibold mb-4">Delicious Ideas</p>
          <h2 className="text-4xl md:text-5xl font-bold">Yogurt Recipes</h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Creative ways to enjoy Yo and More yogurt in your daily meals and snacks
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {recipes.map((recipe, index) => (
            <div
              key={recipe.id}
              className={`group relative overflow-hidden rounded-xl border border-border hover:border-primary transition-all duration-500 transform hover:scale-105 hover:shadow-xl hover:shadow-primary/20 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${index * 80}ms`,
              }}
            >
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="relative p-8 h-full flex flex-col">
                {/* Icon */}
                <div className="text-6xl mb-4 transform group-hover:scale-125 transition-transform duration-300">
                  {recipe.image}
                </div>

                {/* Recipe name */}
                <h3 className="text-xl font-bold mb-2">{recipe.name}</h3>

                {/* Meta info */}
                <div className="flex gap-4 text-xs text-muted-foreground mb-4">
                  <span>⏱️ {recipe.time}</span>
                  <span>🍽️ {recipe.servings}</span>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-6 flex-grow">{recipe.description}</p>

                {/* Ingredients */}
                <div className="mb-6">
                  <p className="text-xs font-semibold text-primary mb-2">Key Ingredients:</p>
                  <div className="flex flex-wrap gap-2">
                    {recipe.ingredients.slice(0, 2).map((ing, idx) => (
                      <span key={idx} className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Button */}
                <button className="w-full py-3 px-4 bg-primary/10 text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all group-hover:translate-y-0">
                  Get Recipe →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Recipe tip */}
        <div className="mt-16 p-8 bg-primary/5 rounded-xl border border-primary/20 text-center">
          <p className="text-lg">
            💡 <span className="font-semibold">Pro Tip:</span> Mix and match our yogurt varieties to create your own
            unique recipes. Share your creations with us on social media!
          </p>
        </div>
      </div>
    </section>
  )
}
