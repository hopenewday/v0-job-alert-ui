import JobGrid from "./job-grid"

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
      <JobGrid />
    </section>
  )
}
