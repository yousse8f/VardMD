import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { AdminSidebar } from "../AdminSidebar";
import { 
  FlaskConical, 
  Scan, 
  Users, 
  UserPlus, 
  Clock, 
  Activity, 
  Search, 
  Filter,
  Settings,
  FileText,
  CheckCircle,
  AlertCircle,
  BarChart3,
  TrendingUp,
  Package,
  Timer,
  Plus,
  MoreHorizontal,
  Download,
  RefreshCw,
  Edit,
  Eye,
  Trash2,
  Calendar,
  LayoutDashboard,
  TestTube
} from "lucide-react";
import { AddStaffModal } from "../admin/modals/AddStaffModal";
import { StaffActionModal } from "../admin/modals/StaffActionModal";
import { 
  AddTestModal,
  ScheduleBatchProcessingModal,
  AssignToStaffModal,
  TestActionModal,
  OrderActionModal,
  LabReportModal
} from "./modals/LabAdminModals";
import { toast } from "sonner@2.0.3";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

// Mock data for lab management
const orderTrendsData = [
  { day: 'Mon', lab: 45, imaging: 12 },
  { day: 'Tue', lab: 52, imaging: 15 },
  { day: 'Wed', lab: 38, imaging: 18 },
  { day: 'Thu', lab: 61, imaging: 22 },
  { day: 'Fri', lab: 48, imaging: 14 },
  { day: 'Sat', lab: 28, imaging: 8 },
  { day: 'Sun', lab: 15, imaging: 5 }
];

const turnaroundData = [
  { test: 'Blood Work', current: 2.5, target: 4, unit: 'hours' },
  { test: 'X-Ray', current: 1.2, target: 2, unit: 'hours' },
  { test: 'CT Scan', current: 3.8, target: 6, unit: 'hours' },
  { test: 'MRI', current: 24, target: 48, unit: 'hours' },
  { test: 'Ultrasound', current: 1.5, target: 2, unit: 'hours' }
];

const labStaff = [
  {
    id: '1',
    name: 'Biodun Adeyemi',
    role: 'Medical Lab Technologist',
    license: 'MLT-12345-NG',
    status: 'active',
    shift: 'Morning',
    specialization: 'Hematology',
    ordersProcessed: 156
  },
  {
    id: '2',
    name: 'Dr. Kemi Bakare',
    role: 'Radiologist',
    license: 'MD-67890-NG',
    status: 'active',
    shift: 'Day',
    specialization: 'Diagnostic Imaging',
    ordersProcessed: 89
  },
  {
    id: '3',
    name: 'Tunde Okafor',
    role: 'Lab Technician',
    license: 'LT-11223-NG',
    status: 'pending',
    shift: 'Evening',
    specialization: 'Chemistry',
    ordersProcessed: 0
  }
];

const testCatalog = [
  {
    id: '1',
    name: 'Complete Blood Count (CBC)',
    category: 'Hematology',
    cost: '₦3,500',
    tat: '4 hours',
    volume: 245,
    status: 'active'
  },
  {
    id: '2',
    name: 'Chest X-Ray',
    category: 'Imaging',
    cost: '₦8,000',
    tat: '2 hours',
    volume: 89,
    status: 'active'
  },
  {
    id: '3',
    name: 'Lipid Profile',
    category: 'Chemistry', 
    cost: '₦4,200',
    tat: '6 hours',
    volume: 178,
    status: 'active'
  },
  {
    id: '4',
    name: 'Abdominal Ultrasound',
    category: 'Imaging',
    cost: '₦12,000',
    tat: '2 hours',
    volume: 67,
    status: 'active'
  }
];

export function LabAdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddStaffModal, setShowAddStaffModal] = useState(false);
  const [showStaffActionModal, setShowStaffActionModal] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showAddTestModal, setShowAddTestModal] = useState(false);
  
  // Order management modal states
  const [showScheduleBatchModal, setShowScheduleBatchModal] = useState(false);
  const [showAssignToStaffModal, setShowAssignToStaffModal] = useState(false);
  const [selectedOrders, setSelectedOrders] = useState<any[]>([]);
  
  // Action modal states
  const [showTestActionModal, setShowTestActionModal] = useState(false);
  const [showOrderActionModal, setShowOrderActionModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedTest, setSelectedTest] = useState<any>(null);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [actionType, setActionType] = useState<string>('');
  const [reportType, setReportType] = useState<string>('');

  const handleStaffAction = (staff: any) => {
    setSelectedStaff(staff);
    setShowStaffActionModal(true);
  };

  const handleAddStaff = () => {
    setShowAddStaffModal(true);
  };

  const handleAddTest = () => {
    setShowAddTestModal(true);
  };

  const handleTestAction = (test: any, action: string) => {
    setSelectedTest(test);
    setActionType(action);
    setShowTestActionModal(true);
  };

  const handleOrderAction = (order: any, action: string) => {
    setSelectedOrder(order);
    setActionType(action);
    setShowOrderActionModal(true);
  };

  const handleScheduleBatch = () => {
    setShowScheduleBatchModal(true);
  };

  const handleAssignToStaff = () => {
    // For demo, select some orders
    const demoOrders = [
      { id: 'ORD-001', test: 'Complete Blood Count' },
      { id: 'ORD-002', test: 'Chest X-Ray' },
      { id: 'ORD-003', test: 'Lipid Profile' }
    ];
    setSelectedOrders(demoOrders);
    setShowAssignToStaffModal(true);
  };

  const handleReportAction = (type: string) => {
    setReportType(type);
    setShowReportModal(true);
  };

  const navItems = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" />, badge: undefined },
    { id: "staff", label: "Staff Management", icon: <Users className="h-4 w-4" />, badge: 1 },
    { id: "tests", label: "Test Catalog", icon: <TestTube className="h-4 w-4" />, badge: undefined },
    { id: "orders", label: "Order Management", icon: <Package className="h-4 w-4" />, badge: 12 },
    { id: "reports", label: "Reports & Analytics", icon: <BarChart3 className="h-4 w-4" />, badge: undefined },
    { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" />, badge: undefined },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <AdminSidebar
        portalName="Lab & Imaging"
        navItems={navItems}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="tracking-tight">Lab & Imaging Admin Dashboard</h2>
              <p className="text-muted-foreground">Manage lab staff, test catalog, and processing workflows</p>
            </div>
        <div className="flex items-center space-x-2">
          <Button onClick={handleAddStaff}>
            <UserPlus className="mr-2 h-4 w-4" />
            Add Staff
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
                <CardTitle className="text-sm font-medium">Total Orders Today</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">127</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <FlaskConical className="h-3 w-3 mr-1 text-blue-500" />
                  89 Lab • 38 Imaging
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Turnaround Time</CardTitle>
                <Timer className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3.2h</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1 rotate-180" />
                  -0.5h from target
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">23</div>
                <div className="flex items-center text-xs text-yellow-600">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  5 urgent orders
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Results Released</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">104</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +8% from yesterday
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Order Trends This Week</CardTitle>
                <CardDescription>Lab and imaging order volumes</CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={orderTrendsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="lab" stroke="#1F4880" strokeWidth={2} name="Lab Orders" />
                    <Line type="monotone" dataKey="imaging" stroke="#8FAF04" strokeWidth={2} name="Imaging Orders" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Turnaround Performance</CardTitle>
                <CardDescription>Current vs target processing times</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={turnaroundData} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="test" type="category" width={80} />
                    <Tooltip formatter={(value) => [`${value}h`, 'Time']} />
                    <Bar dataKey="current" fill="#1F4880" name="Current" />
                    <Bar dataKey="target" fill="#8FAF04" name="Target" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Staff Assignment */}
          <Card>
            <CardHeader>
              <CardTitle>Current Staff Assignments</CardTitle>
              <CardDescription>Active lab staff and their current workload</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {labStaff.filter(staff => staff.status === 'active').map((staff) => (
                  <div key={staff.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        {staff.role.includes('Radiologist') ? (
                          <Scan className="h-6 w-6 text-primary" />
                        ) : (
                          <FlaskConical className="h-6 w-6 text-primary" />
                        )}
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium">{staff.name}</p>
                        <p className="text-sm text-muted-foreground">{staff.role}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{staff.specialization}</span>
                          <span>•</span>
                          <span>{staff.shift} Shift</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{staff.ordersProcessed} orders</p>
                      <p className="text-xs text-muted-foreground">This month</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
            </div>
          )}

          {activeTab === "tests" && (
            <div className="space-y-6">
          {/* Search and Filter */}
          <div className="flex items-center space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="hematology">Hematology</SelectItem>
                <SelectItem value="chemistry">Chemistry</SelectItem>
                <SelectItem value="imaging">Imaging</SelectItem>
                <SelectItem value="microbiology">Microbiology</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleAddTest}>
              <Plus className="mr-2 h-4 w-4" />
              Add Test
            </Button>
          </div>

          {/* Test Catalog */}
          <Card>
            <CardHeader>
              <CardTitle>Test Catalog Management</CardTitle>
              <CardDescription>Manage available tests and imaging studies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {testCatalog.map((test) => (
                  <div key={test.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        {test.category === 'Imaging' ? (
                          <Scan className="h-6 w-6 text-primary" />
                        ) : (
                          <FlaskConical className="h-6 w-6 text-primary" />
                        )}
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium">{test.name}</p>
                        <p className="text-sm text-muted-foreground">{test.category}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>Cost: {test.cost}</span>
                          <span>TAT: {test.tat}</span>
                          <span>Volume: {test.volume}/month</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="default">
                        {test.status}
                      </Badge>
                      <Button variant="ghost" size="sm" onClick={() => handleTestAction(test, 'settings')}>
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

          {activeTab === "staff" && (
            <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Lab Staff Management</CardTitle>
              <CardDescription>Manage lab technologists, technicians, and radiologists</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {labStaff.map((staff) => (
                  <div key={staff.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        {staff.role.includes('Radiologist') ? (
                          <Scan className="h-6 w-6 text-primary" />
                        ) : (
                          <FlaskConical className="h-6 w-6 text-primary" />
                        )}
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium">{staff.name}</p>
                        <p className="text-sm text-muted-foreground">{staff.role}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{staff.license}</span>
                          <span>•</span>
                          <span>{staff.specialization}</span>
                          <span>•</span>
                          <span>{staff.shift} Shift</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">{staff.ordersProcessed} orders</p>
                        <p className="text-xs text-muted-foreground">This month</p>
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
          )}

          {activeTab === "orders" && (
            <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Orders Queue Management</CardTitle>
              <CardDescription>Assign staff to orders and monitor processing</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Order Queue Summary */}
                <div className="grid gap-4 md:grid-cols-3">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Pending Orders</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">23</div>
                      <p className="text-sm text-muted-foreground">5 urgent, 18 routine</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">In Progress</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">12</div>
                      <p className="text-sm text-muted-foreground">Currently being processed</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Ready for Release</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">8</div>
                      <p className="text-sm text-muted-foreground">Awaiting approval</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Order Management Actions */}
                <div className="flex flex-wrap gap-2">
                  <Button>
                    <Activity className="mr-2 h-4 w-4" />
                    Process Next Order
                  </Button>
                  <Button variant="outline" onClick={handleScheduleBatch}>
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Batch Processing
                  </Button>
                  <Button variant="outline" onClick={handleAssignToStaff}>
                    <Package className="mr-2 h-4 w-4" />
                    Assign to Staff
                  </Button>
                </div>

                {/* Recent Orders Table */}
                <Card>
                  <CardHeader>
                    <CardTitle>Order Processing Queue</CardTitle>
                    <CardDescription>Assign orders to staff and monitor processing status</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { id: 'ORD-001', patient: 'Mr. Tunde Okafor', test: 'Complete Blood Count', priority: 'Urgent', orderTime: '08:30', estimatedTAT: '4 hours', assignedTo: 'Biodun Adeyemi', status: 'In Progress' },
                        { id: 'ORD-002', patient: 'Mrs. Kemi Bakare', test: 'Chest X-Ray', priority: 'Routine', orderTime: '09:15', estimatedTAT: '2 hours', assignedTo: 'Dr. Kemi Bakare', status: 'Pending' },
                        { id: 'ORD-003', patient: 'Baby Amina Kano', test: 'Lipid Profile', priority: 'Routine', orderTime: '10:00', estimatedTAT: '6 hours', assignedTo: 'Unassigned', status: 'Pending' },
                        { id: 'ORD-004', patient: 'Mr. Joseph Adamu', test: 'Abdominal Ultrasound', priority: 'Urgent', orderTime: '10:30', estimatedTAT: '2 hours', assignedTo: 'Dr. Kemi Bakare', status: 'Ready for Release' },
                        { id: 'ORD-005', patient: 'Mrs. Funmi Adeyemi', test: 'Thyroid Function', priority: 'Routine', orderTime: '11:00', estimatedTAT: '4 hours', assignedTo: 'Biodun Adeyemi', status: 'Sample Collection' }
                      ].map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                              {order.test.includes('X-Ray') || order.test.includes('Ultrasound') ? (
                                <Scan className="h-6 w-6 text-primary" />
                              ) : (
                                <FlaskConical className="h-6 w-6 text-primary" />
                              )}
                            </div>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <p className="font-medium">{order.id}</p>
                                <Badge variant={order.priority === 'Urgent' ? 'destructive' : 'secondary'}>
                                  {order.priority}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{order.patient} • {order.test}</p>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <span>Ordered: {order.orderTime}</span>
                                <span>•</span>
                                <span>TAT: {order.estimatedTAT}</span>
                                <span>•</span>
                                <span>Assigned: {order.assignedTo}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="text-right">
                              <Badge variant={
                                order.status === 'In Progress' ? 'default' : 
                                order.status === 'Ready for Release' ? 'outline' : 
                                order.status === 'Pending' ? 'secondary' : 'default'
                              }>
                                {order.status}
                              </Badge>
                              <p className="text-xs text-muted-foreground mt-1">
                                {order.status === 'Pending' && order.assignedTo === 'Unassigned' ? 'Awaiting assignment' : 
                                 order.status === 'Ready for Release' ? 'Awaiting approval' : 'Processing'}
                              </p>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => handleOrderAction(order, 'view')}>
                              <MoreHorizontal className="h-4 w-4" />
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
              <CardTitle>Lab Performance Reports</CardTitle>
              <CardDescription>Analytics and insights for lab operations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Report Categories */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Timer className="h-4 w-4" />
                        Turnaround Times
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Processing times and efficiency metrics
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => handleReportAction('turnaround')}>
                        <FileText className="mr-2 h-4 w-4" />
                        Generate Report
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Package className="h-4 w-4" />
                        Order Volume
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Test volumes, trends, and capacity analysis
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => handleReportAction('volume')}>
                        <BarChart3 className="mr-2 h-4 w-4" />
                        View Analytics
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" />
                        Quality Metrics
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Error rates, repeat tests, and quality control
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => handleReportAction('quality')}>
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
            {/* Lab Operations Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Lab Operations Settings</CardTitle>
                <CardDescription>Configure test processing and quality control parameters</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Standard Turnaround Time</label>
                    <Select defaultValue="24">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="4">4 hours (Urgent)</SelectItem>
                        <SelectItem value="12">12 hours (Same day)</SelectItem>
                        <SelectItem value="24">24 hours (Standard)</SelectItem>
                        <SelectItem value="48">48 hours (Routine)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Quality Control Frequency</label>
                    <Select defaultValue="daily">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="shift">Every Shift</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Critical Value Alert Threshold</label>
                    <Input placeholder="Configure critical ranges" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Auto-validation Rules</label>
                    <Select defaultValue="manual">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="manual">Manual validation only</SelectItem>
                        <SelectItem value="normal">Auto-validate normal results</SelectItem>
                        <SelectItem value="all">Auto-validate all within range</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Equipment & Instruments */}
            <Card>
              <CardHeader>
                <CardTitle>Equipment Management</CardTitle>
                <CardDescription>Configure instrument settings and maintenance schedules</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Automated Maintenance Alerts</p>
                      <p className="text-sm text-muted-foreground">Send alerts for scheduled maintenance</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Calibration Reminders</p>
                      <p className="text-sm text-muted-foreground">Notify staff of calibration schedules</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Equipment Status Monitoring</p>
                      <p className="text-sm text-muted-foreground">Real-time equipment health tracking</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reporting & Analytics */}
            <Card>
              <CardHeader>
                <CardTitle>Reporting Configuration</CardTitle>
                <CardDescription>Set up automated reports and performance metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Daily Report Generation</label>
                    <Select defaultValue="auto">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="manual">Manual only</SelectItem>
                        <SelectItem value="auto">Auto-generate daily</SelectItem>
                        <SelectItem value="schedule">Custom schedule</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Performance Metrics</label>
                    <Select defaultValue="standard">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="basic">Basic metrics</SelectItem>
                        <SelectItem value="standard">Standard package</SelectItem>
                        <SelectItem value="comprehensive">Comprehensive analytics</SelectItem>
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
        portalType="lab"
        onStaffAdded={(staff) => {
          console.log('New lab staff added:', staff);
        }}
      />
      
          <StaffActionModal 
        open={showStaffActionModal} 
        onOpenChange={setShowStaffActionModal}
        staff={selectedStaff}
        onStaffUpdated={(staff) => {
          console.log('Lab staff updated:', staff);
        }}
        onStaffDeleted={(staffId) => {
          console.log('Lab staff deleted:', staffId);
        }}
      />

          {/* Lab Admin Modals */}
          <AddTestModal
        open={showAddTestModal}
        onOpenChange={setShowAddTestModal}
        onTestAdded={(test) => {
          console.log('New test added:', test);
        }}
      />

          <ScheduleBatchProcessingModal
        open={showScheduleBatchModal}
        onOpenChange={setShowScheduleBatchModal}
        onBatchScheduled={(batch) => {
          console.log('Batch scheduled:', batch);
        }}
      />

          <AssignToStaffModal
        open={showAssignToStaffModal}
        onOpenChange={setShowAssignToStaffModal}
        selectedOrders={selectedOrders}
        onOrdersAssigned={(assignments) => {
          console.log('Orders assigned:', assignments);
        }}
      />

          <TestActionModal
        open={showTestActionModal}
        onOpenChange={setShowTestActionModal}
        test={selectedTest}
        action={actionType as any}
        onTestUpdated={(test) => {
          console.log('Test updated:', test);
        }}
      />

          <OrderActionModal
        open={showOrderActionModal}
        onOpenChange={setShowOrderActionModal}
        order={selectedOrder}
        action={actionType as any}
        onOrderUpdated={(order) => {
          console.log('Order updated:', order);
        }}
      />

          <LabReportModal
        open={showReportModal}
        onOpenChange={setShowReportModal}
        reportType={reportType}
        onReportGenerated={(report) => {
          console.log('Report generated:', report);
        }}
      />
        </div>
      </div>
    </div>
  );
}