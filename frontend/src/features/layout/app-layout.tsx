"use client";

import { SidebarInset, SidebarProvider } from "@/shared/components/ui/sidebar";
import { AppSidebar } from "../sidebar/app-sidebar";
import { AppHeader } from "../header/app-header";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/shared/api/query-client";
import { Toaster } from "sonner";
import { ErrorBoundary } from "@/shared/components/error-boundary";
import { cn } from "@/shared/lib/utils";

export const AppLayout = ({
  children,
  ...props
}: React.ComponentProps<typeof SidebarInset>) => {
  return (
    <QueryClientProvider client={queryClient}>
      <SidebarProvider
        defaultOpen={false}
        className="h-svh min-h-0 overflow-hidden"
      >
        <AppSidebar />
        <SidebarInset
          {...props}
          className={cn("min-h-0 overflow-y-auto", props.className)}
        >
          <AppHeader />
          <ErrorBoundary>{children}</ErrorBoundary>
          <Toaster position="top-center" duration={3000} richColors={true} />
        </SidebarInset>
      </SidebarProvider>
    </QueryClientProvider>
  );
};
