"use client";

import { AlertTriangle } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

interface ErrorCardProps {
  message?: string;
  error?: Error;
}

export default function ErrorCard({ error, message }: ErrorCardProps) {
  const router = useRouter();
  return (
    <div className="flex h-full w-full flex-1 flex-col items-center justify-center gap-4 p-6 rounded-xl border border-red-200 text-red-700 text-center shadow-sm">
      <AlertTriangle className="w-10 h-10 text-red-600" />
      <p className="text-base font-medium">
        {message || error?.message || "Something went wrong!"}
      </p>
      <Button variant="outline" onClick={() => router.refresh()}>
        Try again
      </Button>
    </div>
  );
}
