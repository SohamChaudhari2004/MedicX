"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/Breadcrumb";
import { toast } from "sonner"; // Import toast
import {
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Bell,
  Shield,
  Download,
  Trash2,
  Save,
  Edit,
  KeyRound, // Added for Change Password
  FileDown, // Added for Download Data
} from "lucide-react";

/**
 * Profile Page
 * User account management, settings, and preferences
 * Includes personal information, notifications, and privacy settings
 */
export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [notifications, setNotifications] = useState({
    medicationReminders: true,
    appointmentReminders: true,
    labResults: true,
    healthInsights: false,
    marketingEmails: false,
  });

  const [profileData, setProfileData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    dateOfBirth: "1985-06-15",
    address: "123 Main St, Anytown, ST 12345",
    emergencyContact: "Jane Doe - (555) 987-6543",
    allergies: "Penicillin, Shellfish",
    medicalConditions: "Hypertension, Type 2 Diabetes",
  });

  const handleSave = () => {
    // TODO: Save profile data to backend
    console.log("Saving profile data:", profileData);
    toast.success("Profile updated successfully!");
    setIsEditing(false);
  };

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications((prev) => ({ ...prev, [key]: value }));
    toast.info(
      `Notification preference for '${key
        .replace(/([A-Z])/g, " $1")
        .toLowerCase()}' ${value ? "enabled" : "disabled"}.`
    );
    // TODO: Save notification preferences to backend
  };

  const handleChangePassword = () => {
    toast.info("Change password functionality is not yet implemented.", {
      description: "A dialog or new page for password reset would appear here.",
    });
    // In a real app, this would open a password change modal/form.
  };

  const handleDownloadData = () => {
    toast.success("Your data download has started!", {
      description: "A file containing your profile data will be prepared.",
    });
    // In a real app, this would trigger a data export.
  };

  const handleDeleteAccount = () => {
    toast.error("Account deletion is a permanent action.", {
      description: "A confirmation dialog would appear here before proceeding.",
      action: {
        label: "Confirm",
        onClick: () =>
          toast.success("Account deletion initiated (mock action)."),
      },
      duration: 5000,
    });
    // In a real app, this would open a confirmation dialog before deleting the account.
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <Breadcrumb />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold">Profile & Settings</h1>
          <p className="text-muted-foreground">
            Manage your account information, preferences, and privacy settings.
          </p>
        </div>

        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button onClick={handleSave} className="gap-2">
                <Save className="w-4 h-4" />
                Save Changes
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)} className="gap-2">
              <Edit className="w-4 h-4" />
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Profile Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Personal Information
              </CardTitle>
              <CardDescription>
                Your basic account and contact information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={profileData.firstName}
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        firstName: e.target.value,
                      }))
                    }
                    disabled={!isEditing}
                    className="focus-visible:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={profileData.lastName}
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        lastName: e.target.value,
                      }))
                    }
                    disabled={!isEditing}
                    className="focus-visible:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="flex gap-2 items-center">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    disabled={!isEditing}
                    className="flex-1 focus-visible:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="flex gap-2 items-center">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    value={profileData.phone}
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        phone: e.target.value,
                      }))
                    }
                    disabled={!isEditing}
                    className="flex-1 focus-visible:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <div className="flex gap-2 items-center">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={profileData.dateOfBirth}
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        dateOfBirth: e.target.value,
                      }))
                    }
                    disabled={!isEditing}
                    className="flex-1 focus-visible:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <div className="flex gap-2 items-center">
                  <MapPin className="w-4 h-4 text-muted-foreground self-start mt-2" />
                  <Textarea
                    id="address"
                    value={profileData.address}
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        address: e.target.value,
                      }))
                    }
                    disabled={!isEditing}
                    placeholder="Enter your address..."
                    className="flex-1 min-h-[80px] focus-visible:ring-primary"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Medical Information */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Pill className="w-5 h-5 text-primary" /> {/* Changed icon */}
                Medical Information
              </CardTitle>
              <CardDescription>
                Important medical details for healthcare providers
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="emergencyContact">Emergency Contact</Label>
                <Input
                  id="emergencyContact"
                  value={profileData.emergencyContact}
                  onChange={(e) =>
                    setProfileData((prev) => ({
                      ...prev,
                      emergencyContact: e.target.value,
                    }))
                  }
                  disabled={!isEditing}
                  className="focus-visible:ring-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="allergies">Allergies</Label>
                <Textarea
                  id="allergies"
                  value={profileData.allergies}
                  onChange={(e) =>
                    setProfileData((prev) => ({
                      ...prev,
                      allergies: e.target.value,
                    }))
                  }
                  disabled={!isEditing}
                  placeholder="List any known allergies..."
                  className="min-h-[80px] focus-visible:ring-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="medicalConditions">Medical Conditions</Label>
                <Textarea
                  id="medicalConditions"
                  value={profileData.medicalConditions}
                  onChange={(e) =>
                    setProfileData((prev) => ({
                      ...prev,
                      medicalConditions: e.target.value,
                    }))
                  }
                  disabled={!isEditing}
                  placeholder="List any ongoing medical conditions..."
                  className="min-h-[80px] focus-visible:ring-primary"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - Settings & Preferences */}
        <div className="space-y-6">
          {/* Account Status */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Account Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Account Type</span>
                <Badge variant="default" className="bg-primary/20 text-primary">
                  Premium
                </Badge>{" "}
                {/* Enhanced badge */}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Member Since</span>
                <span className="text-sm text-muted-foreground">Jan 2024</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Verification</span>
                <Badge
                  variant="outline"
                  className="bg-green-500/10 text-green-500 border-green-500/20"
                >
                  Verified
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Bell className="w-5 h-5 text-primary" />
                Notifications
              </CardTitle>
              <CardDescription>
                Manage your notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">
                      {key
                        .replace(/([A-Z])/g, " $1")
                        .replace(/^./, (str) => str.toUpperCase())}
                    </Label>
                  </div>
                  <Switch
                    checked={value}
                    onCheckedChange={(checked) =>
                      handleNotificationChange(key, checked)
                    }
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Privacy & Security */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Shield className="w-5 h-5 text-primary" />
                Privacy & Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant="outline"
                size="sm"
                className="w-full gap-2"
                onClick={handleChangePassword}
              >
                <KeyRound className="w-4 h-4" />
                Change Password
              </Button>

              <Button
                variant="outline"
                size="sm"
                className="w-full gap-2"
                onClick={handleDownloadData}
              >
                <FileDown className="w-4 h-4" />
                Download My Data
              </Button>

              <Separator />

              <Button
                variant="destructive"
                size="sm"
                className="w-full gap-2"
                onClick={handleDeleteAccount}
              >
                <Trash2 className="w-4 h-4" />
                Delete Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
