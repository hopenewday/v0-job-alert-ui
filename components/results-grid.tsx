"use client"

import { Badge } from "@/components/ui/badge"

const results = [
  { title: "IBPS Clerk Result 2024", date: "10/15/2024", status: "Released" },
  { title: "NEET UG Result 2024", date: "10/10/2024", status: "Released" },
  { title: "JEE Main Result 2024", date: "10/05/2024", status: "Released" },
  { title: "SSC CGL Result 2024", date: "10/01/2024", status: "Released" },
  { title: "Railway Exam Result", date: "09/28/2024", status: "Released" },
  { title: "UPSC Prelims Result", date: "09/20/2024", status: "Released" },
]

const admitCards = [
  { title: "IBPS Admit Card 2024", status: "Available" },
  { title: "SSC Admit Card", status: "Available" },
  { title: "Railway Admit Card", status: "Available" },
  { title: "UPSC Admit Card", status: "Available" },
  { title: "Police Admit Card", status: "Available" },
  { title: "Teaching Exam Admit", status: "Available" },
]

export default function ResultsGrid() {
  return (
    <section className="py-20 px-4 bg-white border-b-8 border-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-black mb-12 uppercase tracking-tight animate-slide-in-up">
          Results & Admit Cards
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Results Grid */}
          <div>
            <h3 className="text-3xl font-black mb-6 border-b-4 border-black pb-4 uppercase tracking-tight">
              Exam Results
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map((result, idx) => (
                <div
                  key={idx}
                  className="bg-white border-4 border-black p-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-scale-in cursor-pointer"
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  <h4 className="font-black text-black mb-2 uppercase tracking-tight text-sm">{result.title}</h4>
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-gray-600">{result.date}</p>
                    <Badge className="bg-green-600 text-white font-black border-2 border-black">{result.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Admit Cards Grid */}
          <div>
            <h3 className="text-3xl font-black mb-6 border-b-4 border-black pb-4 uppercase tracking-tight">
              Admit Cards
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {admitCards.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-black text-white border-4 border-black p-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-scale-in cursor-pointer"
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  <h4 className="font-black mb-2 uppercase tracking-tight text-sm">{card.title}</h4>
                  <Badge className="bg-blue-600 text-white font-black border-2 border-white">{card.status}</Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
