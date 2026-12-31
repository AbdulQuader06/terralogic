import { Router as WouterRouter, Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/lib/theme";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import ProtectedRoute from "@/components/ProtectedRoute";
import { AuthProvider } from "@/lib/auth";
import { lazy, Suspense } from "react";
const BimDesigner = lazy(() => import("@/pages/BimDesigner"));
const isPagesPreview = import.meta.env.BASE_URL !== "/";

function HomeRoute() {
  if (isPagesPreview) return <Home />;

  return (
    <ProtectedRoute roles={["admin", "user"]}>
      <Home />
    </ProtectedRoute>
  );
}

function BimRoute() {
  const designer = (
    <Suspense fallback={<div className="h-screen w-screen bg-[#0d1117] flex items-center justify-center text-cyan-400 text-sm">Loading Compliance Checking...</div>}>
      <BimDesigner />
    </Suspense>
  );

  if (isPagesPreview) return designer;
  return <ProtectedRoute roles={["admin", "user"]}>{designer}</ProtectedRoute>;
}

function Router() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Switch>
        <Route path="/login" component={isPagesPreview ? Home : Login} />
        <Route path="/register" component={isPagesPreview ? Home : Register} />
        <Route path="/" component={HomeRoute} />
        <Route path="/bim" component={BimRoute} />
        <Route component={isPagesPreview ? Home : NotFound} />
      </Switch>
    </WouterRouter>
  );
}

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
