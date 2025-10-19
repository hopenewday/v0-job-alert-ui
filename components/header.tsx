"use client"

import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const categories = [
    "Latest Jobs",
    "Admit Cards",
    "Results",
    "Syllabus",
    "Answer Keys",
    "Railway",
    "Bank",
    "SSC",
    "Police",
    "Teaching",
    "Engineering",
    "Defence",
  ]

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-full px-4 md:px-6 py-4">
        {/* Logo and branding */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center font-black text-white text-lg rounded-lg">
              F
            </div>
            <div>
              <span className="font-black text-xl text-gray-900">FreeJobAlert</span>
              <span className="text-xs text-gray-500 block">Your Career Companion</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span className="text-xs text-gray-600 font-semibold">📱 Download App</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className="hidden md:flex gap-1 overflow-x-auto pb-0 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-3 py-2 bg-blue-600 text-white text-xs font-bold whitespace-nowrap hover:bg-blue-700 transition-all duration-200 rounded-md hover:shadow-md"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 grid grid-cols-2 gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-3 py-2 bg-blue-600 text-white text-xs font-bold whitespace-nowrap hover:bg-blue-700 transition-all duration-200 rounded-md"
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
