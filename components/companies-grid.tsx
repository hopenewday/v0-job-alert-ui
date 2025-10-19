"use client"

const companies = [
  { name: "Indian Railways", abbr: "IR", color: "bg-blue-600" },
  { name: "IOCL", abbr: "IOCL", color: "bg-red-600" },
  { name: "SSC", abbr: "SSC", color: "bg-green-600" },
  { name: "RRB", abbr: "RRB", color: "bg-purple-600" },
  { name: "ISRO", abbr: "ISRO", color: "bg-orange-600" },
  { name: "ONGC", abbr: "ONGC", color: "bg-pink-600" },
  { name: "UPSC", abbr: "UPSC", color: "bg-indigo-600" },
  { name: "IBPS", abbr: "IBPS", color: "bg-cyan-600" },
  { name: "NTPC", abbr: "NTPC", color: "bg-yellow-600" },
  { name: "Coal India", abbr: "CIL", color: "bg-gray-700" },
  { name: "BSNL", abbr: "BSNL", color: "bg-teal-600" },
  { name: "Air India", abbr: "AI", color: "bg-blue-700" },
]

export default function CompaniesGrid() {
  return (
    <section className="py-20 px-4 bg-white border-b-8 border-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-black mb-4 uppercase tracking-tight animate-slide-in-up">
          Top Companies & Organizations
        </h2>
        <p className="text-lg font-bold mb-12 animate-slide-in-up" style={{ animationDelay: "100ms" }}>
          Apply to India's leading employers
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {companies.map((company, idx) => (
            <div
              key={idx}
              className={`${company.color} text-white border-6 border-black p-6 font-black text-center cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 animate-scale-in grid-item-${idx % 10}`}
            >
              <div className="text-3xl mb-2">{company.abbr}</div>
              <div className="text-xs uppercase tracking-widest">{company.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
