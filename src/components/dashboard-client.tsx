"use client"

import * as React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RequestCard } from "@/components/request-card"
import type { ApprovalRequest } from "@/lib/types"

type DashboardClientProps = {
  requests: ApprovalRequest[]
}

export function DashboardClient({ requests }: DashboardClientProps) {
  const [filteredRequests, setFilteredRequests] = React.useState(requests)

  const pendingRequests = filteredRequests.filter(r => r.status === "Pending")
  const approvedRequests = filteredRequests.filter(r => r.status === "Approved")
  const rejectedRequests = filteredRequests.filter(r => r.status === "Rejected")

  return (
    <Tabs defaultValue="pending">
      <TabsList className="grid w-full grid-cols-3 md:w-auto md:grid-cols-3 mb-6">
        <TabsTrigger value="pending">Pending ({pendingRequests.length})</TabsTrigger>
        <TabsTrigger value="approved">Approved ({approvedRequests.length})</TabsTrigger>
        <TabsTrigger value="rejected">Rejected ({rejectedRequests.length})</TabsTrigger>
      </TabsList>

      <TabsContent value="pending">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {pendingRequests.map(request => (
            <RequestCard key={request.id} request={request} />
          ))}
           {pendingRequests.length === 0 && <p className="text-muted-foreground col-span-3">No pending requests.</p>}
        </div>
      </TabsContent>

      <TabsContent value="approved">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {approvedRequests.map(request => (
            <RequestCard key={request.id} request={request} />
          ))}
          {approvedRequests.length === 0 && <p className="text-muted-foreground col-span-3">No approved requests.</p>}
        </div>
      </TabsContent>

      <TabsContent value="rejected">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rejectedRequests.map(request => (
            <RequestCard key={request.id} request={request} />
          ))}
          {rejectedRequests.length === 0 && <p className="text-muted-foreground col-span-3">No rejected requests.</p>}
        </div>
      </TabsContent>
    </Tabs>
  )
}
