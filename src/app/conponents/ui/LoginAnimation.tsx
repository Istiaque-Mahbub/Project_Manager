"use client"
import Lottie from "lottie-react"
import animationData from "@/public/unifize-management.json";
 

export default function LoginAnimation() {
  return (
    <div>
        <Lottie animationData={animationData} loop={true} />
    </div>
  )
}
