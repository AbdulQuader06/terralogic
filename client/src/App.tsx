import { Router as WouterRouter, Switch, Route, useLocation } from "wouter";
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

function HomeRoute() {
  return (
    <ProtectedRoute roles={["admin", "user"]}>
      <Home />
    </ProtectedRoute>
  );
}

function RouteFallback() {
  const [path] = useLocation();
  const base = import.meta.env.BASE_URL;
  const pagesRootPaths = new Set(["", "/", base, base.replace(/\/$/, "")]);

  return base !== "/" && pagesRootPaths.has(path) ? <Login /> : <NotFound />;
}

function Router() {
  const rootComponent = import.meta.env.BASE_URL === "/" ? HomeRoute : Login;

  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Switch>
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
        <Route path="/" component={rootComponent} />
        <Route path="/bim">
          <ProtectedRoute roles={["admin", "user"]}>
            <Suspense fallback={<div className="h-screen w-screen bg-[#0d1117] flex items-center justify-center text-cyan-400 text-sm">Loading Compliance Checking...</div>}>
              <BimDesigner />
            </Suspense>
          </ProtectedRoute>
        </Route>
        <Route component={RouteFallback} />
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
