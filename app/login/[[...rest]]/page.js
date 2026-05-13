"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to home page - login is now only accessible via modal
    router.push("/");
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#020617]">
      <div className="text-center">
        <p className="text-gray-400">Redirecting...</p>
      </div>
    </div>
  );
}