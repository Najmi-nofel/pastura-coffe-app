// "use client";

import AppSidebar from "@/components/AppSidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
      className="bg-sidebar"
    >
      <AppSidebar />
      <SidebarInset className="mt-4 mr-2 bg-background border border-sidebar-border rounded-t-xl flex flex-col">
        {children}
        <Toaster />
      </SidebarInset>
    </SidebarProvider>
  );
}
