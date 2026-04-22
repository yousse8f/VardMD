import { ReactNode, useEffect, useState } from "react";
import { UserRole } from "../types/auth";
import { LoadingSpinner } from "./LoadingSpinner";

interface PortalTransitionProps {
  userRole: UserRole;
  userName: string;
  children: ReactNode;
}

const portalMessages = {
  'patient': {
    title: 'Welcome to Patient Portal',
    subtitle: 'Access your health records and manage appointments',
    icon: '🏥'
  },
  'provider': {
    title: 'Welcome to Provider Portal',
    subtitle: 'Manage your practice and patient care',
    icon: '👩‍⚕️'
  },
  'lab-imaging': {
    title: 'Welcome to Lab & Imaging Portal',
    subtitle: 'Process orders and manage results',
    icon: '🔬'
  },
  'pharmacy': {
    title: 'Welcome to Pharmacy Portal',
    subtitle: 'Manage prescriptions and inventory',
    icon: '💊'
  },
  'emr': {
    title: 'Welcome to EMR Portal',
    subtitle: 'Manage patient records and hospital operations',
    icon: '📋'
  },
  'provider-admin': {
    title: 'Provider Admin Dashboard',
    subtitle: 'Manage provider staff and operations',
    icon: '⚙️'
  },
  'lab-admin': {
    title: 'Lab Admin Dashboard',
    subtitle: 'Manage lab operations and staff',
    icon: '⚙️'
  },
  'pharmacy-admin': {
    title: 'Pharmacy Admin Dashboard',
    subtitle: 'Manage pharmacy operations and staff',
    icon: '⚙️'
  },
  'emr-admin': {
    title: 'EMR Admin Dashboard',
    subtitle: 'Manage hospital operations and administration',
    icon: '⚙️'
  },
  'admin': {
    title: 'Admin Portal',
    subtitle: 'Tenant administration and settings',
    icon: '🛠️'
  },
  'super-admin': {
    title: 'Super Admin Portal',
    subtitle: 'Platform-wide administration',
    icon: '👑'
  }
};

export function PortalTransition({ userRole, userName, children }: PortalTransitionProps) {
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [showContent, setShowContent] = useState(false);

  const portalInfo = portalMessages[userRole] || portalMessages['patient'];

  useEffect(() => {
    // Show welcome message briefly, then transition to content
    const timer = setTimeout(() => {
      setIsTransitioning(false);
      setShowContent(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, [userRole]);

  if (isTransitioning) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-6 animate-in fade-in duration-500">
          <div className="text-6xl mb-4">{portalInfo.icon}</div>
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-foreground">
              {portalInfo.title}
            </h1>
            <p className="text-muted-foreground">
              Welcome back, {userName}
            </p>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              {portalInfo.subtitle}
            </p>
          </div>
          <div className="mt-8">
            <LoadingSpinner size="md" />
            <p className="text-xs text-muted-foreground mt-4">Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen portal-transition ${showContent ? 'animate-in slide-in-from-bottom-4 duration-300' : ''}`}>
      {children}
    </div>
  );
}