"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation"; // Import useRouter
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Home,
  FileText,
  Pill,
  MessageSquare,
  User,
  Menu,
  X,
  Activity,
  ChevronLeft,
  Bell,
  PlusCircle, // Added for "Add Prescription" button
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner"; // Import toast for notifications

interface NavigationItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const navigationItems: NavigationItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "Medical Records", href: "/dashboard/records", icon: FileText },
  {
    name: "Prescriptions",
    href: "/dashboard/prescriptions",
    icon: Pill,
    badge: "3",
  },
  { name: "AI Assistant", href: "/dashboard/chat", icon: MessageSquare },
  { name: "Profile", href: "/dashboard/profile", icon: User },
];

interface NavigationProps {
  children: React.ReactNode;
}

/**
 * Navigation Component
 * Responsive navigation wrapper with sidebar and mobile menu
 * Adapts layout based on screen size with collapsible sidebar
 */
export function Navigation({ children }: NavigationProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter(); // Initialize useRouter

  const handleAddPrescription = () => {
    toast.info("Functionality for 'Add Prescription' coming soon!");
    // In a real application, this would open a modal or navigate to a form.
    setSidebarOpen(false); // Close sidebar on action
  };

  const handleUploadDocument = () => {
    router.push("/dashboard/records"); // Navigate to records page
    toast.success("Navigating to Medical Records for document upload.");
    setSidebarOpen(false); // Close sidebar on action
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="lg:hidden h-16 bg-card/50 backdrop-blur-sm border-b border-border flex items-center justify-between px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2"
          >
            {sidebarOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
          <Link href="/" className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-primary" />
            <span className="font-semibold text-lg">Health AI</span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="p-2"
            onClick={() => router.push("/dashboard/profile?tab=notifications")}
          >
            <Bell className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="flex h-screen lg:h-auto">
        {/* Sidebar */}
        <div
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-64 bg-card/30 backdrop-blur-sm border-r border-border transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 shadow-lg lg:shadow-none", // Added shadow
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {/* Desktop Header */}
          <div className="hidden lg:flex h-16 items-center px-6 border-b border-border">
            <Link href="/" className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="p-1">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-2">
                <Activity className="w-6 h-6 text-primary" />
                <span className="font-semibold text-lg">Health AI</span>
              </div>
            </Link>
          </div>

          {/* Navigation Menu */}
          <ScrollArea className="flex-1 py-4">
            <nav className="px-4 space-y-2">
              {navigationItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary/10 text-primary border border-primary/20"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    )}
                  >
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                    <span className="flex-1">{item.name}</span>
                    {item.badge && (
                      <Badge
                        variant="secondary"
                        className="text-xs px-1.5 py-0.5"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                );
              })}
            </nav>

            <Separator className="my-4 mx-4" />

            {/* Quick Actions */}
            <div className="px-4 space-y-2">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-3">
                Quick Actions
              </p>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2"
                onClick={handleAddPrescription}
              >
                <PlusCircle className="w-4 h-4" />{" "}
                {/* Changed icon for clarity */}
                Add Prescription
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start gap-2"
                onClick={handleUploadDocument}
              >
                <FileText className="w-4 h-4" />
                Upload Document
              </Button>
            </div>
          </ScrollArea>
        </div>

        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Desktop Header */}
          <div className="hidden lg:flex h-16 bg-card/50 backdrop-blur-sm border-b border-border items-center justify-between px-6 shadow-sm">
            {" "}
            {/* Added shadow */}
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-semibold">
                {navigationItems.find((item) => item.href === pathname)?.name ||
                  "Dashboard"}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                className="gap-2"
                onClick={() =>
                  router.push("/dashboard/profile?tab=notifications")
                }
              >
                <Bell className="w-4 h-4" />
                <span className="hidden sm:inline">Notifications</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() => router.push("/dashboard/profile")}
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">Profile</span>
              </Button>
            </div>
          </div>

          {/* Page Content */}
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
      </div>
    </div>
  );
}
