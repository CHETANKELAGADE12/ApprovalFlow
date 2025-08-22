import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { requests } from "@/lib/data"
import { RequestDetailsClient } from "@/components/request-details-client"
import { Button } from "@/components/ui/button"

type RequestDetailPageProps = {
  params: {
    id: string
  }
}

export default function RequestDetailPage({ params }: RequestDetailPageProps) {
  const request = requests.find(r => r.id === params.id)

  if (!request) {
    notFound()
  }

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="ghost" className="mb-4">
          <Link href="/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
      </div>
      <RequestDetailsClient request={request} />
    </div>
  )
}
