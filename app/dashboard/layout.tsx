import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/dashboard/dashboardSidebar"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider className="min-h-[calc(100svh-4rem)] bg-[#f8fafc]">
      <DashboardSidebar />
      <main className="flex min-w-0 flex-1 flex-col bg-[#f8fafc]">
        <div className="flex h-12 items-center border-b border-slate-200/80 bg-white px-4">
          <SidebarTrigger className="cursor-pointer text-slate-700 hover:bg-slate-100 hover:text-[#005c8a]" />
        </div>
        <div className="flex-1">{children}</div>
      </main>
    </SidebarProvider>
  )
}
