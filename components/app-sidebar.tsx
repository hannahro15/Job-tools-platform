import Link from "next/link";
import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import {
  Briefcase,
  HeartHandshake,
  LayoutDashboard,
  MessagesSquare,
  NotebookPen,
  House,
  Search,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

// Each link in the sidebar: the text, where it goes, and its icon
const items = [
  { title: "Home", url: "/", icon: House },
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Job Board", url: "/job-board", icon: Search },
  { title: "Application Tracker", url: "/applications", icon: Briefcase },
  { title: "Notes", url: "/notes", icon: NotebookPen },
  { title: "Interview Prep", url: "/interview-prep", icon: MessagesSquare },
  {
    title: "Neurodivergent Support",
    url: "/neurodivergent-support",
    icon: HeartHandshake,
  },
];

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="text-white text-xl font-bold">
        <Link href="/">Job Tools Platform</Link>
      </SidebarHeader>
      <SidebarContent className="text-white font-semibold">
        <SidebarGroup>
          <SidebarGroupContent>
            {/* Screen reader users can jump straight to site links */}
            <nav aria-label="Main">
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton render={<Link href={item.url} />}>
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </nav>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="text-white font-bold">
        <Show when="signed-out">
          <SignInButton>
            <Button className="w-full" variant="secondary">
              Sign in or create an account
            </Button>
          </SignInButton>
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </SidebarFooter>
    </Sidebar>
  );
}
