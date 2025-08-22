import Link from "next/link"
import { CheckCircle2, XCircle, Clock } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import type { ApprovalRequest } from "@/lib/types"
import { cn } from "@/lib/utils"

type RequestCardProps = {
  request: ApprovalRequest
}

const statusIcons: { [key: string]: React.ReactNode } = {
  Pending: <Clock className="h-4 w-4 text-yellow-500" />,
  Approved: <CheckCircle2 className="h-4 w-4 text-green-500" />,
  Rejected: <XCircle className="h-4 w-4 text-red-500" />,
  Reverted: <Clock className="h-4 w-4 text-blue-500" />,
}

const statusBadgeVariants: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
  Pending: "secondary",
  Approved: "default",
  Rejected: "destructive",
}

export function RequestCard({ request }: RequestCardProps) {
  return (
    <Link href={`/requests/${request.id}`} className="block">
      <Card className="hover:shadow-md transition-shadow duration-200">
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg mb-2">{request.title}</CardTitle>
            <Badge variant={statusBadgeVariants[request.status] || 'outline'} className="flex items-center gap-1.5 whitespace-nowrap">
              {statusIcons[request.status]}
              {request.status}
            </Badge>
          </div>
          <CardDescription>
            Submitted on {new Date(request.submittedDate).toLocaleDateString()}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {request.description}
          </p>
        </CardContent>
        <CardFooter className="flex justify-between">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={request.requester.avatarUrl} alt={request.requester.name} />
              <AvatarFallback>{request.requester.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">{request.requester.name}</span>
          </div>
          <div className="flex -space-x-2 overflow-hidden">
            {request.approvers.map(approver => (
              <Avatar key={approver.id} className="h-8 w-8 border-2 border-card">
                <AvatarImage src={approver.avatarUrl} alt={approver.name} />
                <AvatarFallback>{approver.name.charAt(0)}</AvatarFallback>
              </Avatar>
            ))}
          </div>
        </CardFooter>
      </Card>
    </Link>
  )
}
