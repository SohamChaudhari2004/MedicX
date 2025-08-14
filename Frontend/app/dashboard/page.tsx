import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/Breadcrumb";
import {
  Activity,
  FileText,
  Pill,
  MessageSquare,
  TrendingUp,
  Calendar,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <Breadcrumb />

      {/* Welcome Section */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold">Welcome back, John</h1>
        <p className="text-muted-foreground">
          Here's an overview of your health information and recent activity.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Active Prescriptions
                </p>
                <p className="text-2xl font-bold">3</p>
              </div>
              <Pill className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Medical Records
                </p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <FileText className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Next Appointment
                </p>
                <p className="text-2xl font-bold">5</p>
                <p className="text-xs text-muted-foreground">days</p>
              </div>
              <Calendar className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Health Score
                </p>
                <p className="text-2xl font-bold">85</p>
                <p className="text-xs text-green-500">+2 from last week</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks and shortcuts for managing your health
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/dashboard/chat" className="block">
              <Button
                variant="outline"
                className="w-full justify-start gap-3 h-12"
              >
                <MessageSquare className="w-5 h-5" />
                <div className="text-left">
                  <p className="font-medium">Ask AI Assistant</p>
                  <p className="text-xs text-muted-foreground">
                    Get health insights and answers
                  </p>
                </div>
              </Button>
            </Link>

            <Link href="/dashboard/prescriptions" className="block">
              <Button
                variant="outline"
                className="w-full justify-start gap-3 h-12"
              >
                <Pill className="w-5 h-5" />
                <div className="text-left">
                  <p className="font-medium">View Prescriptions</p>
                  <p className="text-xs text-muted-foreground">
                    Manage your medications
                  </p>
                </div>
              </Button>
            </Link>

            <Link href="/dashboard/records" className="block">
              <Button
                variant="outline"
                className="w-full justify-start gap-3 h-12"
              >
                <FileText className="w-5 h-5" />
                <div className="text-left">
                  <p className="font-medium">Upload Document</p>
                  <p className="text-xs text-muted-foreground">
                    Add medical records
                  </p>
                </div>
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Your latest health-related updates and changes
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium">Prescription Updated</p>
                <p className="text-xs text-muted-foreground">
                  Lisinopril dosage adjusted by Dr. Sarah Johnson
                </p>
                <p className="text-xs text-muted-foreground">2 hours ago</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Activity className="w-5 h-5 text-blue-500 mt-0.5" />
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium">Lab Results Available</p>
                <p className="text-xs text-muted-foreground">
                  Annual blood work results from Dr. Michael Chen
                </p>
                <p className="text-xs text-muted-foreground">1 day ago</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-500 mt-0.5" />
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium">Appointment Reminder</p>
                <p className="text-xs text-muted-foreground">
                  Checkup with Dr. Emily Rodriguez in 5 days
                </p>
                <p className="text-xs text-muted-foreground">3 days ago</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
