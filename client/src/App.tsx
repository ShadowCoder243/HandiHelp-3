import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppProvider } from "@/contexts/AppContext";
import { AccessibilityProvider } from "@/contexts/AccessibilityContext";
import { AccessibilityToolbar } from "@/components/AccessibilityToolbar";
import { initializeSeedData } from "@/utils/seedData";
import Home from "@/pages/Home";
import HandicappedLogin from "@/pages/HandicappedLogin";
import PartnerLogin from "@/pages/PartnerLogin";
import HandicappedRegister from "@/pages/HandicappedRegister";
import PartnerRegister from "@/pages/PartnerRegister";
import HandicappedDashboard from "@/pages/HandicappedDashboard";
import PartnerDashboard from "@/pages/PartnerDashboard";
import NotFound from "@/pages/not-found";

initializeSeedData();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login/handicapped" component={HandicappedLogin} />
      <Route path="/login/partner" component={PartnerLogin} />
      <Route path="/register/handicapped" component={HandicappedRegister} />
      <Route path="/register/partner" component={PartnerRegister} />
      <Route path="/dashboard/handicapped" component={HandicappedDashboard} />
      <Route path="/dashboard/partner" component={PartnerDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AccessibilityProvider>
          <AppProvider>
            <Router />
            <AccessibilityToolbar />
            <Toaster />
          </AppProvider>
        </AccessibilityProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
