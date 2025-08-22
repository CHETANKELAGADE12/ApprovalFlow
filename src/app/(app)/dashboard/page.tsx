import { requests } from "@/lib/data"
import { DashboardClient } from "@/components/dashboard-client"

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Here's an overview of your approval requests.
        </p>
      </div>
      <DashboardClient requests={requests} />
    </div>
  )
}
