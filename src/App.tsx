import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import LiveLogs from "./pages/LiveLogs";
import Analytics from "./pages/Analytics";
import MLClassification from "./pages/MLClassification";
import Settings from "./pages/Settings";
import NetworkSecurity from "./pages/NetworkSecurity";
import AccessControl from "./pages/AccessControl";
import LoggingMonitoring from "./pages/LoggingMonitoring";
import AlertsNotifications from "./pages/AlertsNotifications";
import DecoyData from "./pages/DecoyData";
import SystemHardening from "./pages/SystemHardening";
import MalwareContainment from "./pages/MalwareContainment";
import DeceptionTechniques from "./pages/DeceptionTechniques";
import Compliance from "./pages/Compliance";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/live-logs" element={<LiveLogs />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/ml-classification" element={<MLClassification />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/network-security" element={<NetworkSecurity />} />
          <Route path="/access-control" element={<AccessControl />} />
          <Route path="/logging" element={<LoggingMonitoring />} />
          <Route path="/alerts" element={<AlertsNotifications />} />
          <Route path="/decoy-data" element={<DecoyData />} />
          <Route path="/system-hardening" element={<SystemHardening />} />
          <Route path="/malware" element={<MalwareContainment />} />
          <Route path="/deception" element={<DeceptionTechniques />} />
          <Route path="/compliance" element={<Compliance />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
