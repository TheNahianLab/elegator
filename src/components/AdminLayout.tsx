import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebar } from "./AdminSidebar";
import { Toaster } from "@/components/ui/toaster";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AdminSidebar />
        
        <main className="flex-1 flex flex-col">
          <header className="h-14 border-b bg-card/50 backdrop-blur-sm flex items-center px-4 sticky top-0 z-10">
            <SidebarTrigger className="mr-4" />
            <h1 className="text-lg font-semibold bg-gradient-to-r from-betting-primary to-betting-secondary bg-clip-text text-transparent">
              Betting Admin Panel
            </h1>
            <div className="ml-auto flex items-center gap-2">
              <div className="text-sm text-muted-foreground">
                Welcome, <span className="font-medium text-foreground">Admin</span>
              </div>
            </div>
          </header>
          
          <div className="flex-1 p-6">
            <div className="fade-in">
              {children}
            </div>
          </div>
        </main>
      </div>
      <Toaster />
    </SidebarProvider>
  );
}