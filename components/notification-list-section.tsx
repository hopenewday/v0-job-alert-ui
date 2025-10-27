"use client"

import { colorMappings } from "@/lib/colorUtils"

interface NotificationListProps {
  title: string
  headerColor: string
  items: string[]
}

export default function NotificationListSection({ title, headerColor, items }: NotificationListProps) {
  const { border: borderColorClass, text: textColorClass } = colorMappings[headerColor] || {
    border: "border-gray-500",
    text: "hover:text-gray-500",
  }

  return (
    <section className="mb-12 animate-slide-in-up">
      <div className={`${headerColor} text-white p-5 mb-6 font-bold text-xl rounded-xl shadow-lg`}>{title}</div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((item, index) => (
          <div
            key={index}
            className={`grid-item-${
              index % 10
            } animate-scale-in p-4 bg-white border-l-4 ${borderColorClass} hover:shadow-lg transition-all duration-200 cursor-pointer hover:translate-x-1 rounded-lg`}
          >
            <p className={`text-sm font-semibold text-gray-800 ${textColorClass} line-clamp-2`}>{item}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
