"use client";

import { RequireAuth } from "@/components/providers/require-auth";
import { AppShell } from "@/components/layout/app-shell";

export default function DashboardPage() { 
  return (
    <RequireAuth>
      <AppShell hideHeader>
        <div className="flex flex-col items-center justify-center gap-4">
          <h2 className="text-2xl font-bold">Welcome to your DevPilot</h2>
        </div>
      </AppShell>
    </RequireAuth>
  );
}