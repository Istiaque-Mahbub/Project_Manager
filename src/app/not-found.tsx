"use client"; // must be client for Lottie

import Lottie from "lottie-react";
import Link from "next/link";
import animationData from "@/public/No-Data.json";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center px-4">
      <div className="w-80 sm:w-96">
        <Lottie animationData={animationData} loop={true} />
      </div>

      <h1 className="mt-6 text-4xl font-bold">404 – Page Not Found</h1>
      <p className="mt-2 text-gray-500">
        The page you’re looking for doesn’t exist.
      </p>

      <Link
        href="/"
        className="mt-6 rounded bg-black px-4 py-2 text-white hover:bg-gray-800"
      >
        Go Home
      </Link>
    </main>
  );
}
