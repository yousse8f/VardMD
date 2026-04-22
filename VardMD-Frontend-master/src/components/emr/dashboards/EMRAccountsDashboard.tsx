import { useState } from "react";
import { useIsMobile } from "../../ui/use-mobile";
import { ErrorBoundary } from "../../ErrorBoundary";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../../ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "../../ui/sheet";
import { VisuallyHidden } from "../../ui/visually-hidden";
import { Separator } from "../../ui/separator";
import { VardMDLogo, HospitalLogo } from "../../VardMDLogo";
import { DarkModeToggle } from "../../DarkModeToggle";
import {
  DollarSign,
  FileText,
  CreditCard,
  Shield,
  RefreshCw,
  BarChart3,
  Search,
  Menu,
  LogOut,
  User,
  ChevronDown,
  Activity,
  Bell,
  Settings
} from "lucide-react";

import { NotificationBell } from "../NotificationBell";
import { useAuth } from "../../auth/AuthProvider";
import { toast } from "sonner@2.0.3";
import { AccountsDashboard } from "../accounts/AccountsDashboard";
import { AccountsInvoices } from "../accounts/AccountsInvoices";
import { AccountsPayments } from "../accounts/AccountsPayments";
import { InsuranceClaims } from "../accounts/InsuranceClaims";
import { AccountsRefunds } from "../accounts/AccountsRefunds";
import { AccountsReports } from "../accounts/AccountsReports";

type AccountsSection = 'dashboard' | 'invoices' | 'payments' | 'claims' | 'refunds' | 'reports';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Activity, badge: null },
  { id: 'invoices', label: 'Invoices', icon: FileText, badge: '24' },
  { id: 'payments', label: 'Payments', icon: CreditCard, badge: '8' },
  { id: 'claims', label: 'Insurance Claims', icon: Shield, badge: '12' },
  { id: 'refunds', label: 'Refunds', icon: RefreshCw, badge: '3' },
  { id: 'reports', label: 'Reports', icon: BarChart3, badge: null },
];

export function EMRAccountsDashboard() {
  const [currentSection, setCurrentSection] = useState<AccountsSection>("dashboard");
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const { signOut, user } = useAuth();

  const mockData = {
    tenant: {
      name: "Lagos General Hospital",
      location: "Ikeja, Lagos"
    }
  };

  const handleSignOut = () => {
    toast.info('Signing out...');
    signOut();
  };

  const handleSectionChange = (section: AccountsSection) => {
    setCurrentSection(section);
    setMobileMenuOpen(false);
    toast.success(`Navigated to ${menuItems.find(item => item.id === section)?.label}`);
  };

  const renderContent = () => {
    switch (currentSection) {
      case 'dashboard':
        return <AccountsDashboard />;
      case 'invoices':
        return <AccountsInvoices />;
      case 'payments':
        return <AccountsPayments />;
      case 'claims':
        return <InsuranceClaims />;
      case 'refunds':
        return <AccountsRefunds />;
      case 'reports':
        return <AccountsReports />;
      default:
        return <AccountsDashboard />;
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

            {/* Hospital Info */}
            <div className="px-6 py-4 border-b border-border">
              <HospitalLogo hospitalName={mockData.tenant.name} size="md" />
              <p className="text-xs text-muted-foreground mt-2">{mockData.tenant.location}</p>
              <Badge variant="secondary" className="mt-2 bg-[#1e3a8a]/10 text-[#1e3a8a] dark:bg-[#1e3a8a]/30 dark:text-blue-400">
                Accounts & Finance
              </Badge>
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
                        ? 'bg-[#1e3a8a] text-white hover:bg-[#1e3a8a]/90' 
                        : 'hover:bg-muted'
                    }`}
                    onClick={() => handleSectionChange(item.id as AccountsSection)}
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

            {/* User Profile Section */}
            <div className="p-4 border-t border-border">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="w-full justify-start p-2 h-auto">
                    <Avatar className="h-8 w-8 mr-3">
                      <AvatarImage src={user?.avatar} />
                      <AvatarFallback className="bg-[#1e3a8a] text-white">
                        {user?.name?.split(' ').map(n => n[0]).join('') || 'AC'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium">{user?.name || 'Accounts Officer'}</p>
                      <p className="text-xs text-muted-foreground">Accounts & Finance</p>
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

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Header */}
          <header className="sticky top-0 z-30 bg-card border-b border-border">
            <div className="flex items-center justify-between p-4 gap-4">
              <div className="flex items-center gap-4 flex-1 min-w-0">
                {/* Mobile Menu Button */}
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
                      <div className="flex flex-col h-full">
                        {/* Logo */}
                        <div className="p-6 border-b border-border">
                          <VardMDLogo size="lg" />
                        </div>

                        {/* Hospital Info */}
                        <div className="px-6 py-4 border-b border-border">
                          <HospitalLogo hospitalName={mockData.tenant.name} size="md" />
                          <p className="text-xs text-muted-foreground mt-2">{mockData.tenant.location}</p>
                          <Badge variant="secondary" className="mt-2 bg-[#1e3a8a]/10 text-[#1e3a8a]">
                            Accounts & Finance
                          </Badge>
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
                                    ? 'bg-[#1e3a8a] text-white' 
                                    : ''
                                }`}
                                onClick={() => handleSectionChange(item.id as AccountsSection)}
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

                        {/* User Profile */}
                        <div className="p-4 border-t border-border">
                          <div className="flex items-center gap-3 mb-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={user?.avatar} />
                              <AvatarFallback className="bg-[#1e3a8a] text-white">
                                {user?.name?.split(' ').map(n => n[0]).join('') || 'AC'}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <p className="text-sm font-medium">{user?.name || 'Accounts Officer'}</p>
                              <p className="text-xs text-muted-foreground">Accounts & Finance</p>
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
                  <div className="h-8 w-8 rounded-lg bg-[#1e3a8a]/10 dark:bg-[#1e3a8a]/30 flex items-center justify-center flex-shrink-0">
                    <DollarSign className="h-5 w-5 text-[#1e3a8a] dark:text-blue-400" />
                  </div>
                  <div className="min-w-0">
                    <h1 className="text-xl font-semibold truncate">
                      {menuItems.find(item => item.id === currentSection)?.label || 'Dashboard'}
                    </h1>
                    <p className="text-xs text-muted-foreground hidden sm:block">Accounts & Finance</p>
                  </div>
                </div>
              </div>

              {/* Header Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="relative hidden md:block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search..."
                    className="pl-9 w-64"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <NotificationBell />
                <DarkModeToggle />
                {!isMobile && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={user?.avatar} />
                          <AvatarFallback className="bg-[#1e3a8a] text-white">
                            {user?.name?.split(' ').map(n => n[0]).join('') || 'AC'}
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

          {/* Main Content */}
          <main className="flex-1 overflow-auto p-4 md:p-6">
            {renderContent()}
          </main>
        </div>
      </div>
    </ErrorBoundary>
  );
}
