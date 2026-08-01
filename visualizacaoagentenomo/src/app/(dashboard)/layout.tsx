import { Suspense } from "react";
import { PlatformHeader } from "@/components/layout/platform-header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#EEF2FF]">
      <Suspense
        fallback={
          <div className="h-[132px] bg-primary" aria-hidden />
        }
      >
        <PlatformHeader />
      </Suspense>
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6">
        {children}
      </div>
    </div>
  );
}
