"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { useState } from "react"
import { Paperclip, Users, Bell } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { ApproverSuggestion } from "./approver-suggestion"

const formSchema = z.object({
  title: z.string().min(5, {
    message: "Title must be at least 5 characters.",
  }),
  description: z.string().min(10, {
    message: "Description must be at least 10 characters.",
  }),
  attachments: z.any().optional(),
  additionalApprovers: z.string().optional(),
  notifiers: z.string().optional(),
})

export function NewRequestForm() {
    const [requestContent, setRequestContent] = useState('');
    const { toast } = useToast()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: "",
            description: "",
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values)
        toast({
          title: "Request Submitted!",
          description: "Your request has been successfully submitted for approval.",
        })
        form.reset();
    }
    
    const handleContentChange = () => {
        const title = form.getValues('title');
        const description = form.getValues('description');
        setRequestContent(`Title: ${title}\nDescription: ${description}`);
    }

    return (
        <Card>
        <CardHeader>
            <CardTitle>Create New Approval Request</CardTitle>
        </CardHeader>
        <CardContent>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Request Title</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., Q3 Marketing Budget" {...field} onChange={(e) => { field.onChange(e); handleContentChange(); }}/>
                    </FormControl>
                    <FormDescription>
                        A short, descriptive title for your request.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />

                <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                        <Textarea
                        placeholder="Provide detailed information about your request..."
                        className="resize-y"
                        rows={6}
                        {...field}
                        onChange={(e) => { field.onChange(e); handleContentChange(); }}
                        />
                    </FormControl>
                    <FormDescription>
                        Explain the purpose and justification for this request.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />

                <FormField
                control={form.control}
                name="attachments"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel className="flex items-center gap-2">
                        <Paperclip className="w-4 h-4"/>
                        Attachments
                    </FormLabel>
                    <FormControl>
                        <Input type="file" multiple {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />

                <div className="space-y-4">
                    <h3 className="text-md font-semibold">People</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                            control={form.control}
                            name="additionalApprovers"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel className="flex items-center gap-2"><Users className="w-4 h-4"/>Additional Approvers</FormLabel>
                                <FormControl>
                                <Input placeholder="Add emails, separated by commas" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="notifiers"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel className="flex items-center gap-2"><Bell className="w-4 h-4"/>Notifiers</FormLabel>
                                <FormControl>
                                <Input placeholder="Add emails, separated by commas" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                    </div>
                </div>

                <ApproverSuggestion requestContent={requestContent} />

                <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline">Cancel</Button>
                    <Button type="submit">Submit Request</Button>
                </div>
            </form>
            </Form>
        </CardContent>
        </Card>
    )
}
