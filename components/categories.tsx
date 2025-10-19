"use client"

import { Code, Heart, DollarSign, BookOpen, Megaphone, Palette } from "lucide-react"

const categories = [
  { name: "Technology", icon: Code, bgColor: "bg-black", textColor: "text-white" },
  { name: "Healthcare", icon: Heart, bgColor: "bg-black", textColor: "text-white" },
  { name: "Finance", icon: DollarSign, bgColor: "bg-black", textColor: "text-white" },
  { name: "Education", icon: BookOpen, bgColor: "bg-black", textColor: "text-white" },
  { name: "Marketing", icon: Megaphone, bgColor: "bg-black", textColor: "text-white" },
  { name: "Design", icon: Palette, bgColor: "bg-black", textColor: "text-white" },
]

export default function Categories() {
  return (
    <section className="py-20 px-4 bg-white border-b-8 border-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-black text-center mb-4 tracking-tight">Browse by Category</h2>
        <p className="text-center text-black font-bold mb-16 text-lg">Find jobs in your favorite category</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <div
                key={category.name}
                className={`${category.bgColor} ${category.textColor} border-6 border-black p-8 cursor-pointer hover:shadow-xl transition transform hover:scale-105 active:scale-95`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-3xl font-black mb-2">{category.name}</h3>
                    <p className="text-white/90 text-sm font-bold">Explore opportunities</p>
                  </div>
                  <Icon className="w-10 h-10 font-black" />
                </div>
                <a href="#" className="text-white hover:text-white text-sm font-black uppercase tracking-wide">
                  View Jobs →
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
