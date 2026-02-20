import { useState } from "react";
import { ErrorBoundary } from "../ErrorBoundary";
import { useIsMobile } from "../ui/use-mobile";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "../ui/sheet";
import { VisuallyHidden } from "../ui/visually-hidden";
import { Separator } from "../ui/separator";
import { VardMDLogo, HospitalLogo } from "../VardMDLogo";
import { DarkModeToggle } from "../DarkModeToggle";
import { useAuth } from "../auth/AuthProvider";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { 
  Pill, 
  Package, 
  Activity,
  BarChart3,
  Settings,
  ShoppingCart,
  Search,
  Bell,
  Menu,
  LogOut,
  Home,
  DollarSign,
  FileText,
  Calendar,
  Printer,
  ShoppingBag,
  Users,
  TrendingUp,
  AlertTriangle,
  User,
  ChevronDown,
  Building2,
  Stethoscope
} from "lucide-react";
import { RxQueue } from "./RxQueue";
import { InventoryManagement } from "./InventoryManagement";
import { DrugAvailability } from "./DrugAvailability";
import { PharmacyReports } from "./PharmacyReports";
import { PharmacyPOSSettings } from "./PharmacyPOSSettings";
import { POSInterface } from "./POSInterface";
import { PharmacyAccounting } from "./PharmacyAccounting";
import { DispensingHistory } from "./DispensingHistory";
import { PharmacyRequestQueue } from "../emr/PharmacyRequestQueue";
import { toast } from "sonner@2.0.3";

type PharmacySection = 
  | 'dashboard' 
  | 'sales-pos' 
  | 'inventory' 
  | 'dispensing'
  | 'rx-queue' 
  | 'accounting'
  | 'reports' 
  | 'internal-chat'
  | 'settings';

interface PharmacyMode {
  isStandalone: boolean;
  emrIntegrated: boolean;
}

const getMenuItems = (mode: PharmacyMode) => {
  const baseItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, badge: null },
    { id: 'sales-pos', label: 'Sales & POS', icon: ShoppingCart, badge: null },
    { id: 'inventory', label: 'Inventory Management', icon: Package, badge: '8' },
    { id: 'accounting', label: 'Accounting', icon: DollarSign, badge: null },
    { id: 'reports', label: 'Reports', icon: BarChart3, badge: null },
  ];

  const emrItems = mode.emrIntegrated ? [
    { id: 'rx-queue', label: 'Rx Queue (EMR)', icon: Pill, badge: '15' },
    { id: 'dispensing', label: 'Dispensing History', icon: FileText, badge: null },
    { id: 'internal-chat', label: 'Internal Chat', icon: Users, badge: '3' },
  ] : [];

  const settingsItem = { id: 'settings', label: 'Settings', icon: Settings, badge: null };

  return [...baseItems, ...emrItems, settingsItem];
};

export function PharmacyManagementDashboard() {
  const { signOut, user } = useAuth();
  const [currentSection, setCurrentSection] = useState<PharmacySection>("dashboard");
  const [pharmacyMode, setPharmacyMode] = useState<PharmacyMode>({
    isStandalone: false,
    emrIntegrated: true
  });
  const [currentTenant] = useState({
    id: "tenant-1",
    name: "MedPlus Pharmacy",
    location: "Victoria Island, Lagos"
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  const menuItems = getMenuItems(pharmacyMode);

  // Dashboard stats
  const dashboardStats = {
    todaySales: 2450000, // ₦2,450,000
    dailyTransactions: 87,
    pendingRx: pharmacyMode.emrIntegrated ? 15 : 0,
    lowStockItems: 8,
    expiringItems: 12,
    inventoryValue: 15750000, // ₦15,750,000
    monthlyRevenue: 38500000, // ₦38,500,000
    topSellingDrug: "Paracetamol 500mg"
  };

  const handleModeToggle = (checked: boolean) => {
    setPharmacyMode(prev => ({
      isStandalone: !checked,
      emrIntegrated: checked
    }));
    
    toast.success(
      checked 
        ? '🏥 EMR Integration Enabled - Hospital pharmacy mode activated' 
        : '🏪 Standalone Mode Enabled - Retail pharmacy mode activated',
      { duration: 3000 }
    );

    // If switching to standalone and user is in EMR-only section, redirect to dashboard
    if (!checked && ['rx-queue', 'dispensing', 'internal-chat'].includes(currentSection)) {
      setCurrentSection('dashboard');
    }
  };

  const handleSectionChange = (section: PharmacySection) => {
    setCurrentSection(section);
    setMobileMenuOpen(false);
    const sectionLabel = menuItems.find(item => item.id === section)?.label;
    toast.success(`Navigated to ${sectionLabel}`);
  };

  const handleSignOut = () => {
    toast.info('Signing out...');
    signOut();
  };

  const handlePrescriptionSelect = (prescription: any) => {
    // Handle prescription selection - could navigate to clinical check or dispense view
    toast.info(`Selected prescription: ${prescription.rxNumber}`);
    // You can add logic here to navigate to clinical check or dispense section
  };

  const handleViewChange = (view: 'queue' | 'clinical' | 'dispense' | 'notify') => {
    // Handle view changes within the pharmacy workflow
    toast.info(`Switching to ${view} view`);
    // You can add logic here to navigate between different pharmacy views
  };

  const renderContent = () => {
    switch (currentSection) {
      case 'dashboard':
        return renderDashboard();
      case 'sales-pos':
        return <POSInterface />;
      case 'inventory':
        return <InventoryManagement />;
      case 'accounting':
        return <PharmacyAccounting />;
      case 'rx-queue':
        return pharmacyMode.emrIntegrated ? (
          <RxQueue 
            onPrescriptionSelect={handlePrescriptionSelect}
            onViewChange={handleViewChange}
          />
        ) : renderDashboard();
      case 'dispensing':
        return pharmacyMode.emrIntegrated ? <DispensingHistory /> : renderDashboard();
      case 'internal-chat':
        return pharmacyMode.emrIntegrated ? <PharmacyRequestQueue /> : renderDashboard();
      case 'reports':
        return <PharmacyReports />;
      case 'settings':
        return <PharmacyPOSSettings />;
      default:
        return renderDashboard();
    }
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Mode Indicator Banner */}
      <Card className={pharmacyMode.emrIntegrated ? "border-l-4 border-l-blue-500" : "border-l-4 border-l-green-500"}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {pharmacyMode.emrIntegrated ? (
                <>
                  <Stethoscope className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="font-medium">EMR-Integrated Hospital Pharmacy</p>
                    <p className="text-sm text-muted-foreground">Connected to hospital EMR system for prescription management</p>
                  </div>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="font-medium">Standalone Retail Pharmacy</p>
                    <p className="text-sm text-muted-foreground">Independent pharmacy operations with full POS capabilities</p>
                  </div>
                </>
              )}
            </div>
            <Badge variant={pharmacyMode.emrIntegrated ? "default" : "secondary"} className="text-xs">
              {pharmacyMode.emrIntegrated ? "Hospital Mode" : "Retail Mode"}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="card-blue">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Sales</CardTitle>
            <DollarSign className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₦{(dashboardStats.todaySales / 1000).toFixed(0)}k</div>
            <p className="text-xs mt-1">
              {dashboardStats.dailyTransactions} transactions
            </p>
            <div className="flex items-center gap-1 mt-2 text-green-500 text-xs">
              <TrendingUp className="h-3 w-3" />
              <span>+12.5% from yesterday</span>
            </div>
          </CardContent>
        </Card>

        <Card className="card-purple">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
            <Package className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₦{(dashboardStats.inventoryValue / 1000000).toFixed(1)}M</div>
            <p className="text-xs mt-1">
              Total stock value
            </p>
            <Button variant="link" className="p-0 h-auto text-white hover:text-white/80 mt-2" onClick={() => handleSectionChange('inventory')}>
              View Inventory
            </Button>
          </CardContent>
        </Card>

        {pharmacyMode.emrIntegrated && (
          <Card className="card-orange">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Rx</CardTitle>
              <Pill className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboardStats.pendingRx}</div>
              <p className="text-xs mt-1">
                Awaiting validation
              </p>
              <Button variant="link" className="p-0 h-auto text-white hover:text-white/80 mt-2" onClick={() => handleSectionChange('rx-queue')}>
                Process Queue
              </Button>
            </CardContent>
          </Card>
        )}

        <Card className="card-red">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stock Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardStats.lowStockItems + dashboardStats.expiringItems}</div>
            <p className="text-xs mt-1">
              {dashboardStats.lowStockItems} low stock, {dashboardStats.expiringItems} expiring
            </p>
            <Button variant="link" className="p-0 h-auto text-white hover:text-white/80 mt-2" onClick={() => handleSectionChange('inventory')}>
              View Alerts
            </Button>
          </CardContent>
        </Card>

        <Card className="card-green">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <TrendingUp className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₦{(dashboardStats.monthlyRevenue / 1000000).toFixed(1)}M</div>
            <p className="text-xs mt-1">
              This month's total
            </p>
            <Button variant="link" className="p-0 h-auto text-white hover:text-white/80 mt-2" onClick={() => handleSectionChange('accounting')}>
              View Accounting
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common pharmacy operations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => handleSectionChange('sales-pos')}>
              <ShoppingCart className="h-6 w-6" />
              <span>New Sale</span>
            </Button>
            {pharmacyMode.emrIntegrated && (
              <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => handleSectionChange('rx-queue')}>
                <Pill className="h-6 w-6" />
                <span>Process Rx</span>
              </Button>
            )}
            <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => handleSectionChange('inventory')}>
              <Package className="h-6 w-6" />
              <span>Check Stock</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => handleSectionChange('reports')}>
              <BarChart3 className="h-6 w-6" />
              <span>View Reports</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => handleSectionChange('accounting')}>
              <DollarSign className="h-6 w-6" />
              <span>Accounting</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Low Stock & Expiry Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              Low Stock Items
            </CardTitle>
            <CardDescription>{dashboardStats.lowStockItems} items below reorder level</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {['Paracetamol 500mg', 'Amoxicillin 250mg', 'Vitamin C 500mg'].map((drug, i) => (
                <div key={i} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">{drug}</p>
                    <p className="text-xs text-muted-foreground">Current: 25 | Reorder: 100</p>
                  </div>
                  <Button size="sm">Reorder</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-red-500" />
              Expiring Soon
            </CardTitle>
            <CardDescription>{dashboardStats.expiringItems} items expiring in 90 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {['Ibuprofen 400mg', 'Chloroquine 250mg', 'ORS Sachets'].map((drug, i) => (
                <div key={i} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">{drug}</p>
                    <p className="text-xs text-muted-foreground">Expires: {new Date(Date.now() + (45 + i * 10) * 24 * 60 * 60 * 1000).toLocaleDateString('en-NG')}</p>
                  </div>
                  <Badge variant="destructive">45 days</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background flex">
        {/* Desktop Sidebar */}
        {!isMobile && (
          <div className="w-72 bg-card border-r border-border min-h-screen flex flex-col">
            {/* VardMD Logo */}
            <div className="p-6 border-b border-border">
              <VardMDLogo size="lg" />
            </div>

            {/* Pharmacy Info */}
            <div className="px-6 py-4 border-b border-border">
              <HospitalLogo hospitalName={currentTenant.name} size="md" />
              <p className="text-xs text-muted-foreground mt-2">{currentTenant.location}</p>
              <Badge variant="secondary" className="mt-2 bg-purple-500/10 text-purple-500 dark:bg-purple-500/30">
                Pharmacy Management
              </Badge>
            </div>

            {/* Mode Toggle */}
            <div className="px-6 py-4 border-b border-border bg-muted/30">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="mode-toggle" className="text-sm font-medium">
                    EMR Integration
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    {pharmacyMode.emrIntegrated ? 'Hospital Mode' : 'Standalone'}
                  </p>
                </div>
                <Switch
                  id="mode-toggle"
                  checked={pharmacyMode.emrIntegrated}
                  onCheckedChange={handleModeToggle}
                />
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant={currentSection === item.id ? "default" : "ghost"}
                    className={`w-full justify-start ${
                      currentSection === item.id 
                        ? 'bg-[#7c3aed] text-white hover:bg-[#7c3aed]/90' 
                        : 'hover:bg-muted'
                    }`}
                    onClick={() => handleSectionChange(item.id as PharmacySection)}
                  >
                    <Icon className="mr-3 h-4 w-4" />
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.badge && (
                      <Badge 
                        variant="secondary" 
                        className={`ml-auto ${
                          currentSection === item.id 
                            ? 'bg-white/20 text-white' 
                            : 'bg-muted-foreground/10'
                        }`}
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </Button>
                );
              })}
            </nav>

            {/* User Profile */}
            <div className="p-4 border-t border-border">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="w-full justify-start p-2 h-auto">
                    <Avatar className="h-8 w-8 mr-3">
                      <AvatarImage src={user?.avatar} />
                      <AvatarFallback className="bg-[#7c3aed] text-white">
                        {user?.name?.split(' ').map(n => n[0]).join('') || 'PH'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium">{user?.name || 'Pharmacist'}</p>
                      <p className="text-xs text-muted-foreground">Pharmacy</p>
                    </div>
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Header */}
          <header className="sticky top-0 z-30 bg-card border-b border-border">
            <div className="flex items-center justify-between p-4 gap-4">
              <div className="flex items-center gap-4 flex-1 min-w-0">
                {/* Mobile Menu */}
                {isMobile && (
                  <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <Menu className="h-5 w-5" />
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-72 p-0">
                      <VisuallyHidden>
                        <SheetTitle>Navigation Menu</SheetTitle>
                      </VisuallyHidden>
                      {/* Mobile menu content - same as desktop sidebar */}
                      <div className="flex flex-col h-full">
                        <div className="p-6 border-b border-border">
                          <VardMDLogo size="lg" />
                        </div>
                        
                        <div className="px-6 py-4 border-b border-border">
                          <HospitalLogo hospitalName={currentTenant.name} size="md" />
                          <p className="text-xs text-muted-foreground mt-2">{currentTenant.location}</p>
                          <Badge variant="secondary" className="mt-2 bg-purple-500/10 text-purple-500">
                            Pharmacy Management
                          </Badge>
                        </div>

                        <div className="px-6 py-4 border-b border-border bg-muted/30">
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="mode-toggle-mobile" className="text-sm font-medium">
                                EMR Integration
                              </Label>
                              <p className="text-xs text-muted-foreground">
                                {pharmacyMode.emrIntegrated ? 'Hospital' : 'Standalone'}
                              </p>
                            </div>
                            <Switch
                              id="mode-toggle-mobile"
                              checked={pharmacyMode.emrIntegrated}
                              onCheckedChange={handleModeToggle}
                            />
                          </div>
                        </div>

                        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                          {menuItems.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Button
                                key={item.id}
                                variant={currentSection === item.id ? "default" : "ghost"}
                                className={`w-full justify-start ${
                                  currentSection === item.id 
                                    ? 'bg-[#7c3aed] text-white' 
                                    : ''
                                }`}
                                onClick={() => handleSectionChange(item.id as PharmacySection)}
                              >
                                <Icon className="mr-3 h-4 w-4" />
                                <span className="flex-1 text-left">{item.label}</span>
                                {item.badge && (
                                  <Badge 
                                    variant="secondary" 
                                    className={currentSection === item.id ? 'bg-white/20 text-white' : ''}
                                  >
                                    {item.badge}
                                  </Badge>
                                )}
                              </Button>
                            );
                          })}
                        </nav>

                        <div className="p-4 border-t border-border">
                          <div className="flex items-center gap-3 mb-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={user?.avatar} />
                              <AvatarFallback className="bg-[#7c3aed] text-white">
                                {user?.name?.split(' ').map(n => n[0]).join('') || 'PH'}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <p className="text-sm font-medium">{user?.name || 'Pharmacist'}</p>
                              <p className="text-xs text-muted-foreground">Pharmacy</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm" onClick={handleSignOut} className="w-full">
                            <LogOut className="mr-2 h-4 w-4" />
                            Sign Out
                          </Button>
                        </div>
                      </div>
                    </SheetContent>
                  </Sheet>
                )}

                {/* Page Title */}
                <div className="flex items-center gap-2 min-w-0">
                  <div className="h-8 w-8 rounded-lg bg-purple-500/10 dark:bg-purple-500/30 flex items-center justify-center flex-shrink-0">
                    <Pill className="h-5 w-5 text-purple-500" />
                  </div>
                  <div className="min-w-0">
                    <h1 className="text-xl font-semibold truncate">
                      {menuItems.find(item => item.id === currentSection)?.label || 'Dashboard'}
                    </h1>
                    <p className="text-xs text-muted-foreground hidden sm:block">
                      {pharmacyMode.emrIntegrated ? 'Hospital Pharmacy' : 'Retail Pharmacy'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Header Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="relative hidden md:block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search inventory..."
                    className="pl-9 w-64"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button variant="ghost" size="icon">
                  <Bell className="h-5 w-5" />
                </Button>
                <DarkModeToggle />
                {!isMobile && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={user?.avatar} />
                          <AvatarFallback className="bg-[#7c3aed] text-white">
                            {user?.name?.split(' ').map(n => n[0]).join('') || 'PH'}
                          </AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>My Account</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <User className="mr-2 h-4 w-4" />
                        Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleSignOut} className="text-destructive">
                        <LogOut className="mr-2 h-4 w-4" />
                        Sign Out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 overflow-auto p-4 md:p-6">
            {renderContent()}
          </main>
        </div>
      </div>
    </ErrorBoundary>
  );
}
