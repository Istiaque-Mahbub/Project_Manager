"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import DashBoardHome from "../../conponents/dashboard/DashBoardHome";
import UpdatePassword from "../../conponents/dashboard/UpdatePassword";
import Logo from "@/public/Logo";
import Link from "next/link";
import axios from "axios";
import { toast } from "sonner";
import { AddProject } from "../../conponents/dashboard/AddProject";
import AllProjects from "../../conponents/dashboard/AllProject";



export default function Dashboard() {
  const query = useSearchParams();
  const email = query.get("email");
  const accessToken = query.get("accessToken");
  const router = useRouter()

  const [activeTab, setActiveTab] = useState("home");

  if (!accessToken) {
    redirect("/project/login")
  }


  const handleLogout = async() =>{
    try {
        const toastId = toast.loading("Logout.......")
        const res = await axios.post("http://localhost:3000/project/logout")
        if(res.data.success){
            toast.success(res?.data?.message || "Logout successfully",{id:toastId})
            localStorage.removeItem("token")
            router.push("/")
        }
        if(!res.data.success){
            toast.error(res?.data?.message || "Logout failed",{id:toastId})
        }
    } catch (error) {
        toast.error("Something went wrong")
        console.log(error)
    }
  }


  return (
    
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-100 p-4 flex flex-col">
        <Link href="/" className="w-full flex justify-center"><Logo/></Link>
  <h1 className="text-2xl font-bold mb-6 text-orange-400 text-center"> ERP SYSTEM</h1>

  {/* Top Menu */}
  <ul className="space-y-2">
    <li>
      <Button
        variant={activeTab === "home" ? "default" : "ghost"}
        onClick={() => setActiveTab("home")}
        className="w-full justify-center"
      >
        Home
      </Button>
    </li>

    <li>
      <Button
        variant={activeTab === "allProjects" ? "default" : "ghost"}
        onClick={() => setActiveTab("allProjects")}
        className="w-full justify-center"
      >
        All Projects
      </Button>
    </li>


    <li>
      <Button
        variant={activeTab === "addProject" ? "default" : "ghost"}
        onClick={() => setActiveTab("addProject")}
        className="w-full justify-center"
      >
        Add Project
      </Button>
    </li>

    <li>
      <Button
        variant={activeTab === "updateUser" ? "default" : "ghost"}
        onClick={() => setActiveTab("updateUser")}
        className="w-full justify-center"
      >
        Update User Password
      </Button>
    </li>

    
  </ul>

  {/*  Logout */}
  <ul className="mt-auto pt-4 border-t">
    <li>
      <Button
        variant="destructive"
        className="w-full justify-center"
        onClick={handleLogout}
      >
        Logout
      </Button>
    </li>
  </ul>
</aside>


      {/*  Content */}
      <main className="flex-1 p-6 bg-gray-50 overflow-auto">
        {activeTab === "home" && <DashBoardHome email={email} />}
        {activeTab === "updateUser" && <UpdatePassword />}
        {activeTab === "allProjects" && <AllProjects/>}
        {activeTab === "addProject" && <AddProject/>}
  
      </main>
    </div>
  );
}
