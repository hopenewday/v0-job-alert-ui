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
  {
    id: 6,
    title: "ONGC Graduate Trainee 2024",
    company: "ONGC",
    tags: ["Featured"],
    salary: "₹60,000 - ₹90,000",
    date: "Posted 6 days ago",
    description: "ONGC is recruiting graduate trainees for various departments",
  },
]

export default function JobNotificationsGrid() {
  return (
    <section className="py-20 px-4 bg-white border-b-8 border-black">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12 border-b-4 border-black pb-6 animate-slide-in-up">
          <h2 className="text-5xl font-black uppercase tracking-tight">Latest Job Notifications</h2>
          <a
            href="#"
            className="text-black hover:text-black text-sm font-black uppercase tracking-wide border-b-4 border-transparent hover:border-black transition"
          >
            View All →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job, idx) => (
            <div
              key={job.id}
              className="bg-white border-6 border-black p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-scale-in cursor-pointer"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-black text-black uppercase tracking-tight">{job.title}</h3>
                  <p className="text-sm font-bold text-black mt-1">{job.company}</p>
                </div>
              </div>

              <div className="flex gap-2 mb-4">
                {job.tags.map((tag) => (
                  <Badge
                    key={tag}
                    className={`${tag === "HOT" ? "bg-red-600" : "bg-blue-600"} text-white font-black border-2 border-black`}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              <p className="text-black text-sm mb-4 font-bold">{job.description}</p>

              <div className="flex flex-col gap-2 mb-6 text-sm text-black font-bold">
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
                <Button className="flex-1 border-4 border-black bg-white text-black font-black hover:bg-black hover:text-white transition">
                  Details
                </Button>
                <Button className="flex-1 bg-black text-white border-4 border-black font-black hover:bg-white hover:text-black transition">
                  Apply
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
