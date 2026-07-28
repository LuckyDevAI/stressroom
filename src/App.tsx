import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Auth from "./pages/Auth.tsx";
import { AuthProvider } from "@/hooks/useAuth";
import PaywallGate from "@/components/PaywallGate";
import AgeDisclaimerGate from "@/components/AgeDisclaimerGate";
import { SafeModeProvider } from "@/hooks/useSafeMode";
import AdminGate from "@/components/admin/AdminGate";
import AdminLayout from "@/components/admin/AdminLayout";
import Overview from "./pages/admin/Overview";
import AdminUsers from "./pages/admin/Users";
import AdminPayments from "./pages/admin/Payments";
import AdminEvents from "./pages/admin/Events";
import AdminSettings from "./pages/admin/Settings";
import AdminStatus from "./pages/admin/Status";
import Legal from "./pages/legal/Legal";
import { Navigate } from "react-router-dom";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <SafeModeProvider>
          <Routes>
            <Route path="/auth" element={<Auth />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/terms" element={<Navigate to="/legal#terms" replace />} />
            <Route path="/privacy" element={<Navigate to="/legal#privacy" replace />} />
            <Route path="/eula" element={<Navigate to="/legal#eula" replace />} />
            <Route path="/refund" element={<Navigate to="/legal#refund" replace />} />
            <Route
              path="/admin"
              element={
                <AdminGate>
                  <AdminLayout />
                </AdminGate>
              }
            >
              <Route index element={<Overview />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="payments" element={<AdminPayments />} />
              <Route path="events" element={<AdminEvents />} />
              <Route path="status" element={<AdminStatus />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
            <Route
              path="/"
              element={
                <PaywallGate>
                  <AgeDisclaimerGate>
                    <Index />
                  </AgeDisclaimerGate>
                </PaywallGate>
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </SafeModeProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
