"use client"

const states = [
  "AL",
  "AK",
  "AZ",
  "AR",
  "CA",
  "CO",
  "CT",
  "DE",
  "FL",
  "GA",
  "HI",
  "ID",
  "IL",
  "IN",
  "IA",
  "KS",
  "KY",
  "LA",
  "ME",
  "MD",
  "MA",
  "MI",
  "MN",
  "MS",
  "MO",
  "MT",
  "NE",
  "NV",
  "NH",
  "NJ",
  "NM",
  "NY",
  "NC",
  "ND",
  "OH",
  "OK",
  "OR",
  "PA",
  "RI",
  "SC",
  "SD",
  "TN",
  "TX",
  "UT",
  "VT",
  "VA",
  "WA",
  "WV",
  "WI",
  "WY",
]

export default function States() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-8">States</h2>
        <div className="grid grid-cols-5 md:grid-cols-10 gap-3">
          {states.map((state) => (
            <button
              key={state}
              className="py-2 px-3 border border-gray-300 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition text-sm font-medium text-gray-700"
            >
              {state}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
