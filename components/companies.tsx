import { createClient } from "@/lib/prismicio"
import { asText } from "@prismicio/client"
import Image from "next/image"

export default async function Companies() {
  const client = createClient()
  const companies = await client.getAllByType("company")

  return (
    <section className="py-20 px-4 bg-gray-100 border-b-8 border-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-black text-center mb-4 tracking-tight">Featured Companies</h2>
        <p className="text-center text-black font-bold mb-16 text-lg">
          We work with the best companies in the world
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {companies.map((company) => (
            <div key={asText(company.data.title)} className="flex items-center justify-center">
              {company.data.logo && company.data.logo.url ? (
                <Image
                  src={company.data.logo.url}
                  alt={asText(company.data.title)}
                  width={company.data.logo.dimensions.width}
                  height={company.data.logo.dimensions.height}
                />
              ) : (
                <div className="text-center font-bold">{asText(company.data.title)}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
