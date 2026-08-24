"use client";

import { useEffect, useState } from "react";
import { seedDatabase } from "@/lib/db";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => { seedDatabase().finally(() => setReady(true)); }, []);
  if (!ready) return <div className="grid min-h-screen place-items-center bg-[#f7f8fb]"><div className="space-y-4 text-center"><div className="mx-auto size-9 animate-spin rounded-full border-2 border-violet-200 border-t-violet-600"/><p className="text-sm text-slate-500">Preparing your creator workspace…</p></div></div>;
  return <>{children}<Toaster position="bottom-right" richColors /></>;
}
