import { Badge } from "@/components/badge"
import { createClient } from "@/lib/prismicio"

export default async function ResultsGrid() {
  const client = createClient()
  const results = await client.getAllByType("result")
  const admitCards = await client.getAllByType("admit_card")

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
                  <h4 className="font-black text-black mb-2 uppercase tracking-tight text-sm">{result.data.title}</h4>
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-gray-600">{result.data.date}</p>
                    <Badge className="bg-green-600 text-white font-black border-2 border-black">Released</Badge>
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
                  <h4 className="font-black mb-2 uppercase tracking-tight text-sm">{card.data.title}</h4>
                  <Badge className="bg-blue-600 text-white font-black border-2 border-white">Available</Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
