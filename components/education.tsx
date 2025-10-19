"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download } from "lucide-react"

const resources = [
  {
    title: "UPSC IAS Handbook",
    tags: ["Popular", "Featured"],
    description: "Complete guide for UPSC IAS preparation",
  },
  {
    title: "UPSC Civil Services 2024 Guide",
    tags: ["Popular", "Featured"],
    description: "Comprehensive preparation guide and resources",
  },
  {
    title: "SSC Exam Preparation Guide",
    tags: ["Popular"],
    description: "Step-by-step guide for SSC exams",
  },
  {
    title: "SSC Study Preparation 2024",
    tags: ["Popular", "Featured"],
    description: "Complete study material and preparation tips",
  },
  {
    title: "Railway Exam & RRB Study Material",
    tags: ["Popular"],
    description: "Comprehensive Railway exam preparation",
  },
  {
    title: "Teaching Jobs & TET Preparation",
    tags: ["Popular", "Featured"],
    description: "Complete guide for teaching job preparation",
  },
]

export default function Education() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-2">Education & Preparation</h2>
        <p className="text-center text-gray-600 mb-12">
          Access free study material, preparation guides, and resources for government jobs
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource, idx) => (
            <div key={idx} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition">
              <div className="flex gap-2 mb-3">
                {resource.tags.map((tag) => (
                  <Badge key={tag} className={tag === "Popular" ? "bg-purple-600" : "bg-red-500"}>
                    {tag}
                  </Badge>
                ))}
              </div>
              <h3 className="font-bold text-lg mb-2">{resource.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{resource.description}</p>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#" className="text-purple-600 hover:text-purple-700 font-medium">
            View All Education Resources →
          </a>
        </div>
      </div>
    </section>
  )
}
