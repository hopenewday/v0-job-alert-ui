import { createClient } from "@/lib/prismicio"
import * as icons from "lucide-react"

export default async function Categories() {
  const client = createClient()
  const categories = await client.getAllByType("category")

  return (
    <section className="py-20 px-4 bg-white border-b-8 border-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-black text-center mb-4 tracking-tight">Browse by Category</h2>
        <p className="text-center text-black font-bold mb-16 text-lg">Find jobs in your favorite category</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = (icons as any)[category.data.icon || "Code"]
            return (
              <div
                key={category.data.name}
                className="bg-black text-white border-6 border-black p-8 cursor-pointer hover:shadow-xl transition transform hover:scale-105 active:scale-95"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-3xl font-black mb-2">{category.data.name}</h3>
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
