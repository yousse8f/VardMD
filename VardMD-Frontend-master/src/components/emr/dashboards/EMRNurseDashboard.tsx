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
import { ImageWithFallback } from "../../figma/ImageWithFallback";
import { PatientMedicalHistory } from "../PatientMedicalHistory";
import { MedicalHistorySidebar } from "../MedicalHistorySidebar";
import vardmdLogo from "figma:asset/501ae9d67273c8fdb39bce72d3cde84451134b16.png";
import {
  Activity,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  Heart,
  Settings,
  Search,
  Menu,
  LogOut,
  FileText,
  User,
  ChevronDown,
  Bell,
  Thermometer,
  Syringe,
  TrendingUp,
  Calendar as CalendarIcon,
  MapPin,
  Phone,
  MessageSquare,
  Building2,
  ExternalLink
} from "lucide-react";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { NotificationBell } from "../NotificationBell";
import { NursingStation } from "../NursingStation";
import { NurseCalendar } from "../nurse-sections/NurseCalendar";
import { ClinicalSupport } from "../nurse-sections/ClinicalSupport";
import { OrdersResults } from "../nurse-sections/OrdersResults";
import { EmergencyTriage } from "../nurse-sections/EmergencyTriage";
import { TasksNotifications } from "../nurse-sections/TasksNotifications";
import { InternalChat } from "../doctor-sections/InternalChat";
import { StartTaskModal } from "../nurse-sections/StartTaskModal";
import { ConsultationView } from "../nurse-sections/ConsultationView";
import { EMRSettings } from "../../settings/EMRSettings";
import { useAuth } from "../../auth/AuthProvider";
import { toast } from "sonner@2.0.3";
import { getPatientImage } from "../../../utils/patientImages";

type NurseSection = 'dashboard' | 'patient-intake' | 'clinical-support' | 'orders-results' | 'emergency' | 'tasks' | 'calendar' | 'internal-chat' | 'consultation' | 'medical-history';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Activity },
  { id: 'patient-intake', label: 'Patient Intake & Vitals', icon: Thermometer },
  { id: 'medical-history', label: 'Medical History', icon: FileText },
  { id: 'clinical-support', label: 'Clinical Support', icon: Heart },
  { id: 'orders-results', label: 'Orders & Results', icon: FileText },
  { id: 'emergency', label: 'Emergency & Triage', icon: AlertTriangle },
  { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
  { id: 'tasks', label: 'Tasks & Notifications', icon: Bell },
  { id: 'internal-chat', label: 'Internal Chat', icon: MessageSquare },
];

export function EMRNurseDashboard() {
  const [currentSection, setCurrentSection] = useState<NurseSection>("dashboard");
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [showStartTaskModal, setShowStartTaskModal] = useState(false);
  const [showMedicalHistorySidebar, setShowMedicalHistorySidebar] = useState(true);
  const [activeMedicalHistorySection, setActiveMedicalHistorySection] = useState<string>('');
  const isMobile = useIsMobile();
  const { signOut, user } = useAuth();

  const mockData = {
    tenant: {
      name: "Lagos General Hospital",
      location: "Ikeja, Lagos"
    },
    stats: {
      totalPatients: 24,
      waitingForVitals: 8,
      inProgress: 6,
      completedToday: 10,
      urgentCases: 3,
      medicationsDue: 12
    },
    weeklyStats: [
      { day: 'Mon', patients: 18, vitals: 22 },
      { day: 'Tue', patients: 22, vitals: 28 },
      { day: 'Wed', patients: 16, vitals: 20 },
      { day: 'Thu', patients: 20, vitals: 24 },
      { day: 'Fri', patients: 14, vitals: 18 },
      { day: 'Sat', patients: 10, vitals: 12 },
      { day: 'Sun', patients: 8, vitals: 10 }
    ],
    taskDistribution: [
      { name: 'Vitals', value: 35, color: '#3b82f6' },
      { name: 'Medications', value: 30, color: '#10b981' },
      { name: 'Assessments', value: 20, color: '#8b5cf6' },
      { name: 'Procedures', value: 15, color: '#f59e0b' }
    ],
    todaySchedule: [
      {
        id: '1',
        time: '09:00 AM',
        patient: 'Chidinma Eze',
        patientId: 'PT-2024-0234',
        task: 'Morning vitals assessment',
        location: 'Ward A - Room 301',
        type: 'Vitals Check'
      },
      {
        id: '2',
        time: '10:00 AM',
        patient: 'Emeka Okonkwo',
        patientId: 'PT-2024-0567',
        task: 'Medication administration',
        location: 'Ward B - Room 205',
        type: 'Medication'
      },
      {
        id: '3',
        time: '11:30 AM',
        patient: 'Fatima Abubakar',
        patientId: 'PT-2024-0891',
        task: 'Wound dressing change',
        location: 'Surgical Ward - Room 104',
        type: 'Procedure'
      },
      {
        id: '4',
        time: '02:00 PM',
        patient: 'Blessing Okafor',
        patientId: 'PT-2024-0345',
        task: 'Post-operative assessment',
        location: 'ICU - Bed 3',
        type: 'Assessment'
      }
    ]
  };

  const renderContent = () => {
    switch (currentSection) {
      case 'patient-intake':
        return <NursingStation />;
      case 'medical-history':
        return (
          <div className="flex h-full overflow-hidden">
            {showMedicalHistorySidebar && (
              <div className="w-64 border-r border-border flex-shrink-0">
                <MedicalHistorySidebar
                  activeSection={activeMedicalHistorySection}
                  onSectionChange={setActiveMedicalHistorySection}
                  onClose={() => setShowMedicalHistorySidebar(false)}
                />
              </div>
            )}
            <div className="flex-1 overflow-y-auto">
              <PatientMedicalHistory 
                showBackButton={false}
                activeSection={activeMedicalHistorySection}
                onEnableMedicalHistorySidebar={() => setShowMedicalHistorySidebar(true)}
              />
            </div>
          </div>
        );
      case 'clinical-support':
        return <ClinicalSupport onNavigateToChat={() => setCurrentSection('internal-chat')} />;
      case 'calendar':
        return (
          <NurseCalendar 
            onBack={() => setCurrentSection('dashboard')}
            onNavigateToTasks={() => setCurrentSection('tasks')}
            onNavigateToConsultation={() => setCurrentSection('consultation')}
            onNavigateToOrders={() => setCurrentSection('orders-results')}
            onNavigateToEmergency={() => setCurrentSection('emergency')}
          />
        );
      case 'emergency':
        return <EmergencyTriage />;
      case 'orders-results':
        return <OrdersResults />;
      case 'tasks':
        return <TasksNotifications />;
      case 'internal-chat':
        return <InternalChat />;
      case 'consultation':
        return <ConsultationView onBack={() => setCurrentSection('calendar')} />;
      case 'settings':
        return <EMRSettings />;
      default:
        return (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div>
              <h1 className="text-3xl font-semibold">Welcome back, Nurse {user?.fullName?.split(' ')[0] || 'Grace'} 👋</h1>
              <p className="text-muted-foreground">Here's your overview for {new Date().toLocaleDateString('en-NG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>

            {/* Quick Stats - 4 Cards in a Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Total Patients */}
              <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30 hover:shadow-md transition-all duration-200 cursor-pointer rounded-2xl" onClick={() => setCurrentSection('patient-intake')}>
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

              {/* Waiting for Vitals */}
              <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30 hover:shadow-md transition-all duration-200 cursor-pointer rounded-2xl" onClick={() => setCurrentSection('patient-intake')}>
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    <span className="text-sm text-amber-600 dark:text-amber-400">Waiting</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-4xl font-bold text-foreground">
                      {mockData.stats.waitingForVitals}
                    </p>
                    <p className="text-sm text-muted-foreground">Awaiting vitals check</p>
                  </div>
                </CardContent>
              </Card>

              {/* In Progress */}
              <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/50 dark:to-purple-900/30 hover:shadow-md transition-all duration-200 cursor-pointer rounded-2xl" onClick={() => setCurrentSection('tasks')}>
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Activity className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    <span className="text-sm text-purple-600 dark:text-purple-400">In Progress</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-4xl font-bold text-foreground">
                      {mockData.stats.inProgress}
                    </p>
                    <p className="text-sm text-muted-foreground">Active tasks</p>
                  </div>
                </CardContent>
              </Card>

              {/* Completed Today */}
              <Card className="border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/50 dark:to-emerald-900/30 hover:shadow-md transition-all duration-200 cursor-pointer rounded-2xl">
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-sm text-emerald-600 dark:text-emerald-400">Completed</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-4xl font-bold text-foreground">
                      {mockData.stats.completedToday}
                    </p>
                    <p className="text-sm text-muted-foreground">Today</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Weekly Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Weekly Patient Activity
                  </CardTitle>
                  <CardDescription>Patient care activities over the past week</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={mockData.weeklyStats}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="day" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--background))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Bar dataKey="patients" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Patients" />
                      <Bar dataKey="vitals" fill="#8b5cf6" radius={[8, 8, 0, 0]} name="Vitals" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Task Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    Task Distribution
                  </CardTitle>
                  <CardDescription>Types of nursing tasks this month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center">
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={mockData.taskDistribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {mockData.taskDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--background))', 
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    {mockData.taskDistribution.map((type) => (
                      <div key={type.name} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: type.color }}></div>
                        <span className="text-sm">{type.name}</span>
                        <span className="text-sm font-semibold ml-auto">{type.value}%</span>
                      </div>
                    ))}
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
                      <CalendarIcon className="h-5 w-5 text-primary" />
                      Today's Schedule
                    </CardTitle>
                    <CardDescription>{mockData.todaySchedule.length} tasks scheduled for today</CardDescription>
                  </div>
                  <Button variant="outline" onClick={() => setCurrentSection('calendar')}>
                    View Full Calendar
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockData.todaySchedule.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="flex items-start gap-4 p-4 border-2 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-500 text-white font-semibold">
                          {appointment.time.split(':')[0]}
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-semibold text-sm text-muted-foreground">{appointment.time}</p>
                            <h4 className="font-semibold text-lg mt-1">{appointment.patient}</h4>
                            <p className="text-sm text-muted-foreground">{appointment.patientId}</p>
                          </div>
                          <Badge variant="outline" className="bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300">
                            {appointment.type}
                          </Badge>
                        </div>
                        
                        <p className="text-sm mb-2">{appointment.task}</p>
                        
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{appointment.location}</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="bg-blue-600 hover:bg-blue-700"
                          onClick={() => {
                            const taskData = {
                              id: appointment.id,
                              time: appointment.time,
                              patient: appointment.patient,
                              patientId: appointment.patientId,
                              type: 'vitals' as any,
                              location: appointment.location,
                              priority: 'normal' as any,
                              status: 'pending' as any,
                              notes: appointment.task
                            };
                            setSelectedTask(taskData);
                            setShowStartTaskModal(true);
                          }}
                        >
                          Start Task
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );
    }
  };

  const handleCompleteTask = (taskId: string, data: any) => {
    console.log('Task completed:', taskId, data);
    toast.success('Task completed successfully');
  };

  const handleLogout = () => {
    signOut();
    toast.success('Signed out successfully');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo Section */}
      <div className="p-6 border-b border-border flex flex-col items-center">
        <VardMDLogo size="lg" />
      </div>

      {/* Hospital Info Section */}
      <div className="p-4 border-b border-border">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded bg-blue-500 flex items-center justify-center flex-shrink-0">
            <Building2 className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm">{mockData.tenant.name}</p>
            <p className="text-xs text-muted-foreground">Medical Center</p>
            <p className="text-xs text-muted-foreground">{mockData.tenant.location}</p>
          </div>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full mt-3 text-xs"
        >
          <ExternalLink className="h-3 w-3 mr-1" />
          Nurse Portal
        </Button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentSection === item.id;
          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className="w-full justify-start space-x-3"
              onClick={() => {
                setCurrentSection(item.id as NurseSection);
                setMobileMenuOpen(false);
              }}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Button>
          );
        })}
      </nav>

      {/* User Info Section at Bottom */}
      <div className="p-4 border-t border-border">
        <p className="text-xs text-muted-foreground mb-2">Signed in as</p>
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="h-10 w-10 border-2 border-primary/20">
            <AvatarImage src={getPatientImage(user?.fullName || 'Nurse Grace')} />
            <AvatarFallback className="bg-blue-500 text-white">
              {user?.fullName?.split(' ').map(n => n[0]).join('') || 'NG'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm truncate">{user?.fullName || 'Nurse Grace Adeyemi'}</p>
            <p className="text-xs text-muted-foreground">Nurse</p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="w-full text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={handleLogout}
        >
          <LogOut className="h-3 w-3 mr-1" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <ErrorBoundary>
      <div className="flex h-screen overflow-hidden bg-background">
        {/* Desktop Sidebar */}
        {!isMobile && (
          <aside className="w-64 border-r border-border bg-card flex-shrink-0">
            <SidebarContent />
          </aside>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <header className="border-b border-border bg-card sticky top-0 z-10">
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-4">
                {isMobile && (
                  <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <Menu className="h-5 w-5" />
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-64 p-0">
                      <VisuallyHidden>
                        <SheetTitle>Navigation Menu</SheetTitle>
                      </VisuallyHidden>
                      <SidebarContent />
                    </SheetContent>
                  </Sheet>
                )}
                <div>
                  <h2 className="font-semibold text-lg">Nurse Portal</h2>
                  <p className="text-sm text-muted-foreground">EMR System</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <NotificationBell />
                <DarkModeToggle />
                {!isMobile && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={getPatientImage(user?.fullName || 'Nurse Grace')} />
                          <AvatarFallback>
                            {user?.fullName?.split(' ').map(n => n[0]).join('') || 'NG'}
                          </AvatarFallback>
                        </Avatar>
                        <span className="hidden md:inline-block">{user?.fullName?.split(' ')[0] || 'Grace'}</span>
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuLabel>My Account</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => setCurrentSection('settings')}>
                        <Settings className="h-4 w-4 mr-2" />
                        Settings
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout}>
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto p-6">
            <ErrorBoundary>
              {renderContent()}
            </ErrorBoundary>
          </main>
        </div>
      </div>

      <StartTaskModal
        open={showStartTaskModal}
        onClose={() => setShowStartTaskModal(false)}
        task={selectedTask}
        onComplete={handleCompleteTask}
      />
    </ErrorBoundary>
  );
}
