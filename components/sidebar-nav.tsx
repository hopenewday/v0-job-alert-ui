"use client"

import { ChevronRight } from "lucide-react"

const categories = [
  { name: "Notifications", icon: "🔔", color: "from-blue-500 to-blue-600" },
  { name: "Latest Notifications", icon: "📢", color: "from-purple-500 to-purple-600" },
  { name: "Admit Cards", icon: "🎫", color: "from-green-500 to-green-600" },
  { name: "Results", icon: "📊", color: "from-orange-500 to-orange-600" },
  { name: "Syllabus", icon: "📚", color: "from-red-500 to-red-600" },
  { name: "Answer Keys", icon: "✅", color: "from-pink-500 to-pink-600" },
  { name: "Railway Jobs", icon: "🚂", color: "from-cyan-500 to-cyan-600" },
  { name: "Bank Jobs", icon: "🏦", color: "from-yellow-500 to-yellow-600" },
  { name: "Police Jobs", icon: "👮", color: "from-indigo-500 to-indigo-600" },
  { name: "Teaching Jobs", icon: "👨‍🏫", color: "from-teal-500 to-teal-600" },
  { name: "Engineering Jobs", icon: "⚙️", color: "from-violet-500 to-violet-600" },
  { name: "Defence Jobs", icon: "🪖", color: "from-rose-500 to-rose-600" },
  { name: "SSC Jobs", icon: "📋", color: "from-blue-500 to-cyan-600" },
  { name: "UPSC Jobs", icon: "🎓", color: "from-purple-500 to-pink-600" },
  { name: "State Jobs", icon: "🗺️", color: "from-green-500 to-emerald-600" },
  { name: "Private Jobs", icon: "💼", color: "from-orange-500 to-red-600" },
]

export default function SidebarNav() {
  return (
    <aside className="hidden lg:block w-64 bg-white border-r border-gray-200 p-4 animate-slide-in-left overflow-y-auto max-h-[calc(100vh-120px)]">
      <div className="space-y-2">
        {categories.map((category, index) => (
          <button
            key={index}
            className={`w-full flex items-center justify-between p-3 bg-gradient-to-r ${category.color} text-white font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:scale-105 rounded-lg group`}
          >
            <span className="flex items-center gap-2">
              <span className="text-lg">{category.icon}</span>
              <span className="group-hover:translate-x-1 transition-transform">{category.name}</span>
            </span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        ))}
      </div>
    </aside>
  )
}
