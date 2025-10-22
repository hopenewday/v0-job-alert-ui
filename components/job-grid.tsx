import { createClient } from "@/lib/prismicio"
import JobCard from "./job-card"
import { JobPostDocument } from "@/lib/types"

export default async function JobGrid() {
  const client = createClient()
  const jobs = await client.getAllByType("job_post", {
    graphQuery: `
      {
        job_post {
          ...job_postFields
          company {
            ...on company {
              ...companyFields
            }
          }
          category {
            ...on category {
              ...categoryFields
            }
          }
          state {
            ...on state_notification {
              ...state_notificationFields
            }
          }
        }
      }
    `,
  })

  return (
    <section className="py-20 px-4 bg-white border-b-8 border-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-black text-center mb-4 tracking-tight">Latest Jobs</h2>
        <p className="text-center text-black font-bold mb-16 text-lg">
          Check out the latest job openings
        </p>

        {jobs && jobs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobs.map((job, index) => (
              <JobCard key={job.id} job={job.data as JobPostDocument} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
