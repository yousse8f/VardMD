import { useState } from "react";
import { ErrorBoundary } from "../ErrorBoundary";
import { useIsMobile } from "../ui/use-mobile";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "../ui/sheet";
import { VisuallyHidden } from "../ui/visually-hidden";
import { Separator } from "../ui/separator";
import { VardMDLogo, HospitalLogo } from "../VardMDLogo";
import { DarkModeToggle } from "../DarkModeToggle";
import { OrdersQueue } from "./OrdersQueue";
import { PerformUpload } from "./PerformUpload";
import { ResultValidation } from "./ResultValidation";
import { Release } from "./Release";
import { LabImagingSettings } from "./LabImagingSettings";
import { useAuth } from "../auth/AuthProvider";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { toast } from "sonner";
import { 
  FlaskConical, 
  Upload, 
  CheckCircle, 
  Send, 
  Activity,
  Search,
  Bell,
  Settings,
  Menu,
  Home,
  LogOut,
  Clock,
  TestTube,
  Scan,
  AlertCircle,
  TrendingUp,
  FileText
} from "lucide-react";

export interface LabOrder {
  id: string;
  orderId: string;
  patientName: string;
  patientMrn: string;
  providerName: string;
  testName: string;
  status: 'pending' | 'in-progress' | 'result-ready' | 'released';
  priority: 'routine' | 'urgent' | 'stat';
  createdAt: string;
  department: 'lab' | 'imaging';
  consultationId: string;
  patientId: string;
  providerId: string;
}

export interface LabResult {
  id: string;
  orderId: string;
  performedBy: string;
  values?: Record<string, any>;
  preliminaryNotes?: string;
  finalNotes?: string;
  files?: Array<{ id: string; name: string; url: string; type: string }>;
  status: 'draft' | 'submitted' | 'validated' | 'released';
  validatedBy?: string;
  validatedAt?: string;
  createdAt: string;
  updatedAt: string;
}

type LabSection = 'dashboard' | 'queue' | 'perform' | 'validate' | 'release' | 'settings';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'queue', label: 'Orders Queue', icon: FlaskConical },
  { id: 'perform', label: 'Perform / Upload', icon: Upload },
  { id: 'validate', label: 'Result Validation', icon: CheckCircle },
  { id: 'release', label: 'Release Results', icon: Send },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function LabImagingDashboard() {
  const [currentSection, setCurrentSection] = useState<LabSection>('dashboard');
  const [selectedOrder, setSelectedOrder] = useState<LabOrder | null>(null);
  const [selectedResult, setSelectedResult] = useState<LabResult | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const { signOut, user } = useAuth();

  // Mock tenant data
  const mockTenant = {
    name: "MedLab Diagnostics",
    location: "Victoria Island, Lagos",
    status: "active"
  };

  // Mock stats for dashboard
  const dashboardStats = {
    pendingTests: 18,
    testsInProgress: 6,
    awaitingValidation: 9,
    readyForRelease: 4,
  };

  // Mock today's queue - converted to full LabOrder objects
  const todaysQueue: LabOrder[] = [
    {
      id: "ord_001",
      orderId: "LAB-2025-001",
      patientName: "Chioma Okeke",
      patientMrn: "MRN-10001",
      providerName: "Dr. Amaka Okafor",
      testName: "Complete Blood Count",
      status: "pending",
      priority: "routine",
      createdAt: "2025-01-15T09:00:00Z",
      department: "lab",
      consultationId: "cons_001",
      patientId: "pat_001",
      providerId: "prov_001"
    },
    {
      id: "ord_002",
      orderId: "IMG-2025-002",
      patientName: "Yusuf Hassan",
      patientMrn: "MRN-10002",
      providerName: "Dr. Chukwuma Nwankwo",
      testName: "Chest X-Ray",
      status: "in-progress",
      priority: "urgent",
      createdAt: "2025-01-15T09:30:00Z",
      department: "imaging",
      consultationId: "cons_002",
      patientId: "pat_002",
      providerId: "prov_002"
    },
    {
      id: "ord_003",
      orderId: "LAB-2025-003",
      patientName: "Grace Udo",
      patientMrn: "MRN-10003",
      providerName: "Dr. Tunde Bakare",
      testName: "Lipid Panel",
      status: "pending",
      priority: "routine",
      createdAt: "2025-01-15T10:00:00Z",
      department: "lab",
      consultationId: "cons_003",
      patientId: "pat_003",
      providerId: "prov_003"
    },
  ];

  // Mock recent activity
  const recentActivity = [
    {
      id: "1",
      patientName: "Adebayo Ogundimu",
      action: "Test results validated",
      time: "5 minutes ago",
      priority: "normal"
    },
    {
      id: "2",
      patientName: "Kemi Adebisi",
      action: "Imaging uploaded",
      time: "15 minutes ago",
      priority: "urgent"
    },
    {
      id: "3",
      patientName: "Emeka Nwosu",
      action: "Results released",
      time: "30 minutes ago",
      priority: "normal"
    },
    {
      id: "4",
      patientName: "Fatima Ibrahim",
      action: "New order received",
      time: "1 hour ago",
      priority: "normal"
    },
  ];

  const handleOrderSelect = (order: LabOrder) => {
    setSelectedOrder(order);
    setCurrentSection('perform');
  };

  const handleResultSelect = (result: LabResult) => {
    setSelectedResult(result);
    setCurrentSection('validate');
  };

  const handleBackToQueue = () => {
    setCurrentSection('queue');
    setSelectedOrder(null);
    setSelectedResult(null);
  };

  const handleStartTest = (order: LabOrder) => {
    setSelectedOrder(order);
    setCurrentSection('perform');
    
    // Show toast notification
    if (order.status === 'in-progress') {
      toast.info(`Continuing test: ${order.testName}`, {
        description: `Patient: ${order.patientName} (${order.patientMrn})`
      });
    } else {
      toast.success(`Started test: ${order.testName}`, {
        description: `Patient: ${order.patientName} (${order.patientMrn})`
      });
    }
  };

  const getTimeFromDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const renderContent = () => {
    switch (currentSection) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Enhanced Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <Card className="border-l-4 border-l-blue-500 bg-gradient-to-br from-blue-50/80 to-blue-100/50 dark:from-blue-950/30 dark:to-blue-900/20 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-blue-700 dark:text-blue-300 mb-1">Pending Tests</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-blue-900 dark:text-blue-100">{dashboardStats.pendingTests}</p>
                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">Awaiting processing</p>
                    </div>
                    <div className="bg-blue-500 dark:bg-blue-600 rounded-full p-2 sm:p-3 flex-shrink-0 shadow-md">
                      <FlaskConical className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-amber-500 bg-gradient-to-br from-amber-50/80 to-amber-100/50 dark:from-amber-950/30 dark:to-amber-900/20 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-amber-700 dark:text-amber-300 mb-1">Tests In Progress</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-amber-900 dark:text-amber-100">{dashboardStats.testsInProgress}</p>
                      <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">Currently running</p>
                    </div>
                    <div className="bg-amber-500 dark:bg-amber-600 rounded-full p-2 sm:p-3 flex-shrink-0 shadow-md">
                      <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-500 bg-gradient-to-br from-purple-50/80 to-purple-100/50 dark:from-purple-950/30 dark:to-purple-900/20 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-purple-700 dark:text-purple-300 mb-1">Awaiting Validation</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-purple-900 dark:text-purple-100">{dashboardStats.awaitingValidation}</p>
                      <p className="text-xs font-semibold text-purple-600 dark:text-purple-400">Pending review</p>
                    </div>
                    <div className="bg-purple-500 dark:bg-purple-600 rounded-full p-2 sm:p-3 flex-shrink-0 shadow-md">
                      <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-emerald-500 bg-gradient-to-br from-emerald-50/80 to-emerald-100/50 dark:from-emerald-950/30 dark:to-emerald-900/20 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300 mb-1">Ready for Release</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-emerald-900 dark:text-emerald-100">{dashboardStats.readyForRelease}</p>
                      <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Ready to send</p>
                    </div>
                    <div className="bg-emerald-500 dark:bg-emerald-600 rounded-full p-2 sm:p-3 flex-shrink-0 shadow-md">
                      <Send className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {/* Today's Queue */}
              <Card>
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 pb-2">
                  <CardTitle className="text-base">Today's Queue</CardTitle>
                  <Button size="sm" onClick={() => setCurrentSection("queue")}>
                    View All
                  </Button>
                </CardHeader>
                <CardContent className="space-y-3">
                  {todaysQueue.length > 0 ? (
                    todaysQueue.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                            order.priority === 'urgent' ? 'bg-red-500 animate-pulse' : 
                            order.priority === 'stat' ? 'bg-red-600 animate-pulse' : 
                            'bg-green-500'
                          }`} />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">{order.patientName}</p>
                            <p className="text-xs text-muted-foreground">
                              {getTimeFromDate(order.createdAt)} • {order.testName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              MRN: {order.patientMrn} • Order: {order.orderId}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {order.priority === 'urgent' && (
                            <Badge variant="destructive" className="text-xs">
                              Urgent
                            </Badge>
                          )}
                          {order.priority === 'stat' && (
                            <Badge variant="destructive" className="text-xs animate-pulse">
                              STAT
                            </Badge>
                          )}
                          <Badge 
                            variant={order.status === 'in-progress' ? 'default' : 'secondary'}
                            className="text-xs"
                          >
                            {order.status === 'in-progress' ? 'In Progress' : 
                             order.status === 'pending' ? 'Pending' : 
                             order.status === 'result-ready' ? 'Ready' : 'Released'}
                          </Badge>
                          <Button 
                            size="sm" 
                            variant={order.status === 'in-progress' ? 'default' : 'outline'}
                            onClick={() => handleStartTest(order)}
                            className={order.status === 'in-progress' ? 'bg-green-600 hover:bg-green-700' : ''}
                          >
                            {order.status === 'in-progress' ? 'Continue' : 'Start'}
                          </Button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <FlaskConical className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No tests scheduled for today</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3 p-3 hover:bg-muted/50 rounded-lg transition-colors">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium">{activity.patientName}</p>
                        <p className="text-sm text-muted-foreground">{activity.action}</p>
                      </div>
                      <div className="text-xs text-muted-foreground whitespace-nowrap">
                        {activity.time}
                      </div>
                      {activity.priority === 'urgent' && (
                        <Badge variant="destructive" className="text-xs">Urgent</Badge>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                  <Button
                    variant="outline"
                    className="h-auto flex flex-col items-center gap-2 p-4 hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:border-blue-500 transition-all"
                    onClick={() => {
                      setCurrentSection('queue');
                      toast.info('Navigating to Orders Queue');
                    }}
                  >
                    <FlaskConical className="h-6 w-6 text-blue-600" />
                    <span className="text-sm">View Queue</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-auto flex flex-col items-center gap-2 p-4 hover:bg-purple-50 dark:hover:bg-purple-950/30 hover:border-purple-500 transition-all"
                    onClick={() => {
                      setCurrentSection('validate');
                      toast.info('Navigating to Result Validation');
                    }}
                  >
                    <CheckCircle className="h-6 w-6 text-purple-600" />
                    <span className="text-sm">Validate Results</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-auto flex flex-col items-center gap-2 p-4 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 hover:border-emerald-500 transition-all"
                    onClick={() => {
                      setCurrentSection('release');
                      toast.info('Navigating to Release Results');
                    }}
                  >
                    <Send className="h-6 w-6 text-emerald-600" />
                    <span className="text-sm">Release Results</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-auto flex flex-col items-center gap-2 p-4 hover:bg-gray-50 dark:hover:bg-gray-950/30 hover:border-gray-500 transition-all"
                    onClick={() => {
                      setCurrentSection('settings');
                      toast.info('Navigating to Settings');
                    }}
                  >
                    <Settings className="h-6 w-6 text-gray-600" />
                    <span className="text-sm">Settings</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      case 'queue':
        return <OrdersQueue onOrderSelect={handleOrderSelect} onViewChange={setCurrentSection} />;
      case 'perform':
        return selectedOrder ? (
          <PerformUpload 
            order={selectedOrder} 
            onBack={handleBackToQueue}
            onComplete={() => setCurrentSection('queue')}
          />
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No order selected. Please select an order from the queue.</p>
            <Button onClick={() => setCurrentSection('queue')} className="mt-4">
              Go to Orders Queue
            </Button>
          </div>
        );
      case 'validate':
        return <ResultValidation onBack={handleBackToQueue} onResultSelect={handleResultSelect} />;
      case 'release':
        return <Release onBack={handleBackToQueue} />;
      case 'settings':
        return <LabImagingSettings />;
      default:
        return <div>Lab & Imaging Dashboard</div>;
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background flex">
        {/* Desktop Sidebar */}
        {!isMobile && (
          <div className="w-72 bg-card border-r border-border min-h-screen flex flex-col">
            {/* VardMD Logo at Top */}
            <div className="p-6 border-b border-border">
              <VardMDLogo size="lg" />
            </div>

            {/* Clinic/Tenant Info */}
            <div className="px-6 py-4 border-b border-border">
              <HospitalLogo hospitalName={mockTenant.name} size="md" />
              <p className="text-xs text-muted-foreground mt-2">{mockTenant.location}</p>
            </div>
            
            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant={currentSection === item.id ? 'default' : 'ghost'}
                    className="w-full justify-start space-x-2"
                    onClick={() => setCurrentSection(item.id as LabSection)}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Button>
                );
              })}
              
              {/* Logout Button */}
              <Separator className="my-2" />
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30"
                onClick={signOut}
              >
                <LogOut className="h-4 w-4 mr-2" />
                <span>Logout</span>
              </Button>
              
              <div className="pt-4">
                <h3 className="text-xs font-medium text-muted-foreground/70 uppercase tracking-wider mb-2 px-2">
                  Quick Stats
                </h3>
                <div className="space-y-1">
                  <div className="text-xs px-2 py-1.5 text-muted-foreground">
                    <span className="font-medium text-blue-600">{dashboardStats.pendingTests}</span> Pending
                  </div>
                  <div className="text-xs px-2 py-1.5 text-muted-foreground">
                    <span className="font-medium text-amber-600">{dashboardStats.testsInProgress}</span> In Progress
                  </div>
                  <div className="text-xs px-2 py-1.5 text-muted-foreground">
                    <span className="font-medium text-purple-600">{dashboardStats.awaitingValidation}</span> To Validate
                  </div>
                </div>
              </div>
            </nav>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-h-screen">
          {/* Top Header */}
          {!isMobile && (
            <div className="bg-card border-b border-border sticky top-0 z-30">
              <div className="px-6 py-4">
                <div className="flex items-center justify-between">
                  {/* Title Section */}
                  <div>
                    <h1 className="text-xl font-semibold text-foreground">Lab & Imaging Portal</h1>
                    <p className="text-sm text-muted-foreground">Diagnostic Services Management</p>
                  </div>

                  {/* Right Actions */}
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="text"
                        placeholder="Search orders, patients..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <Button variant="ghost" size="sm">
                      <Bell className="h-5 w-5" />
                    </Button>
                    <DarkModeToggle />
                    <button 
                      onClick={() => setCurrentSection('settings')}
                      className="flex items-center gap-2 pl-3 border-l border-border hover:bg-accent/50 rounded-md px-3 py-1 transition-colors cursor-pointer"
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="" alt={user?.fullName || "Lab Tech"} />
                        <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                          {user?.fullName?.split(' ').map(n => n[0]).join('').toUpperCase() || 'LT'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="hidden md:block text-left">
                        <p className="text-sm font-medium leading-none">{user?.fullName || "Lab Technician"}</p>
                        <p className="text-xs text-muted-foreground">Lab Tech</p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Mobile Header */}
          {isMobile && (
            <div className="bg-card border-b border-border sticky top-0 z-30 px-4 py-3">
              <div className="flex items-center justify-between">
                <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <Menu className="h-5 w-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-72 p-0">
                    <VisuallyHidden>
                      <SheetTitle>Lab & Imaging Portal Menu</SheetTitle>
                      <SheetDescription>Navigate through the Lab & Imaging portal</SheetDescription>
                    </VisuallyHidden>
                    
                    <div className="flex flex-col h-full">
                      {/* VardMD Logo */}
                      <div className="p-6 border-b border-border">
                        <VardMDLogo size="lg" />
                      </div>

                      {/* Tenant Info */}
                      <div className="px-6 py-4 border-b border-border">
                        <HospitalLogo hospitalName={mockTenant.name} size="md" />
                        <p className="text-xs text-muted-foreground mt-2">{mockTenant.location}</p>
                      </div>
                      
                      {/* Navigation */}
                      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                        {menuItems.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Button
                              key={item.id}
                              variant={currentSection === item.id ? 'default' : 'ghost'}
                              className="w-full justify-start space-x-2"
                              onClick={() => {
                                setCurrentSection(item.id as LabSection);
                                setMobileMenuOpen(false);
                              }}
                            >
                              <Icon className="h-4 w-4" />
                              <span>{item.label}</span>
                            </Button>
                          );
                        })}
                        
                        {/* Logout Button */}
                        <Separator className="my-2" />
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30"
                          onClick={signOut}
                        >
                          <LogOut className="h-4 w-4 mr-2" />
                          <span>Logout</span>
                        </Button>
                      </nav>
                    </div>
                  </SheetContent>
                </Sheet>

                <VardMDLogo size="sm" />

                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    <Bell className="h-5 w-5" />
                  </Button>
                  <DarkModeToggle />
                </div>
              </div>
            </div>
          )}

          {/* Page Content */}
          <div className="flex-1 p-4 sm:p-6 bg-background overflow-y-auto">
            <ErrorBoundary>
              {renderContent()}
            </ErrorBoundary>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}
