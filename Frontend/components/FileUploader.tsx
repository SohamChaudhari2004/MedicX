"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Upload,
  File,
  X,
  CheckCircle,
  AlertCircle,
  FileText,
  Image as ImageIcon,
} from "lucide-react";

interface UploadFile {
  id: string;
  file: File;
  progress: number;
  status: "pending" | "uploading" | "success" | "error";
  error?: string | undefined | null;
}

interface FileUploaderProps {
  onFileUpload: (files: File[]) => void;
  maxFiles?: number;
  maxSize?: number; // in MB
  acceptedTypes?: string[];
}

/**
 * FileUploader Component
 * Drag-and-drop file uploader with progress tracking and preview
 * Supports multiple file types and provides visual feedback
 */
export function FileUploader({
  onFileUpload,
  maxFiles = 5,
  maxSize = 10,
  acceptedTypes = [".pdf", ".jpg", ".jpeg", ".png", ".doc", ".docx"],
}: FileUploaderProps) {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);

  /**
   * Validates file before upload
   */
  const validateFile = useCallback(
    (file: File): string | undefined => {
      // Check file size
      if (file.size > maxSize * 1024 * 1024) {
        return `File size exceeds ${maxSize}MB limit`;
      }

      // Check file type
      const fileExtension = "." + file.name.split(".").pop()?.toLowerCase();
      if (!acceptedTypes.includes(fileExtension)) {
        return `File type not supported. Accepted types: ${acceptedTypes.join(
          ", "
        )}`;
      }

      return undefined;
    },
    [maxSize, acceptedTypes]
  );

  /**
   * Simulates file upload with progress tracking
   */
  const simulateUpload = useCallback(
    async (uploadFile: UploadFile) => {
      setFiles((prev) =>
        prev.map((f) =>
          f.id === uploadFile.id
            ? { ...f, status: "uploading", progress: 0 }
            : f
        )
      );

      // Simulate upload progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        setFiles((prev) =>
          prev.map((f) => (f.id === uploadFile.id ? { ...f, progress } : f))
        );
      }

      // Simulate success or random error for demo
      const success = Math.random() > 0.1; // 90% success rate

      setFiles((prev) =>
        prev.map((f) =>
          f.id === uploadFile.id
            ? {
                ...f,
                status: success ? "success" : "error",
                error: success ? undefined : "Upload failed. Please try again.",
              }
            : f
        )
      );

      if (success) {
        onFileUpload([uploadFile.file]);
      }
    },
    [onFileUpload]
  );

  // Handles file selection/drop
  const handleFiles = useCallback(
    (fileList: FileList) => {
      const newFiles: UploadFile[] = [];

      Array.from(fileList).forEach((file) => {
        if (files.length + newFiles.length >= maxFiles) {
          return;
        }

        const error = validateFile(file);
        const uf: UploadFile = {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          file,
          progress: 0,
          status: error ? "error" : "pending",
          error: error ?? undefined,
        };

        newFiles.push(uf);
      });

      setFiles((prev) => [...prev, ...newFiles]);

      // Start uploads for valid files
      newFiles.forEach((uploadFile) => {
        if (uploadFile.status === "pending") {
          simulateUpload(uploadFile);
        }
      });
    },
    [files.length, maxFiles, validateFile, simulateUpload]
  );

  // react-dropzone setup
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      // convert acceptedFiles to a FileList-like object
      const fileList = acceptedFiles as unknown as FileList;
      handleFiles(fileList);
    },
    [handleFiles]
  );

  const {
    getRootProps,
    getInputProps,
    isDragActive,
    open: openFileDialog,
  } = useDropzone({ onDrop, noClick: true, multiple: true, maxFiles });

  // (drag/drop handled by react-dropzone)

  /**
   * Removes a file from the list
   */
  const removeFile = (fileId: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  /**
   * Gets file icon based on file type
   */
  const getFileIcon = (filename: string) => {
    const extension = filename.split(".").pop()?.toLowerCase();

    if (["jpg", "jpeg", "png", "gif"].includes(extension || "")) {
      return <ImageIcon className="w-4 h-4" />;
    }

    return <FileText className="w-4 h-4" />;
  };

  /**
   * Formats file size for display
   */
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <Card
        className={`file-drop-zone transition-all duration-200 ${
          isDragOver ? "drag-over" : ""
        }`}
      >
        <CardContent className="p-6 text-center space-y-3">
          <div
            {...getRootProps()}
            className={`cursor-pointer rounded-md p-6 border border-dashed transition-all duration-150 ${
              isDragActive
                ? "bg-primary/5 border-primary"
                : "bg-background border-border"
            }`}
          >
            <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
            <input {...getInputProps({ accept: acceptedTypes.join(",") })} />
            <p className="text-sm font-medium mb-2">
              {isDragActive
                ? "Drop the files here ..."
                : "Drag and drop files here, or click Select Files"}
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              Supported formats: {acceptedTypes.join(", ")} • Max {maxSize}MB
              per file
            </p>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="cursor-pointer"
              onClick={() => openFileDialog()}
            >
              Select Files
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setFiles([])}
              disabled={files.length === 0}
            >
              Clear All
            </Button>

            <Badge variant="secondary" className="text-xs">
              {files.length}/{maxFiles} files
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Files List */}
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((uploadFile) => (
            <Card key={uploadFile.id} className="border-border/50">
              <CardContent className="p-3">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    {getFileIcon(uploadFile.file.name)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium truncate">
                        {uploadFile.file.name}
                      </p>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={
                            uploadFile.status === "success"
                              ? "default"
                              : uploadFile.status === "error"
                              ? "destructive"
                              : uploadFile.status === "uploading"
                              ? "secondary"
                              : "outline"
                          }
                          className="text-xs"
                        >
                          {uploadFile.status === "success" && (
                            <CheckCircle className="w-3 h-3 mr-1" />
                          )}
                          {uploadFile.status === "error" && (
                            <AlertCircle className="w-3 h-3 mr-1" />
                          )}
                          {uploadFile.status.charAt(0).toUpperCase() +
                            uploadFile.status.slice(1)}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(uploadFile.id)}
                          className="h-6 w-6 p-0"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                      <span>{formatFileSize(uploadFile.file.size)}</span>
                      {uploadFile.status === "uploading" && (
                        <span>{uploadFile.progress}%</span>
                      )}
                    </div>

                    {uploadFile.status === "uploading" && (
                      <Progress value={uploadFile.progress} className="h-1" />
                    )}

                    {uploadFile.error && (
                      <p className="text-xs text-destructive mt-1">
                        {uploadFile.error}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
