import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { AdminSidebar } from "../AdminSidebar";
import { 
  Users, 
  UserPlus, 
  Calendar, 
  Activity, 
  Star, 
  Search, 
  Filter,
  Settings,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  BarChart3,
  TrendingUp,
  UserCheck,
  MoreHorizontal,
  Edit,
  Eye,
  Trash2,
  Plus,
  Download,
  RefreshCw,
  LayoutDashboard,
  Stethoscope
} from "lucide-react";
import { AddStaffModal } from "../admin/modals/AddStaffModal";
import { StaffActionModal } from "../admin/modals/StaffActionModal";
import { 
  AddConsultationTypeModal, 
  EditConsultationTypeModal, 
  ConsultationTypeSettingsModal 
} from "./modals/ConsultationTypeModals";
import { 
  SetupScheduleModal, 
  BulkImportModal, 
  ScheduleTemplateModal 
} from "./modals/ScheduleModals";
import { 
  GenerateReportModal, 
  ViewAnalyticsModal, 
  ExportDataModal 
} from "./modals/ReportModals";
import { toast } from "sonner@2.0.3";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

// Mock data for provider management
const consultationData = [
  { day: 'Mon', consultations: 12 },
  { day: 'Tue', consultations: 19 },
  { day: 'Wed', consultations: 15 },
  { day: 'Thu', consultations: 22 },
  { day: 'Fri', consultations: 18 },
  { day: 'Sat', consultations: 8 },
  { day: 'Sun', consultations: 5 }
];

const consultationTypes = [
  { name: 'General', value: 45, color: '#1F4880' },
  { name: 'Specialist', value: 30, color: '#8FAF04' },
  { name: 'Follow-up', value: 25, color: '#dc2626' }
];

const providers = [
  {
    id: '1',
    name: 'Dr. Adebayo Okafor',
    specialty: 'Cardiologist',
    license: 'MD12345-NG',
    status: 'active',
    consultations: 45,
    rating: 4.8,
    joinedDate: '2024-01-15'
  },
  {
    id: '2',
    name: 'Dr. Kemi Bakare',
    specialty: 'Pediatrician',
    license: 'MD67890-NG',
    status: 'active',
    consultations: 38,
    rating: 4.9,
    joinedDate: '2024-02-10'
  },
  {
    id: '3',
    name: 'Nurse Funmi Adeyemi',
    specialty: 'General Nursing',
    license: 'RN11223-NG',
    status: 'pending',
    consultations: 0,
    rating: 0,
    joinedDate: '2024-08-20'
  }
];

const pendingApprovals = [
  {
    id: '1',
    name: 'Dr. Olumide Santos',
    specialty: 'Dermatologist',
    license: 'MD33445-NG',
    submittedDate: '2024-08-18',
    documents: ['License', 'CV', 'References']
  },
  {
    id: '2',
    name: 'Nurse Blessing Okonkwo',
    specialty: 'ICU Nursing',
    license: 'RN55667-NG',
    submittedDate: '2024-08-19',
    documents: ['License', 'CV', 'Certifications']
  }
];

export function ProviderAdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddStaffModal, setShowAddStaffModal] = useState(false);
  const [showStaffActionModal, setShowStaffActionModal] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [specialtyFilter, setSpecialtyFilter] = useState("all");
  const [showConsultationTypeModal, setShowConsultationTypeModal] = useState(false);
  const [consultationTypeAction, setConsultationTypeAction] = useState<'add' | 'edit' | 'settings' | null>(null);
  const [selectedConsultationType, setSelectedConsultationType] = useState<any>(null);
  
  // Schedule modal states
  const [showSetupScheduleModal, setShowSetupScheduleModal] = useState(false);
  const [showBulkImportModal, setShowBulkImportModal] = useState(false);
  const [showScheduleTemplateModal, setShowScheduleTemplateModal] = useState(false);
  
  // Report modal states
  const [showGenerateReportModal, setShowGenerateReportModal] = useState(false);
  const [showViewAnalyticsModal, setShowViewAnalyticsModal] = useState(false);
  const [showExportDataModal, setShowExportDataModal] = useState(false);

  const handleStaffAction = (staff: any, action: string) => {
    setSelectedStaff(staff);
    setShowStaffActionModal(true);
  };

  const handleAddProvider = () => {
    setShowAddStaffModal(true);
  };

  const handleReviewApproval = (provider: any) => {
    toast.success(`Reviewing ${provider.name}'s application`);
    // Implementation for review modal
  };

  const handleApproveProvider = (provider: any) => {
    toast.success(`${provider.name} has been approved and can now access the system`);
    // Implementation for approval logic
  };

  const navItems = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" />, badge: undefined },
    { id: "providers", label: "Provider Management", icon: <Stethoscope className="h-4 w-4" />, badge: 2 },
    { id: "consultations", label: "Consultation Types", icon: <Activity className="h-4 w-4" />, badge: undefined },
    { id: "schedules", label: "Schedules", icon: <Clock className="h-4 w-4" />, badge: 3 },
    { id: "reports", label: "Reports", icon: <BarChart3 className="h-4 w-4" />, badge: undefined },
    { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" />, badge: undefined },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <AdminSidebar
        portalName="Provider Portal"
        navItems={navItems}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="tracking-tight">Provider Admin Dashboard</h2>
              <p className="text-muted-foreground">Manage providers, consultations, and schedules</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={handleAddProvider}>
                <UserPlus className="mr-2 h-4 w-4" />
                Add Provider
              </Button>
            </div>
          </div>

          {/* Tab Content - No tab headers, controlled by sidebar */}
          {activeTab === "overview" && (
            <div className="space-y-6">
          {/* KPI Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Providers</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                  22 active, 2 pending
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Consultations Today</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">89</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +12% from yesterday
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">No-Show Rate</CardTitle>
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3.2%</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1 rotate-180" />
                  -0.8% from last week
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Rating</CardTitle>
                <Star className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.7</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                  Based on 1,247 reviews
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Consultations This Week</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={consultationData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="consultations" stroke="#1F4880" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Consultation Types</CardTitle>
                <CardDescription>Distribution of consultation categories</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={consultationTypes}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {consultationTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {consultationTypes.map((type, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: type.color }}></div>
                        <span className="text-sm">{type.name}</span>
                      </div>
                      <span className="text-sm font-medium">{type.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Pending Approvals */}
          <Card>
            <CardHeader>
              <CardTitle>Pending Provider Approvals</CardTitle>
              <CardDescription>New providers awaiting verification</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingApprovals.map((provider) => (
                  <div key={provider.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <p className="font-medium">{provider.name}</p>
                      <p className="text-sm text-muted-foreground">{provider.specialty} • {provider.license}</p>
                      <p className="text-xs text-muted-foreground">Submitted: {provider.submittedDate}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">
                        {provider.documents.length} docs
                      </Badge>
                      <Button size="sm" variant="outline" onClick={() => handleReviewApproval(provider)}>
                        <Eye className="mr-1 h-3 w-3" />
                        Review
                      </Button>
                      <Button size="sm" onClick={() => handleApproveProvider(provider)}>
                        <CheckCircle className="mr-1 h-3 w-3" />
                        Approve
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
            </div>
          )}

          {activeTab === "providers" && (
            <div className="space-y-6">
          {/* Search and Filter */}
          <div className="flex items-center space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search providers..."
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
                <SelectItem value="all">All Providers</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
            <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by specialty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Specialties</SelectItem>
                <SelectItem value="cardiologist">Cardiologist</SelectItem>
                <SelectItem value="pediatrician">Pediatrician</SelectItem>
                <SelectItem value="nurse">General Nursing</SelectItem>
                <SelectItem value="dermatologist">Dermatologist</SelectItem>
              </SelectContent>
            </Select>

            <Button onClick={handleAddProvider}>
              <Plus className="mr-2 h-4 w-4" />
              Add Provider
            </Button>
          </div>

          {/* Provider Directory */}
          <Card>
            <CardHeader>
              <CardTitle>Provider Directory</CardTitle>
              <CardDescription>Manage all healthcare providers in your organization</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {providers.map((provider) => (
                  <div key={provider.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <UserCheck className="h-6 w-6 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium">{provider.name}</p>
                        <p className="text-sm text-muted-foreground">{provider.specialty}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{provider.license}</span>
                          <span>•</span>
                          <span>Joined {provider.joinedDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">{provider.consultations} consultations</p>
                        {provider.rating > 0 && (
                          <div className="flex items-center">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                            <span className="text-sm">{provider.rating}</span>
                          </div>
                        )}
                      </div>
                      <Badge variant={provider.status === 'active' ? 'default' : 'secondary'}>
                        {provider.status}
                      </Badge>
                      <Button variant="ghost" size="sm" onClick={() => handleStaffAction(provider, 'view')}>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
            </div>
          )}

          {activeTab === "consultations" && (
            <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Consultation Type Management</CardTitle>
              <CardDescription>Define and manage consultation categories for your providers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button onClick={() => {
                  setConsultationTypeAction('add');
                  setShowConsultationTypeModal(true);
                }}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Consultation Type
                </Button>
                <div className="space-y-3">
                  {[
                    { name: 'General Consultation', providers: 15, duration: '30 min', rate: '₦5,000' },
                    { name: 'Specialist Consultation', providers: 8, duration: '45 min', rate: '₦12,000' },
                    { name: 'Follow-up Consultation', providers: 12, duration: '20 min', rate: '₦3,000' },
                    { name: 'Emergency Consultation', providers: 5, duration: '60 min', rate: '₦20,000' }
                  ].map((type, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{type.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {type.providers} providers • {type.duration} • {type.rate}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" onClick={() => {
                          setSelectedConsultationType({ name: type.name, providers: type.providers, duration: type.duration, rate: type.rate });
                          setConsultationTypeAction('edit');
                          setShowConsultationTypeModal(true);
                        }}>
                          <Edit className="mr-1 h-3 w-3" />
                          Edit
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => {
                          setSelectedConsultationType({ name: type.name, providers: type.providers, duration: type.duration, rate: type.rate });
                          setConsultationTypeAction('settings');
                          setShowConsultationTypeModal(true);
                        }}>
                          <Settings className="mr-1 h-3 w-3" />
                          Settings
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
            </div>
          )}

          {activeTab === "schedules" && (
            <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Provider Schedule Management</CardTitle>
              <CardDescription>Manage provider availability and shifts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Quick Actions */}
                <div className="flex flex-wrap gap-2">
                  <Button onClick={() => setShowSetupScheduleModal(true)}>
                    <Clock className="mr-2 h-4 w-4" />
                    Set Up Schedule
                  </Button>
                  <Button variant="outline" onClick={() => setShowBulkImportModal(true)}>
                    <Calendar className="mr-2 h-4 w-4" />
                    Bulk Import
                  </Button>
                  <Button variant="outline" onClick={() => setShowScheduleTemplateModal(true)}>
                    <FileText className="mr-2 h-4 w-4" />
                    Schedule Template
                  </Button>
                  <Button variant="outline" onClick={() => toast.success("Refreshing schedules...")}>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Refresh
                  </Button>
                </div>

                {/* Schedule Overview */}
                <div className="grid gap-4 md:grid-cols-3">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">This Week</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Total Slots</span>
                          <span className="font-medium">240</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Booked</span>
                          <span className="font-medium">189</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Availability</span>
                          <span className="font-medium text-green-600">51 slots</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Peak Hours</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Morning</span>
                          <span className="font-medium">89%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Afternoon</span>
                          <span className="font-medium">76%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Evening</span>
                          <span className="font-medium">45%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Schedule Conflicts</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Pending</span>
                          <span className="font-medium text-yellow-600">3</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Resolved</span>
                          <span className="font-medium text-green-600">12</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Auto-resolved</span>
                          <span className="font-medium">8</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Provider Schedule Grid */}
                <div className="space-y-4">
                  <h3 className="font-medium">Weekly Schedule Overview</h3>
                  <div className="grid gap-4">
                    {[
                      { provider: 'Dr. Adebayo Okafor', specialty: 'Cardiologist', mon: '9-17', tue: '9-17', wed: '9-17', thu: '9-17', fri: '9-13', sat: 'Off', sun: 'Off' },
                      { provider: 'Dr. Kemi Bakare', specialty: 'Pediatrician', mon: '8-16', tue: '8-16', wed: '8-16', thu: '8-16', fri: '8-16', sat: '10-14', sun: 'Off' },
                      { provider: 'Nurse Funmi Adeyemi', specialty: 'General Nursing', mon: '7-19', tue: '7-19', wed: 'Off', thu: '7-19', fri: '7-19', sat: '7-19', sun: '7-19' }
                    ].map((schedule, index) => (
                      <Card key={index}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                                <UserCheck className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <p className="font-medium">{schedule.provider}</p>
                                <p className="text-sm text-muted-foreground">{schedule.specialty}</p>
                              </div>
                            </div>
                            <div className="grid grid-cols-7 gap-2 text-center text-xs">
                              <div className="p-2 bg-muted rounded">
                                <p className="font-medium">Mon</p>
                                <p className={schedule.mon === 'Off' ? 'text-red-500' : 'text-green-600'}>{schedule.mon}</p>
                              </div>
                              <div className="p-2 bg-muted rounded">
                                <p className="font-medium">Tue</p>
                                <p className={schedule.tue === 'Off' ? 'text-red-500' : 'text-green-600'}>{schedule.tue}</p>
                              </div>
                              <div className="p-2 bg-muted rounded">
                                <p className="font-medium">Wed</p>
                                <p className={schedule.wed === 'Off' ? 'text-red-500' : 'text-green-600'}>{schedule.wed}</p>
                              </div>
                              <div className="p-2 bg-muted rounded">
                                <p className="font-medium">Thu</p>
                                <p className={schedule.thu === 'Off' ? 'text-red-500' : 'text-green-600'}>{schedule.thu}</p>
                              </div>
                              <div className="p-2 bg-muted rounded">
                                <p className="font-medium">Fri</p>
                                <p className={schedule.fri === 'Off' ? 'text-red-500' : 'text-green-600'}>{schedule.fri}</p>
                              </div>
                              <div className="p-2 bg-muted rounded">
                                <p className="font-medium">Sat</p>
                                <p className={schedule.sat === 'Off' ? 'text-red-500' : 'text-green-600'}>{schedule.sat}</p>
                              </div>
                              <div className="p-2 bg-muted rounded">
                                <p className="font-medium">Sun</p>
                                <p className={schedule.sun === 'Off' ? 'text-red-500' : 'text-green-600'}>{schedule.sun}</p>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => toast.success(`Editing ${schedule.provider}'s schedule`)}>
                              <Edit className="mr-1 h-3 w-3" />
                              Edit
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Schedule Conflicts */}
                <Card className="border-yellow-200 bg-yellow-50 dark:bg-yellow-950/20">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-yellow-600" />
                      Schedule Conflicts Requiring Attention
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { provider: 'Dr. Kemi Bakare', issue: 'Double booking on Thursday 14:00-15:00', priority: 'High' },
                        { provider: 'Nurse Funmi Adeyemi', issue: 'Requested time off overlaps with scheduled shift', priority: 'Medium' },
                        { provider: 'Dr. Adebayo Okafor', issue: 'Requested schedule change for Friday afternoon', priority: 'Low' }
                      ].map((conflict, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-background border rounded">
                          <div>
                            <p className="font-medium text-sm">{conflict.provider}</p>
                            <p className="text-sm text-muted-foreground">{conflict.issue}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={conflict.priority === 'High' ? 'destructive' : conflict.priority === 'Medium' ? 'default' : 'secondary'}>
                              {conflict.priority}
                            </Badge>
                            <Button size="sm" variant="outline" onClick={() => toast.success(`Resolving conflict for ${conflict.provider}`)}>
                              Resolve
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
            </div>
          )}

          {activeTab === "reports" && (
            <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Provider Performance Reports</CardTitle>
              <CardDescription>Analytics and insights for provider management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Report Categories */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Provider Performance
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Consultation metrics, ratings, and productivity analysis
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => setShowGenerateReportModal(true)}>
                        <FileText className="mr-2 h-4 w-4" />
                        Generate Report
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Scheduling Analytics
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Appointment patterns, no-shows, and availability analysis
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => setShowViewAnalyticsModal(true)}>
                        <BarChart3 className="mr-2 h-4 w-4" />
                        View Analytics
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <TrendingUp className="h-4 w-4" />
                        Revenue Analysis
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Consultation fees, payment trends, and financial insights
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => setShowExportDataModal(true)}>
                        <Download className="mr-2 h-4 w-4" />
                        Export Data
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Refresh Data
                  </Button>
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export All Reports
                  </Button>
                  <Button variant="outline">
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Report
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="space-y-6">
              <div className="grid gap-6">
            {/* Provider Management Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Provider Management Settings</CardTitle>
                <CardDescription>Configure provider onboarding and management policies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Auto-approval for Licensed Providers</label>
                    <Select defaultValue="manual">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="manual">Manual Review Required</SelectItem>
                        <SelectItem value="auto">Auto-approve if credentials valid</SelectItem>
                        <SelectItem value="verified">Auto-approve verified institutions only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Required Documents</label>
                    <Select defaultValue="standard">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="minimal">License & ID only</SelectItem>
                        <SelectItem value="standard">Standard package</SelectItem>
                        <SelectItem value="comprehensive">Full documentation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Consultation Rate Guidelines</label>
                    <Input placeholder="Enter minimum rate guidelines" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Maximum Consultation Duration</label>
                    <Select defaultValue="60">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="45">45 minutes</SelectItem>
                        <SelectItem value="60">60 minutes</SelectItem>
                        <SelectItem value="90">90 minutes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Notification & Communication</CardTitle>
                <CardDescription>Configure how providers receive updates and notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">New Appointment Notifications</p>
                      <p className="text-sm text-muted-foreground">Notify providers of new bookings</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Rating & Review Alerts</p>
                      <p className="text-sm text-muted-foreground">Alert providers of patient feedback</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Schedule Reminder</p>
                      <p className="text-sm text-muted-foreground">Remind providers of upcoming consultations</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Monitoring */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Monitoring</CardTitle>
                <CardDescription>Set thresholds and criteria for provider performance tracking</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Minimum Rating Threshold</label>
                    <Select defaultValue="4.0">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3.5">3.5 stars</SelectItem>
                        <SelectItem value="4.0">4.0 stars</SelectItem>
                        <SelectItem value="4.5">4.5 stars</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Maximum No-show Rate</label>
                    <Select defaultValue="15">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">10%</SelectItem>
                        <SelectItem value="15">15%</SelectItem>
                        <SelectItem value="20">20%</SelectItem>
                      </SelectContent>
                    </Select>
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
          )}

          {/* Modals */}
      <AddStaffModal 
        open={showAddStaffModal} 
        onOpenChange={setShowAddStaffModal}
        portalType="provider"
        onStaffAdded={(staff) => {
          // Handle staff added
          console.log('New staff added:', staff);
        }}
      />
      
      <StaffActionModal 
        open={showStaffActionModal} 
        onOpenChange={setShowStaffActionModal}
        staff={selectedStaff}
        onStaffUpdated={(staff) => {
          // Handle staff updated
          console.log('Staff updated:', staff);
        }}
        onStaffDeleted={(staffId) => {
          // Handle staff deleted
          console.log('Staff deleted:', staffId);
        }}
      />

      {/* Consultation Type Modals */}
      {consultationTypeAction === 'add' && (
        <AddConsultationTypeModal
          open={showConsultationTypeModal}
          onOpenChange={setShowConsultationTypeModal}
          onTypeAdded={(type) => {
            console.log('New consultation type added:', type);
            setConsultationTypeAction(null);
          }}
        />
      )}

      {consultationTypeAction === 'edit' && (
        <EditConsultationTypeModal
          open={showConsultationTypeModal}
          onOpenChange={setShowConsultationTypeModal}
          consultationType={selectedConsultationType}
          onTypeUpdated={(type) => {
            console.log('Consultation type updated:', type);
            setConsultationTypeAction(null);
          }}
        />
      )}

      {consultationTypeAction === 'settings' && (
        <ConsultationTypeSettingsModal
          open={showConsultationTypeModal}
          onOpenChange={setShowConsultationTypeModal}
          consultationType={selectedConsultationType}
          onSettingsUpdated={(type) => {
            console.log('Consultation type settings updated:', type);
            setConsultationTypeAction(null);
          }}
        />
      )}

      {/* Schedule Modals */}
      <SetupScheduleModal
        open={showSetupScheduleModal}
        onOpenChange={setShowSetupScheduleModal}
        onScheduleSetup={(schedule) => {
          console.log('Schedule setup completed:', schedule);
        }}
      />

      <BulkImportModal
        open={showBulkImportModal}
        onOpenChange={setShowBulkImportModal}
        onImportComplete={(data) => {
          console.log('Bulk import completed:', data);
        }}
      />

      <ScheduleTemplateModal
        open={showScheduleTemplateModal}
        onOpenChange={setShowScheduleTemplateModal}
        onTemplateCreated={(template) => {
          console.log('Schedule template created:', template);
        }}
      />

      {/* Report Modals */}
      <GenerateReportModal
        open={showGenerateReportModal}
        onOpenChange={setShowGenerateReportModal}
        onReportGenerated={(report) => {
          console.log('Report generated:', report);
        }}
      />

      <ViewAnalyticsModal
        open={showViewAnalyticsModal}
        onOpenChange={setShowViewAnalyticsModal}
      />

      <ExportDataModal
        open={showExportDataModal}
        onOpenChange={setShowExportDataModal}
        onExportComplete={(exportInfo) => {
          console.log('Data export completed:', exportInfo);
        }}
      />
        </div>
      </div>
    </div>
  );
}