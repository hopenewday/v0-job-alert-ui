"use client"

const categories = [
  { name: "Railway Jobs", icon: "🚂", color: "bg-blue-600" },
  { name: "Bank Jobs", icon: "🏦", color: "bg-green-600" },
  { name: "Police Jobs", icon: "👮", color: "bg-red-600" },
  { name: "Teaching Jobs", icon: "📚", color: "bg-purple-600" },
  { name: "Engineering Jobs", icon: "⚙️", color: "bg-orange-600" },
  { name: "Defence Jobs", icon: "🎖️", color: "bg-pink-600" },
  { name: "SSC Jobs", icon: "📋", color: "bg-indigo-600" },
  { name: "UPSC Jobs", icon: "🏛️", color: "bg-cyan-600" },
]

export default function CategoriesGrid() {
  return (
    <section className="py-20 px-4 bg-white border-b-8 border-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-black mb-4 uppercase tracking-tight animate-slide-in-up">Job Categories</h2>
        <p className="text-lg font-bold mb-12 animate-slide-in-up" style={{ animationDelay: "100ms" }}>
          Browse jobs by category
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className={`${cat.color} text-white border-6 border-black p-8 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 animate-scale-in grid-item-${idx}`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="text-5xl mb-4">{cat.icon}</div>
              <h3 className="text-2xl font-black uppercase tracking-tight">{cat.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
