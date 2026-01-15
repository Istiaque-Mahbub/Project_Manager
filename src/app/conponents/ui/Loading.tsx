"use client"
import Lottie from "lottie-react"
import animationData from "@/public/Loading Files.json";

export default function Loading() {
  return (
    <div>
       <div>
        <Lottie animationData={animationData} loop={true} />
    </div> 
    </div>
  )
}
