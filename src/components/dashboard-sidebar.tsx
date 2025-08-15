
"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import { Home, Trophy, BookOpen, Users, User, Settings, Swords } from "lucide-react";

const menuItems = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  { href: "/dashboard/play", icon: Swords, label: "Play" },
  { href: "/dashboard/leaderboard", icon: Trophy, label: "Leaderboard" },
  { href: "/dashboard/learn", icon: BookOpen, label: "Learn" },
  { href: "/dashboard/profile", icon: User, label: "Profile" },
  { href: "/dashboard/friends", icon: Users, label: "Friends" },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold font-headline">
            <Icons.logo className="h-8 w-8 text-primary" />
            <span className="text-lg">Campus Clash</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                className={cn(
                  "justify-start",
                  pathname === item.href && "bg-primary/10 text-primary hover:bg-primary/20"
                )}
              >
                <Link href={item.href}>
                  <item.icon className="mr-2 h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Button variant="ghost" className="w-full justify-start gap-2">
            <Settings className="h-5 w-5" />
            <span>Settings</span>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
