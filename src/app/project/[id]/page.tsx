"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";


import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Loading from "../../conponents/ui/Loading";

type ProjectDetails = {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  status: string;
  teamId: string[];
  isActive: boolean;
  clientName: string | null;
  projectMangerName: string | null;
  projectMangerId: string | null;
  clientNumber?: string | null;
  srsFile?: string | null;
};

const STATUS_OPTIONS = [
  "PLANNED",
  "IN_PROGRESS",
  "COMPLETED",
  "ON_HOLD",
];

export default function ProjectById() {
  const { id } = useParams();
  const router = useRouter();

  const [project, setProject] = useState<ProjectDetails | null>(null);
  const [loading, setLoading] = useState(true);

  const [status, setStatus] = useState("");
  const [updating, setUpdating] = useState(false);
  const [openStatusPopover, setOpenStatusPopover] =useState(false);

  const fetchProjectDetails = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/project/projectDetails/${id}`
      );
      setProject(res.data.data);
      setStatus(res.data.data.status);
    } catch (error) {
      toast.error("Failed to load project details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchProjectDetails();
  }, [id]);

  
  const handleUpdateStatus = async () => {
    try {
      setUpdating(true);

      const res = await axios.patch(
        `http://localhost:3000/project/updateStatus/${id}`,
        { status }
      );
       console.log(res)
      toast.success("Project status updated");
      setOpenStatusPopover(false);
      fetchProjectDetails();
    } catch (error) {
      console.log(error)
      toast.error("Failed to update status");
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteProject = () => {
  toast.warning("Delete this project?", {
    description: "This action cannot be undone.",
    action: {
      label: "Delete",
      onClick: async () => {
        try {
          const res =await axios.delete(
            `http://localhost:3000/project/${id}`
          );
          console.log(res)
          toast.success("Project deleted");
          router.push("/");
        } catch (error) {
          console.log(error)
          toast.error("Failed to delete project");
        }
      },
    },
  });
};


  if (loading) return <Loading />;
  if (!project) return null;

  const showValue = (value?: string | null) =>
    value && value !== "" ? value : "N/A";

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">
          Project Details
        </h1>

        <div className="flex gap-3">
          {/* Update Status */}
          <Popover
            open={openStatusPopover}
            onOpenChange={setOpenStatusPopover}
          >
            <PopoverTrigger asChild>
              <Button variant="outline">
                Update Status
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-64 space-y-4">
              <Select
                value={status}
                onValueChange={setStatus}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>

                <SelectContent>
                  {STATUS_OPTIONS.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                className="w-full"
                disabled={updating}
                onClick={handleUpdateStatus}
              >
                {updating ? "Updating..." : "Save"}
              </Button>
            </PopoverContent>
          </Popover>

          {/* Delete Project */}
          <Button
            variant="destructive"
            onClick={handleDeleteProject}
          >
            Delete Project
          </Button>
        </div>
      </div>

      {/* Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border rounded-lg p-6 bg-white">
        <Detail label="Title" value={project.title} />
        <Detail label="Status" value={project.status} />
        <Detail label="Start Date" value={project.startDate} />
        <Detail label="End Date" value={project.endDate} />
        <Detail
          label="Project Manager"
          value={showValue(project.projectMangerName)}
        />
        <Detail
          label="Manager ID"
          value={showValue(project.projectMangerId)}
        />
        <Detail
          label="Client Name"
          value={showValue(project.clientName)}
        />
        <Detail
          label="Client Number"
          value={showValue(project.clientNumber)}
        />
        <Detail
          label="SRS File"
          value={showValue(project.srsFile)}
        />
        <Detail
          label="Active"
          value={project.isActive ? "Yes" : "No"}
        />
      </div>

      {/* Description */}
      <div className="border rounded-lg p-6 bg-white">
        <h2 className="text-xl font-semibold mb-2">
          Description
        </h2>
        <p className="text-gray-700">
          {project.description || "No description available"}
        </p>
      </div>
    </div>
  );
}

// 🔹 Detail row component
function Detail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-base font-medium">{value}</p>
    </div>
  );
}
