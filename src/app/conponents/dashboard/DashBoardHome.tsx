"use client";

import axios from "axios";
import Lottie from "lottie-react";
import { useEffect, useState } from "react";
import animationData from "@/public/Business Intelligence.json";
import Loading from "../ui/Loading";

type DashBoardHomeProps = {
  email: string | null;
};

type Project = {
  id: string;
  title: string;
  status: "PLANNED" | "IN_PROGRESS" | "COMPLETED" | "ON_HOLD";
  isActive: boolean;
};

export default function DashBoardHome({ email }: DashBoardHomeProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const [plannedCount, setPlannedCount] = useState(0);
  const [inProgressCount, setInProgressCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [onHoldCount, setOnHoldCount] = useState(0);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/project/allProject"
        );

        const data: Project[] = response.data.data;

        setProjects(data);

        setPlannedCount(
          data.filter((p) => p.status === "PLANNED").length
        );
        setInProgressCount(
          data.filter((p) => p.status === "IN_PROGRESS").length
        );
        setCompletedCount(
          data.filter((p) => p.status === "COMPLETED").length
        );
        setOnHoldCount(
          data.filter((p) => p.status === "ON_HOLD").length
        );
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) {
    <Loading/>
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h2 className="text-2xl font-bold">
          Dashboard Home {email}
        </h2>
        <p className="text-gray-600">
          Welcome to your ERP dashboard overview.
        </p>
      </div>

      {/*  LOTTIE BANNER */}
      <div className="w-full max-w-4xl mx-auto">
        <Lottie
          animationData={animationData}
          loop
          className="h-64"
        />
      </div>

      {/* 🔥 STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-6">
        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
          <h3 className="text-sm text-gray-500">Total Projects</h3>
          <p className="text-3xl font-extrabold text-indigo-600">
            {projects.length}
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
          <h3 className="text-sm text-gray-500">Planned</h3>
          <p className="text-3xl font-extrabold text-orange-500">
            {plannedCount}
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
          <h3 className="text-sm text-gray-500">In Progress</h3>
          <p className="text-3xl font-extrabold text-blue-600">
            {inProgressCount}
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
          <h3 className="text-sm text-gray-500">Completed</h3>
          <p className="text-3xl font-extrabold text-green-600">
            {completedCount}
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
          <h3 className="text-sm text-gray-500">On Hold</h3>
          <p className="text-3xl font-extrabold text-red-500">
            {onHoldCount}
          </p>
        </div>
      </div>
    </div>
  );
}
