"use client"

import { Button } from "@/components/ui/button"

export default function StartupCTA() {
  return (
    <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">Up to $200K on us for startups</h2>
        <p className="text-lg text-purple-100 mb-8">
          Get credits to use on our job notification service and recruitment platform.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Button className="bg-white text-purple-600 hover:bg-gray-100">Apply Now</Button>
          <Button variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
            Download App
          </Button>
        </div>
      </div>
    </section>
  )
}
