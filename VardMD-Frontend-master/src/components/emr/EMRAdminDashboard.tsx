import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { AdminSidebar } from "../AdminSidebar";
import { DarkModeToggle } from "../DarkModeToggle";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { 
  Building, 
  Bed, 
  Users, 
  UserPlus, 
  Activity, 
  Search, 
  Filter,
  Settings,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  BarChart3,
  TrendingUp,
  Calendar,
  DollarSign,
  Heart,
  Stethoscope,
  Plus,
  MoreHorizontal,
  Download,
  RefreshCw,
  Edit,
  Eye,
  Trash2,
  UserCheck,
  LayoutDashboard,
  ArrowLeft,
  User,
  LogOut,
  ChevronDown
} from "lucide-react";
import { AddStaffModal } from "../admin/modals/AddStaffModal";
import { StaffActionModal } from "../admin/modals/StaffActionModal";
import { EMRAdminModals } from "./modals/EMRAdminModals";
import { toast } from "sonner@2.0.3";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

// Mock data for EMR admin management
const admissionTrendsData = [
  { day: 'Mon', admissions: 12, discharges: 8 },
  { day: 'Tue', admissions: 15, discharges: 11 },
  { day: 'Wed', admissions: 10, discharges: 14 },
  { day: 'Thu', admissions: 18, discharges: 12 },
  { day: 'Fri', admissions: 14, discharges: 16 },
  { day: 'Sat', admissions: 8, discharges: 10 },
  { day: 'Sun', admissions: 6, discharges: 7 }
];

const wardOccupancyData = [
  { ward: 'ICU', capacity: 12, occupied: 10, available: 2 },
  { ward: 'General Med A', capacity: 24, occupied: 18, available: 6 },
  { ward: 'General Med B', capacity: 24, occupied: 22, available: 2 },
  { ward: 'Surgical A', capacity: 20, occupied: 15, available: 5 },
  { ward: 'Surgical B', capacity: 20, occupied: 17, available: 3 },
  { ward: 'Pediatrics', capacity: 16, occupied: 12, available: 4 }
];

const emrStaff = [
  {
    id: '1',
    name: 'Dr. Adebayo Okafor',
    role: 'Chief Medical Officer',
    department: 'Administration',
    license: 'MD-12345-NG',
    status: 'active',
    shift: 'Day',
    patients: 0
  },
  {
    id: '2',
    name: 'Nurse Supervisor Kemi Bakare',
    role: 'Chief Nursing Officer',
    department: 'Nursing',
    license: 'RN-67890-NG',
    status: 'active',
    shift: 'Day',
    patients: 0
  },
  {
    id: '3',
    name: 'Dr. Olumide Santos',
    role: 'Ward Physician',
    department: 'Internal Medicine',
    license: 'MD-33445-NG',
    status: 'active',
    shift: 'Day',
    patients: 15
  },
  {
    id: '4',
    name: 'Nurse Funmi Adeyemi',
    role: 'Ward Nurse',
    department: 'General Medicine',
    license: 'RN-11223-NG',
    status: 'active',
    shift: 'Night',
    patients: 8
  }
];

const proceduresScheduled = [
  {
    id: '1',
    procedure: 'Appendectomy',
    patient: 'Tunde Okafor',
    surgeon: 'Dr. Bisi Adebayo',
    scheduledTime: '2024-08-21 09:00',
    duration: '2 hours',
    theater: 'OR-1',
    status: 'scheduled'
  },
  {
    id: '2',
    procedure: 'Cataract Surgery',
    patient: 'Mrs. Amina Kano',
    surgeon: 'Dr. Emeka Okonkwo',
    scheduledTime: '2024-08-21 11:30',
    duration: '1 hour',
    theater: 'OR-2',
    status: 'in-progress'
  },
  {
    id: '3',
    procedure: 'Cardiac Catheterization',
    patient: 'Mr. Joseph Adamu',
    surgeon: 'Dr. Sarah Ibrahim',
    scheduledTime: '2024-08-21 14:00',
    duration: '3 hours',
    theater: 'Cath Lab',
    status: 'scheduled'
  }
];

const billingOverview = [
  { category: 'Room Charges', amount: 2450000, percentage: 35 },
  { category: 'Procedures', amount: 1890000, percentage: 27 },
  { category: 'Medications', amount: 1120000, percentage: 16 },
  { category: 'Lab Tests', amount: 980000, percentage: 14 },
  { category: 'Imaging', amount: 560000, percentage: 8 }
];

interface EMRAdminDashboardProps {
  onBack?: () => void;
}

export function EMRAdminDashboard({ onBack }: EMRAdminDashboardProps = {}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddStaffModal, setShowAddStaffModal] = useState(false);
  const [showStaffActionModal, setShowStaffActionModal] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");

  // EMR Admin Modal States
  const [showNewAdmissionModal, setShowNewAdmissionModal] = useState(false);
  const [showAdmissionActionModal, setShowAdmissionActionModal] = useState(false);
  const [showDischargePlanningModal, setShowDischargePlanningModal] = useState(false);
  const [showBedManagementModal, setShowBedManagementModal] = useState(false);
  const [showPatientFlowReportModal, setShowPatientFlowReportModal] = useState(false);
  const [showWardActionModal, setShowWardActionModal] = useState(false);
  const [showScheduleProcedureModal, setShowScheduleProcedureModal] = useState(false);
  const [showProcedureActionModal, setShowProcedureActionModal] = useState(false);
  const [showOccupancyReportModal, setShowOccupancyReportModal] = useState(false);
  const [showFinancialReportModal, setShowFinancialReportModal] = useState(false);
  const [showQualityReportModal, setShowQualityReportModal] = useState(false);
  const [showPatientFlowAnalysisModal, setShowPatientFlowAnalysisModal] = useState(false);
  const [showClinicalPerformanceModal, setShowClinicalPerformanceModal] = useState(false);
  const [showOperationsReportModal, setShowOperationsReportModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [selectedWard, setSelectedWard] = useState<any>(null);
  const [selectedProcedure, setSelectedProcedure] = useState<any>(null);
  
  // Patient Action Modals
  const [showAdmitToWardModal, setShowAdmitToWardModal] = useState(false);
  const [showAssignBedModal, setShowAssignBedModal] = useState(false);
  const [showAssignPhysicianModal, setShowAssignPhysicianModal] = useState(false);
  const [showViewChartModal, setShowViewChartModal] = useState(false);

  const handleStaffAction = (staff: any) => {
    setSelectedStaff(staff);
    setShowStaffActionModal(true);
  };

  const handleAddStaff = () => {
    setShowAddStaffModal(true);
  };

  // EMR Admin Modal Handlers
  const handlePatientAction = (patient: any) => {
    setSelectedPatient(patient);
    setShowAdmissionActionModal(true);
  };

  const handleWardAction = (ward: any) => {
    setSelectedWard(ward);
    setShowWardActionModal(true);
  };

  const handleProcedureAction = (procedure: any) => {
    setSelectedProcedure(procedure);
    setShowProcedureActionModal(true);
  };

  const navItems = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" />, badge: undefined },
    { id: "admissions", label: "Admissions", icon: <UserPlus className="h-4 w-4" />, badge: 12 },
    { id: "wards", label: "Ward Management", icon: <Building className="h-4 w-4" />, badge: undefined },
    { id: "procedures", label: "Procedures", icon: <Activity className="h-4 w-4" />, badge: 8 },
    { id: "staff", label: "Staff Management", icon: <Users className="h-4 w-4" />, badge: undefined },
    { id: "billing", label: "Billing", icon: <DollarSign className="h-4 w-4" />, badge: undefined },
    { id: "reports", label: "Reports", icon: <BarChart3 className="h-4 w-4" />, badge: undefined },
    { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" />, badge: undefined },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <div className="space-y-4">
          {/* KPI Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-indigo-50 dark:bg-indigo-950/30 border-indigo-100 dark:border-indigo-900">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-indigo-700 dark:text-indigo-300">Current Admissions</CardTitle>
                <Users className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-indigo-900 dark:text-indigo-100">94</div>
                <div className="flex items-center text-xs text-indigo-600 dark:text-indigo-400">
                  <Building className="h-3 w-3 mr-1" />
                  6 wards, 116 total beds
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-purple-50 dark:bg-purple-950/30 border-purple-100 dark:border-purple-900">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">Bed Occupancy Rate</CardTitle>
                <Bed className="h-4 w-4 text-purple-500 dark:text-purple-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">81%</div>
                <div className="flex items-center text-xs text-purple-600 dark:text-purple-400">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Optimal occupancy range
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-orange-50 dark:bg-orange-950/30 border-orange-100 dark:border-orange-900">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-orange-700 dark:text-orange-300">Procedures Today</CardTitle>
                <Activity className="h-4 w-4 text-orange-500 dark:text-orange-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">8</div>
                <div className="flex items-center text-xs text-orange-600 dark:text-orange-400">
                  <Clock className="h-3 w-3 mr-1" />
                  2 in progress, 6 scheduled
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-amber-50 dark:bg-amber-950/30 border-amber-100 dark:border-amber-900">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-amber-700 dark:text-amber-300">Avg Length of Stay</CardTitle>
                <Calendar className="h-4 w-4 text-amber-500 dark:text-amber-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-amber-900 dark:text-amber-100">4.2</div>
                <div className="flex items-center text-xs text-amber-600 dark:text-amber-400">
                  <TrendingUp className="h-3 w-3 mr-1 rotate-180" />
                  -0.3 days from target
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Admission Trends This Week</CardTitle>
                <CardDescription>Daily admissions and discharges</CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={admissionTrendsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="admissions" stroke="#1F4880" strokeWidth={2} name="Admissions" />
                    <Line type="monotone" dataKey="discharges" stroke="#8FAF04" strokeWidth={2} name="Discharges" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Ward Occupancy</CardTitle>
                <CardDescription>Current bed utilization by ward</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={wardOccupancyData} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="ward" type="category" width={80} />
                    <Tooltip />
                    <Bar dataKey="occupied" fill="#1F4880" name="Occupied" />
                    <Bar dataKey="available" fill="#8FAF04" name="Available" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Today's Procedures */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Procedure Schedule</CardTitle>
              <CardDescription>Scheduled surgeries and procedures</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {proceduresScheduled.map((procedure) => (
                  <div key={procedure.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Activity className="h-6 w-6 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium">{procedure.procedure}</p>
                        <p className="text-sm text-muted-foreground">Patient: {procedure.patient}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>Surgeon: {procedure.surgeon}</span>
                          <span>•</span>
                          <span>{procedure.theater}</span>
                          <span>•</span>
                          <span>{procedure.duration}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-sm font-medium">{procedure.scheduledTime}</p>
                      <Badge variant={procedure.status === 'in-progress' ? 'default' : 'secondary'}>
                        {procedure.status.replace('-', ' ')}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        );
      
      case "admissions":
        return (
          <div className="space-y-4">
          {/* Search and Filter */}
          <div className="flex items-center space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Patients</SelectItem>
                <SelectItem value="admitted">Currently Admitted</SelectItem>
                <SelectItem value="discharged">Recently Discharged</SelectItem>
                <SelectItem value="pending">Pending Admission</SelectItem>
              </SelectContent>
            </Select>
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by ward" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Wards</SelectItem>
                <SelectItem value="icu">ICU</SelectItem>
                <SelectItem value="general-a">General Med A</SelectItem>
                <SelectItem value="general-b">General Med B</SelectItem>
                <SelectItem value="surgical-a">Surgical A</SelectItem>
                <SelectItem value="surgical-b">Surgical B</SelectItem>
                <SelectItem value="pediatrics">Pediatrics</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={() => setShowNewAdmissionModal(true)}>
              <Plus className="mr-2 h-4 w-4" />
              New Admission
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Admissions & Discharges Management</CardTitle>
              <CardDescription>Oversee patient flow and bed assignments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Quick Stats */}
                <div className="grid gap-4 md:grid-cols-4">
                  <Card className="bg-cyan-50 dark:bg-cyan-950/30 border-cyan-100 dark:border-cyan-900">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-cyan-700 dark:text-cyan-300">Today's Admissions</CardTitle>
                      <Users className="h-4 w-4 text-cyan-500 dark:text-cyan-400" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-cyan-900 dark:text-cyan-100">12</div>
                      <div className="flex items-center text-xs text-cyan-600 dark:text-cyan-400">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        3 emergency, 9 planned
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-violet-50 dark:bg-violet-950/30 border-violet-100 dark:border-violet-900">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-violet-700 dark:text-violet-300">Pending Discharges</CardTitle>
                      <Clock className="h-4 w-4 text-violet-500 dark:text-violet-400" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-violet-900 dark:text-violet-100">8</div>
                      <div className="flex items-center text-xs text-violet-600 dark:text-violet-400">
                        <Calendar className="h-3 w-3 mr-1" />
                        6 scheduled for today
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-teal-50 dark:bg-teal-950/30 border-teal-100 dark:border-teal-900">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-teal-700 dark:text-teal-300">Avg Length of Stay</CardTitle>
                      <Calendar className="h-4 w-4 text-teal-500 dark:text-teal-400" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-teal-900 dark:text-teal-100">4.2</div>
                      <div className="flex items-center text-xs text-teal-600 dark:text-teal-400">
                        <TrendingUp className="h-3 w-3 mr-1 rotate-180" />
                        -0.3 days from target
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-pink-50 dark:bg-pink-950/30 border-pink-100 dark:border-pink-900">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-pink-700 dark:text-pink-300">Readmission Rate</CardTitle>
                      <AlertCircle className="h-4 w-4 text-pink-500 dark:text-pink-400" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-pink-900 dark:text-pink-100">3.1%</div>
                      <div className="flex items-center text-xs text-pink-600 dark:text-pink-400">
                        <TrendingUp className="h-3 w-3 mr-1 rotate-180" />
                        -1.2% from last month
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Admissions/Discharges */}
                <div className="space-y-4">
                  <h3 className="font-medium">Recent Activity</h3>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {[
                      { patient: 'Mr. Tunde Okafor', age: 45, ward: 'ICU', bed: 'ICU-05', admission: '2024-08-19 14:30', status: 'admitted', condition: 'Critical', doctor: 'Dr. Adebayo', color: 'red' },
                      { patient: 'Mrs. Kemi Bakare', age: 32, ward: 'General Med A', bed: 'GA-12', admission: '2024-08-18 09:15', status: 'stable', condition: 'Stable', doctor: 'Dr. Santos', color: 'green' },
                      { patient: 'Baby Amina Kano', age: 2, ward: 'Pediatrics', bed: 'PED-08', admission: '2024-08-20 16:45', status: 'admitted', condition: 'Stable', doctor: 'Dr. Ibrahim', color: 'blue' },
                      { patient: 'Mr. Joseph Adamu', age: 67, ward: 'Surgical A', bed: 'SA-03', admission: '2024-08-17 11:20', status: 'discharge-ready', condition: 'Recovering', doctor: 'Dr. Okonkwo', color: 'yellow' }
                    ].map((patient, index) => (
                      <Card key={index} className={
                        patient.color === 'red' ? 'bg-red-50 dark:bg-red-950/30 border-red-100 dark:border-red-900' :
                        patient.color === 'green' ? 'bg-green-50 dark:bg-green-950/30 border-green-100 dark:border-green-900' :
                        patient.color === 'blue' ? 'bg-blue-50 dark:bg-blue-950/30 border-blue-100 dark:border-blue-900' :
                        'bg-yellow-50 dark:bg-yellow-950/30 border-yellow-100 dark:border-yellow-900'
                      }>
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              patient.color === 'red' ? 'bg-red-100 dark:bg-red-900/50' :
                              patient.color === 'green' ? 'bg-green-100 dark:bg-green-900/50' :
                              patient.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/50' :
                              'bg-yellow-100 dark:bg-yellow-900/50'
                            }`}>
                              <Users className={`h-5 w-5 ${
                                patient.color === 'red' ? 'text-red-600 dark:text-red-400' :
                                patient.color === 'green' ? 'text-green-600 dark:text-green-400' :
                                patient.color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                                'text-yellow-600 dark:text-yellow-400'
                              }`} />
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => handlePatientAction({
                              id: `pat-${index}`,
                              name: patient.patient,
                              age: patient.age,
                              gender: 'Male',
                              phone: '+234 801 234 5678',
                              email: 'patient@example.com',
                              address: 'Lagos, Nigeria',
                              emergencyContact: 'Next of Kin',
                              emergencyPhone: '+234 802 345 6789',
                              wardId: patient.ward,
                              bedNumber: patient.bed,
                              admissionReason: patient.condition,
                              attendingPhysician: patient.doctor,
                              status: patient.status
                            })}>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div>
                            <p className={`font-medium ${
                              patient.color === 'red' ? 'text-red-900 dark:text-red-100' :
                              patient.color === 'green' ? 'text-green-900 dark:text-green-100' :
                              patient.color === 'blue' ? 'text-blue-900 dark:text-blue-100' :
                              'text-yellow-900 dark:text-yellow-100'
                            }`}>{patient.patient}</p>
                            <p className={`text-sm ${
                              patient.color === 'red' ? 'text-red-600 dark:text-red-400' :
                              patient.color === 'green' ? 'text-green-600 dark:text-green-400' :
                              patient.color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                              'text-yellow-600 dark:text-yellow-400'
                            }`}>Age: {patient.age}y</p>
                          </div>
                          <div className={`text-xs space-y-1 ${
                            patient.color === 'red' ? 'text-red-700 dark:text-red-300' :
                            patient.color === 'green' ? 'text-green-700 dark:text-green-300' :
                            patient.color === 'blue' ? 'text-blue-700 dark:text-blue-300' :
                            'text-yellow-700 dark:text-yellow-300'
                          }`}>
                            <p>{patient.ward} - Bed {patient.bed}</p>
                            <p>{patient.doctor}</p>
                          </div>
                          <Badge variant={
                            patient.status === 'admitted' ? 'default' : 
                            patient.status === 'stable' ? 'secondary' : 
                            patient.status === 'discharge-ready' ? 'outline' : 'default'
                          }>
                            {patient.condition}
                          </Badge>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-2">
                  <Button onClick={() => setShowNewAdmissionModal(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    New Admission
                  </Button>
                  <Button variant="outline" onClick={() => setShowDischargePlanningModal(true)}>
                    <Calendar className="mr-2 h-4 w-4" />
                    Discharge Planning
                  </Button>
                  <Button variant="outline" onClick={() => setShowBedManagementModal(true)}>
                    <Bed className="mr-2 h-4 w-4" />
                    Bed Management
                  </Button>
                  <Button variant="outline" onClick={() => setShowPatientFlowReportModal(true)}>
                    <FileText className="mr-2 h-4 w-4" />
                    Patient Flow Report
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        );
      
      case "wards":
        const wardDetails = [
          { 
            name: 'Medical Ward A', 
            specialty: 'General Medicine',
            capacity: 24, 
            occupied: 19, 
            available: 3,
            reserved: 1,
            maintenance: 0,
            floor: 'Ground Floor, East Wing',
            color: 'blue',
            occupancyRate: 80
          },
          { 
            name: 'Medical Ward B', 
            specialty: 'General Medicine',
            capacity: 24, 
            occupied: 12, 
            available: 5,
            reserved: 1,
            maintenance: 0,
            floor: 'Ground Floor, West Wing',
            color: 'teal',
            occupancyRate: 67
          },
          { 
            name: 'Surgical Ward A', 
            specialty: 'Post-Surgical Care',
            capacity: 20, 
            occupied: 13, 
            available: 2,
            reserved: 0,
            maintenance: 0,
            floor: 'First Floor, North Wing',
            color: 'purple',
            occupancyRate: 87
          },
          { 
            name: 'Intensive Care Unit', 
            specialty: 'Critical Care',
            capacity: 12, 
            occupied: 6, 
            available: 1,
            reserved: 0,
            maintenance: 1,
            floor: 'Second Floor, Central',
            color: 'red',
            occupancyRate: 75
          }
        ];

        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="tracking-tight">Ward & Bed Management</h2>
                <p className="text-muted-foreground">Manage bed assignments and ward capacity</p>
              </div>
              <Button>
                <RefreshCw className="mr-2 h-4 w-4" />
                Auto-Assign Bed
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {wardDetails.map((ward, index) => (
                <Card 
                  key={index}
                  className={`
                    ${ward.color === 'blue' ? 'border-blue-200 dark:border-blue-800' : ''}
                    ${ward.color === 'teal' ? 'border-teal-200 dark:border-teal-800' : ''}
                    ${ward.color === 'purple' ? 'border-purple-200 dark:border-purple-800' : ''}
                    ${ward.color === 'red' ? 'border-red-200 dark:border-red-800' : ''}
                    border-2
                  `}
                >
                  <CardHeader className="pb-3">
                    <CardTitle className={`text-base ${
                      ward.color === 'blue' ? 'text-blue-700 dark:text-blue-300' :
                      ward.color === 'teal' ? 'text-teal-700 dark:text-teal-300' :
                      ward.color === 'purple' ? 'text-purple-700 dark:text-purple-300' :
                      'text-red-700 dark:text-red-300'
                    }`}>
                      {ward.name}
                    </CardTitle>
                    <CardDescription className={
                      ward.color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                      ward.color === 'teal' ? 'text-teal-600 dark:text-teal-400' :
                      ward.color === 'purple' ? 'text-purple-600 dark:text-purple-400' :
                      'text-red-600 dark:text-red-400'
                    }>
                      {ward.specialty}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Occupancy */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Occupancy</span>
                        <span className={`text-sm font-medium ${
                          ward.color === 'blue' ? 'text-blue-700 dark:text-blue-300' :
                          ward.color === 'teal' ? 'text-teal-700 dark:text-teal-300' :
                          ward.color === 'purple' ? 'text-purple-700 dark:text-purple-300' :
                          'text-red-700 dark:text-red-300'
                        }`}>
                          {ward.occupancyRate}%
                        </span>
                      </div>
                      <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            ward.color === 'blue' ? 'bg-blue-500' :
                            ward.color === 'teal' ? 'bg-teal-500' :
                            ward.color === 'purple' ? 'bg-purple-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${ward.occupancyRate}%` }}
                        />
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Occupied</p>
                        <p className="font-medium">{ward.occupied}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Available</p>
                        <p className="font-medium">{ward.available}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Reserved</p>
                        <p className="font-medium">{ward.reserved}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Maintenance</p>
                        <p className="font-medium">{ward.maintenance}</p>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Building className="h-4 w-4" />
                      <span>{ward.floor}</span>
                    </div>

                    {/* Action Button */}
                    <Button 
                      variant="ghost" 
                      className={`w-full ${
                        ward.color === 'blue' ? 'text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950' :
                        ward.color === 'teal' ? 'text-teal-600 hover:text-teal-700 hover:bg-teal-50 dark:text-teal-400 dark:hover:bg-teal-950' :
                        ward.color === 'purple' ? 'text-purple-600 hover:text-purple-700 hover:bg-purple-50 dark:text-purple-400 dark:hover:bg-purple-950' :
                        'text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950'
                      }`}
                      onClick={() => handleWardAction({
                        id: `ward-${index}`,
                        name: ward.name,
                        capacity: ward.capacity,
                        occupied: ward.occupied,
                        available: ward.available,
                        wardType: 'general',
                        staffAssigned: [],
                        equipment: []
                      })}
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      
      case "procedures":
        return (
          <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Procedure & Surgery Scheduling</CardTitle>
              <CardDescription>Manage operating theaters and surgical schedules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Today's Schedule</h3>
                  <Button onClick={() => setShowScheduleProcedureModal(true)}>
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Procedure
                  </Button>
                </div>
                
                <div className="space-y-4">
                  {proceduresScheduled.map((procedure) => (
                    <div key={procedure.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <Stethoscope className="h-6 w-6 text-primary" />
                        </div>
                        <div className="space-y-1">
                          <p className="font-medium">{procedure.procedure}</p>
                          <p className="text-sm text-muted-foreground">
                            {procedure.patient} • {procedure.surgeon}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{procedure.theater}</span>
                            <span>•</span>
                            <span>{procedure.duration}</span>
                            <span>•</span>
                            <span>{procedure.scheduledTime}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={procedure.status === 'in-progress' ? 'default' : 'secondary'}>
                          {procedure.status.replace('-', ' ')}
                        </Badge>
                        <Button variant="ghost" size="sm" onClick={() => handleProcedureAction({
                          id: procedure.id,
                          name: procedure.procedure,
                          patient: procedure.patient,
                          patientId: `pat-${procedure.id}`,
                          surgeon: procedure.surgeon,
                          assistants: [],
                          scheduledDate: new Date(procedure.scheduledTime),
                          estimatedDuration: parseInt(procedure.duration.split(' ')[0]) * 60,
                          theater: procedure.theater,
                          priority: 'routine',
                          status: procedure.status,
                          requirements: []
                        })}>
                          <Settings className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        );
      
      case "staff":
        return (
          <div className="space-y-4">
          {/* Search and Filter */}
          <div className="flex items-center space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search staff..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Staff</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="administration">Administration</SelectItem>
                <SelectItem value="nursing">Nursing</SelectItem>
                <SelectItem value="internal-medicine">Internal Medicine</SelectItem>
                <SelectItem value="surgery">Surgery</SelectItem>
                <SelectItem value="pediatrics">Pediatrics</SelectItem>
                <SelectItem value="emergency">Emergency</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleAddStaff}>
              <Plus className="mr-2 h-4 w-4" />
              Add Staff
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Hospital Staff Management</CardTitle>
              <CardDescription>Manage doctors, nurses, and administrative staff</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {emrStaff.map((staff) => (
                  <div key={staff.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        {staff.role.includes('Doctor') || staff.role.includes('Medical') ? (
                          <Stethoscope className="h-6 w-6 text-primary" />
                        ) : staff.role.includes('Nurse') ? (
                          <Heart className="h-6 w-6 text-primary" />
                        ) : (
                          <UserCheck className="h-6 w-6 text-primary" />
                        )}
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium">{staff.name}</p>
                        <p className="text-sm text-muted-foreground">{staff.role}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{staff.license}</span>
                          <span>•</span>
                          <span>{staff.department}</span>
                          <span>•</span>
                          <span>{staff.shift} Shift</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">
                          {staff.patients > 0 ? `${staff.patients} patients` : 'Administrative'}
                        </p>
                        <p className="text-xs text-muted-foreground">Current load</p>
                      </div>
                      <Badge variant={staff.status === 'active' ? 'default' : 'secondary'}>
                        {staff.status}
                      </Badge>
                      <Button variant="ghost" size="sm" onClick={() => handleStaffAction(staff)}>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        );
      
      case "billing":
        return (
          <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Billing & Insurance Management</CardTitle>
              <CardDescription>Revenue overview and insurance claim management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Revenue Overview */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <Card className="bg-emerald-50 dark:bg-emerald-950/30 border-emerald-100 dark:border-emerald-900">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-emerald-700 dark:text-emerald-300">Monthly Revenue</CardTitle>
                      <DollarSign className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">₦7.2M</div>
                      <div className="flex items-center text-xs text-emerald-600 dark:text-emerald-400">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        +12% from last month
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-rose-50 dark:bg-rose-950/30 border-rose-100 dark:border-rose-900">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-rose-700 dark:text-rose-300">Outstanding Bills</CardTitle>
                      <AlertCircle className="h-4 w-4 text-rose-500 dark:text-rose-400" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-rose-900 dark:text-rose-100">₦1.8M</div>
                      <div className="flex items-center text-xs text-rose-600 dark:text-rose-400">
                        <Clock className="h-3 w-3 mr-1" />
                        156 pending payments
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-blue-50 dark:bg-blue-950/30 border-blue-100 dark:border-blue-900">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">Insurance Claims</CardTitle>
                      <FileText className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">89</div>
                      <div className="flex items-center text-xs text-blue-600 dark:text-blue-400">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        67 approved, 22 pending
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Revenue Breakdown */}
                <div>
                  <h3 className="font-medium mb-4">Revenue Breakdown</h3>
                  <div className="space-y-3">
                    {billingOverview.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <DollarSign className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{item.category}</p>
                            <p className="text-xs text-muted-foreground">{item.percentage}% of total</p>
                          </div>
                        </div>
                        <p className="font-medium">₦{(item.amount / 1000000).toFixed(1)}M</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        );
      
      case "reports":
        return (
          <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Hospital Operations Reports</CardTitle>
              <CardDescription>Comprehensive analytics for hospital management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Report Categories */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Bed className="h-4 w-4" />
                        Occupancy Analytics
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Bed utilization, ward efficiency, and capacity planning
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => setShowOccupancyReportModal(true)}>
                        <FileText className="mr-2 h-4 w-4" />
                        Generate Report
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        Financial Analysis
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Revenue, costs, insurance claims, and profitability metrics
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => setShowFinancialReportModal(true)}>
                        <BarChart3 className="mr-2 h-4 w-4" />
                        View Analytics
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Activity className="h-4 w-4" />
                        Quality Metrics
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Patient outcomes, readmission rates, and safety indicators
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => setShowQualityReportModal(true)}>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Quality Report
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Patient Flow
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Admission patterns, discharge planning, and length of stay
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => setShowPatientFlowAnalysisModal(true)}>
                        <TrendingUp className="mr-2 h-4 w-4" />
                        Flow Analysis
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Stethoscope className="h-4 w-4" />
                        Clinical Performance
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Provider productivity, procedure volumes, and clinical outcomes
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => setShowClinicalPerformanceModal(true)}>
                        <Heart className="mr-2 h-4 w-4" />
                        Clinical Report
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Building className="h-4 w-4" />
                        Operations Overview
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Comprehensive hospital operations and efficiency metrics
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => setShowOperationsReportModal(true)}>
                        <FileText className="mr-2 h-4 w-4" />
                        Operations Report
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" onClick={() => toast.success("Refreshing all data...")}>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Refresh Data
                  </Button>
                  <Button variant="outline" onClick={() => toast.success("Exporting all reports...")}>
                    <Download className="mr-2 h-4 w-4" />
                    Export All Reports
                  </Button>
                  <Button variant="outline" onClick={() => toast.success("Setting up scheduled reports...")}>
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Reports
                  </Button>
                  <Button variant="outline" onClick={() => toast.success("Opening custom report builder...")}>
                    <FileText className="mr-2 h-4 w-4" />
                    Custom Report
                  </Button>
                  <Button variant="outline" onClick={() => toast.success("Opening dashboard designer...")}>
                    <BarChart3 className="mr-2 h-4 w-4" />
                    Custom Dashboard
                  </Button>
                </div>

                {/* Key Performance Indicators */}
                <Card className="bg-muted/50">
                  <CardHeader>
                    <CardTitle className="text-base">Key Performance Indicators</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                      <div>
                        <p className="text-lg font-bold">81%</p>
                        <p className="text-sm text-muted-foreground">Bed Occupancy</p>
                      </div>
                      <div>
                        <p className="text-lg font-bold">4.2</p>
                        <p className="text-sm text-muted-foreground">Avg Length of Stay</p>
                      </div>
                      <div>
                        <p className="text-lg font-bold">3.1%</p>
                        <p className="text-sm text-muted-foreground">Readmission Rate</p>
                      </div>
                      <div>
                        <p className="text-lg font-bold">₦7.2M</p>
                        <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>
        );
      
      case "settings":
        return (
          <div className="space-y-4">
          <div className="space-y-6">
            {/* Hospital Operations Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Hospital Operations</CardTitle>
                <CardDescription>Configure operational parameters for hospital management</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Default Admission Duration</label>
                    <Select defaultValue="3">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 day</SelectItem>
                        <SelectItem value="3">3 days</SelectItem>
                        <SelectItem value="7">7 days</SelectItem>
                        <SelectItem value="14">14 days</SelectItem>
                        <SelectItem value="custom">Custom duration</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Visiting Hours Policy</label>
                    <Select defaultValue="restricted">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="open">24/7 Open</SelectItem>
                        <SelectItem value="restricted">Restricted (8AM-8PM)</SelectItem>
                        <SelectItem value="limited">Limited (2PM-6PM)</SelectItem>
                        <SelectItem value="emergency">Emergency only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Patient Capacity Alert</label>
                    <Input placeholder="Enter percentage (e.g., 85)" defaultValue="85" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Emergency Response Time</label>
                    <Select defaultValue="5">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2">2 minutes</SelectItem>
                        <SelectItem value="5">5 minutes</SelectItem>
                        <SelectItem value="10">10 minutes</SelectItem>
                        <SelectItem value="15">15 minutes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Ward Management Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Ward & Bed Management</CardTitle>
                <CardDescription>Configure ward operations and bed allocation policies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Bed Assignment Priority</label>
                    <Select defaultValue="medical">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="emergency">Emergency first</SelectItem>
                        <SelectItem value="medical">Medical condition</SelectItem>
                        <SelectItem value="insurance">Insurance status</SelectItem>
                        <SelectItem value="availability">First available</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Ward Transfer Approval</label>
                    <Select defaultValue="physician">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="automatic">Automatic</SelectItem>
                        <SelectItem value="physician">Physician approval</SelectItem>
                        <SelectItem value="nursing">Nursing supervisor</SelectItem>
                        <SelectItem value="admin">Administrative approval</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Cleaning Duration (minutes)</label>
                    <Input placeholder="Enter cleaning time" defaultValue="30" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Maximum Ward Occupancy (%)</label>
                    <Input placeholder="Enter percentage" defaultValue="95" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Clinical Protocols Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Clinical Protocols & Safety</CardTitle>
                <CardDescription>Configure clinical workflows and safety protocols</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Medication Reconciliation</p>
                      <p className="text-sm text-muted-foreground">Require medication review on admission/discharge</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Allergy Alerts</p>
                      <p className="text-sm text-muted-foreground">Show allergy warnings in patient chart</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Fall Risk Assessment</p>
                      <p className="text-sm text-muted-foreground">Mandatory fall risk evaluation for all patients</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Infection Control Protocols</p>
                      <p className="text-sm text-muted-foreground">Enhanced tracking for infection prevention</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Critical Values Notification</p>
                      <p className="text-sm text-muted-foreground">Immediate alerts for critical lab values</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Billing & Finance Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Billing & Financial Management</CardTitle>
                <CardDescription>Configure billing processes and financial policies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Invoice Generation</label>
                    <Select defaultValue="admission">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admission">On admission</SelectItem>
                        <SelectItem value="discharge">On discharge</SelectItem>
                        <SelectItem value="daily">Daily billing</SelectItem>
                        <SelectItem value="weekly">Weekly cycles</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Payment Terms</label>
                    <Select defaultValue="30">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immediate payment</SelectItem>
                        <SelectItem value="15">15 days</SelectItem>
                        <SelectItem value="30">30 days</SelectItem>
                        <SelectItem value="60">60 days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Late Payment Fee (%)</label>
                    <Input placeholder="Enter percentage" defaultValue="2.5" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Insurance Verification</label>
                    <Select defaultValue="required">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="required">Required before admission</SelectItem>
                        <SelectItem value="preferred">Preferred but not required</SelectItem>
                        <SelectItem value="optional">Optional verification</SelectItem>
                        <SelectItem value="emergency">Emergency override</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Staff & Access Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Staff Management & Access Control</CardTitle>
                <CardDescription>Configure staff permissions and access policies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Shift Duration</label>
                    <Select defaultValue="12">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="8">8 hours</SelectItem>
                        <SelectItem value="12">12 hours</SelectItem>
                        <SelectItem value="24">24 hours</SelectItem>
                        <SelectItem value="custom">Custom shifts</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Break Requirements</label>
                    <Select defaultValue="standard">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">Standard (30min per 8hrs)</SelectItem>
                        <SelectItem value="extended">Extended breaks</SelectItem>
                        <SelectItem value="flexible">Flexible timing</SelectItem>
                        <SelectItem value="minimal">Minimal breaks</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Overtime Threshold (hours)</label>
                    <Input placeholder="Enter hours" defaultValue="40" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Access Level Review</label>
                    <Select defaultValue="quarterly">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly review</SelectItem>
                        <SelectItem value="quarterly">Quarterly review</SelectItem>
                        <SelectItem value="annually">Annual review</SelectItem>
                        <SelectItem value="ondemand">On-demand only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notification & Communication Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Notifications & Communication</CardTitle>
                <CardDescription>Configure alerts and communication preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Emergency Alerts</p>
                      <p className="text-sm text-muted-foreground">Immediate notifications for emergency situations</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Discharge Planning Notifications</p>
                      <p className="text-sm text-muted-foreground">Alert teams when discharge planning begins</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Procedure Reminders</p>
                      <p className="text-sm text-muted-foreground">Remind staff of upcoming procedures</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Capacity Alerts</p>
                      <p className="text-sm text-muted-foreground">Notify when wards reach capacity limits</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Daily Census Reports</p>
                      <p className="text-sm text-muted-foreground">Automated daily census to administrators</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end space-x-2">
              <Button variant="outline">Reset to Defaults</Button>
              <Button>Save Settings</Button>
            </div>
          </div>
        </div>
        );
      
      default:
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>EMR Admin Dashboard</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Select a section from the sidebar to get started.</p>
              </CardContent>
            </Card>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <AdminSidebar
        portalName="EMR/Hospital Ops"
        navItems={navItems}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        hideLogout={!!onBack}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {onBack && (
                <Button
                  variant="outline"
                  size="icon"
                  onClick={onBack}
                  className="shrink-0"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              )}
              <div>
                <h2 className="tracking-tight">EMR/Hospital Ops Admin Dashboard</h2>
                <p className="text-muted-foreground">Manage hospital operations, admissions, and staff</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <DarkModeToggle />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="" alt="Admin" />
                      <AvatarFallback>AO</AvatarFallback>
                    </Avatar>
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-medium">Dr. Adebayo Okafor</p>
                      <p className="text-xs text-muted-foreground">Hospital Admin</p>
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
                  <DropdownMenuItem className="text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {renderContent()}
        </div>
      </div>

      {/* Modals */}
      <AddStaffModal 
        open={showAddStaffModal} 
        onOpenChange={setShowAddStaffModal}
        portalType="emr"
        onStaffAdded={(staff) => {
          console.log('New EMR staff added:', staff);
          toast.success(`${staff.name} has been added to the hospital staff`);
        }}
      />
      
      <StaffActionModal 
        open={showStaffActionModal} 
        onOpenChange={setShowStaffActionModal}
        staff={selectedStaff}
        onStaffUpdated={(staff) => {
          console.log('EMR staff updated:', staff);
          toast.success(`${staff.name}'s information has been updated`);
        }}
        onStaffDeleted={(staffId) => {
          console.log('EMR staff deleted:', staffId);
          toast.success('Staff member has been removed from the system');
        }}
      />

      {/* EMR Admin Modals */}
      <EMRAdminModals
        // New Admission Modal
        showNewAdmissionModal={showNewAdmissionModal}
        onNewAdmissionClose={() => setShowNewAdmissionModal(false)}
        onAdmissionCreated={(admission) => {
          console.log('New admission created:', admission);
          toast.success(`${admission.name} has been registered for admission`);
        }}

        // Admission Action Modal
        showAdmissionActionModal={showAdmissionActionModal}
        onAdmissionActionClose={() => setShowAdmissionActionModal(false)}
        selectedPatient={selectedPatient}
        onPatientUpdated={(patient) => {
          console.log('Patient updated:', patient);
          toast.success(`${patient.name}'s information has been updated`);
        }}
        onAdmitToWard={() => setShowAdmitToWardModal(true)}
        onAssignBed={() => setShowAssignBedModal(true)}
        onAssignPhysician={() => setShowAssignPhysicianModal(true)}
        onViewChart={() => setShowViewChartModal(true)}

        // Discharge Planning Modal
        showDischargePlanningModal={showDischargePlanningModal}
        onDischargePlanningClose={() => setShowDischargePlanningModal(false)}
        onDischargeScheduled={(patientId, dischargeData) => {
          console.log('Discharge scheduled:', patientId, dischargeData);
          toast.success('Discharge has been scheduled successfully');
        }}

        // Bed Management Modal
        showBedManagementModal={showBedManagementModal}
        onBedManagementClose={() => setShowBedManagementModal(false)}
        onBedAssigned={(wardId, bedNumber, patientId) => {
          console.log('Bed assigned:', wardId, bedNumber, patientId);
          toast.success(`Bed ${bedNumber} has been assigned`);
        }}

        // Patient Flow Report Modal
        showPatientFlowReportModal={showPatientFlowReportModal}
        onPatientFlowReportClose={() => setShowPatientFlowReportModal(false)}

        // Ward Action Modal
        showWardActionModal={showWardActionModal}
        onWardActionClose={() => setShowWardActionModal(false)}
        selectedWard={selectedWard}
        onWardUpdated={(ward) => {
          console.log('Ward updated:', ward);
          toast.success(`${ward.name} has been updated`);
        }}

        // Schedule Procedure Modal
        showScheduleProcedureModal={showScheduleProcedureModal}
        onScheduleProcedureClose={() => setShowScheduleProcedureModal(false)}
        onProcedureScheduled={(procedure) => {
          console.log('Procedure scheduled:', procedure);
          toast.success(`${procedure.name} has been scheduled`);
        }}

        // Procedure Action Modal
        showProcedureActionModal={showProcedureActionModal}
        onProcedureActionClose={() => setShowProcedureActionModal(false)}
        selectedProcedure={selectedProcedure}
        onProcedureUpdated={(procedure) => {
          console.log('Procedure updated:', procedure);
          toast.success(`${procedure.name} has been updated`);
        }}

        // Report Modals
        showOccupancyReportModal={showOccupancyReportModal}
        onOccupancyReportClose={() => setShowOccupancyReportModal(false)}

        showFinancialReportModal={showFinancialReportModal}
        onFinancialReportClose={() => setShowFinancialReportModal(false)}

        showQualityReportModal={showQualityReportModal}
        onQualityReportClose={() => setShowQualityReportModal(false)}

        showPatientFlowAnalysisModal={showPatientFlowAnalysisModal}
        onPatientFlowAnalysisClose={() => setShowPatientFlowAnalysisModal(false)}

        showClinicalPerformanceModal={showClinicalPerformanceModal}
        onClinicalPerformanceClose={() => setShowClinicalPerformanceModal(false)}

        showOperationsReportModal={showOperationsReportModal}
        onOperationsReportClose={() => setShowOperationsReportModal(false)}
      />

      {/* Patient Action Modals */}
      {/* Admit to Ward Modal */}
      <Dialog open={showAdmitToWardModal} onOpenChange={setShowAdmitToWardModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building className="h-5 w-5" />
              Admit Patient to Ward
            </DialogTitle>
            <DialogDescription>
              Select a ward and complete admission details for {selectedPatient?.name}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Patient Name</Label>
                <Input value={selectedPatient?.name || ''} disabled />
              </div>
              <div className="space-y-2">
                <Label>Age</Label>
                <Input value={selectedPatient?.age || ''} disabled />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Select Ward</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a ward" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="icu">ICU - Intensive Care Unit</SelectItem>
                  <SelectItem value="general-a">General Medicine Ward A</SelectItem>
                  <SelectItem value="general-b">General Medicine Ward B</SelectItem>
                  <SelectItem value="surgical-a">Surgical Ward A</SelectItem>
                  <SelectItem value="surgical-b">Surgical Ward B</SelectItem>
                  <SelectItem value="pediatrics">Pediatrics Ward</SelectItem>
                  <SelectItem value="maternity">Maternity Ward</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Admission Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select admission type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="emergency">Emergency</SelectItem>
                  <SelectItem value="planned">Planned</SelectItem>
                  <SelectItem value="transfer">Transfer</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Admission Reason</Label>
              <Textarea 
                placeholder="Enter admission reason and diagnosis..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>Priority Level</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowAdmitToWardModal(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                toast.success(`${selectedPatient?.name} has been admitted to the ward`);
                setShowAdmitToWardModal(false);
              }}>
                <CheckCircle className="mr-2 h-4 w-4" />
                Admit Patient
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Assign Bed Modal */}
      <Dialog open={showAssignBedModal} onOpenChange={setShowAssignBedModal}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Bed className="h-5 w-5" />
              Assign Bed to Patient
            </DialogTitle>
            <DialogDescription>
              Select an available bed for {selectedPatient?.name}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Patient</Label>
                <Input value={selectedPatient?.name || ''} disabled />
              </div>
              <div className="space-y-2">
                <Label>Current Ward</Label>
                <Input value={selectedPatient?.wardId || 'Not assigned'} disabled />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Select Ward</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a ward" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="icu">ICU - 2 beds available</SelectItem>
                  <SelectItem value="general-a">General Medicine A - 6 beds available</SelectItem>
                  <SelectItem value="general-b">General Medicine B - 2 beds available</SelectItem>
                  <SelectItem value="surgical-a">Surgical Ward A - 5 beds available</SelectItem>
                  <SelectItem value="surgical-b">Surgical Ward B - 3 beds available</SelectItem>
                  <SelectItem value="pediatrics">Pediatrics - 4 beds available</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Available Beds</Label>
              <div className="grid grid-cols-6 gap-2">
                {['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'].map((bedNum) => (
                  <Button
                    key={bedNum}
                    variant={bedNum === '03' || bedNum === '07' || bedNum === '11' ? 'outline' : 'secondary'}
                    className={`h-16 ${
                      bedNum === '03' || bedNum === '07' || bedNum === '11' 
                        ? 'bg-red-50 hover:bg-red-100 text-red-600 border-red-200 cursor-not-allowed' 
                        : 'bg-green-50 hover:bg-green-100 text-green-700 border-green-200'
                    }`}
                    disabled={bedNum === '03' || bedNum === '07' || bedNum === '11'}
                  >
                    <div className="text-center">
                      <Bed className="h-4 w-4 mx-auto mb-1" />
                      <div className="text-xs">Bed {bedNum}</div>
                    </div>
                  </Button>
                ))}
              </div>
              <div className="flex gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-green-200 rounded" />
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-red-200 rounded" />
                  <span>Occupied</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowAssignBedModal(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                toast.success(`Bed has been assigned to ${selectedPatient?.name}`);
                setShowAssignBedModal(false);
              }}>
                <CheckCircle className="mr-2 h-4 w-4" />
                Assign Bed
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Assign Physician Modal */}
      <Dialog open={showAssignPhysicianModal} onOpenChange={setShowAssignPhysicianModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Stethoscope className="h-5 w-5" />
              Assign Attending Physician
            </DialogTitle>
            <DialogDescription>
              Select a physician to care for {selectedPatient?.name}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Patient Details</Label>
              <div className="p-3 bg-muted rounded-lg space-y-1">
                <p className="font-medium">{selectedPatient?.name}</p>
                <p className="text-sm text-muted-foreground">
                  {selectedPatient?.wardId} - Bed {selectedPatient?.bedNumber}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Search Physician</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by name or specialty..." className="pl-10" />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Available Physicians</Label>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {[
                  { name: 'Dr. Adebayo Okafor', specialty: 'Internal Medicine', patients: 8, status: 'Available' },
                  { name: 'Dr. Kemi Bakare', specialty: 'Surgery', patients: 12, status: 'Available' },
                  { name: 'Dr. Olumide Santos', specialty: 'Pediatrics', patients: 6, status: 'On Duty' },
                  { name: 'Dr. Sarah Ibrahim', specialty: 'Cardiology', patients: 15, status: 'Available' },
                  { name: 'Dr. Chukwuma Okonkwo', specialty: 'Neurology', patients: 10, status: 'On Duty' },
                ].map((doctor, index) => (
                  <Card key={index} className="cursor-pointer hover:bg-accent transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>{doctor.name.split(' ')[1][0]}{doctor.name.split(' ')[2][0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{doctor.name}</p>
                            <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant={doctor.status === 'Available' ? 'default' : 'secondary'}>
                            {doctor.status}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">{doctor.patients} patients</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowAssignPhysicianModal(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                toast.success(`Physician has been assigned to ${selectedPatient?.name}`);
                setShowAssignPhysicianModal(false);
              }}>
                <UserCheck className="mr-2 h-4 w-4" />
                Assign Physician
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Chart Modal */}
      <Dialog open={showViewChartModal} onOpenChange={setShowViewChartModal}>
        <DialogContent className="max-w-4xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Patient Chart - {selectedPatient?.name}
            </DialogTitle>
            <DialogDescription>
              Complete medical record and admission details
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 overflow-y-auto max-h-[70vh] pr-2">
            {/* Patient Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Patient Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-muted-foreground">Full Name</p>
                    <p className="font-medium">{selectedPatient?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Age / Gender</p>
                    <p className="font-medium">{selectedPatient?.age} years / {selectedPatient?.gender}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{selectedPatient?.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{selectedPatient?.email}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="font-medium">{selectedPatient?.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Admission Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Admission Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-muted-foreground">Ward</p>
                    <p className="font-medium">{selectedPatient?.wardId || 'Not assigned'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Bed Number</p>
                    <p className="font-medium">{selectedPatient?.bedNumber || 'Not assigned'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Attending Physician</p>
                    <p className="font-medium">{selectedPatient?.attendingPhysician || 'Not assigned'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Admission Status</p>
                    <Badge>{selectedPatient?.status}</Badge>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-sm text-muted-foreground">Admission Reason</p>
                    <p className="font-medium">{selectedPatient?.admissionReason || 'N/A'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Emergency Contact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-muted-foreground">Contact Name</p>
                    <p className="font-medium">{selectedPatient?.emergencyContact}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Contact Phone</p>
                    <p className="font-medium">{selectedPatient?.emergencyPhone}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={() => {
                setShowViewChartModal(false);
                setShowAdmitToWardModal(true);
              }}>
                <Building className="mr-2 h-4 w-4" />
                Admit to Ward
              </Button>
              <Button size="sm" variant="outline" onClick={() => {
                setShowViewChartModal(false);
                setShowAssignBedModal(true);
              }}>
                <Bed className="mr-2 h-4 w-4" />
                Assign Bed
              </Button>
              <Button size="sm" variant="outline" onClick={() => {
                setShowViewChartModal(false);
                setShowAssignPhysicianModal(true);
              }}>
                <Stethoscope className="mr-2 h-4 w-4" />
                Assign Physician
              </Button>
              <Button size="sm" variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Download Chart
              </Button>
            </div>

            <div className="flex justify-end">
              <Button variant="outline" onClick={() => setShowViewChartModal(false)}>
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}