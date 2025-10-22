import { createClient } from "@/lib/prismicio"

interface NotificationListProps {
  title: string
  headerColor: string
}

const customTypeMapping: Record<string, string> = {
  "Job Notifications": "job_notification",
  "Admit Card": "admit_card",
  "Results": "result",
  "Answer Keys": "answer_key",
  "Syllabus": "syllabus",
}

export default async function NotificationListSection({ title, headerColor }: NotificationListProps) {
  const client = createClient()
  const customType = customTypeMapping[title]
  const items = customType ? await client.getAllByType(customType) : []

  return (
    <section className="mb-12 animate-slide-in-up">
      <div className={`${headerColor} text-white p-5 mb-6 font-bold text-xl rounded-xl shadow-lg`}>{title}</div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((item, index) => (
          <div
            key={index}
            className={`grid-item-${index % 10} animate-scale-in p-4 bg-white border-l-4 border-blue-500 hover:shadow-lg transition-all duration-200 cursor-pointer hover:translate-x-1 rounded-lg`}
          >
            <p className="text-sm font-semibold text-gray-800 hover:text-blue-600 line-clamp-2">{item.data.title}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
