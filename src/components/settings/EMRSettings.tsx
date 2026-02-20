import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Settings, 
  Building2, 
  Stethoscope, 
  Bed, 
  Users, 
  Bell, 
  CreditCard, 
  FileText,
  ChevronRight,
  Activity,
  ShieldCheck,
  Globe,
  Palette,
  UserCog,
  AlertTriangle,
  DollarSign,
  BarChart3,
  Clock,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { SettingsDashboard } from "./SettingsDashboard";
import { GeneralSettings } from "./GeneralSettings";
import { ClinicalSettings } from "./ClinicalSettings";
import { WardBedManagement } from "./WardBedManagement";
import { UserRoleManagement } from "./UserRoleManagement";
import { AlertsNotifications } from "./AlertsNotifications";
import { BillingInsurance } from "./BillingInsurance";
import { AuditCompliance } from "./AuditCompliance";
import { RulesAutomation } from "./RulesAutomation";

export type SettingsSection = 
  | 'dashboard'
  | 'general'
  | 'clinical'
  | 'ward-bed'
  | 'user-role'
  | 'alerts'
  | 'billing'
  | 'audit'
  | 'rules-automation';

interface EMRSettingsProps {
  // Add any props needed
}

export function EMRSettings({}: EMRSettingsProps) {
  const [activeSection, setActiveSection] = useState<SettingsSection>('dashboard');
  const [userRole] = useState<'super_admin' | 'tenant_admin' | 'emr_admin' | 'doctor'>('tenant_admin');
  const [currentTenant] = useState({
    id: "tenant-1",
    name: "Lagos General Hospital",
    location: "Victoria Island, Lagos",
    type: "General Hospital",
    status: "active"
  });

  // Mock recent activities for dashboard
  const recentActivities = [
    {
      id: "1",
      type: "general",
      action: "Updated hospital profile",
      user: "Admin Kemi Adebayo",
      timestamp: "2025-08-29T14:30:00Z",
      status: "completed"
    },
    {
      id: "2", 
      type: "clinical",
      action: "Added new vital signs configuration",
      user: "Dr. Emeka Ogundimu",
      timestamp: "2025-08-29T13:15:00Z",
      status: "completed"
    },
    {
      id: "3",
      type: "user-role",
      action: "Created new nurse role",
      user: "Admin Kemi Adebayo", 
      timestamp: "2025-08-29T12:45:00Z",
      status: "completed"
    },
    {
      id: "4",
      type: "alerts",
      action: "Modified vitals alert thresholds",
      user: "Matron Grace Okoro",
      timestamp: "2025-08-29T11:20:00Z",
      status: "completed"
    }
  ];

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <SettingsDashboard 
            onNavigateToSection={setActiveSection}
            recentActivities={recentActivities}
            currentTenant={currentTenant}
          />
        );
      case 'general':
        return <GeneralSettings onBack={() => setActiveSection('dashboard')} />;
      case 'clinical':
        return <ClinicalSettings onBack={() => setActiveSection('dashboard')} />;
      case 'ward-bed':
        return <WardBedManagement onBack={() => setActiveSection('dashboard')} />;
      case 'user-role':
        return <UserRoleManagement onBack={() => setActiveSection('dashboard')} />;
      case 'alerts':
        return <AlertsNotifications onBack={() => setActiveSection('dashboard')} />;
      case 'billing':
        return <BillingInsurance onBack={() => setActiveSection('dashboard')} />;
      case 'audit':
        return <AuditCompliance onBack={() => setActiveSection('dashboard')} />;
      case 'rules-automation':
        return <RulesAutomation />;
      default:
        return (
          <SettingsDashboard 
            onNavigateToSection={setActiveSection}
            recentActivities={recentActivities}
            currentTenant={currentTenant}
          />
        );
    }
  };

  const getSectionTitle = () => {
    switch (activeSection) {
      case 'dashboard':
        return 'EMR Settings Dashboard';
      case 'general':
        return 'General Settings';
      case 'clinical':
        return 'Clinical Settings';
      case 'ward-bed':
        return 'Ward & Bed Management';
      case 'user-role':
        return 'User & Role Management';
      case 'alerts':
        return 'Alerts & Notifications';
      case 'billing':
        return 'Billing & Insurance';
      case 'audit':
        return 'Audit & Compliance';
      default:
        return 'EMR Settings';
    }
  };

  const getSectionIcon = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Settings className="h-5 w-5" />;
      case 'general':
        return <Building2 className="h-5 w-5" />;
      case 'clinical':
        return <Stethoscope className="h-5 w-5" />;
      case 'ward-bed':
        return <Bed className="h-5 w-5" />;
      case 'user-role':
        return <Users className="h-5 w-5" />;
      case 'alerts':
        return <Bell className="h-5 w-5" />;
      case 'billing':
        return <CreditCard className="h-5 w-5" />;
      case 'audit':
        return <FileText className="h-5 w-5" />;
      default:
        return <Settings className="h-5 w-5" />;
    }
  };

  const getBreadcrumb = () => {
    if (activeSection === 'dashboard') {
      return [{ label: 'Settings', active: true }];
    }
    return [
      { label: 'Settings', active: false, onClick: () => setActiveSection('dashboard') },
      { label: getSectionTitle(), active: true }
    ];
  };

  return (
    <div>
      <div className="space-y-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {/* Breadcrumb */}
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  {getBreadcrumb().map((crumb, index) => (
                    <div key={index} className="flex items-center">
                      {index > 0 && <ChevronRight className="h-4 w-4 mx-2" />}
                      {crumb.active ? (
                        <span className="text-gray-900 font-medium">{crumb.label}</span>
                      ) : (
                        <button 
                          onClick={crumb.onClick}
                          className="hover:text-gray-700 transition-colors"
                        >
                          {crumb.label}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                {getSectionIcon()}
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{getSectionTitle()}</h1>
                  <p className="text-gray-600">{currentTenant.name} • {currentTenant.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Badge variant="default">{userRole.replace('_', ' ')}</Badge>
                <Badge variant="outline">{currentTenant.type}</Badge>
                <Badge variant={currentTenant.status === 'active' ? 'default' : 'secondary'}>
                  {currentTenant.status}
                </Badge>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Export Config
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Activity className="h-4 w-4" />
                System Status
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Navigation Bar (only show when not on dashboard) */}
        {activeSection !== 'dashboard' && (
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setActiveSection('dashboard')}
                    className="flex items-center gap-2"
                  >
                    <Settings className="h-4 w-4" />
                    Back to Settings
                  </Button>
                  <div className="h-4 w-px bg-gray-300" />
                  <div className="flex gap-2">
                    <Button 
                      variant={activeSection === 'general' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setActiveSection('general')}
                    >
                      General
                    </Button>
                    <Button 
                      variant={activeSection === 'clinical' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setActiveSection('clinical')}
                    >
                      Clinical
                    </Button>
                    <Button 
                      variant={activeSection === 'user-role' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setActiveSection('user-role')}
                    >
                      Users & Roles
                    </Button>
                    <Button 
                      variant={activeSection === 'audit' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setActiveSection('audit')}
                    >
                      Audit
                    </Button>
                  </div>
                </div>
                <Badge variant="outline" className="text-xs">
                  Last saved: {new Date().toLocaleTimeString('en-NG')}
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Main Content */}
        <div className="space-y-6">
          {renderActiveSection()}
        </div>
      </div>
    </div>
  );
}