"use client"

import {
  Check,
  X,
  Undo2,
  Paperclip,
  Users,
  Bell,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react"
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
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { ApprovalRequest } from "@/lib/types"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Textarea } from "./ui/textarea"
import { Label } from "./ui/label"
import { useToast } from "@/hooks/use-toast"

type RequestDetailsClientProps = {
  request: ApprovalRequest
}

const statusIcons: { [key: string]: React.ReactNode } = {
  Pending: <Clock className="h-5 w-5 text-yellow-500" />,
  Approved: <CheckCircle2 className="h-5 w-5 text-green-500" />,
  Rejected: <XCircle className="h-5 w-5 text-red-500" />,
  Reverted: <Clock className="h-5 w-5 text-blue-500" />,
}

const statusTextClass: { [key: string]: string } = {
  Pending: "text-yellow-600",
  Approved: "text-green-600",
  Rejected: "text-red-600",
  Reverted: "text-blue-600",
}

export function RequestDetailsClient({ request }: RequestDetailsClientProps) {
  const { toast } = useToast();

  const handleAction = (action: 'Approved' | 'Rejected' | 'Reverted') => {
    toast({
        title: `Request ${action}`,
        description: `The request "${request.title}" has been ${action.toLowerCase()}.`,
    });
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
                <div>
                    <CardDescription>{request.id}</CardDescription>
                    <CardTitle className="text-2xl">{request.title}</CardTitle>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-md bg-secondary">
                    {statusIcons[request.status]}
                    <span className={`font-semibold ${statusTextClass[request.status]}`}>{request.status}</span>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/80 whitespace-pre-wrap">{request.description}</p>
          </CardContent>
          <CardFooter>
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={request.requester.avatarUrl} alt={request.requester.name} />
                <AvatarFallback>{request.requester.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">{request.requester.name}</p>
                <p className="text-xs text-muted-foreground">
                  Submitted on {new Date(request.submittedDate).toLocaleString()}
                </p>
              </div>
            </div>
          </CardFooter>
        </Card>

        {request.status === 'Pending' && (
            <Card>
                <CardHeader>
                    <CardTitle>Actions</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-4">
                <Button onClick={() => handleAction('Approved')}>
                    <Check className="mr-2 h-4 w-4" /> Approve
                </Button>
                
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="destructive">
                            <X className="mr-2 h-4 w-4" /> Reject
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure you want to reject?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. Please provide remarks for rejecting this request.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <div className="grid w-full gap-1.5">
                            <Label htmlFor="remarks">Remarks (Required)</Label>
                            <Textarea placeholder="Type your remarks here." id="remarks" />
                        </div>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleAction('Rejected')}>Confirm Reject</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>

                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="outline">
                            <Undo2 className="mr-2 h-4 w-4" /> Revert
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure you want to revert?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will send the request back to the submitter for changes. Please provide remarks.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <div className="grid w-full gap-1.5">
                            <Label htmlFor="remarks-revert">Remarks (Required)</Label>
                            <Textarea placeholder="Type your remarks here." id="remarks-revert" />
                        </div>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleAction('Reverted')}>Confirm Revert</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>

                </CardContent>
            </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Audit Trail</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative pl-6">
                <div className="absolute left-0 top-0 h-full w-0.5 bg-border -translate-x-1/2 ml-3"></div>
                {request.auditTrail.map((log, index) => (
                    <div key={log.id} className="mb-6 relative">
                        <div className="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full bg-primary border-2 border-background"></div>
                        <div className="flex items-center gap-4">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={log.user.avatarUrl} alt={log.user.name} />
                                <AvatarFallback>{log.user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-medium">{log.user.name} <span className="text-muted-foreground font-normal">{log.action.toLowerCase()} the request.</span></p>
                                <p className="text-xs text-muted-foreground">{new Date(log.date).toLocaleString()}</p>
                            </div>
                        </div>
                        {log.remarks && (
                            <div className="mt-2 ml-12 pl-4 border-l-2">
                                <p className="text-sm text-muted-foreground italic">"{log.remarks}"</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Users/>Approvers</CardTitle></CardHeader>
            <CardContent className="space-y-3">
                {request.approvers.map(user => (
                    <div key={user.id} className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={user.avatarUrl} alt={user.name} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
        {request.notifiers.length > 0 && (
            <Card>
                <CardHeader><CardTitle className="flex items-center gap-2"><Bell/>Notifiers</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                    {request.notifiers.map(user => (
                        <div key={user.id} className="flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={user.avatarUrl} alt={user.name} />
                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-medium">{user.name}</p>
                                <p className="text-sm text-muted-foreground">{user.email}</p>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        )}
        <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Paperclip/>Attachments</CardTitle></CardHeader>
            <CardContent>
                <ul>
                    {request.attachments.map(att => (
                        <li key={att.name}>
                            <a href={att.url} className="text-primary hover:underline flex items-center gap-2">
                                <Paperclip className="h-4 w-4" />
                                {att.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
      </div>
    </div>
  )
}
