"use client"

import Image from "next/image"

interface JobCardProps {
  id: string
  title: string
  company: string
  posts: number
  salary?: string
  location: string
  deadline: string
  badge?: string
  badgeColor?: string
  image?: string
  color: string
  index?: number
}

const colorClasses: Record<string, string> = {
  blue: "from-blue-500 to-blue-600",
  purple: "from-purple-500 to-purple-600",
  red: "from-red-500 to-red-600",
  green: "from-green-500 to-green-600",
  yellow: "from-yellow-500 to-yellow-600",
  orange: "from-orange-500 to-orange-600",
  pink: "from-pink-500 to-pink-600",
  cyan: "from-cyan-500 to-cyan-600",
}

const badgeStyles: Record<string, string> = {
  red: "bg-red-100 text-red-700",
  orange: "bg-orange-100 text-orange-700",
  blue: "bg-blue-100 text-blue-700",
  green: "bg-green-100 text-green-700",
}

export default function JobCard({
  id,
  title,
  company,
  posts,
  salary,
  location,
  deadline,
  badge,
  badgeColor = "blue",
  image,
  color,
  index = 0,
}: JobCardProps) {
  return (
    <div
      className={`grid-item-${index % 10} animate-scale-in bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer group border border-gray-100`}
    >
      <div className={`relative h-40 overflow-hidden bg-gradient-to-br ${colorClasses[color]}`}>
        {image ? (
          <Image
            src={image || "/placeholder.svg"}
            alt={company}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-6xl opacity-20">{company.charAt(0)}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* Content Section */}
      <div className="p-5">
        {badge && (
          <div
            className={`inline-block px-3 py-1 ${badgeStyles[badgeColor] || badgeStyles.blue} text-xs font-bold rounded-full mb-3`}
          >
            {badge}
          </div>
        )}

        <h3 className="font-bold text-base mb-2 line-clamp-2 text-gray-900 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        <p className="text-sm font-semibold text-gray-600 mb-4">{company}</p>

        <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
          <div className="bg-gray-50 p-2 rounded-lg">
            <span className="font-bold text-gray-700 block">Posts</span>
            <p className="text-gray-600 font-semibold">{posts}</p>
          </div>
          {salary && (
            <div className="bg-gray-50 p-2 rounded-lg">
              <span className="font-bold text-gray-700 block">Salary</span>
              <p className="text-gray-600 font-semibold">{salary}</p>
            </div>
          )}
        </div>

        <div className="text-xs mb-4 space-y-1">
          <p className="text-gray-600">
            <span className="font-bold text-gray-700">📍</span> {location}
          </p>
          <p className="text-gray-600">
            <span className="font-bold text-gray-700">📅</span> {deadline}
          </p>
        </div>

        <button
          className={`w-full bg-gradient-to-r ${colorClasses[color]} text-white font-bold py-2 rounded-lg hover:shadow-lg transition-all duration-200 group-hover:translate-y-[-2px]`}
        >
          View Details
        </button>
      </div>
    </div>
  )
}
