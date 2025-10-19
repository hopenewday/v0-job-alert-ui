"use client"

import JobCard from "./job-card"

const jobUpdates = [
  {
    id: "1",
    title: "Delhi IPPB GDS Executive Recruitment 2025",
    company: "India Post",
    posts: 348,
    salary: "₹25,000",
    location: "Delhi",
    deadline: "15-11-2025",
    badge: "NEW",
    badgeColor: "red",
    color: "blue",
  },
  {
    id: "2",
    title: "NTC SSC Online Exam 2025",
    company: "SSC",
    posts: 1200,
    salary: "₹35,000",
    location: "Pan India",
    deadline: "20-11-2025",
    badge: "HOT",
    badgeColor: "orange",
    color: "purple",
  },
  {
    id: "3",
    title: "RRB JE 2025 (Junior Engineer)",
    company: "Indian Railways",
    posts: 2500,
    salary: "₹40,000",
    location: "Pan India",
    deadline: "25-11-2025",
    badge: "URGENT",
    badgeColor: "red",
    color: "red",
  },
  {
    id: "4",
    title: "Security Assistant Recruitment",
    company: "CISF",
    posts: 500,
    salary: "₹30,000",
    location: "Pan India",
    deadline: "18-11-2025",
    color: "green",
  },
  {
    id: "5",
    title: "IOCL Apprentice Apply Online",
    company: "IOCL",
    posts: 800,
    salary: "₹20,000",
    location: "Pan India",
    deadline: "22-11-2025",
    badge: "NEW",
    badgeColor: "blue",
    color: "yellow",
  },
  {
    id: "6",
    title: "RRB Group D Apply",
    company: "Indian Railways",
    posts: 3000,
    salary: "₹25,000",
    location: "Pan India",
    deadline: "30-11-2025",
    color: "orange",
  },
]

export default function NewUpdatesSection() {
  return (
    <section className="mb-12 animate-slide-in-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-black text-gray-900 mb-2">New Updates</h2>
          <p className="text-gray-600 text-sm">Latest job notifications and opportunities</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors">
          View All
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobUpdates.map((job, index) => (
          <JobCard key={job.id} {...job} index={index} />
        ))}
      </div>
    </section>
  )
}
