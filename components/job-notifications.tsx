"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, DollarSign } from "lucide-react"

const jobs = [
  {
    id: 1,
    title: "IBPS Clerk Recruitment 2024",
    company: "IBPS",
    tags: ["HOT", "Featured"],
    salary: "₹23,000 - ₹42,000",
    date: "Posted 1 day ago",
    description: "IBPS is recruiting for Clerk positions across India",
  },
  {
    id: 2,
    title: "SSC CGL Notification 2024",
    company: "SSC",
    tags: ["HOT", "Featured"],
    salary: "₹25,000 - ₹47,000",
    date: "Posted 2 days ago",
    description: "Staff Selection Commission is hiring for various positions",
  },
  {
    id: 3,
    title: "Railway Group D Recruitment",
    company: "Railway",
    tags: ["HOT"],
    salary: "₹18,000 - ₹35,000",
    date: "Posted 3 days ago",
    description: "Indian Railways is recruiting for Group D positions",
  },
  {
    id: 4,
    title: "UPSC Civil Services 2024",
    company: "UPSC",
    tags: ["Featured"],
    salary: "₹56,100 - ₹177,500",
    date: "Posted 4 days ago",
    description: "Union Public Service Commission Civil Services Exam",
  },
  {
    id: 5,
    title: "Police Constable Recruitment",
    company: "Police",
    tags: ["HOT"],
    salary: "₹21,000 - ₹40,000",
    date: "Posted 5 days ago",
    description: "State Police Department is recruiting constables",
  },
]

export default function JobNotifications() {
  return (
    <section className="py-20 px-4 bg-white border-b-8 border-black">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12 border-b-4 border-black pb-6">
          <h2 className="text-4xl font-black">Latest Job Notifications</h2>
          <a
            href="#"
            className="text-black hover:text-black text-sm font-black uppercase tracking-wide border-b-4 border-transparent hover:border-black transition"
          >
            View All →
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white border-4 border-black p-6 hover:shadow-xl transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-black text-black">{job.title}</h3>
                    <p className="text-sm font-bold text-black">{job.company}</p>
                  </div>
                  <div className="flex gap-2">
                    {job.tags.map((tag) => (
                      <Badge
                        key={tag}
                        className={`${tag === "HOT" ? "bg-red-600" : "bg-blue-600"} text-white font-black border-2 border-black`}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <p className="text-black text-sm mb-4 font-bold">{job.description}</p>

                <div className="flex flex-wrap gap-4 mb-6 text-sm text-black font-bold">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    {job.salary}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    {job.date}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button className="border-4 border-black bg-white text-black font-black hover:bg-black hover:text-white transition">
                    Details
                  </Button>
                  <Button className="bg-black text-white border-4 border-black font-black hover:bg-white hover:text-black transition">
                    Apply Now
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="bg-white border-4 border-black p-6">
              <h3 className="font-black text-xl mb-6 border-b-4 border-black pb-4">Latest Results</h3>
              <div className="space-y-4">
                <div className="pb-4 border-b-2 border-black">
                  <p className="text-sm font-black text-black">IBPS Clerk Result 2024</p>
                  <p className="text-xs font-bold text-gray-600">Released on 10/15/2024</p>
                </div>
                <div className="pb-4 border-b-2 border-black">
                  <p className="text-sm font-black text-black">NEET UG Result 2024</p>
                  <p className="text-xs font-bold text-gray-600">Released on 10/10/2024</p>
                </div>
                <div className="pb-4">
                  <p className="text-sm font-black text-black">JEE Main Result 2024</p>
                  <p className="text-xs font-bold text-gray-600">Released on 10/05/2024</p>
                </div>
              </div>
              <a
                href="#"
                className="text-black hover:text-black text-sm font-black mt-4 inline-block uppercase tracking-wide border-b-4 border-transparent hover:border-black transition"
              >
                View All Results →
              </a>
            </div>

            <div className="bg-white border-4 border-black p-6">
              <h3 className="font-black text-xl mb-6 border-b-4 border-black pb-4">Admit Cards</h3>
              <div className="space-y-4">
                <div className="pb-4 border-b-2 border-black">
                  <p className="text-sm font-black text-black">IBPS Admit Card 2024</p>
                  <p className="text-xs font-bold text-gray-600">Available now</p>
                </div>
                <div className="pb-4">
                  <p className="text-sm font-black text-black">SSC Admit Card</p>
                  <p className="text-xs font-bold text-gray-600">Available now</p>
                </div>
              </div>
              <a
                href="#"
                className="text-black hover:text-black text-sm font-black mt-4 inline-block uppercase tracking-wide border-b-4 border-transparent hover:border-black transition"
              >
                View All Admit Cards →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
