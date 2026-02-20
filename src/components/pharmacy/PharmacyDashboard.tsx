import { useState } from "react";
import { ErrorBoundary } from "../ErrorBoundary";
import { useIsMobile } from "../ui/use-mobile";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "../ui/sheet";
import { VisuallyHidden } from "../ui/visually-hidden";
import { Separator } from "../ui/separator";
import { VardMDLogo, HospitalLogo } from "../VardMDLogo";
import { DarkModeToggle } from "../DarkModeToggle";
import { useAuth } from "../auth/AuthProvider";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { 
  Pill, 
  CheckCircle, 
  AlertTriangle, 
  Package, 
  Activity,
  BarChart3,
  Settings,
  MessageSquare,
  ShoppingCart,
  Search,
  Bell,
  Menu,
  LogOut,
  Home,
  Clock,
  TrendingUp,
  AlertCircle
} from "lucide-react";
import { RxQueue } from "./RxQueue";
import { InventoryDispense } from "./InventoryDispense";
import { DrugAvailability } from "./DrugAvailability";
import { PharmacyReports } from "./PharmacyReports";
import { PharmacySettings } from "./PharmacySettings";
import { WalkInSales } from "./WalkInSales";
import { PharmacyRequestQueue } from "../emr/PharmacyRequestQueue";
import { toast } from "sonner";

// Enhanced interfaces based on schema specification
export interface Prescription {
  id: string;
  rxNumber: string;
  patientName: string;
  patientMrn: string;
  patientId: string;
  providerName: string;
  providerId: string;
  consultationId?: string;
  encounterId?: string;
  tenantId: string;
  status: 'pending' | 'validated' | 'queried' | 'ready_for_dispense' | 'partial' | 'dispensed' | 'completed' | 'rejected';
  priority: 'routine' | 'urgent' | 'stat';
  prescribedAt: string;
  validatedAt?: string;
  dispensedAt?: string;
  validatedBy?: string;
  dispensedBy?: string;
  notes?: string;
  pharmacistNotes?: string;
  allergies?: string[];
  insurance?: {
    provider: string;
    policyNumber: string;
    coverage: number;
  };
  billingStatus: 'pending' | 'covered' | 'partial' | 'paid' | 'overdue';
  totalAmount: number;
  items: PrescriptionItem[];
}

export interface PrescriptionItem {
  id: string;
  prescriptionId: string;
  drugCode: string;
  drugName: string;
  genericName?: string;
  strength: string;
  form: string;
  dosage: string;
  frequency: string;
  duration: string;
  quantity: number;
  quantityDispensed: number;
  instructions: string;
  substitutable: boolean;
  substitutedWith?: string;
  substitutionReason?: string;
  unitPrice: number;
  totalPrice: number;
  formularyId?: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  quantity: number;
  instructions: string;
}

export interface PrescriptionWithMedications extends Omit<Prescription, 'items'> {
  medications: Medication[];
}

export interface InventoryItem {
  id: string;
  medicationName: string;
  genericName: string;
  stockQuantity: number;
  batchNumber: string;
  expiryDate: string;
  unitPrice: number;
  supplier: string;
}

export interface DispenseRecord {
  id: string;
  prescriptionId: string;
  dispensedMedications: {
    medicationId: string;
    quantityDispensed: number;
    batchId: string;
    unitPrice: number;
  }[];
  dispensingMethod: 'pickup' | 'delivery';
  paymentMethod: 'cash' | 'card' | 'insurance' | 'subscription';
  totalCost: number;
  dispensingNotes: string;
  patientSignature: boolean;
  dispensedAt: string;
  dispensedBy: string;
}

type PharmacySection = 'dashboard' | 'queue' | 'inventory' | 'dispense' | 'walk-in-sales' | 'nurse-requests' | 'reports' | 'settings';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'queue', label: 'Rx Queue', icon: Pill },
  { id: 'inventory', label: 'Inventory', icon: Package },
  { id: 'dispense', label: 'Dispense', icon: CheckCircle },
  { id: 'walk-in-sales', label: 'Walk-In Sales', icon: ShoppingCart },
  { id: 'nurse-requests', label: 'Internal Chat', icon: MessageSquare },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function PharmacyDashboard() {
  const { signOut, user } = useAuth();
  const [currentSection, setCurrentSection] = useState<PharmacySection>("dashboard");
  const [currentTenant] = useState({
    id: "tenant-1",
    name: "LifeCare Pharmacy",
    location: "Lekki Phase 1, Lagos"
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);

  // Mock dashboard stats
  const dashboardStats = {
    pendingPrescriptions: 15,
    dispensedToday: 42,
    lowStockItems: 8,
    inventoryValue: 8750000, // ₦8,750,000
  };

  // Mock top moving drugs
  const topMovingDrugs = [
    {
      id: "1",
      name: "Paracetamol 500mg",
      dispensed: 156,
      revenue: 234000,
      stock: 850,
      trend: "up"
    },
    {
      id: "2",
      name: "Amoxicillin 250mg",
      dispensed: 89,
      revenue: 445000,
      stock: 320,
      trend: "up"
    },
    {
      id: "3",
      name: "Ibuprofen 400mg",
      dispensed: 134,
      revenue: 187600,
      stock: 590,
      trend: "stable"
    },
    {
      id: "4",
      name: "ORS Sachets",
      dispensed: 78,
      revenue: 156000,
      stock: 425,
      trend: "down"
    },
  ];

  // Mock inventory alerts
  const inventoryAlerts = [
    {
      id: "1",
      drugName: "Insulin Glargine 100IU/ml",
      currentStock: 5,
      reorderLevel: 20,
      expiryDate: "2025-12-15",
      alertType: "critical",
      batchNumber: "INS2025A"
    },
    {
      id: "2",
      drugName: "Atenolol 50mg Tablets",
      currentStock: 15,
      reorderLevel: 50,
      expiryDate: "2025-11-30",
      alertType: "low",
      batchNumber: "ATN2025B"
    },
    {
      id: "3",
      drugName: "Ciprofloxacin 500mg",
      currentStock: 45,
      reorderLevel: 100,
      expiryDate: "2025-02-28",
      alertType: "expiring",
      batchNumber: "CIP2024C"
    },
    {
      id: "4",
      drugName: "Metformin 500mg",
      currentStock: 8,
      reorderLevel: 30,
      expiryDate: "2026-06-15",
      alertType: "low",
      batchNumber: "MET2025D"
    },
  ];

  const formatCurrency = (amount: number) => {
    return `₦${amount.toLocaleString('en-NG')}`;
  };

  // Mock today's prescriptions queue
  const todaysQueue: Prescription[] = [
    {
      id: "rx_001",
      rxNumber: "RX-2025-001234",
      patientName: "Chioma Okeke",
      patientMrn: "MRN-10001",
      patientId: "pat_001",
      providerName: "Dr. Amaka Okafor",
      providerId: "prov_001",
      consultationId: "cons_001",
      tenantId: "tenant-1",
      status: "pending",
      priority: "routine",
      prescribedAt: "2025-01-15T09:00:00Z",
      billingStatus: "pending",
      totalAmount: 12500,
      items: [
        {
          id: "item_001",
          prescriptionId: "rx_001",
          drugCode: "AMX500",
          drugName: "Amoxicillin",
          genericName: "Amoxicillin",
          strength: "500mg",
          form: "Capsules",
          dosage: "1 capsule",
          frequency: "TID",
          duration: "7 days",
          quantity: 21,
          quantityDispensed: 0,
          instructions: "Take with food",
          substitutable: false,
          unitPrice: 500,
          totalPrice: 10500,
        }
      ]
    },
    {
      id: "rx_002",
      rxNumber: "RX-2025-001235",
      patientName: "Yusuf Hassan",
      patientMrn: "MRN-10002",
      patientId: "pat_002",
      providerName: "Dr. Chukwuma Nwankwo",
      providerId: "prov_002",
      consultationId: "cons_002",
      tenantId: "tenant-1",
      status: "validated",
      priority: "urgent",
      prescribedAt: "2025-01-15T09:30:00Z",
      validatedAt: "2025-01-15T09:45:00Z",
      billingStatus: "pending",
      totalAmount: 25000,
      items: []
    },
    {
      id: "rx_003",
      rxNumber: "RX-2025-001236",
      patientName: "Grace Udo",
      patientMrn: "MRN-10003",
      patientId: "pat_003",
      providerName: "Dr. Tunde Bakare",
      providerId: "prov_003",
      consultationId: "cons_003",
      tenantId: "tenant-1",
      status: "ready_for_dispense",
      priority: "routine",
      prescribedAt: "2025-01-15T10:00:00Z",
      validatedAt: "2025-01-15T10:15:00Z",
      billingStatus: "paid",
      totalAmount: 18000,
      items: []
    },
  ];

  // Mock recent activity
  const recentActivity = [
    {
      id: "1",
      patientName: "Adebayo Ogundimu",
      action: "Prescription dispensed",
      time: "5 minutes ago",
      priority: "normal"
    },
    {
      id: "2",
      patientName: "Kemi Adebisi",
      action: "Clinical check completed",
      time: "15 minutes ago",
      priority: "urgent"
    },
    {
      id: "3",
      patientName: "Emeka Nwosu",
      action: "Payment received",
      time: "30 minutes ago",
      priority: "normal"
    },
    {
      id: "4",
      patientName: "Fatima Ibrahim",
      action: "New prescription received",
      time: "1 hour ago",
      priority: "normal"
    },
  ];

  const handleProcessPrescription = (prescription: Prescription) => {
    setSelectedPrescription(prescription);
    setCurrentSection('queue');
    
    // Show toast notification
    if (prescription.status === 'validated') {
      toast.info(`Processing prescription: ${prescription.rxNumber}`, {
        description: `Patient: ${prescription.patientName} (${prescription.patientMrn})`
      });
    } else if (prescription.status === 'ready_for_dispense') {
      toast.success(`Ready to dispense: ${prescription.rxNumber}`, {
        description: `Patient: ${prescription.patientName} (${prescription.patientMrn})`
      });
    } else {
      toast.info(`Starting clinical check: ${prescription.rxNumber}`, {
        description: `Patient: ${prescription.patientName} (${prescription.patientMrn})`
      });
    }
  };

  const getTimeFromDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const getStatusText = (status: string) => {
    const statusMap: Record<string, string> = {
      'pending': 'Pending',
      'validated': 'Validated',
      'queried': 'Queried',
      'ready_for_dispense': 'Ready',
      'partial': 'Partial',
      'dispensed': 'Dispensed',
      'completed': 'Completed',
      'rejected': 'Rejected'
    };
    return statusMap[status] || status;
  };

  const getButtonText = (status: string) => {
    const buttonMap: Record<string, string> = {
      'pending': 'Start',
      'validated': 'Dispense',
      'ready_for_dispense': 'Dispense',
      'queried': 'Review'
    };
    return buttonMap[status] || 'View';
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
                      <p className="text-xs sm:text-sm font-semibold text-blue-700 dark:text-blue-300 mb-1">Pending Prescriptions</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-blue-900 dark:text-blue-100">{dashboardStats.pendingPrescriptions}</p>
                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">Awaiting processing</p>
                    </div>
                    <div className="bg-blue-500 dark:bg-blue-600 rounded-full p-2 sm:p-3 flex-shrink-0 shadow-md">
                      <Pill className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-emerald-500 bg-gradient-to-br from-emerald-50/80 to-emerald-100/50 dark:from-emerald-950/30 dark:to-emerald-900/20 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300 mb-1">Dispensed Today</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-emerald-900 dark:text-emerald-100">{dashboardStats.dispensedToday}</p>
                      <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Successfully completed</p>
                    </div>
                    <div className="bg-emerald-500 dark:bg-emerald-600 rounded-full p-2 sm:p-3 flex-shrink-0 shadow-md">
                      <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-amber-500 bg-gradient-to-br from-amber-50/80 to-amber-100/50 dark:from-amber-950/30 dark:to-amber-900/20 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-amber-700 dark:text-amber-300 mb-1">Low Stock Items</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-amber-900 dark:text-amber-100">{dashboardStats.lowStockItems}</p>
                      <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">Needs reordering</p>
                    </div>
                    <div className="bg-amber-500 dark:bg-amber-600 rounded-full p-2 sm:p-3 flex-shrink-0 shadow-md">
                      <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-500 bg-gradient-to-br from-purple-50/80 to-purple-100/50 dark:from-purple-950/30 dark:to-purple-900/20 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-purple-700 dark:text-purple-300 mb-1">Inventory Value</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-purple-900 dark:text-purple-100">{formatCurrency(dashboardStats.inventoryValue)}</p>
                      <p className="text-xs font-semibold text-purple-600 dark:text-purple-400">Total stock value</p>
                    </div>
                    <div className="bg-purple-500 dark:bg-purple-600 rounded-full p-2 sm:p-3 flex-shrink-0 shadow-md">
                      <Package className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Today's Prescriptions Queue */}
              <Card className="xl:col-span-2">
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 pb-2">
                  <CardTitle className="text-base">Today's Prescriptions</CardTitle>
                  <Button size="sm" onClick={() => setCurrentSection("queue")}>
                    View All
                  </Button>
                </CardHeader>
                <CardContent className="space-y-3">
                  {todaysQueue.length > 0 ? (
                    todaysQueue.map((prescription) => (
                      <div key={prescription.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                            prescription.priority === 'urgent' ? 'bg-red-500 animate-pulse' : 
                            prescription.priority === 'stat' ? 'bg-red-600 animate-pulse' : 
                            'bg-green-500'
                          }`} />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">{prescription.patientName}</p>
                            <p className="text-xs text-muted-foreground">
                              {getTimeFromDate(prescription.prescribedAt)} • Rx: {prescription.rxNumber}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Provider: {prescription.providerName}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {prescription.priority === 'urgent' && (
                            <Badge variant="destructive" className="text-xs">
                              Urgent
                            </Badge>
                          )}
                          {prescription.priority === 'stat' && (
                            <Badge variant="destructive" className="text-xs animate-pulse">
                              STAT
                            </Badge>
                          )}
                          <Badge 
                            variant={
                              prescription.status === 'ready_for_dispense' ? 'default' : 
                              prescription.status === 'validated' ? 'secondary' : 
                              'outline'
                            }
                            className="text-xs"
                          >
                            {getStatusText(prescription.status)}
                          </Badge>
                          <Button 
                            size="sm" 
                            variant={prescription.status === 'ready_for_dispense' ? 'default' : 'outline'}
                            onClick={() => handleProcessPrescription(prescription)}
                            className={prescription.status === 'ready_for_dispense' ? 'bg-green-600 hover:bg-green-700' : ''}
                          >
                            {getButtonText(prescription.status)}
                          </Button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Pill className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No prescriptions for today</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Inventory Alerts */}
              <Card>
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 pb-2">
                  <CardTitle className="text-base">Inventory Alerts</CardTitle>
                  <Button size="sm" variant="outline" onClick={() => setCurrentSection("inventory")}>
                    View All
                  </Button>
                </CardHeader>
                <CardContent className="space-y-3">
                  {inventoryAlerts.map((alert) => (
                    <div key={alert.id} className="p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{alert.drugName}</p>
                          <p className="text-xs text-muted-foreground">Batch: {alert.batchNumber}</p>
                        </div>
                        <Badge 
                          variant={
                            alert.alertType === 'critical' ? 'destructive' : 
                            alert.alertType === 'expiring' ? 'default' : 
                            'secondary'
                          }
                          className="text-xs flex-shrink-0"
                        >
                          {alert.alertType === 'critical' ? 'Critical' : 
                           alert.alertType === 'expiring' ? 'Expiring' : 'Low'}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">
                          Stock: <span className="font-medium text-foreground">{alert.currentStock}</span> / {alert.reorderLevel}
                        </span>
                        <span className="text-muted-foreground">
                          Exp: {new Date(alert.expiryDate).toLocaleDateString('en-NG')}
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {/* Top Moving Drugs */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Top Moving Drugs</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {topMovingDrugs.map((drug, index) => (
                    <div key={drug.id} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 flex-shrink-0">
                        <span className="font-semibold text-sm text-primary">#{index + 1}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{drug.name}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                          <span>Dispensed: <span className="font-medium text-foreground">{drug.dispensed}</span></span>
                          <span>•</span>
                          <span>Stock: <span className="font-medium text-foreground">{drug.stock}</span></span>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="font-semibold text-sm text-emerald-600 dark:text-emerald-400">
                          {formatCurrency(drug.revenue)}
                        </p>
                        <div className="flex items-center gap-1 text-xs mt-1">
                          {drug.trend === 'up' && (
                            <>
                              <TrendingUp className="w-3 h-3 text-green-600" />
                              <span className="text-green-600">Up</span>
                            </>
                          )}
                          {drug.trend === 'down' && (
                            <>
                              <TrendingUp className="w-3 h-3 text-red-600 rotate-180" />
                              <span className="text-red-600">Down</span>
                            </>
                          )}
                          {drug.trend === 'stable' && (
                            <span className="text-muted-foreground">Stable</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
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
                      toast.info('Navigating to Rx Queue');
                    }}
                  >
                    <Pill className="h-6 w-6 text-blue-600" />
                    <span className="text-sm">Rx Queue</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-auto flex flex-col items-center gap-2 p-4 hover:bg-amber-50 dark:hover:bg-amber-950/30 hover:border-amber-500 transition-all"
                    onClick={() => {
                      setCurrentSection('inventory');
                      toast.info('Navigating to Inventory');
                    }}
                  >
                    <Package className="h-6 w-6 text-amber-600" />
                    <span className="text-sm">Inventory</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-auto flex flex-col items-center gap-2 p-4 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 hover:border-emerald-500 transition-all"
                    onClick={() => {
                      setCurrentSection('walk-in-sales');
                      toast.info('Navigating to Walk-In Sales');
                    }}
                  >
                    <ShoppingCart className="h-6 w-6 text-emerald-600" />
                    <span className="text-sm">Walk-In Sales</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-auto flex flex-col items-center gap-2 p-4 hover:bg-purple-50 dark:hover:bg-purple-950/30 hover:border-purple-500 transition-all"
                    onClick={() => {
                      setCurrentSection('reports');
                      toast.info('Navigating to Reports');
                    }}
                  >
                    <BarChart3 className="h-6 w-6 text-purple-600" />
                    <span className="text-sm">Reports</span>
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
        return <RxQueue onPrescriptionSelect={setSelectedPrescription} />;
      case 'inventory':
        return <DrugAvailability />;
      case 'dispense':
        return selectedPrescription ? (
          <InventoryDispense prescription={selectedPrescription as any} />
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No prescription selected</p>
            <Button onClick={() => setCurrentSection('queue')} className="mt-4">
              Go to Rx Queue
            </Button>
          </div>
        );
      case 'walk-in-sales':
        return <WalkInSales />;
      case 'nurse-requests':
        return <PharmacyRequestQueue />;
      case 'reports':
        return <PharmacyReports />;
      case 'settings':
        return <PharmacySettings />;
      default:
        return <div>Pharmacy Dashboard</div>;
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

            {/* Pharmacy/Tenant Info */}
            <div className="px-6 py-4 border-b border-border">
              <HospitalLogo hospitalName={currentTenant.name} size="md" />
              <p className="text-xs text-muted-foreground mt-2">{currentTenant.location}</p>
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
                    onClick={() => setCurrentSection(item.id as PharmacySection)}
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
                    <span className="font-medium text-blue-600">{dashboardStats.pendingPrescriptions}</span> Pending
                  </div>
                  <div className="text-xs px-2 py-1.5 text-muted-foreground">
                    <span className="font-medium text-emerald-600">{dashboardStats.dispensedToday}</span> Dispensed
                  </div>
                  <div className="text-xs px-2 py-1.5 text-muted-foreground">
                    <span className="font-medium text-amber-600">{dashboardStats.lowStockItems}</span> Low Stock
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
                    <h1 className="text-xl font-semibold text-foreground">Pharmacy Portal</h1>
                    <p className="text-sm text-muted-foreground">Prescription Management & Dispensing</p>
                  </div>

                  {/* Right Actions */}
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="text"
                        placeholder="Search prescriptions, patients..."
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
                        <AvatarImage src="" alt={user?.fullName || "Pharmacist"} />
                        <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                          {user?.fullName?.split(' ').map(n => n[0]).join('').toUpperCase() || 'PH'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="hidden md:block text-left">
                        <p className="text-sm font-medium leading-none">{user?.fullName || "Pharmacist"}</p>
                        <p className="text-xs text-muted-foreground">Pharmacist</p>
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
                      <SheetTitle>Pharmacy Portal Menu</SheetTitle>
                      <SheetDescription>Navigate through the Pharmacy portal</SheetDescription>
                    </VisuallyHidden>
                    
                    <div className="flex flex-col h-full">
                      {/* VardMD Logo */}
                      <div className="p-6 border-b border-border">
                        <VardMDLogo size="lg" />
                      </div>

                      {/* Tenant Info */}
                      <div className="px-6 py-4 border-b border-border">
                        <HospitalLogo hospitalName={currentTenant.name} size="md" />
                        <p className="text-xs text-muted-foreground mt-2">{currentTenant.location}</p>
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
                                setCurrentSection(item.id as PharmacySection);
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
