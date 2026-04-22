import { useState, useEffect } from "react";
import { useIsMobile } from "../ui/use-mobile";
import { useSectionObserver } from "./useSectionObserver";
import { ErrorBoundary } from "../ErrorBoundary";
import { EmergencyProvider } from "./EmergencyContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "../ui/sheet";
import { VisuallyHidden } from "../ui/visually-hidden";
import { Separator } from "../ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { VardMDLogo, HospitalLogo } from "../VardMDLogo";
import { DarkModeToggle } from "../DarkModeToggle";
import { 
  Activity, 
  Bed, 
  Users, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Building2,
  UserCheck,
  Stethoscope,
  Calendar,
  Pill,
  FlaskConical,
  Camera,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  UserPlus,
  BedDouble,
  ClipboardList,
  Heart,
  Package,
  Scissors,
  BarChart3,
  Settings,
  Search,
  Bell,
  Plus,
  Menu,
  LogOut,
  FileText,
  User,
  ChevronDown
} from "lucide-react";
import { AdmissionsDischarges } from "./AdmissionsDischarges";
import { WardBedManagement } from "./WardBedManagement";
import { NursingStation } from "./NursingStation";
import { MedicationPharmacy } from "./MedicationPharmacy";
import { PatientMonitoring } from "./PatientMonitoring";
import { ProceduresScheduling } from "./ProceduresScheduling";
import { EMRSettings } from "../settings/EMRSettings";
import { NursePharmacyComm } from "./NursePharmacyComm";
import { NotificationBell } from "./NotificationBell";
import { PatientMedicalHistory } from "./PatientMedicalHistory";
import { MedicalHistorySidebar } from "./MedicalHistorySidebar";
import { PatientList } from "./PatientList";
import { RecordsDesk } from "./RecordsDesk";
import { DoctorAssignment } from "./DoctorAssignment";
import { DoctorsAssignedPatients } from "./DoctorsAssignedPatients";
import { EmergencyConsultationWorkspace } from "./EmergencyConsultationWorkspace";
import { useAuth } from "../auth/AuthProvider";
import { toast } from "sonner";

type EMRSection = 'dashboard' | 'records-desk' | 'doctor-assignment' | 'doctors-patients' | 'admissions' | 'wards' | 'nursing' | 'patient-list' | 'medication' | 'monitoring' | 'procedures' | 'medical-history' | 'communication' | 'settings';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Activity },
  { id: 'records-desk', label: 'Records Desk', icon: ClipboardList },
  { id: 'doctor-assignment', label: 'Doctor Assignment', icon: UserCheck },
  { id: 'doctors-patients', label: 'My Assigned Patients', icon: Stethoscope },
  { id: 'admissions', label: 'Admissions', icon: UserPlus },
  { id: 'wards', label: 'Ward & Beds', icon: BedDouble },
  { id: 'nursing', label: 'Nursing Station', icon: Heart },
  { id: 'patient-list', label: 'Patient List', icon: Users },
  { id: 'medical-history', label: 'Medical History', icon: FileText },
  { id: 'medication', label: 'Medication', icon: Pill },
  { id: 'monitoring', label: 'Patient Monitoring', icon: Activity },
  { id: 'procedures', label: 'Procedures', icon: Scissors },
  { id: 'communication', label: 'Internal Chat', icon: Package },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function EMRDashboard() {
  const [currentSection, setCurrentSection] = useState<EMRSection>("dashboard");
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showMedicalHistorySidebar, setShowMedicalHistorySidebar] = useState(false);
  const [activeMedicalHistorySection, setActiveMedicalHistorySection] = useState<string>('');
  const [emergencyConsultationCase, setEmergencyConsultationCase] = useState<any | null>(null);
  const isMobile = useIsMobile();
  const { signOut, user } = useAuth();

  // Medical history section IDs for intersection observer
  const medicalHistorySections = [
    'latest-vitals',
    'medical-reports',
    'investigations',
    'prescriptions',
    'clinical-notes',
    'allergies',
    'diagnosis',
    'treatment-plans',
    'procedures',
    'vitals',
    'medical-documents',
    'invoices'
  ];

  // Auto-track active section while scrolling (only when medical history sidebar is shown)
  useEffect(() => {
    if (!showMedicalHistorySidebar) return;

    const handleScroll = () => {
      const container = document.querySelector('.overflow-y-auto');
      if (!container) return;

      // Find which section is currently in view
      // Using a detection zone that matches our scroll-margin-top (4rem = 64px)
      const detectionZone = 100; // pixels from top to consider section as "active"
      
      for (const sectionId of medicalHistorySections) {
        const element = document.getElementById(sectionId);
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();

        // Check if section is in the detection zone at the top of the viewport
        // Account for the sticky breadcrumb and scroll margin
        if (rect.top >= containerRect.top && rect.top <= containerRect.top + detectionZone) {
          if (activeMedicalHistorySection !== sectionId) {
            setActiveMedicalHistorySection(sectionId);
          }
          break;
        }
      }
    };

    const container = document.querySelector('.overflow-y-auto');
    if (container) {
      container.addEventListener('scroll', handleScroll);
      // Initial call to set active section on mount
      handleScroll();
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [showMedicalHistorySidebar, medicalHistorySections, activeMedicalHistorySection]);

  // Mock data - in real app this would come from API
  const mockData = {
    tenant: {
      name: "Lagomed General Hospital",
      location: "Victoria Island, Lagos",
      status: "active"
    },
    stats: {
      activeAdmissions: 47,
      todayAdmissions: 8,
      bedOccupancy: 76,
      totalBeds: 120,
      occupiedBeds: 91,
      availableBeds: 29,
      pendingTasks: 23,
      criticalVitals: 5,
      lowStock: 12,
      expiringSoon: 8
    },
    admissionsTrend: [
      { date: "2025-08-25", admissions: 12, discharges: 8 },
      { date: "2025-08-26", admissions: 15, discharges: 10 },
      { date: "2025-08-27", admissions: 11, discharges: 14 },
      { date: "2025-08-28", admissions: 18, discharges: 12 },
      { date: "2025-08-29", admissions: 16, discharges: 9 }
    ],
    recentAdmissions: [
      {
        id: "ADM-2025-0156",
        patientName: "Chioma Okoro",
        mrn: "MRN-001234",
        ward: "Medical Ward A",
        bed: "A12",
        admittingMD: "Dr. Adebayo Ogundimu",
        admissionDate: "2025-08-29 14:30",
        status: "active"
      },
      {
        id: "ADM-2025-0155",
        patientName: "Ahmed Bello",
        mrn: "MRN-001235",
        ward: "Surgical Ward B",
        bed: "B08",
        admittingMD: "Dr. Fatima Hassan",
        admissionDate: "2025-08-29 11:15",
        status: "active"
      },
      {
        id: "ADM-2025-0154",
        patientName: "Kemi Adeyemi",
        mrn: "MRN-001236",
        ward: "ICU",
        bed: "ICU-05",
        admittingMD: "Dr. Emeka Okafor",
        admissionDate: "2025-08-29 08:45",
        status: "active"
      }
    ],
    nursingTasks: [
      {
        id: 1,
        time: "15:00",
        patient: "Chioma Okoro",
        task: "Medication Round",
        nurse: "Nurse Nkechi",
        status: "pending",
        priority: "high"
      },
      {
        id: 2,
        time: "15:30",
        patient: "Ahmed Bello",
        task: "Vital Signs",
        nurse: "Nurse Grace",
        status: "in_progress",
        priority: "medium"
      },
      {
        id: 3,
        time: "16:00",
        patient: "Kemi Adeyemi",
        task: "Wound Care",
        nurse: "Nurse Blessing",
        status: "pending",
        priority: "high"
      }
    ],
    inventory: [
      {
        drug: "Paracetamol",
        strength: "500mg",
        batch: "PCT2025A",
        quantity: 45,
        reorderLevel: 100,
        expiry: "2025-12-15",
        status: "low_stock"
      },
      {
        drug: "Amoxicillin",
        strength: "250mg",
        batch: "AMX2025B",
        quantity: 15,
        reorderLevel: 50,
        expiry: "2025-10-20",
        status: "critical"
      },
      {
        drug: "Ibuprofen",
        strength: "400mg",
        batch: "IBU2025C",
        quantity: 25,
        reorderLevel: 75,
        expiry: "2025-09-30",
        status: "expiring"
      }
    ]
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      active: 'default',
      pending: 'secondary',
      completed: 'outline',
      critical: 'destructive',
      low_stock: 'secondary',
      expiring: 'destructive'
    };
    return <Badge variant={variants[status as keyof typeof variants]}>{status.replace('_', ' ')}</Badge>;
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'medium':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      default:
        return <CheckCircle className="h-4 w-4 text-green-500" />;
    }
  };

  const handleEnableMedicalHistorySidebar = () => {
    setShowMedicalHistorySidebar(true);
  };

  const handleExitMedicalHistorySidebar = () => {
    setShowMedicalHistorySidebar(false);
    setActiveMedicalHistorySection('');
  };

  const handleMedicalHistorySectionClick = (sectionId: string) => {
    setActiveMedicalHistorySection(sectionId);
    
    // Get section name for toast
    const sectionNames: Record<string, string> = {
      'latest-vitals': 'Latest Vitals',
      'medical-reports': 'Medical Reports',
      'investigations': 'Investigations',
      'prescriptions': 'Prescriptions',
      'clinical-notes': 'Clinical Notes (CEAPA)',
      'allergies': 'Allergies',
      'diagnosis': 'Diagnosis',
      'treatment-plans': 'Treatment Plans',
      'procedures': 'Procedures',
      'vitals': 'Vitals',
      'medical-documents': 'Medical Documents',
      'invoices': 'Invoices'
    };
    
    // Show toast notification
    toast.success(`Navigating to ${sectionNames[sectionId] || 'section'}`, {
      duration: 2000,
      position: 'bottom-right'
    });
    
    // Smooth scroll to section with proper alignment
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        // scrollIntoView automatically respects scroll-margin-top from CSS
        // The CSS has scroll-margin-top: 4rem and ::before pseudo-element
        // This ensures sections align perfectly below the sticky breadcrumb
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
          inline: 'nearest'
        });
        
        // Add a temporary highlight effect with subtle pulse
        element.classList.add('ring-2', 'ring-primary', 'ring-offset-2', 'rounded-lg');
        setTimeout(() => {
          element.classList.remove('ring-2', 'ring-primary', 'ring-offset-2', 'rounded-lg');
        }, 2000);
      }
    }, 100); // Small delay to ensure DOM is ready
  };

  const handleStartEmergencyConsultation = (emergencyCase: any) => {
    setEmergencyConsultationCase(emergencyCase);
    setCurrentSection('doctors-patients');
  };

  const renderContent = () => {
    // Show Emergency Consultation Workspace if there's an active emergency case
    if (emergencyConsultationCase) {
      return (
        <EmergencyConsultationWorkspace
          emergencyCase={emergencyConsultationCase}
          onClose={() => {
            setEmergencyConsultationCase(null);
            setCurrentSection('doctor-assignment');
          }}
        />
      );
    }

    switch (currentSection) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Critical Alerts */}
            {(mockData.stats.criticalVitals > 0 || mockData.stats.lowStock > 0) && (
              <div className="mb-6">
                <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-lg p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0">
                    <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0" />
                    <div className="flex-1 sm:ml-3">
                      <h3 className="text-sm font-medium text-red-800 dark:text-red-200">
                        Critical Alerts Requiring Immediate Attention
                      </h3>
                      <p className="text-sm text-red-700 dark:text-red-300">
                        {mockData.stats.criticalVitals} patients with critical vitals, {mockData.stats.lowStock} low stock items
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setCurrentSection("monitoring")}
                        className="w-full sm:w-auto"
                      >
                        Review Vitals
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setCurrentSection("medication")}
                        className="w-full sm:w-auto"
                      >
                        Check Inventory
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
              {/* Active Admissions */}
              <Card className="card-blue">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Admissions</CardTitle>
                  <UserPlus className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockData.stats.activeAdmissions}</div>
                  <p className="text-xs mt-1">
                    +{mockData.stats.todayAdmissions} today
                  </p>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-white hover:text-white/80"
                    onClick={() => setCurrentSection("admissions")}
                  >
                    View Admissions
                  </Button>
                </CardContent>
              </Card>

              {/* Bed Occupancy */}
              <Card className="card-purple">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Bed Occupancy</CardTitle>
                  <Bed className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockData.stats.bedOccupancy}%</div>
                  <p className="text-xs mt-1">
                    {mockData.stats.occupiedBeds}/{mockData.stats.totalBeds} beds occupied
                  </p>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-white hover:text-white/80"
                    onClick={() => setCurrentSection("wards")}
                  >
                    Manage Beds
                  </Button>
                </CardContent>
              </Card>

              {/* Pending Tasks */}
              <Card className="card-orange">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
                  <ClipboardList className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockData.stats.pendingTasks}</div>
                  <p className="text-xs mt-1">
                    Next 24 hours
                  </p>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-white hover:text-white/80"
                    onClick={() => setCurrentSection("nursing")}
                  >
                    Nursing Station
                  </Button>
                </CardContent>
              </Card>

              {/* Critical Vitals */}
              <Card className="card-red">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Critical Vitals</CardTitle>
                  <Heart className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <div className="text-2xl font-bold">{mockData.stats.criticalVitals}</div>
                    <AlertTriangle className="h-5 w-5" />
                  </div>
                  <p className="text-xs mt-1">
                    Last 24 hours
                  </p>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-white hover:text-white/80"
                    onClick={() => setCurrentSection("monitoring")}
                  >
                    Review Alerts
                  </Button>
                </CardContent>
              </Card>

              {/* Inventory Alerts */}
              <Card className="card-amber">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Inventory Alerts</CardTitle>
                  <Package className="h-4 w-4" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockData.stats.lowStock}</div>
                  <p className="text-xs mt-1">
                    Low stock + {mockData.stats.expiringSoon} expiring
                  </p>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-white hover:text-white/80"
                    onClick={() => setCurrentSection("medication")}
                  >
                    Check Inventory
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Charts and Operational Data */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6 sm:mb-8">
              {/* Latest Admissions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base sm:text-lg">Latest Admissions</CardTitle>
                  <CardDescription>Most recent patient admissions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockData.recentAdmissions.map((admission) => (
                      <div key={admission.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                        <UserCheck className="h-4 w-4 text-blue-500 mt-1 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{admission.patientName}</p>
                          <p className="text-xs text-muted-foreground/70">{admission.mrn}</p>
                          <p className="text-xs text-muted-foreground">{admission.ward} - {admission.bed}</p>
                          <p className="text-xs text-muted-foreground/70">
                            {new Date(admission.admissionDate).toLocaleString('en-NG')}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-1 flex-shrink-0">
                          {getStatusBadge(admission.status)}
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Tasks Due Today */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base sm:text-lg">Tasks Due Today</CardTitle>
                  <CardDescription>Nursing tasks and rounds</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockData.nursingTasks.map((task) => (
                      <div key={task.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                        <div className="flex-shrink-0 mt-1">
                          {getPriorityIcon(task.priority)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm">{task.task}</p>
                          <p className="text-xs text-muted-foreground truncate">{task.patient}</p>
                          <p className="text-xs text-muted-foreground/70 truncate">Assigned to {task.nurse}</p>
                          <p className="text-xs text-muted-foreground/70">Due: {task.time}</p>
                        </div>
                        <div className="flex flex-col items-end gap-1 flex-shrink-0">
                          {getStatusBadge(task.status)}
                          <Button variant="ghost" size="sm">
                            Start
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Inventory Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base sm:text-lg">Inventory Alerts</CardTitle>
                  <CardDescription>Low stock and expiring items</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockData.inventory.map((item, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 border rounded-lg">
                        <Package className="h-4 w-4 text-orange-500 mt-1 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm">{item.drug}</p>
                          <p className="text-xs text-muted-foreground">{item.strength} - Batch {item.batch}</p>
                          <p className="text-xs text-muted-foreground/70">Qty: {item.quantity} (Min: {item.reorderLevel})</p>
                          <p className="text-xs text-muted-foreground/70">Exp: {new Date(item.expiry).toLocaleDateString('en-NG')}</p>
                        </div>
                        <div className="flex flex-col items-end gap-1 flex-shrink-0">
                          {getStatusBadge(item.status)}
                          <Button variant="ghost" size="sm">
                            Reorder
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base sm:text-lg">Quick Actions</CardTitle>
                <CardDescription>Common EMR tasks and workflows</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  <Button 
                    variant="outline" 
                    className="h-16 sm:h-20 flex-col gap-1 sm:gap-2 text-xs sm:text-sm"
                    onClick={() => setCurrentSection("admissions")}
                  >
                    <UserPlus className="h-5 w-5 sm:h-6 sm:w-6" />
                    <span className="text-center leading-tight">Admit Patient</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-16 sm:h-20 flex-col gap-1 sm:gap-2 text-xs sm:text-sm"
                    onClick={() => setCurrentSection("wards")}
                  >
                    <BedDouble className="h-5 w-5 sm:h-6 sm:w-6" />
                    <span className="text-center leading-tight">Assign Bed</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-16 sm:h-20 flex-col gap-1 sm:gap-2 text-xs sm:text-sm"
                    onClick={() => setCurrentSection("monitoring")}
                  >
                    <Heart className="h-5 w-5 sm:h-6 sm:w-6" />
                    <span className="text-center leading-tight">Record Vitals</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-16 sm:h-20 flex-col gap-1 sm:gap-2 text-xs sm:text-sm"
                    onClick={() => setCurrentSection("medication")}
                  >
                    <Pill className="h-5 w-5 sm:h-6 sm:w-6" />
                    <span className="text-center leading-tight">Dispense Medication</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      case 'records-desk':
        return <RecordsDesk />;
      case 'doctor-assignment':
        return <DoctorAssignment onStartEmergencyConsultation={handleStartEmergencyConsultation} />;
      case 'doctors-patients':
        return <DoctorsAssignedPatients />;
      case 'admissions':
        return <AdmissionsDischarges />;
      case 'wards':
        return <WardBedManagement />;
      case 'nursing':
        return <NursingStation />;
      case 'patient-list':
        return <PatientList />;
      case 'medical-history':
        return (
          <PatientMedicalHistory 
            onEnableMedicalHistorySidebar={handleEnableMedicalHistorySidebar}
            activeSection={activeMedicalHistorySection}
            onBack={() => setCurrentSection('dashboard')}
          />
        );
      case 'medication':
        return <MedicationPharmacy />;
      case 'monitoring':
        return <PatientMonitoring />;
      case 'procedures':
        return <ProceduresScheduling />;
      case 'communication':
        return <NursePharmacyComm />;
      case 'settings':
        return <EMRSettings />;
      default:
        return <div>EMR Dashboard</div>;
    }
  };

  return (
    <ErrorBoundary>
      <EmergencyProvider>
        <div className="min-h-screen bg-background flex">
        {/* Desktop Sidebar */}
        {!isMobile && (
          <div className="w-72 bg-card border-r border-border min-h-screen flex flex-col">
            {currentSection === 'medical-history' && showMedicalHistorySidebar ? (
              // Medical History Sidebar
              <MedicalHistorySidebar 
                onExit={handleExitMedicalHistorySidebar}
                activeSection={activeMedicalHistorySection}
                onSectionClick={handleMedicalHistorySectionClick}
                onBack={() => setCurrentSection('dashboard')}
              />
            ) : (
              // Regular Sidebar
              <>
                {/* VardMD Logo at Top - Bigger */}
                <div className="p-6 border-b border-border">
                  <VardMDLogo size="lg" />
                </div>

                {/* Hospital Info */}
                <div className="px-6 py-4 border-b border-border">
                  <HospitalLogo hospitalName={mockData.tenant.name} size="md" />
                  <p className="text-xs text-muted-foreground mt-2">{mockData.tenant.location}</p>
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
                          setCurrentSection(item.id as EMRSection);
                          if (item.id !== 'medical-history') {
                            setShowMedicalHistorySidebar(false);
                          }
                        }}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </Button>
                    );
                  })}
                  
                  {/* Logout Button After Settings */}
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
                      Quick Actions
                    </h3>
                    <div className="space-y-1">
                      <Button variant="ghost" size="sm" className="w-full justify-start text-xs">
                        <UserPlus className="h-3 w-3 mr-2" />
                        Admit Patient
                      </Button>
                      <Button variant="ghost" size="sm" className="w-full justify-start text-xs">
                        <Heart className="h-3 w-3 mr-2" />
                        Record Vitals
                      </Button>
                      <Button variant="ghost" size="sm" className="w-full justify-start text-xs">
                        <Pill className="h-3 w-3 mr-2" />
                        Dispense Medication
                      </Button>
                    </div>
                  </div>
                </nav>
              </>
            )}
          </div>
        )}

        {/* Mobile Sidebar */}
        {isMobile && (
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetContent side="left" className="w-72 p-0 flex flex-col">
              <VisuallyHidden>
                <SheetTitle>EMR Portal Navigation</SheetTitle>
                <SheetDescription>Main navigation menu for the EMR Portal</SheetDescription>
              </VisuallyHidden>
              
              {currentSection === 'medical-history' && showMedicalHistorySidebar ? (
                // Medical History Sidebar
                <MedicalHistorySidebar 
                  onExit={() => {
                    handleExitMedicalHistorySidebar();
                    setMobileMenuOpen(false);
                  }}
                  activeSection={activeMedicalHistorySection}
                  onSectionClick={(sectionId) => {
                    handleMedicalHistorySectionClick(sectionId);
                    setMobileMenuOpen(false);
                  }}
                  onBack={() => {
                    setCurrentSection('dashboard');
                    setMobileMenuOpen(false);
                  }}
                />
              ) : (
                // Regular Sidebar
                <>
                  {/* VardMD Logo at Top - Bigger */}
                  <div className="p-6 border-b border-border">
                    <VardMDLogo size="xl" />
                  </div>

                  {/* Hospital Info */}
                  <div className="px-6 py-4 border-b border-border">
                    <HospitalLogo hospitalName={mockData.tenant.name} size="sm" />
                    <p className="text-xs text-muted-foreground mt-2">{mockData.tenant.location}</p>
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
                            setCurrentSection(item.id as EMRSection);
                            setMobileMenuOpen(false);
                            if (item.id !== 'medical-history') {
                              setShowMedicalHistorySidebar(false);
                            }
                          }}
                        >
                          <Icon className="h-4 w-4" />
                          <span>{item.label}</span>
                        </Button>
                      );
                    })}
                    
                    {/* Logout Button After Settings */}
                    <Separator className="my-2" />
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30"
                      onClick={() => {
                        signOut();
                        setMobileMenuOpen(false);
                      }}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      <span>Logout</span>
                    </Button>
                    
                    <div className="pt-4">
                      <h3 className="text-xs font-medium text-muted-foreground/70 uppercase tracking-wider mb-2 px-2">
                        Quick Actions
                      </h3>
                      <div className="space-y-1">
                        <Button variant="ghost" size="sm" className="w-full justify-start text-xs">
                          <UserPlus className="h-3 w-3 mr-2" />
                          Admit Patient
                        </Button>
                        <Button variant="ghost" size="sm" className="w-full justify-start text-xs">
                          <Heart className="h-3 w-3 mr-2" />
                          Record Vitals
                        </Button>
                        <Button variant="ghost" size="sm" className="w-full justify-start text-xs">
                          <Pill className="h-3 w-3 mr-2" />
                          Dispense Medication
                        </Button>
                      </div>
                    </div>
                  </nav>
                </>
              )}
            </SheetContent>
          </Sheet>
        )}

        {/* Main Content */}
        <div className="flex-1 bg-background flex flex-col">
          {/* Top Bar with Welcome, Search, and Notifications */}
          <div className="bg-card border-b border-border px-4 lg:px-6 py-3">
            <div className="flex items-center gap-3 lg:gap-4">
              {isMobile && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="p-2"
                  onClick={() => setMobileMenuOpen(true)}
                >
                  <Menu className="h-5 w-5" />
                </Button>
              )}
              
              {/* Welcome Message - Desktop Only */}
              {!isMobile && (
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">
                      {user?.fullName?.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'JD'}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Welcome, {user?.fullName || 'John Doe'}</p>
                    <p className="text-xs text-muted-foreground">{user?.role?.toUpperCase() || 'EMR User'}</p>
                  </div>
                </div>
              )}
              
              {/* Search Bar */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground/70" />
                <Input
                  type="text"
                  placeholder="Search patients, admissions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-full"
                />
              </div>

              {/* Dark Mode Toggle */}
              <DarkModeToggle variant="icon-only" size="sm" />

              {/* Notification Bell */}
              <NotificationBell />

              {/* Profile Section - Desktop Only */}
              {!isMobile && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center space-x-2 h-auto py-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user?.avatar} alt={user?.name || 'User'} />
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col items-start">
                        <span className="text-sm font-medium">{user?.name || 'User'}</span>
                        <span className="text-xs text-muted-foreground">{user?.role || 'Staff'}</span>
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
      </EmergencyProvider>
    </ErrorBoundary>
  );
}