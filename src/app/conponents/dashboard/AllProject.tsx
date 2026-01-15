"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import Loading from "../ui/Loading";
import Link from "next/link";

type Project = {
  id: string;
  title: string;
  status: string;
  startDate: string;
  endDate: string;
  projectManagerName: string | null;
  projectMangerId: string | null;
  clientName: string | null;
  srsFile: string | null;
};

export default function AllProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);

 
  const fetchProjects = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/project/allProject"
      );
      setProjects(res.data.data);
    } catch (error) {
      toast.error("Failed to fetch projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);


  const handleViewSRS = async (fileName: string) => {
    try {
      const res = await axios.get(
        `http://localhost:3000/project/srs-document/${fileName}`,
        { responseType: "blob" }
      );

      const pdfUrl = URL.createObjectURL(res.data);

      window.open(pdfUrl, "_blank");
    } catch (error) {
      toast.error("Failed to open SRS file");
    }
  };


  const handleUploadSRS = async (projectId: string) => {
    if (!selectedFile) {
      toast.warning("Please select a PDF file");
      return;
    }

    if (selectedFile.type !== "application/pdf") {
      toast.error("Only PDF files are allowed");
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      
      formData.append("report", selectedFile);

      await axios.post(
        `http://localhost:3000/project/report?id=${projectId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("SRS uploaded successfully");

      setSelectedFile(null);
      setOpenProjectId(null);
      fetchProjects();
    } catch (error) {
      toast.error("SRS upload failed");
    } finally {
      setUploading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <Table>
      <TableCaption>A list of all projects</TableCaption>

      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Start Date</TableHead>
          <TableHead>End Date</TableHead>
          <TableHead>Manager ID</TableHead>
          <TableHead>SRS</TableHead>
          <TableHead>Upload SRS</TableHead>
          <TableHead>Details</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {projects.map((project) => (
          <TableRow key={project.id}>
            <TableCell className="font-medium">
              {project.title}
            </TableCell>

            <TableCell>{project.status}</TableCell>
            <TableCell>{project.startDate}</TableCell>
            <TableCell>{project.endDate}</TableCell>
            <TableCell>
              {project.projectMangerId ?? "N/A"}
            </TableCell>

            {/* View SRS */}
            <TableCell>
              {project.srsFile ? (
                <span
                  className="text-blue-600 underline cursor-pointer"
                  onClick={() => handleViewSRS(project.srsFile!)}
                >
                  View
                </span>
              ) : (
                "N/A"
              )}
            </TableCell>

            {/* Upload SRS */}
            <TableCell>
              {!project.srsFile ? (
                <Popover
                  open={openProjectId === project.id}
                  onOpenChange={(open) =>
                    setOpenProjectId(open ? project.id : null)
                  }
                >
                  <PopoverTrigger asChild>
                    <Button size="sm" variant="outline">
                      Upload SRS
                    </Button>
                  </PopoverTrigger>

                  <PopoverContent className="w-72 space-y-3">
                    <Input
                      type="file"
                      accept="application/pdf"
                      onChange={(e) =>
                        setSelectedFile(
                          e?.target?.files?.[0] || null
                        )
                      }
                    />

                    <Button
                      size="sm"
                      className="w-full"
                      disabled={uploading}
                      onClick={() =>
                        handleUploadSRS(project.id)
                      }
                    >
                      {uploading ? "Uploading..." : "Submit"}
                    </Button>
                  </PopoverContent>
                </Popover>
              ) : (
                "Already uploaded"
              )}
            </TableCell>
              {/* details */}
            <TableCell>
              <Link href={`/project/${project?.id}`}>
              <Button variant="ghost"
                      size="sm"
                      className="text-blue-600 underline cursor-pointer"
                    >
                      View Details
                    </Button>
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
