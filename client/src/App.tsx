import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dashboard from "@/pages/dashboard";
import Guide from "@/pages/guide";
import Editor from "@/pages/editor";
import Practice from "@/pages/practice";
import Navbar from "@/components/navbar";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <>
      <Navbar />
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/guide" component={Guide} />
        <Route path="/editor" component={Editor} />
        <Route path="/practice" component={Practice} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
          {/* Background Effects */}
          <div className="fixed inset-0 pointer-events-none">
            <div className="floating-orb top-10 left-10" style={{animationDelay: '0s'}}></div>
            <div className="floating-orb bottom-20 right-20" style={{animationDelay: '2s'}}></div>
            <div className="floating-orb top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" style={{animationDelay: '4s'}}></div>
          </div>
          <Toaster />
          <Router />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
