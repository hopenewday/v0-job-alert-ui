import { createClient } from "@/lib/prismicio"

export default async function States() {
  const client = createClient()
  const states = await client.getAllByType("state_notification")

  return (
    <section className="py-20 px-4 bg-white border-b-8 border-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-black text-center mb-4 tracking-tight">Browse by State</h2>
        <p className="text-center text-black font-bold mb-16 text-lg">
          Find jobs in your state
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {states.map((state) => (
            <div
              key={state.data.name}
              className="bg-black text-white border-4 border-black p-4 text-center cursor-pointer hover:bg-white hover:text-black transition"
            >
              <h3 className="text-xl font-bold">{state.data.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
