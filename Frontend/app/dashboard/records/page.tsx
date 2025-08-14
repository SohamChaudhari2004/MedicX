"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FileUploader } from "@/components/FileUploader";
import { toast } from "sonner"; // Import toast
import {
  FileText,
  Calendar,
  User,
  Search,
  Filter,
  Download,
  Eye,
  UploadCloud, // Added for upload icon
} from "lucide-react";

// TypeScript interfaces
interface MedicalRecord {
  id: string;
  date: string;
  type:
    | "Prescription"
    | "Consultation"
    | "Lab Report"
    | "Vaccination"
    | "Imaging";
  doctor: string;
  description: string;
  status: "Active" | "Completed" | "Pending";
  fileSize?: string;
}

// Mock data
const mockMedicalHistory: MedicalRecord[] = [
  {
    id: "1",
    date: "2024-01-15",
    type: "Prescription",
    doctor: "Dr. Sarah Johnson",
    description: "Blood pressure medication review and adjustment",
    status: "Active",
    fileSize: "2.3 MB",
  },
  {
    id: "2",
    date: "2024-01-08",
    type: "Lab Report",
    doctor: "Dr. Michael Chen",
    description: "Annual blood work results - Complete metabolic panel",
    status: "Completed",
    fileSize: "1.8 MB",
  },
  {
    id: "3",
    date: "2023-12-22",
    type: "Consultation",
    doctor: "Dr. Emily Rodriguez",
    description: "Routine checkup and health screening examination",
    status: "Completed",
    fileSize: "3.1 MB",
  },
  {
    id: "4",
    date: "2023-12-15",
    type: "Prescription",
    doctor: "Dr. James Wilson",
    description: "Antibiotic course for respiratory infection treatment",
    status: "Completed",
    fileSize: "1.2 MB",
  },
  {
    id: "5",
    date: "2023-11-30",
    type: "Vaccination",
    doctor: "Dr. Lisa Thompson",
    description: "Annual flu vaccination and immunization record",
    status: "Completed",
    fileSize: "0.8 MB",
  },
  {
    id: "6",
    date: "2023-11-10",
    type: "Lab Report",
    doctor: "Dr. Robert Davis",
    description: "Cholesterol and diabetes screening blood tests",
    status: "Completed",
    fileSize: "2.1 MB",
  },
  {
    id: "7",
    date: "2023-10-25",
    type: "Imaging",
    doctor: "Dr. Amanda Foster",
    description: "Chest X-ray for routine health assessment",
    status: "Completed",
    fileSize: "15.2 MB",
  },
  {
    id: "8",
    date: "2023-10-12",
    type: "Consultation",
    doctor: "Dr. Kevin Park",
    description: "Cardiology consultation for heart health evaluation",
    status: "Completed",
    fileSize: "2.7 MB",
  },
];

/**
 * Medical Records Page
 * Comprehensive view of all medical documents and history
 * Includes search, filtering, and file upload functionality
 */
export default function MedicalRecords() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedRecord, setSelectedRecord] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const getRecordIcon = (type: MedicalRecord["type"]) => {
    switch (type) {
      case "Prescription":
        return <FileText className="w-5 h-5" />;
      case "Consultation":
        return <User className="w-5 h-5" />;
      case "Lab Report":
        return <FileText className="w-5 h-5" />;
      case "Vaccination":
        return <Calendar className="w-5 h-5" />;
      case "Imaging":
        return <FileText className="w-5 h-5" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status: MedicalRecord["status"]) => {
    switch (status) {
      case "Active":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "Completed":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "Pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  };

  const filteredRecords = mockMedicalHistory.filter((record) => {
    const matchesSearch =
      record.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.doctor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === "all" || record.type === selectedType;
    return matchesSearch && matchesType;
  });

  const recordTypes = [
    "all",
    ...Array.from(new Set(mockMedicalHistory.map((r) => r.type))),
  ];

  const handleViewRecord = (record: MedicalRecord) => {
    toast.info(`Viewing record: ${record.description}`, {
      description: `Type: ${record.type}, Doctor: ${record.doctor}`,
      duration: 3000,
    });
    // In a real application, this would open a modal or navigate to a detailed view of the document.
  };

  const handleDownloadRecord = (record: MedicalRecord) => {
    toast.success(`Downloading record: ${record.type} from ${record.doctor}`, {
      description: `File: ${record.fileSize || "N/A"}`,
      duration: 3000,
    });
    // In a real application, this would trigger a file download.
  };

  const handleFileUpload = (files: File[]) => {
    console.log("Files uploaded:", files);
    toast.success(`${files.length} file(s) uploaded successfully!`, {
      description: "Your documents are being processed.",
      duration: 3000,
    });
    // In a real application, you would send these files to a backend API.
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <Breadcrumb />

      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold">Medical Records</h1>
        <p className="text-muted-foreground">
          View, search, and manage all your medical documents and history.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Records List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search records, doctors, or descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex gap-2">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-3 py-2 bg-background border border-border rounded-md text-sm focus:ring-1 focus:ring-primary focus:border-primary"
              >
                {recordTypes.map((type) => (
                  <option key={type} value={type}>
                    {type === "all" ? "All Types" : type}
                  </option>
                ))}
              </select>

              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() => {
                  setShowFilters((s) => !s);
                }}
              >
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">Filter</span>
              </Button>
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-3">
              <Card className="p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <p className="text-sm font-medium">Filter by type</p>
                    <div className="flex gap-2">
                      {recordTypes.slice(1).map((type) => (
                        <button
                          key={type}
                          onClick={() => setSelectedType(type)}
                          className={`px-2 py-1 rounded text-sm border ${
                            selectedType === type
                              ? "bg-primary/10 text-primary border-primary/20"
                              : "bg-background border-border text-muted-foreground"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelectedType("all");
                        setShowFilters(false);
                        toast.success("Filters cleared");
                      }}
                    >
                      Clear Filters
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Records Grid */}
          <div className="grid grid-cols-1 gap-4">
            {filteredRecords.map((record) => (
              <Card
                key={record.id}
                className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                  selectedRecord === record.id
                    ? "ring-2 ring-primary bg-primary/5 shadow-md"
                    : "shadow-sm"
                }`}
                onClick={() => setSelectedRecord(record.id)}
              >
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        {getRecordIcon(record.type)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base">
                          {record.type}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          {record.doctor}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={getStatusColor(record.status)}
                    >
                      {record.status}
                    </Badge>
                  </div>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {record.description}
                  </p>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span>{new Date(record.date).toLocaleDateString()}</span>
                      {record.fileSize && <span>{record.fileSize}</span>}
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleViewRecord(record);
                        }}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownloadRecord(record);
                        }}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredRecords.length === 0 && (
            <Card className="shadow-sm">
              <CardContent className="p-8 text-center">
                <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold mb-2">No records found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search terms or filters.
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Panel - Upload & Details */}
        <div className="space-y-6">
          {/* File Upload */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <UploadCloud className="w-5 h-5 text-primary" />
                Upload Documents
              </CardTitle>
              <CardDescription>
                Add new medical records, prescriptions, or lab results
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FileUploader
                onFileUpload={handleFileUpload} // Updated to use the new handler
                maxFiles={3}
                maxSize={25}
                acceptedTypes={[
                  ".pdf",
                  ".jpg",
                  ".jpeg",
                  ".png",
                  ".doc",
                  ".docx",
                ]}
              />
            </CardContent>
          </Card>

          {/* Record Details */}
          {selectedRecord && (
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Record Details</CardTitle>
                <CardDescription>
                  Information about the selected medical record
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {(() => {
                  const record = filteredRecords.find(
                    (r) => r.id === selectedRecord
                  );
                  if (!record) return null;

                  return (
                    <>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          {getRecordIcon(record.type)}
                          <span className="font-medium">{record.type}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {record.description}
                        </p>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Doctor:</span>
                          <span>{record.doctor}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Date:</span>
                          <span>
                            {new Date(record.date).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Status:</span>
                          <Badge
                            variant="outline"
                            className={getStatusColor(record.status)}
                          >
                            {record.status}
                          </Badge>
                        </div>
                        {record.fileSize && (
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">
                              File Size:
                            </span>
                            <span>{record.fileSize}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Button
                          size="sm"
                          className="flex-1 gap-2"
                          onClick={() => handleViewRecord(record)}
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 gap-2"
                          onClick={() => handleDownloadRecord(record)}
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </Button>
                      </div>
                    </>
                  );
                })()}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
