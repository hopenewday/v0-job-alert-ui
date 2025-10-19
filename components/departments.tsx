"use client"

const departments = [
  {
    title: "Departments",
    items: ["IT", "UPSC", "SSC", "PSU", "HR", "IBPS", "RRB", "GATE", "CAT", "NEET", "JEE", "Banking Sector"],
  },
  {
    title: "Govt Job Notifications",
    items: [
      "UPSC Recruitment",
      "SSC Recruitment",
      "Railway Recruitment",
      "Bank Recruitment",
      "Police Recruitment",
      "Teaching Jobs",
      "Defence Jobs",
    ],
  },
  {
    title: "Answer Keys",
    items: [
      "UPSC Answer Key",
      "SSC Answer Key",
      "Railway Answer Key",
      "Bank Answer Key",
      "Police Answer Key",
      "Teaching Answer Key",
    ],
  },
  {
    title: "Syllabus",
    items: [
      "UPSC Recruitment 2024",
      "SSC Recruitment 2024",
      "Railway Recruitment 2024",
      "Bank Recruitment 2024",
      "Police Recruitment 2024",
      "Teaching Syllabus 2024",
    ],
  },
]

export default function Departments() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {departments.map((dept) => (
            <div key={dept.title}>
              <h3 className="font-bold text-lg mb-4">{dept.title}</h3>
              <ul className="space-y-2">
                {dept.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-600 hover:text-purple-600 text-sm transition">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
