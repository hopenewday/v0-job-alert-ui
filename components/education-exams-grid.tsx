"use client"

import { Badge } from "@/components/ui/badge"

const exams = [
  { name: "10th Pass", color: "bg-blue-600", count: "2,450 Jobs" },
  { name: "12th Pass", color: "bg-green-600", count: "3,120 Jobs" },
  { name: "Diploma", color: "bg-purple-600", count: "1,890 Jobs" },
  { name: "B.Com", color: "bg-orange-600", count: "2,340 Jobs" },
  { name: "B.Tech", color: "bg-red-600", count: "4,560 Jobs" },
  { name: "ITI", color: "bg-pink-600", count: "1,670 Jobs" },
  { name: "Any Graduate", color: "bg-indigo-600", count: "5,890 Jobs" },
  { name: "Post Graduate", color: "bg-cyan-600", count: "2,120 Jobs" },
]

const resources = [
  { title: "UPSC IAS Handbook", category: "UPSC", color: "bg-blue-600" },
  { title: "SSC Exam Guide", category: "SSC", color: "bg-green-600" },
  { title: "Railway Preparation", category: "Railway", color: "bg-red-600" },
  { title: "Banking Exam Guide", category: "Banking", color: "bg-purple-600" },
  { title: "Teaching Exam Guide", category: "Teaching", color: "bg-orange-600" },
  { title: "Police Exam Guide", category: "Police", color: "bg-pink-600" },
]

export default function EducationExamsGrid() {
  return (
    <section className="py-20 px-4 bg-white border-b-8 border-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-black mb-12 uppercase tracking-tight animate-slide-in-up">Education & Exams</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Exams by Qualification */}
          <div>
            <h3 className="text-3xl font-black mb-6 border-b-4 border-black pb-4 uppercase tracking-tight">
              Jobs by Qualification
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {exams.map((exam, idx) => (
                <div
                  key={idx}
                  className={`${exam.color} text-white border-4 border-black p-4 cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-scale-in`}
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  <h4 className="font-black uppercase tracking-tight text-sm">{exam.name}</h4>
                  <p className="text-xs font-bold mt-2">{exam.count}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Study Resources */}
          <div>
            <h3 className="text-3xl font-black mb-6 border-b-4 border-black pb-4 uppercase tracking-tight">
              Study Resources
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {resources.map((resource, idx) => (
                <div
                  key={idx}
                  className="bg-white border-4 border-black p-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-scale-in cursor-pointer"
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-black text-black uppercase tracking-tight text-sm">{resource.title}</h4>
                      <p className="text-xs font-bold text-gray-600 mt-1">{resource.category}</p>
                    </div>
                    <Badge className={`${resource.color} text-white font-black border-2 border-black`}>Download</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
