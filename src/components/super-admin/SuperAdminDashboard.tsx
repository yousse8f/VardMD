import { useState } from "react";
import { ErrorBoundary } from "../ErrorBoundary";
import { Button } from "../ui/button";
import { AdminSidebar } from "../AdminSidebar";
import { 
  BarChart, 
  Building, 
  CreditCard, 
  Shield, 
  Users, 
  Settings,
  FileText,
  Activity,
  ToggleLeft,
  Heart,
  Video
} from "lucide-react";
import { GlobalDashboard } from "./GlobalDashboard";
import { TenantManagement } from "./TenantManagement";
import { SubscriptionManagement } from "./SubscriptionManagement";
import { BillingInvoices } from "./BillingInvoices";
import { TenantLifecycle } from "./TenantLifecycle";
import { FeatureToggles } from "./FeatureToggles";
import { PlatformAudit } from "./PlatformAudit";
import { SuperAdminRoles } from "./SuperAdminRoles";
import { SuperAdminSettings } from "./SuperAdminSettings";
import { SecurityDashboard } from "./SecurityDashboard";
import { CaregiverManagement } from "./CaregiverManagement";
import { RecordingsManagement } from "./RecordingsManagement";
import { AddTenant } from "./dashboard/AddTenant";
import { AdvancedAnalytics } from "./dashboard/AdvancedAnalytics";
import { TenantSuspension } from "./tenant/TenantSuspension";
import { GenerateInvoice } from "./billing/GenerateInvoice";
import { LifecycleReport } from "./lifecycle/LifecycleReport";

import { AddNewTenant } from "./tenant/AddNewTenant";

type SuperAdminSection = 'dashboard' | 'tenants' | 'subscriptions' | 'billing' | 'lifecycle' | 'features' | 'audit' | 'roles' | 'security' | 'caregivers' | 'recordings' | 'settings';
type SubSection = 'add-tenant' | 'advanced-analytics' | 'suspend-tenant' | 'generate-invoice' | 'lifecycle-report' | 'add-new-tenant';

export function SuperAdminDashboard() {
  const [currentSection, setCurrentSection] = useState<SuperAdminSection>('dashboard');
  const [currentSubSection, setCurrentSubSection] = useState<SubSection | null>(null);

  const navItems = [
    { id: 'dashboard', label: 'Global Dashboard', icon: <BarChart className="h-4 w-4" />, badge: undefined },
    { id: 'tenants', label: 'Tenant Management', icon: <Building className="h-4 w-4" />, badge: 45 },
    { id: 'subscriptions', label: 'Subscriptions', icon: <CreditCard className="h-4 w-4" />, badge: undefined },
    { id: 'billing', label: 'Billing & Invoices', icon: <FileText className="h-4 w-4" />, badge: 8 },
    { id: 'lifecycle', label: 'Tenant Lifecycle', icon: <Activity className="h-4 w-4" />, badge: undefined },
    { id: 'features', label: 'Feature Toggles', icon: <ToggleLeft className="h-4 w-4" />, badge: undefined },
    { id: 'audit', label: 'Platform Audit', icon: <Shield className="h-4 w-4" />, badge: undefined },
    { id: 'roles', label: 'Roles & Permissions', icon: <Users className="h-4 w-4" />, badge: undefined },
    { id: 'security', label: 'Security', icon: <Shield className="h-4 w-4" />, badge: 3 },
    { id: 'caregivers', label: 'Caregivers', icon: <Heart className="h-4 w-4" />, badge: undefined },
    { id: 'recordings', label: 'Recordings', icon: <Video className="h-4 w-4" />, badge: undefined },
    { id: 'settings', label: 'Settings', icon: <Settings className="h-4 w-4" />, badge: undefined },
  ];


  const handleBackToMain = () => {
    setCurrentSubSection(null);
  };

  const renderContent = () => {
    // Handle sub-sections first
    if (currentSubSection) {
      switch (currentSubSection) {
        case 'add-tenant':
          return <AddTenant onBack={handleBackToMain} />;
        case 'advanced-analytics':
          return <AdvancedAnalytics onBack={handleBackToMain} />;
        case 'suspend-tenant':
          return <TenantSuspension tenantId="TEN-001" tenantName="Lagos General Hospital" onBack={handleBackToMain} />;
        case 'generate-invoice':
          return <GenerateInvoice onBack={handleBackToMain} />;
        case 'lifecycle-report':
          return <LifecycleReport onBack={handleBackToMain} />;
        case 'add-new-tenant':
          return <AddNewTenant onClose={handleBackToMain} />;
        default:
          return <GlobalDashboard />;
      }
    }

    // Handle main sections
    switch (currentSection) {
      case 'dashboard':
        return <GlobalDashboard onAddTenant={() => setCurrentSubSection('add-tenant')} onAdvancedAnalytics={() => setCurrentSubSection('advanced-analytics')} />;
      case 'tenants':
        return <TenantManagement onSuspendTenant={() => setCurrentSubSection('suspend-tenant')} onAddTenant={() => setCurrentSubSection('add-new-tenant')} />;
      case 'subscriptions':
        return <SubscriptionManagement />;
      case 'billing':
        return <BillingInvoices onGenerateInvoice={() => setCurrentSubSection('generate-invoice')} />;
      case 'lifecycle':
        return <TenantLifecycle onViewReport={() => setCurrentSubSection('lifecycle-report')} />;
      case 'features':
        return <FeatureToggles />;
      case 'audit':
        return <PlatformAudit />;
      case 'roles':
        return <SuperAdminRoles />;
      case 'security':
        return <SecurityDashboard />;
      case 'caregivers':
        return <CaregiverManagement />;
      case 'recordings':
        return <RecordingsManagement />;
      case 'settings':
        return <SuperAdminSettings />;
      default:
        return <GlobalDashboard onAddTenant={() => setCurrentSubSection('add-tenant')} onAdvancedAnalytics={() => setCurrentSubSection('advanced-analytics')} />;
    }
  };

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen bg-background">
        {/* Sidebar */}
        <AdminSidebar
          portalName="Super Admin"
          navItems={navItems}
          activeTab={currentSection}
          onTabChange={(tab) => setCurrentSection(tab as SuperAdminSection)}
        />

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="tracking-tight">Super Admin Dashboard</h2>
                <p className="text-muted-foreground">Platform-wide management and oversight</p>
              </div>
              <div className="flex items-center space-x-2">
                <Button onClick={() => setCurrentSubSection('add-new-tenant')}>
                  Add Tenant
                </Button>
              </div>
            </div>

            <ErrorBoundary>
              {renderContent()}
            </ErrorBoundary>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}