import React, { useState, useEffect } from "react";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { AppProvider } from "./components/AppProvider";
import { PortalNavigation } from "./components/PortalNavigation";
import { Website } from "./components/website/Website";
import { AuthRouter } from "./components/auth/AuthRouter";
import { PatientDashboard } from "./components/patient/PatientDashboard";
import { ProviderDashboard } from "./components/provider/ProviderDashboard";
import { ProviderAdminDashboard } from "./components/provider/ProviderAdminDashboard";
import { LabImagingDashboard } from "./components/lab-imaging/LabImagingDashboard";
import { LabAdminDashboard } from "./components/lab-imaging/LabAdminDashboard";
import { PharmacyDashboard } from "./components/pharmacy/PharmacyDashboard";
import { PharmacyAdminDashboard } from "./components/pharmacy/PharmacyAdminDashboard";
import { AdminDashboard } from "./components/admin/AdminDashboard";
import { RoleBasedDashboardRouter } from "./components/emr/RoleBasedDashboardRouter";
import { EMRAdminPortal } from "./components/emr/EMRAdminPortal";
import { SuperAdminDashboard } from "./components/super-admin/SuperAdminDashboard";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { PortalTransition } from "./components/PortalTransition";
import { Toaster } from "./components/ui/sonner";
import { useAuth } from "./components/auth/AuthProvider";
import { UserRole } from "./types/auth";
import { ToastContainer, toast } from "react-toastify";
import { ResetPasswordForm } from "./components/auth/ResetPasswordForm";

type AppMode = "website" | "auth" | "app" | "reset-password";

function AppContent() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [appMode, setAppMode] = useState<AppMode>("website");
  const [userRole, setUserRole] = useState<UserRole>("patient");

  // Handle URL parameters for theme mode (for Figma import compatibility)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const themeParam = urlParams.get("theme");

    if (themeParam === "dark") {
      document.documentElement.classList.add("dark");
    } else if (themeParam === "light") {
      document.documentElement.classList.remove("dark");
    }
    
    // Detect reset-password route
    if (window.location.pathname === "/reset-password") {
      setAppMode("reset-password");
    }
  }, []);

  // Auto-redirect to respective portal dashboard after authentication
  useEffect(() => {
    if (isAuthenticated && user) {
      // Smooth transition to user's respective portal dashboard
      const portalMap = {
        patient: "Patient Portal",
        provider: "Provider Portal",
        "provider-admin": "Provider Admin Portal",
        "lab-imaging": "Lab & Imaging Portal",
        "lab-admin": "Lab Admin Portal",
        pharmacy: "Pharmacy Portal",
        "pharmacy-admin": "Pharmacy Admin Portal",
        admin: "Admin Portal",
        emr: "EMR/Hospital Ops Portal",
        "emr-admin": "EMR Admin Portal",
        "super-admin": "Super Admin Portal",
      };

      console.log(
        `🚀 Redirecting ${user.fullName} to ${
          portalMap[user.role] || "Unknown Portal"
        }`
      );

      // Smooth transition with slight delay for better UX
      setTimeout(() => {
        setAppMode("app");
        setUserRole(user.role);
      }, 300);
    } else if (!isAuthenticated && appMode === "app") {
      // Redirect back to website if not authenticated
      setAppMode("website");
      setUserRole("patient"); // Reset to default
    }
  }, [isAuthenticated, user, appMode]);

  const handleShowAuth = () => {
    setAppMode("auth");
  };

  const handleBackToWebsite = () => {
    setAppMode("website");
  };

  const renderDashboard = () => {
    if (!user) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-background">
          <div className="text-center space-y-4">
            <LoadingSpinner size="lg" />
            <p className="text-muted-foreground">Loading your portal...</p>
          </div>
        </div>
      );
    }

    // Portal dashboard routing with smooth transitions
    const portalComponents = {
      // Primary Operational Portals (Default destinations for signin/signup)
      patient: {
        component: <PatientDashboard />,
        name: "Patient Portal",
        description:
          "Access your health records, book consultations, and manage appointments",
      },
      provider: {
        component: <ProviderDashboard />,
        name: "Provider Portal",
        description: "Manage your practice, consultations, and patient care",
      },
      "lab-imaging": {
        component: <LabImagingDashboard />,
        name: "Lab & Imaging Portal",
        description:
          "Process lab orders, upload results, and manage imaging studies",
      },
      pharmacy: {
        component: <PharmacyDashboard />,
        name: "Pharmacy Portal",
        description:
          "Manage prescriptions, inventory, and patient consultations",
      },
      emr: {
        component: <RoleBasedDashboardRouter />,
        name: "EMR/Hospital Ops Portal",
        description:
          "Manage patient records, admissions, and hospital operations",
      },

      // Administrative Portals (For module-specific management)
      "provider-admin": {
        component: <ProviderAdminDashboard />,
        name: "Provider Admin",
        description: "Manage provider staff, consultation types, and schedules",
      },
      "lab-admin": {
        component: <LabAdminDashboard />,
        name: "Lab Admin",
        description: "Manage lab staff, test catalog, and processing workflows",
      },
      "pharmacy-admin": {
        component: <PharmacyAdminDashboard />,
        name: "Pharmacy Admin",
        description: "Manage pharmacy staff, inventory, and suppliers",
      },
      "emr-admin": {
        component: <EMRAdminPortal />,
        name: "EMR Admin Portal",
        description:
          "Comprehensive hospital operations management with full EMR access",
      },

      // Platform Administration
      admin: {
        component: <AdminDashboard />,
        name: "Admin Portal",
        description: "Tenant administration and organizational settings",
      },
      "super-admin": {
        component: <SuperAdminDashboard />,
        name: "Super Admin Portal",
        description: "Platform-wide administration and tenant management",
      },
    };

    const currentPortal =
      portalComponents[userRole] || portalComponents["patient"];

    console.log(`✅ Loading ${currentPortal.name} for ${user.fullName}`);
    console.log(`📋 ${currentPortal.description}`);

    return (
      <div className="min-h-screen bg-background transition-all duration-300 ease-in-out">
        {currentPortal.component}
      </div>
    );
  };

  // Show loading spinner while authentication is being checked
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center space-y-4">
          <LoadingSpinner size="lg" />
          <p className="text-muted-foreground">Loading VardMD...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-all duration-500 ease-in-out">
      {appMode === "website" ? (
        <ErrorBoundary key="website">
          <div className="animate-in fade-in duration-300">
            <Website onLoginToApp={handleShowAuth} />
          </div>
        </ErrorBoundary>
      ) : appMode === "auth" ? (
        <ErrorBoundary key="auth">
          <div className="animate-in fade-in duration-300">
            <AuthRouter onBackToWebsite={handleBackToWebsite} />
          </div>
        </ErrorBoundary>
      ) : appMode === "reset-password" ? (
        <ErrorBoundary key="reset-password">
          <div className="animate-in fade-in duration-300 flex items-center justify-center min-h-screen bg-slate-50">
            <ResetPasswordForm onBackToSignIn={() => {
              window.history.replaceState({}, '', '/');
              setAppMode("auth");
            }} />
          </div>
        </ErrorBoundary>
      ) : (
        <ErrorBoundary key="portal">
          <PortalTransition
            userRole={userRole}
            userName={user?.fullName || "User"}
          >
            <div className="bg-background min-h-screen">
              {/* Portal Navigation - All portals now have integrated navigation */}
              <ErrorBoundary>
                <div className="transition-all duration-300 ease-in-out">
                  {renderDashboard()}
                </div>
              </ErrorBoundary>
            </div>
          </PortalTransition>
        </ErrorBoundary>
      )}
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppContent />
        <ToastContainer />
      </AppProvider>
    </ErrorBoundary>
  );
}
