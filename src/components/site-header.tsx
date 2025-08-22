import { Bell, Search } from "lucide-react"

import { getCurrentUser, notifications } from "@/lib/data"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { UserNav } from "@/components/user-nav"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { ScrollArea } from "./ui/scroll-area"
import { Separator } from "./ui/separator"

export function SiteHeader() {
  const user = getCurrentUser()
  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-lg font-semibold hidden md:block">
            ApprovaFlow
        </h1>
      </div>
      
      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <form className="ml-auto flex-1 sm:flex-initial">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search requests..."
              className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px]"
            />
          </div>
        </form>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1.5 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
                  {unreadCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0" align="end">
             <Card className="border-0">
                <CardHeader className="p-4">
                    <CardTitle>Notifications</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <ScrollArea className="h-96">
                        <div className="flex flex-col">
                        {notifications.map((notif, index) => (
                            <div key={notif.id}>
                                <div className="p-4 hover:bg-secondary/50">
                                    <h4 className={`font-medium mb-1 ${!notif.read ? 'text-foreground' : 'text-muted-foreground'}`}>{notif.title}</h4>
                                    <p className="text-sm text-muted-foreground">{notif.description}</p>
                                    <p className="text-xs text-muted-foreground mt-2">{new Date(notif.date).toLocaleString()}</p>
                                </div>
                                {index < notifications.length - 1 && <Separator />}
                            </div>
                        ))}
                        </div>
                    </ScrollArea>
                </CardContent>
             </Card>
          </PopoverContent>
        </Popover>

        <UserNav user={user} />
      </div>
    </header>
  )
}
