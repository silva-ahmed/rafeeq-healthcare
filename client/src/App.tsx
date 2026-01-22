import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./lib/auth";
import NotFound from "@/pages/not-found";

// Rafeeq Pages
import RafeeqLanding from "@/pages/rafeeq-landing";
import RafeeqLogin from "@/pages/rafeeq-login";
import RafeeqDashboard from "@/pages/rafeeq-dashboard";
import RafeeqSpecialists from "@/pages/rafeeq-specialists";
import RafeeqChat from "@/pages/rafeeq-chat";
import RafeeqPayments from "@/pages/rafeeq-payments";
import RafeeqSignup from "@/pages/rafeeq-signup";
import RafeeqSchedule from "@/pages/rafeeq-schedule";
import RafeeqProfile from "@/pages/rafeeq-profile";
import RafeeqForgotPassword from "@/pages/rafeeq-forgot-password";
import RafeeqExercise from "@/pages/rafeeq-exercise";

import RafeeqCommunity from "@/pages/rafeeq-community";
import RafeeqLibrary from "@/pages/rafeeq-library";
import RafeeqReports from "@/pages/rafeeq-reports";
import RafeeqSettings from "@/pages/rafeeq-settings";

import RafeeqSpecialistDashboard from "@/pages/rafeeq-specialist-dashboard";
import RafeeqSpecialistPatients from "@/pages/rafeeq-specialist-patients";
import RafeeqSpecialistSchedule from "@/pages/rafeeq-specialist-schedule";
import RafeeqSpecialistReports from "@/pages/rafeeq-specialist-reports";
import RafeeqSpecialistChat from "@/pages/rafeeq-specialist-chat";
import RafeeqSpecialistSettings from "@/pages/rafeeq-specialist-settings";
import RafeeqSpecialistProfile from "@/pages/rafeeq-specialist-profile";

import RafeeqExerciseList from "@/pages/rafeeq-exercise-list";
import RafeeqAddAppointment from "@/pages/rafeeq-add-appointment";

function Router() {
  return (
    <Switch>
      {/* Main Rafeeq Routes */}
      <Route path="/" component={RafeeqLanding} />
      <Route path="/login-rafeeq" component={RafeeqLogin} />
      <Route path="/signup-rafeeq" component={RafeeqSignup} />
      <Route path="/forgot-password" component={RafeeqForgotPassword} />
      
      {/* Specialist Routes */}
      <Route path="/specialist-dashboard" component={RafeeqSpecialistDashboard} />
      <Route path="/specialist-patients" component={RafeeqSpecialistPatients} />
      <Route path="/specialist-schedule" component={RafeeqSpecialistSchedule} />
      <Route path="/specialist-reports" component={RafeeqSpecialistReports} />
      <Route path="/specialist-chat" component={RafeeqSpecialistChat} />
      <Route path="/specialist-settings" component={RafeeqSpecialistSettings} />
      <Route path="/specialist-profile" component={RafeeqSpecialistProfile} />

      {/* Dashboard Routes */}
      <Route path="/dashboard-rafeeq" component={RafeeqDashboard} />
      <Route path="/rafeeq-specialists" component={RafeeqSpecialists} />
      <Route path="/rafeeq-chat" component={RafeeqChat} />
      <Route path="/rafeeq-payments" component={RafeeqPayments} />
      <Route path="/schedule" component={RafeeqSchedule} />
      <Route path="/add-appointment" component={RafeeqAddAppointment} />
      <Route path="/profile" component={RafeeqProfile} />
      <Route path="/exercises" component={RafeeqExerciseList} />
      <Route path="/exercise/:id" component={RafeeqExercise} />
      <Route path="/exercise" component={RafeeqExercise} />
      
      {/* New Pages */}
      <Route path="/rafeeq-community" component={RafeeqCommunity} />
      <Route path="/rafeeq-library" component={RafeeqLibrary} />
      <Route path="/rafeeq-reports" component={RafeeqReports} />
      <Route path="/rafeeq-settings" component={RafeeqSettings} />
      
      {/* 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;