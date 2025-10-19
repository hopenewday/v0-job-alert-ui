import Header from "@/components/header"
import SidebarNav from "@/components/sidebar-nav"
import NewUpdatesSection from "@/components/new-updates-section"
import NotificationListSection from "@/components/notification-list-section"

const jobNotifications = [
  "Bank Clerk Recruitment 2025",
  "UPSC Civil Services Exam",
  "SSC CGL Tier 1 Exam",
  "Railway Group D Recruitment",
  "Police Constable Exam",
  "Teaching Jobs in Schools",
  "Engineering Jobs in IT",
  "Defence Jobs Notification",
  "ISRO Scientist Recruitment",
]

const admitCards = [
  "UPSC IAS Admit Card 2025",
  "SSC CGL Admit Card",
  "Railway Exam Admit Card",
  "Bank PO Admit Card",
  "Police Exam Admit Card",
  "Teaching Exam Admit Card",
  "Engineering Exam Admit Card",
  "Defence Exam Admit Card",
  "ISRO Exam Admit Card",
]

const results = [
  "UPSC IAS Result 2025",
  "SSC CGL Result",
  "Railway Exam Result",
  "Bank PO Result",
  "Police Exam Result",
  "Teaching Exam Result",
  "Engineering Exam Result",
  "Defence Exam Result",
  "ISRO Exam Result",
]

const answerKeys = [
  "UPSC IAS Answer Key",
  "SSC CGL Answer Key",
  "Railway Exam Answer Key",
  "Bank PO Answer Key",
  "Police Exam Answer Key",
  "Teaching Exam Answer Key",
  "Engineering Exam Answer Key",
  "Defence Exam Answer Key",
  "ISRO Exam Answer Key",
]

const syllabus = [
  "UPSC IAS Syllabus",
  "SSC CGL Syllabus",
  "Railway Exam Syllabus",
  "Bank PO Syllabus",
  "Police Exam Syllabus",
  "Teaching Exam Syllabus",
  "Engineering Exam Syllabus",
  "Defence Exam Syllabus",
  "ISRO Exam Syllabus",
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <SidebarNav />
        <div className="flex-1 p-6 max-w-6xl mx-auto">
          <NewUpdatesSection />
          <NotificationListSection title="Job Notifications" headerColor="bg-blue-600" items={jobNotifications} />
          <NotificationListSection title="Admit Card" headerColor="bg-green-600" items={admitCards} />
          <NotificationListSection title="Results" headerColor="bg-purple-600" items={results} />
          <NotificationListSection title="Answer Keys" headerColor="bg-orange-600" items={answerKeys} />
          <NotificationListSection title="Syllabus" headerColor="bg-red-600" items={syllabus} />
        </div>
      </div>
    </main>
  )
}
