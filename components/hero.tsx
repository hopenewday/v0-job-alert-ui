import { Button } from "@/components/button"
import { Search } from "lucide-react"
import { createClient } from "@/lib/prismicio"
import { asText } from "@prismicio/client"

export default async function Hero() {
  const client = createClient()
  const response = await client.getSingle("hero")
  const hero = {
    heading: asText(response.data.heading),
    description: asText(response.data.description),
    popular_searches: response.data.popular_searches,
  }

  return (
    <section className="bg-white text-black py-24 px-4 border-b-8 border-black">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-7xl md:text-8xl font-black mb-6 text-balance leading-tight tracking-tighter animate-slide-in-up">
          {hero?.heading}
        </h1>
        <p
          className="text-xl md:text-2xl mb-12 font-bold max-w-2xl mx-auto animate-slide-in-up"
          style={{ animationDelay: "100ms" }}
        >
          {hero?.description}
        </p>

        <div
          className="flex flex-col md:flex-row gap-4 mb-12 max-w-2xl mx-auto animate-slide-in-up"
          style={{ animationDelay: "200ms" }}
        >
          <div className="flex-1 flex items-center gap-3 bg-white border-4 border-black px-6 py-4 hover:shadow-2xl transition-all duration-300">
            <Search className="w-6 h-6 text-black font-black" />
            <input
              type="text"
              placeholder="Job title, keywords..."
              className="flex-1 outline-none text-black bg-transparent font-bold placeholder-gray-600"
            />
          </div>
          <Button className="bg-black text-white border-4 border-black font-black px-8 py-4 hover:bg-white hover:text-black transition text-lg hover:shadow-xl">
            Search
          </Button>
        </div>

        <div
          className="flex flex-wrap justify-center gap-3 text-sm animate-slide-in-up"
          style={{ animationDelay: "300ms" }}
        >
          <span className="font-black uppercase tracking-wide">Popular:</span>
          {hero?.popular_searches?.map((item) => (
            <button
              key={item.search_term}
              className="bg-black text-white px-4 py-2 border-3 border-black font-bold hover:bg-white hover:text-black transition hover:shadow-lg"
            >
              {item.search_term}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
