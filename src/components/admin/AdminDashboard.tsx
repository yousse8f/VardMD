import { useState } from "react";
import { ErrorBoundary } from "../ErrorBoundary";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { AdminSidebar } from "../AdminSidebar";
import { 
  Building2, 
  CreditCard, 
  Users, 
  Shield, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  FileText,
  UserPlus,
  DollarSign,
  Settings,
  BarChart3,
  Activity
} from "lucide-react";
import { OrganizationSettings } from "./OrganizationSettings";
import { SubscriptionManagement } from "./SubscriptionManagement";
import { StaffProviderSetup } from "./StaffProviderSetup";
import { BillingFinance } from "./BillingFinance";
import { SecurityManagement } from "./SecurityManagement";
import { AuditLogs } from "./AuditLogs";

type AdminSection = 'dashboard' | 'organization' | 'subscription' | 'staff' | 'billing' | 'security' | 'audit';

export function AdminDashboard() {
  const [currentSection, setCurrentSection] = useState<AdminSection>("dashboard");

  // Mock data - in real app this would come from API
  const mockData = {
    tenant: {
      name: "Lagomed Healthcare",
      domain: "lagomed.telemed.ng",
      plan: "Professional",
      planExpiry: "2025-09-30",
      status: "active"
    },
    stats: {
      totalStaff: 24,
      activeStaff: 22,
      totalProviders: 8,
      pendingInvoices: 3,
      paymentsThisMonth: "₦850,000",
      complianceFlags: 2,
      consultationsToday: 47,
      newPatientsToday: 8,
      revenueToday: "₦125,400"
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <Activity className="h-4 w-4" />, badge: mockData.stats.complianceFlags > 0 ? mockData.stats.complianceFlags : undefined },
    { id: 'organization', label: 'Organization', icon: <Building2 className="h-4 w-4" />, badge: undefined },
    { id: 'subscription', label: 'Subscription', icon: <CreditCard className="h-4 w-4" />, badge: undefined },
    { id: 'staff', label: 'Staff & Providers', icon: <Users className="h-4 w-4" />, badge: undefined },
    { id: 'billing', label: 'Billing & Finance', icon: <DollarSign className="h-4 w-4" />, badge: mockData.stats.pendingInvoices },
    { id: 'security', label: 'Security', icon: <Shield className="h-4 w-4" />, badge: undefined },
    { id: 'audit', label: 'Audit Logs', icon: <FileText className="h-4 w-4" />, badge: undefined },
  ];

  const renderContent = () => {
    switch (currentSection) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Alerts Banner */}
            {mockData.stats.complianceFlags > 0 && (
              <div className="mb-6">
                <div className="bg-yellow-50 dark:bg-yellow-950/50 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <div className="flex items-center">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 mr-3" />
                    <div>
                      <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                        Attention Required
                      </h3>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300">
                        You have {mockData.stats.complianceFlags} unresolved compliance flags that need review.
                      </p>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="ml-auto"
                      onClick={() => setCurrentSection("audit")}
                    >
                      Review Logs
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {/* Subscription Status */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Subscription</CardTitle>
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockData.tenant.plan}</div>
                  <p className="text-xs text-muted-foreground">
                    Renews {new Date(mockData.tenant.planExpiry).toLocaleDateString('en-NG')}
                  </p>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-primary"
                    onClick={() => setCurrentSection("subscription")}
                  >
                    Manage Subscription
                  </Button>
                </CardContent>
              </Card>

              {/* Staff Count */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Staff</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockData.stats.totalStaff}</div>
                  <p className="text-xs text-muted-foreground">
                    {mockData.stats.activeStaff} active, {mockData.stats.totalProviders} providers
                  </p>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-primary"
                    onClick={() => setCurrentSection("staff")}
                  >
                    Add Staff
                  </Button>
                </CardContent>
              </Card>

              {/* Finance Snapshot */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">This Month</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockData.stats.paymentsThisMonth}</div>
                  <p className="text-xs text-muted-foreground">
                    {mockData.stats.pendingInvoices} pending invoices
                  </p>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-primary"
                    onClick={() => setCurrentSection("billing")}
                  >
                    View Billing
                  </Button>
                </CardContent>
              </Card>

              {/* Compliance Alerts */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Compliance</CardTitle>
                  <Shield className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <div className="text-2xl font-bold">{mockData.stats.complianceFlags}</div>
                    {mockData.stats.complianceFlags === 0 ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-yellow-500" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {mockData.stats.complianceFlags === 0 ? 'All clear' : 'Issues pending'}
                  </p>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-primary"
                    onClick={() => setCurrentSection("audit")}
                  >
                    Review Logs
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Today's Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Today's Activity</CardTitle>
                  <CardDescription>Key metrics for today</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Consultations</span>
                    <span className="font-medium">{mockData.stats.consultationsToday}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">New Patients</span>
                    <span className="font-medium">{mockData.stats.newPatientsToday}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Revenue</span>
                    <span className="font-medium">{mockData.stats.revenueToday}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common administrative tasks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => setCurrentSection("staff")}
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    Add New Staff Member
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => setCurrentSection("subscription")}
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    Manage Subscription
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => setCurrentSection("billing")}
                  >
                    <DollarSign className="h-4 w-4 mr-2" />
                    Manage Billing
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      case 'organization':
        return <OrganizationSettings />;
      case 'subscription':
        return <SubscriptionManagement />;
      case 'staff':
        return <StaffProviderSetup />;
      case 'billing':
        return <BillingFinance />;
      case 'security':
        return <SecurityManagement />;
      case 'audit':
        return <AuditLogs />;
      default:
        return <div>Admin Dashboard</div>;
    }
  };

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen bg-background">
        {/* Sidebar */}
        <AdminSidebar
          portalName="Admin Portal"
          navItems={navItems}
          activeTab={currentSection}
          onTabChange={(tab) => setCurrentSection(tab as AdminSection)}
        />

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="tracking-tight">Admin Dashboard</h2>
                <p className="text-muted-foreground">{mockData.tenant.name} • {mockData.tenant.domain}</p>
              </div>
              <div className="flex items-center space-x-2">
                <Badge 
                  variant={mockData.tenant.status === 'active' ? 'default' : 'destructive'}
                  className="px-3 py-1"
                >
                  {mockData.tenant.status === 'active' ? 'Active' : 'Inactive'}
                </Badge>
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