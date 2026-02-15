"use client";

import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function LogoutButton() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <Button
      variant="ghost"
      className="gap-2"
      disabled={isLoading}
      onClick={async () => {
        setIsLoading(true);
        await signOut({ callbackUrl: "/login" });
      }}
    >
      <LogOut className="h-4 w-4" />
      {isLoading ? "Keluar..." : "Keluar"}
    </Button>
  );
}
