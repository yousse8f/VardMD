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
  Activity,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  Stethoscope,
  Calendar,
  Pill,
  FlaskConical,
  Settings,
  Search,
  Menu,
  LogOut,
  FileText,
  User,
  ChevronDown,
  Video,
  Bell,
  ClipboardList,
  TrendingUp,
  ArrowUpRight,
  MapPin,
  Phone,
  MessageSquare
} from "lucide-react";

import { NotificationBell } from "../NotificationBell";
import { PatientMedicalHistory } from "../PatientMedicalHistory";
import { DoctorsAssignedPatients } from "../DoctorsAssignedPatients";
import { EMRSettings } from "../../settings/EMRSettings";
import { useAuth } from "../../auth/AuthProvider";
import { toast } from "sonner@2.0.3";
import { DoctorEmergencyQueue } from "../doctor-sections/DoctorEmergencyQueue";
import { DoctorOrdersResults } from "../doctor-sections/DoctorOrdersResults";
import { DoctorPrescriptions } from "../doctor-sections/DoctorPrescriptions";
import { DoctorTelemedicine } from "../doctor-sections/DoctorTelemedicine";
import { DoctorTasksNotifications } from "../doctor-sections/DoctorTasksNotifications";
import { InternalChat } from "../doctor-sections/InternalChat";
import { DoctorCalendar } from "../doctor-sections/DoctorCalendar";
import { ConsultationDistributionChart } from "../ConsultationDistributionChart";
import { ModernBarChart } from "../ModernBarChart";

type DoctorSection = 'dashboard' | 'my-patients' | 'emergency-queue' | 'orders-results' | 'prescriptions' | 'telemedicine' | 'tasks' | 'internal-chat' | 'calendar';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Activity },
  { id: 'my-patients', label: 'My Patients', icon: Users },
  { id: 'emergency-queue', label: 'Emergency Queue', icon: AlertTriangle },
  { id: 'orders-results', label: 'Orders & Results', icon: FlaskConical },
  { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
  { id: 'telemedicine', label: 'Telemedicine', icon: Video },
  { id: 'internal-chat', label: 'Internal Chat', icon: MessageSquare },
  { id: 'tasks', label: 'Tasks & Notifications', icon: Bell },
];

export function EMRDoctorDashboard() {
  const [currentSection, setCurrentSection] = useState<DoctorSection>("dashboard");
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const { signOut, user } = useAuth();

  const mockData = {
    tenant: {
      name: "Lagos General Hospital",
      location: "Ikeja, Lagos"
    },
    stats: {
      totalPatients: 156,
      todayAppointments: 12,
      pendingResults: 5,
      emergencyQueue: 2
    },
    todaySchedule: [
      {
        id: '1',
        time: '09:00 AM',
        patientName: 'Chidinma Okafor',
        type: 'Follow-up',
        reason: 'Diabetes Management',
        location: 'Consultation Room 3',
        status: 'upcoming'
      },
      {
        id: '2',
        time: '10:00 AM',
        patientName: 'Adebayo Mensah',
        type: 'Initial Consultation',
        reason: 'Hypertension Screening',
        location: 'Consultation Room 3',
        status: 'upcoming'
      },
      {
        id: '3',
        time: '11:30 AM',
        patientName: 'Fatima Ibrahim',
        type: 'Telemedicine',
        reason: 'Post-Surgery Follow-up',
        location: 'Video Call',
        status: 'upcoming'
      },
      {
        id: '4',
        time: '02:00 PM',
        patientName: 'Chukwuemeka Eze',
        type: 'Follow-up',
        reason: 'Lab Results Review',
        location: 'Consultation Room 3',
        status: 'upcoming'
      },
      {
        id: '5',
        time: '03:30 PM',
        patientName: 'Ngozi Adeyemi',
        type: 'Initial Consultation',
        reason: 'General Health Checkup',
        location: 'Consultation Room 3',
        status: 'upcoming'
      }
    ],
    weeklyStats: [
      { day: 'Mon', patients: 18, telemedicine: 5 },
      { day: 'Tue', patients: 22, telemedicine: 7 },
      { day: 'Wed', patients: 15, telemedicine: 4 },
      { day: 'Thu', patients: 20, telemedicine: 6 },
      { day: 'Fri', patients: 12, telemedicine: 4 },
      { day: 'Sat', patients: 8, telemedicine: 2 },
      { day: 'Sun', patients: 0, telemedicine: 0 }
    ],
    consultationTypes: [
      { 
        name: 'FOLLOW-UP', 
        value: 45, 
        color: '#a78bfa',
        description: 'Routine follow-up visits for patients with chronic conditions like diabetes, hypertension, and other ongoing treatments.'
      },
      { 
        name: 'INITIAL', 
        value: 30, 
        color: '#fbbf24',
        description: 'First-time consultations for new patients presenting with various medical concerns and health issues.'
      },
      { 
        name: 'EMERGENCY', 
        value: 15, 
        color: '#fb923c',
        description: 'Urgent medical cases requiring immediate attention and emergency care interventions.'
      },
      { 
        name: 'TELEMEDICINE', 
        value: 10, 
        color: '#a3e635',
        description: 'Remote consultations conducted via video or phone for patients unable to visit the facility in person.'
      }
    ]
  };

  const renderContent = () => {
    switch (currentSection) {
      case 'my-patients':
        return <DoctorsAssignedPatients onBack={() => setCurrentSection('dashboard')} />;
      case 'emergency-queue':
        return <DoctorEmergencyQueue 
          onNavigateToConsultation={(patientId, patientName) => {
            setCurrentSection('my-patients');
            toast.success(`Opening consultation for ${patientName}`);
          }}
        />;
      case 'orders-results':
        return <DoctorOrdersResults />;
      case 'prescriptions':
        return <DoctorPrescriptions />;
      case 'telemedicine':
        return <DoctorTelemedicine 
          onNavigateToConsultation={(patientId, patientName) => {
            setCurrentSection('my-patients');
            toast.success(`Opening consultation for ${patientName}`);
          }}
          onNavigateToInternalChat={() => {
            setCurrentSection('internal-chat');
          }}
        />;
      case 'internal-chat':
        return <InternalChat />;
      case 'tasks':
        return <DoctorTasksNotifications />;
      case 'calendar':
        return (
          <DoctorCalendar 
            onBack={() => setCurrentSection('dashboard')}
            onStartConsultation={(patientId, patientName) => {
              setCurrentSection('my-patients');
              toast.success(`Opening consultation for ${patientName}`);
            }}
          />
        );
      case 'dashboard':
      default:
        return (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div>
              <h1 className="text-3xl font-semibold">Welcome back, Dr. {user?.fullName?.split(' ')[0] || 'Doctor'} 👋</h1>
              <p className="text-muted-foreground">Here's your overview for {new Date().toLocaleDateString('en-NG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>

            {/* Quick Stats - 4 Cards in a Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Total Patients */}
              <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30 hover:shadow-md transition-all duration-200 cursor-pointer rounded-2xl" onClick={() => setCurrentSection('my-patients')}>
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <span className="text-sm text-blue-600 dark:text-blue-400">Total Today</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-4xl font-bold text-foreground">
                      {mockData.stats.totalPatients}
                    </p>
                    <p className="text-sm text-muted-foreground">Assigned patients</p>
                  </div>
                </CardContent>
              </Card>

              {/* Today's Appointments - Waiting */}
              <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30 hover:shadow-md transition-all duration-200 cursor-pointer rounded-2xl" onClick={() => setCurrentSection('my-patients')}>
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    <span className="text-sm text-amber-600 dark:text-amber-400">Waiting</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-4xl font-bold text-foreground">
                      {mockData.stats.todayAppointments}
                    </p>
                    <p className="text-sm text-muted-foreground">Awaiting consultation</p>
                  </div>
                </CardContent>
              </Card>

              {/* Pending Results - In Progress */}
              <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/50 dark:to-purple-900/30 hover:shadow-md transition-all duration-200 cursor-pointer rounded-2xl" onClick={() => setCurrentSection('orders-results')}>
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Activity className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    <span className="text-sm text-purple-600 dark:text-purple-400">In Progress</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-4xl font-bold text-foreground">
                      {mockData.stats.pendingResults}
                    </p>
                    <p className="text-sm text-muted-foreground">Active consultations</p>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Queue - Completed */}
              <Card className="border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/50 dark:to-emerald-900/30 hover:shadow-md transition-all duration-200 cursor-pointer rounded-2xl" onClick={() => setCurrentSection('emergency-queue')}>
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-sm text-emerald-600 dark:text-emerald-400">Completed</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-4xl font-bold text-foreground">
                      {mockData.stats.emergencyQueue}
                    </p>
                    <p className="text-sm text-muted-foreground">Today</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Weekly Patient Activity */}
              <Card className="border-muted/50 shadow-lg">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                          <TrendingUp className="h-4 w-4 text-white" />
                        </div>
                        Weekly Patient Activity
                      </CardTitle>
                      <CardDescription>Consultations over the past week</CardDescription>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-400 to-blue-600"></div>
                        <span className="text-muted-foreground">In-Person</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-gradient-to-br from-purple-400 to-purple-600"></div>
                        <span className="text-muted-foreground">Telemedicine</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-2">
                  <ModernBarChart data={mockData.weeklyStats} />
                </CardContent>
              </Card>

              {/* Consultation Type Distribution */}
              <Card className="overflow-visible border-muted/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-pink-500 to-orange-500">
                      <Activity className="h-4 w-4 text-white" />
                    </div>
                    Consultation Distribution
                  </CardTitle>
                  <CardDescription>Types of consultations this month</CardDescription>
                </CardHeader>
                <CardContent className="overflow-visible">
                  <div className="w-full h-[480px] lg:h-[420px]">
                    <ConsultationDistributionChart data={mockData.consultationTypes} />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Today's Schedule */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      Today's Schedule
                    </CardTitle>
                    <CardDescription>
                      {mockData.todaySchedule.length} appointments scheduled for today
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setCurrentSection('calendar')}>
                    View Full Calendar
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockData.todaySchedule.map((appointment) => (
                    <Card key={appointment.id} className="border-l-4 border-l-primary hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className="flex flex-col items-center justify-center bg-primary/10 rounded-lg p-3 min-w-[80px]">
                            <Clock className="h-4 w-4 text-primary mb-1" />
                            <span className="text-sm font-semibold">{appointment.time}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <h4 className="font-semibold">{appointment.patientName}</h4>
                              <Badge variant={appointment.type === 'Emergency' ? 'destructive' : appointment.type === 'Telemedicine' ? 'secondary' : 'outline'}>
                                {appointment.type}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{appointment.reason}</p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                <span>{appointment.location}</span>
                              </div>
                            </div>
                          </div>
                          <Button size="sm" onClick={() => {
                            setCurrentSection('my-patients');
                            toast.success(`Opening consultation for ${appointment.patientName}`);
                          }}>
                            Start Consultation
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );
    }
  };

  return (
    <ErrorBoundary>
      <div className="flex h-screen overflow-hidden bg-background">
        {/* Desktop Sidebar */}
        {!isMobile && (
          <div className="w-72 bg-card border-r border-border min-h-screen flex flex-col">
            {/* VardMD Logo */}
            <div className="p-6 border-b border-border">
              <VardMDLogo size="lg" />
            </div>

            {/* Hospital Info */}
            <div className="px-6 py-4 border-b border-border">
              <HospitalLogo hospitalName={mockData.tenant.name} size="md" />
              <p className="text-xs text-muted-foreground mt-2">{mockData.tenant.location}</p>
              <Badge variant="outline" className="mt-2 text-xs">
                <Stethoscope className="h-3 w-3 mr-1" />
                Doctor Portal
              </Badge>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentSection === item.id;
                return (
                  <Button
                    key={item.id}
                    variant={isActive ? "secondary" : "ghost"}
                    className={`w-full justify-start ${isActive ? 'bg-primary text-primary-foreground' : ''}`}
                    onClick={() => {
                      setCurrentSection(item.id as DoctorSection);
                      if (isMobile) setMobileMenuOpen(false);
                    }}
                  >
                    <Icon className="h-4 w-4 mr-3" />
                    {item.label}
                    {item.id === 'emergency-queue' && mockData.stats.emergencyQueue > 0 && (
                      <Badge variant="destructive" className="ml-auto">
                        {mockData.stats.emergencyQueue}
                      </Badge>
                    )}
                  </Button>
                );
              })}
            </nav>

            {/* User Section */}
            <div className="p-4 border-t border-border">
              <div className="text-xs text-muted-foreground mb-2">Signed in as</div>
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user?.profilePicture} />
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                    {user?.fullName?.split(' ').map(n => n[0]).join('').toUpperCase() || 'DR'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{user?.fullName || 'Doctor'}</p>
                  <p className="text-xs text-muted-foreground">Doctor</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <div className="bg-card border-b border-border p-4 flex items-center justify-between">
            {/* Mobile Menu Trigger */}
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
                  
                  {/* Mobile Navigation */}
                  <div className="flex flex-col h-full">
                    <div className="p-6 border-b border-border">
                      <VardMDLogo size="xl" />
                    </div>
                    
                    <div className="px-6 py-4 border-b border-border">
                      <HospitalLogo hospitalName={mockData.tenant.name} size="md" />
                      <Badge variant="outline" className="mt-2 text-xs">
                        <Stethoscope className="h-3 w-3 mr-1" />
                        Doctor Portal
                      </Badge>
                    </div>

                    <nav className="flex-1 p-4 space-y-1">
                      {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = currentSection === item.id;
                        return (
                          <Button
                            key={item.id}
                            variant={isActive ? "secondary" : "ghost"}
                            className={`w-full justify-start ${isActive ? 'bg-primary text-primary-foreground' : ''}`}
                            onClick={() => {
                              setCurrentSection(item.id as DoctorSection);
                              setMobileMenuOpen(false);
                            }}
                          >
                            <Icon className="h-4 w-4 mr-3" />
                            {item.label}
                            {item.id === 'emergency-queue' && mockData.stats.emergencyQueue > 0 && (
                              <Badge variant="destructive" className="ml-auto">
                                {mockData.stats.emergencyQueue}
                              </Badge>
                            )}
                          </Button>
                        );
                      })}
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            )}

            {/* Search, Actions, Profile */}
            <div className="flex items-center space-x-4 flex-1 justify-end">
              {/* Search */}
              <div className="relative hidden md:block w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search patients..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-full"
                />
              </div>

              {/* Dark Mode Toggle */}
              <DarkModeToggle variant="icon-only" size="sm" />

              {/* Notification Bell */}
              <NotificationBell />

              {/* Profile Section */}
              {!isMobile && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center space-x-2 h-auto py-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user?.profilePicture} alt={user?.fullName || 'User'} />
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {user?.fullName?.split(' ').map(n => n[0]).join('').toUpperCase() || 'DR'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col items-start">
                        <span className="text-sm font-medium">{user?.fullName || 'Doctor'}</span>
                        <span className="text-xs text-muted-foreground">Doctor</span>
                      </div>
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setCurrentSection('settings')}>
                      <Settings className="h-4 w-4 mr-2" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setCurrentSection('settings')}>
                      <User className="h-4 w-4 mr-2" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={signOut} className="text-red-600 dark:text-red-400">
                      <LogOut className="h-4 w-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
            <ErrorBoundary>
              {renderContent()}
            </ErrorBoundary>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}
