"use client";

import { useState, useEffect, useRef, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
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
import { PrescriptionTable } from "@/components/PrescriptionTable";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FileUploader } from "@/components/FileUploader";
import {
  Pill,
  Clock,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Plus,
} from "lucide-react";

// TypeScript interfaces
interface PrescriptionData {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  medications: Array<{
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions?: string;
    daysRemaining?: number;
    refillsLeft?: number;
  }>;
}

// Mock data
const mockPrescriptionData: PrescriptionData = {
  id: "1",
  patientName: "John Doe",
  doctorName: "Dr. Sarah Johnson",
  date: "2024-01-15",
  medications: [
    {
      name: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      duration: "30 days",
      instructions: "Take with food in the morning",
      daysRemaining: 22,
      refillsLeft: 2,
    },
    {
      name: "Metformin",
      dosage: "500mg",
      frequency: "Twice daily",
      duration: "30 days",
      instructions: "Take with meals",
      daysRemaining: 18,
      refillsLeft: 1,
    },
    {
      name: "Atorvastatin",
      dosage: "20mg",
      frequency: "Once daily",
      duration: "30 days",
      instructions: "Take at bedtime",
      daysRemaining: 5,
      refillsLeft: 0,
    },
  ],
};

const upcomingRefills = [
  {
    medication: "Atorvastatin",
    daysUntilRefill: 5,
    pharmacy: "CVS Pharmacy",
    status: "urgent",
  },
  {
    medication: "Metformin",
    daysUntilRefill: 18,
    pharmacy: "Walgreens",
    status: "normal",
  },
  {
    medication: "Lisinopril",
    daysUntilRefill: 22,
    pharmacy: "CVS Pharmacy",
    status: "normal",
  },
];

/**
 * Prescriptions Page
 * Dedicated page for managing prescriptions and medications
 * Includes detailed medication information and refill tracking
 */
export default function Prescriptions() {
  const [prescriptionData, setPrescriptionData] =
    useState<PrescriptionData | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [patientName, setPatientName] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [prescriptionDate, setPrescriptionDate] = useState("");
  const [medicationsText, setMedicationsText] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(true);
  const [remindersEnabled, setRemindersEnabled] = useState(false);
  const router = useRouter();

  // Simulate data fetching
  useEffect(() => {
    const fetchPrescriptionData = async () => {
      setLoading(true);
      // TODO: Replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setPrescriptionData(mockPrescriptionData);
      setLoading(false);
    };

    fetchPrescriptionData();
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <Breadcrumb />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold">Prescriptions</h1>
          <p className="text-muted-foreground">
            Manage your medications, track refills, and view dosage information.
          </p>
        </div>

        <div className="w-full sm:w-auto">
          <Button
            className="gap-2 w-full sm:w-auto"
            onClick={() => setIsDialogOpen(true)}
          >
            <Plus className="w-4 h-4" />
            Add Prescription
          </Button>

          {/* Dialog: Add Prescription */}
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Prescription</DialogTitle>
                <DialogDescription>
                  Create a new prescription and attach any supporting documents
                  (prescription images, PDF, etc.).
                </DialogDescription>
              </DialogHeader>

              <form
                onSubmit={async (e: FormEvent) => {
                  e.preventDefault();

                  try {
                    const fd = new FormData();
                    fd.append("patientName", patientName);
                    fd.append("doctorName", doctorName);
                    fd.append("date", prescriptionDate);
                    fd.append("medications", medicationsText);

                    // append files from file input
                    const inputFiles = fileInputRef.current?.files;
                    if (inputFiles) {
                      Array.from(inputFiles).forEach((f) =>
                        fd.append("attachments", f)
                      );
                    }

                    const res = await fetch("/api/prescriptions", {
                      method: "POST",
                      body: fd,
                    });

                    if (!res.ok) {
                      const err = await res.text();
                      throw new Error(err || "Upload failed");
                    }

                    const body = await res.json();
                    toast.success("Prescription added");

                    // Optimistically add to local state so user sees it right away
                    const newPrescription: PrescriptionData = {
                      id: body?.id || Date.now().toString(),
                      patientName: patientName || "Unknown",
                      doctorName: doctorName || "Unknown",
                      date: prescriptionDate || new Date().toISOString(),
                      medications: medicationsText
                        ? medicationsText.split("\n").map((line) => ({
                            name: line,
                            dosage: "",
                            frequency: "",
                            duration: "",
                          }))
                        : [],
                    };

                    setPrescriptionData(newPrescription);
                    setIsDialogOpen(false);
                    // reset form
                    setPatientName("");
                    setDoctorName("");
                    setPrescriptionDate("");
                    setMedicationsText("");
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  } catch (err: any) {
                    console.error(err);
                    toast.error(err?.message || "Failed to add prescription");
                  }
                }}
              >
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Patient name"
                      className="w-full rounded-md border px-3 py-2"
                    />
                    <input
                      required
                      value={doctorName}
                      onChange={(e) => setDoctorName(e.target.value)}
                      placeholder="Prescribing doctor"
                      className="w-full rounded-md border px-3 py-2"
                    />
                  </div>

                  <div>
                    <input
                      type="date"
                      value={prescriptionDate}
                      onChange={(e) => setPrescriptionDate(e.target.value)}
                      className="w-full rounded-md border px-3 py-2"
                    />
                  </div>

                  <div>
                    <textarea
                      value={medicationsText}
                      onChange={(e) => setMedicationsText(e.target.value)}
                      placeholder={"List medications, one per line"}
                      className="w-full rounded-md border px-3 py-2 h-28"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-1 block">
                      Attachments
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                      className="w-full"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      You can attach images or PDFs of the prescription.
                    </p>
                  </div>
                </div>

                <DialogFooter className="mt-4">
                  <div className="flex justify-end gap-2 w-full">
                    <Button
                      variant="ghost"
                      onClick={() => setIsDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button type="submit">Save Prescription</Button>
                  </div>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Active Medications
                </p>
                <p className="text-2xl font-bold">3</p>
              </div>
              <Pill className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Refills Needed
                </p>
                <p className="text-2xl font-bold text-orange-500">1</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Next Dose
                </p>
                <p className="text-2xl font-bold">2h</p>
                <p className="text-xs text-muted-foreground">Metformin</p>
              </div>
              <Clock className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Adherence Rate
                </p>
                <p className="text-2xl font-bold text-green-500">94%</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Prescription Details */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Pill className="w-5 h-5 text-primary" />
                Current Medications
              </CardTitle>
              <CardDescription>
                Detailed information about your active prescriptions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PrescriptionTable data={prescriptionData} loading={loading} />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - Refills & Reminders */}
        <div className="space-y-6">
          {/* Upcoming Refills */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="w-5 h-5" />
                Upcoming Refills
              </CardTitle>
              <CardDescription>
                Track when your medications need to be refilled
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingRefills.map((refill, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                >
                  <div className="space-y-1">
                    <p className="font-medium text-sm">{refill.medication}</p>
                    <p className="text-xs text-muted-foreground">
                      {refill.pharmacy}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge
                      variant={
                        refill.status === "urgent" ? "destructive" : "secondary"
                      }
                      className="text-xs"
                    >
                      {refill.daysUntilRefill} days
                    </Badge>
                  </div>
                </div>
              ))}

              <Button
                variant="outline"
                size="sm"
                className="w-full gap-2"
                onClick={() => {
                  setRemindersEnabled(true);
                  toast.success(
                    "Refill reminders set — you will be notified before refills"
                  );
                }}
              >
                <Calendar className="w-4 h-4" />
                Set Refill Reminders
              </Button>
            </CardContent>
          </Card>

          {/* Medication Reminders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Clock className="w-5 h-5" />
                {"Today's Schedule"}
              </CardTitle>
              <CardDescription>
                Your medication schedule for today
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Lisinopril</p>
                  <p className="text-xs text-muted-foreground">Morning dose</p>
                </div>
                <Badge
                  variant="outline"
                  className="bg-green-500/10 text-green-500 border-green-500/20"
                >
                  Taken
                </Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Metformin</p>
                  <p className="text-xs text-muted-foreground">Lunch dose</p>
                </div>
                <Badge
                  variant="outline"
                  className="bg-blue-500/10 text-blue-500 border-blue-500/20"
                >
                  2:00 PM
                </Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Atorvastatin</p>
                  <p className="text-xs text-muted-foreground">Bedtime dose</p>
                </div>
                <Badge variant="secondary">10:00 PM</Badge>
              </div>

              <Button
                variant="outline"
                size="sm"
                className="w-full gap-2"
                onClick={() => {
                  if (!remindersEnabled) {
                    toast.info(
                      "No reminders are set yet — set reminders first"
                    );
                    return;
                  }

                  // For now show a simple toast and navigate to a (future) reminders page
                  toast.success("Opening reminders manager (demo)");
                  router.push("/dashboard/prescriptions/reminders");
                }}
              >
                <Clock className="w-4 h-4" />
                Manage Reminders
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
