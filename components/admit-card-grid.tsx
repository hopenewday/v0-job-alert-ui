import { createClient } from "@/lib/prismicio"

export default async function AdmitCardGrid() {
  const client = createClient()
  const admitCards = await client.getAllByType("admit_card")

  return (
    <section className="py-20 px-4 bg-gray-100 border-b-8 border-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-black text-center mb-4 tracking-tight">Admit Cards</h2>
        <p className="text-center text-black font-bold mb-16 text-lg">
          Download your admit cards here
        </p>

        {admitCards && admitCards.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {admitCards.map((admitCard, index) => (
              <div
                key={index}
                className="bg-white border-4 border-black p-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-scale-in cursor-pointer"
              >
                <h4 className="font-black text-black mb-2 uppercase tracking-tight text-sm">{admitCard.data.title}</h4>
                <p className="text-xs font-bold text-gray-600">{admitCard.data.date}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
