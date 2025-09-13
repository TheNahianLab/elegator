import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AdminLayout } from "./components/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import GamesManagement from "./pages/GamesManagement";
import UsersManagement from "./pages/UsersManagement";
import TransactionsManagement from "./pages/TransactionsManagement";
import ContentEditor from "./pages/ContentEditor";
import AdminLogin from "./pages/AdminLogin";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = localStorage.getItem("isAdminAuthenticated") === "true";
  console.log("🛡️ ProtectedRoute check - isAuthenticated:", isAuthenticated);
  
  if (!isAuthenticated) {
    console.log("🚫 Not authenticated, showing login page");
    return <AdminLogin />;
  }
  
  console.log("✅ Authenticated, showing admin layout");
  return <AdminLayout>{children}</AdminLayout>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<AdminLogin />} />
          <Route path="/" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="/games" element={<ProtectedRoute><GamesManagement /></ProtectedRoute>} />
          <Route path="/users" element={<ProtectedRoute><UsersManagement /></ProtectedRoute>} />
          <Route path="/transactions" element={<ProtectedRoute><TransactionsManagement /></ProtectedRoute>} />
          <Route path="/content" element={<ProtectedRoute><ContentEditor /></ProtectedRoute>} />
          <Route path="/analytics" element={<ProtectedRoute><div className="text-center py-8">Analytics page coming soon...</div></ProtectedRoute>} />
          <Route path="/live-stats" element={<ProtectedRoute><div className="text-center py-8">Live stats coming soon...</div></ProtectedRoute>} />
          <Route path="/security" element={<ProtectedRoute><div className="text-center py-8">Security settings coming soon...</div></ProtectedRoute>} />
          <Route path="/notifications" element={<ProtectedRoute><div className="text-center py-8">Notifications management coming soon...</div></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><div className="text-center py-8">Settings page coming soon...</div></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
