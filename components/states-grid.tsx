"use client"

const states = [
  "AP",
  "AS",
  "BR",
  "CG",
  "DL",
  "GA",
  "HP",
  "HR",
  "JH",
  "KA",
  "KL",
  "MH",
  "MP",
  "OD",
  "PB",
  "RJ",
  "TN",
  "TS",
  "UK",
  "UP",
  "WB",
  "MZ",
  "ML",
  "MN",
  "NL",
  "SK",
  "TR",
  "UT",
  "LD",
  "DD",
  "CH",
  "AN",
]

export default function StatesGrid() {
  return (
    <section className="py-20 px-4 bg-white border-b-8 border-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-black mb-4 uppercase tracking-tight animate-slide-in-up">Jobs by State</h2>
        <p className="text-lg font-bold mb-12 animate-slide-in-up" style={{ animationDelay: "100ms" }}>
          Find opportunities in your state
        </p>

        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {states.map((state, idx) => (
            <div
              key={idx}
              className="bg-black text-white border-4 border-black p-4 font-black text-center cursor-pointer transition-all duration-300 hover:bg-white hover:text-black hover:shadow-xl animate-scale-in grid-item-${idx % 10}"
              style={{ animationDelay: `${idx * 30}ms` }}
            >
              {state}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
