import { useState } from "react";
import { PortalSelection } from "./PortalSelection";
import { PatientAuth } from "./PatientAuth";
import { ProviderAuth } from "./ProviderAuth";
import { LabImagingAuth } from "./LabImagingAuth";
import { PharmacyAuth } from "./PharmacyAuth";
import { AdminAuth } from "./AdminAuth";
import { EMRAuth } from "./EMRAuth";
import { SuperAdminAuth } from "./SuperAdminAuth";
import { ErrorBoundary } from "../ErrorBoundary";

interface AuthRouterProps {
  onBackToWebsite: () => void;
}

type AuthView = 'portal-selection' | 'patient' | 'provider' | 'lab-imaging' | 'pharmacy' | 'admin' | 'emr' | 'super-admin';
type AuthMode = 'signin' | 'signup' | 'forgot-password';

export function AuthRouter({ onBackToWebsite }: AuthRouterProps) {
  const [currentView, setCurrentView] = useState<AuthView>('portal-selection');
  const [authMode, setAuthMode] = useState<AuthMode>('signin');

  const handleSelectPortal = (portal: 'patient' | 'provider' | 'lab-imaging' | 'pharmacy' | 'admin' | 'emr' | 'super-admin') => {
    setCurrentView(portal);
    setAuthMode('signin'); // Default to signin when selecting a portal
  };

  const handleBackToPortalSelection = () => {
    setCurrentView('portal-selection');
  };

  const handleModeChange = (mode: AuthMode) => {
    setAuthMode(mode);
  };

  const renderAuthView = () => {
    switch (currentView) {
      case 'portal-selection':
        return (
          <PortalSelection
            onSelectPortal={handleSelectPortal}
            onBackToWebsite={onBackToWebsite}
          />
        );
      
      case 'patient':
        return (
          <PatientAuth
            mode={authMode}
            onModeChange={handleModeChange}
            onBack={handleBackToPortalSelection}
          />
        );
      
      case 'provider':
        return (
          <ProviderAuth
            mode={authMode}
            onModeChange={handleModeChange}
            onBack={handleBackToPortalSelection}
          />
        );
      
      case 'lab-imaging':
        return (
          <LabImagingAuth
            mode={authMode}
            onModeChange={handleModeChange}
            onBack={handleBackToPortalSelection}
          />
        );
      
      case 'pharmacy':
        return (
          <PharmacyAuth
            mode={authMode}
            onModeChange={handleModeChange}
            onBack={handleBackToPortalSelection}
          />
        );
      
      case 'admin':
        return (
          <AdminAuth
            mode={authMode}
            onModeChange={handleModeChange}
            onBack={handleBackToPortalSelection}
          />
        );
      
      case 'emr':
        return (
          <EMRAuth
            mode={authMode}
            onModeChange={handleModeChange}
            onBack={handleBackToPortalSelection}
          />
        );
      
      case 'super-admin':
        return (
          <SuperAdminAuth
            mode={authMode}
            onModeChange={handleModeChange}
            onBack={handleBackToPortalSelection}
          />
        );
      
      default:
        return (
          <PortalSelection
            onSelectPortal={handleSelectPortal}
            onBackToWebsite={onBackToWebsite}
          />
        );
    }
  };

  return (
    <ErrorBoundary>
      {renderAuthView()}
    </ErrorBoundary>
  );
}