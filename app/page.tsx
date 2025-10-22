import Header from "@/components/header"
import Hero from "@/components/hero"
import Categories from "@/components/categories"
import Companies from "@/components/companies"
import States from "@/components/states"
import ResultsGrid from "@/components/results-grid"
import JobGrid from "@/components/job-grid"
import AdmitCardGrid from "@/components/admit-card-grid"
import SidebarNav from "@/components/sidebar-nav"
import NewUpdatesSection from "@/components/new-updates-section"
import NotificationListSection from "@/components/notification-list-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <Hero />
      <Categories />
      <Companies />
      <States />
      <ResultsGrid />
      <JobGrid />
      <AdmitCardGrid />
      <div className="flex">
        <SidebarNav />
        <div className="flex-1 p-6 max-w-6xl mx-auto">
          <NewUpdatesSection />
          <NotificationListSection title="Job Notifications" headerColor="bg-blue-600" />
          <NotificationListSection title="Admit Card" headerColor="bg-green-600" />
          <NotificationListSection title="Results" headerColor="bg-purple-600" />
          <NotificationListSection title="Answer Keys" headerColor="bg-orange-600" />
          <NotificationListSection title="Syllabus" headerColor="bg-red-600" />
        </div>
      </div>
    </main>
  )
}
