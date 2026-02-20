import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { AdminSidebar } from "../AdminSidebar";
import { 
  Pill, 
  Users, 
  UserPlus, 
  Package, 
  AlertTriangle, 
  Search, 
  Filter,
  Settings,
  FileText,
  CheckCircle,
  Clock,
  BarChart3,
  TrendingUp,
  ShoppingCart,
  Truck,
  Activity,
  Plus,
  MoreHorizontal,
  Download,
  RefreshCw,
  Calendar,
  DollarSign,
  Edit,
  LayoutDashboard
} from "lucide-react";
import { AddStaffModal } from "../admin/modals/AddStaffModal";
import { StaffActionModal } from "../admin/modals/StaffActionModal";
import { 
  AddDrugModal, 
  ReorderModal, 
  AddSupplierModal, 
  SupplierActionModal, 
  ReportsModal 
} from "./modals/PharmacyAdminModals";
import { toast } from "sonner@2.0.3";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

// Mock data for pharmacy management
const dispensingTrendsData = [
  { day: 'Mon', prescriptions: 78, walkIn: 23 },
  { day: 'Tue', prescriptions: 85, walkIn: 31 },
  { day: 'Wed', prescriptions: 72, walkIn: 28 },
  { day: 'Thu', prescriptions: 91, walkIn: 35 },
  { day: 'Fri', prescriptions: 88, walkIn: 42 },
  { day: 'Sat', walkIn: 68, prescriptions: 45 },
  { day: 'Sun', walkIn: 32, prescriptions: 12 }
];

const inventoryCategories = [
  { name: 'Antibiotics', value: 25, color: '#1F4880', stock: 450 },
  { name: 'Pain Relief', value: 20, color: '#8FAF04', stock: 320 },
  { name: 'Cardiovascular', value: 18, color: '#dc2626', stock: 280 },
  { name: 'Diabetes', value: 15, color: '#f59e0b', stock: 180 },
  { name: 'Others', value: 22, color: '#6b7280', stock: 370 }
];

const pharmacyStaff = [
  {
    id: '1',
    name: 'Pharm. Tunde Ogundimu',
    role: 'Chief Pharmacist',
    license: 'RPh-12345-NG',
    status: 'active',
    shift: 'Day',
    specialization: 'Clinical Pharmacy',
    rxDispensed: 234
  },
  {
    id: '2',
    name: 'Pharm. Bisi Adebayo',
    role: 'Clinical Pharmacist',
    license: 'RPh-67890-NG',
    status: 'active',
    shift: 'Evening',
    specialization: 'Medication Therapy Management',
    rxDispensed: 189
  },
  {
    id: '3',
    name: 'Mary Ogundipe',
    role: 'Pharmacy Technician',
    license: 'PhT-11223-NG',
    status: 'pending',
    shift: 'Night',
    specialization: 'Inventory Management',
    rxDispensed: 0
  }
];

const suppliers = [
  {
    id: '1',
    name: 'Lagos Pharmaceuticals Ltd',
    contact: 'Mr. Emeka Okafor',
    phone: '+234 803 123 4567',
    email: 'supply@lagospharm.ng',
    products: 145,
    lastDelivery: '2024-08-18',
    status: 'active'
  },
  {
    id: '2',
    name: 'Nigerian Drug Company',
    contact: 'Dr. Amina Kano',
    phone: '+234 901 234 5678',
    email: 'orders@nigeriandrugco.com',
    products: 89,
    lastDelivery: '2024-08-15',
    status: 'active'
  },
  {
    id: '3',
    name: 'PharmaDistribute Nigeria',
    contact: 'Mrs. Funmi Adeyemi',
    phone: '+234 902 345 6789',
    email: 'supply@pharmadist.ng',
    products: 203,
    lastDelivery: '2024-08-20',
    status: 'active'
  }
];

const stockAlerts = [
  { drug: 'Paracetamol 500mg', currentStock: 45, minLevel: 100, expiry: '2025-01-15', supplier: 'Lagos Pharmaceuticals' },
  { drug: 'Amoxicillin 250mg', currentStock: 23, minLevel: 50, expiry: '2024-12-20', supplier: 'Nigerian Drug Company' },
  { drug: 'Lisinopril 10mg', currentStock: 12, minLevel: 30, expiry: '2025-03-10', supplier: 'PharmaDistribute' }
];

export function PharmacyAdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddStaffModal, setShowAddStaffModal] = useState(false);
  const [showStaffActionModal, setShowStaffActionModal] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showAddDrugModal, setShowAddDrugModal] = useState(false);
  const [showEditDrugModal, setShowEditDrugModal] = useState(false);
  const [showReorderModal, setShowReorderModal] = useState(false);
  const [showSupplierModal, setShowSupplierModal] = useState(false);
  const [showSupplierActionModal, setShowSupplierActionModal] = useState(false);
  const [showReportsModal, setShowReportsModal] = useState(false);
  const [selectedDrug, setSelectedDrug] = useState<any>(null);
  const [selectedSupplier, setSelectedSupplier] = useState<any>(null);
  const [selectedReportType, setSelectedReportType] = useState("");

  const handleStaffAction = (staff: any) => {
    setSelectedStaff(staff);
    setShowStaffActionModal(true);
  };

  const handleAddStaff = () => {
    setShowAddStaffModal(true);
  };

  const handleAddDrug = () => {
    setShowAddDrugModal(true);
  };

  const handleEditDrug = (drug: any) => {
    setSelectedDrug(drug);
    setShowEditDrugModal(true);
  };

  const handleReorderDrug = (drug: any) => {
    setSelectedDrug(drug);
    setShowReorderModal(true);
  };

  const handleAddSupplier = () => {
    setShowSupplierModal(true);
  };

  const handleSupplierAction = (supplier: any) => {
    setSelectedSupplier(supplier);
    setShowSupplierActionModal(true);
  };

  const handleOpenReport = (reportType: string) => {
    setSelectedReportType(reportType);
    setShowReportsModal(true);
  };

  const handleDrugAdded = (drug: any) => {
    console.log('Drug added:', drug);
    toast.success(`${drug.name} has been added to inventory`);
  };

  const handleSupplierAdded = (supplier: any) => {
    console.log('Supplier added:', supplier);
    toast.success(`${supplier.name} has been added as a supplier`);
  };

  const handleReorderPlaced = (order: any) => {
    console.log('Reorder placed:', order);
    toast.success(`Reorder placed for ${order.drugName}`);
  };

  const handleSupplierUpdated = (supplier: any) => {
    console.log('Supplier updated:', supplier);
    toast.success(`${supplier.name} has been updated`);
  };

  const handleSupplierDeleted = (supplierId: string) => {
    console.log('Supplier deleted:', supplierId);
    toast.success('Supplier has been removed');
  };

  const navItems = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" />, badge: undefined },
    { id: "inventory", label: "Inventory", icon: <Package className="h-4 w-4" />, badge: 8 },
    { id: "staff", label: "Staff Management", icon: <Users className="h-4 w-4" />, badge: undefined },
    { id: "suppliers", label: "Suppliers", icon: <Truck className="h-4 w-4" />, badge: undefined },
    { id: "reports", label: "Reports", icon: <BarChart3 className="h-4 w-4" />, badge: undefined },
    { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" />, badge: undefined },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <AdminSidebar
        portalName="Pharmacy Portal"
        navItems={navItems}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="tracking-tight">Pharmacy Admin Dashboard</h2>
              <p className="text-muted-foreground">Manage pharmacy staff, inventory, and suppliers</p>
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
                <CardTitle className="text-sm font-medium">Rx in Queue</CardTitle>
                <Pill className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">34</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Clock className="h-3 w-3 mr-1" />
                  12 urgent prescriptions
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Dispensed Today</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">156</div>
                <div className="flex items-center text-xs text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +8% from yesterday
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Stock Alerts</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8</div>
                <div className="flex items-center text-xs text-red-600">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  3 near expiry
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Errors Prevented</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                  Drug interactions caught
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Dispensing Trends This Week</CardTitle>
                <CardDescription>Prescriptions vs walk-in sales</CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={dispensingTrendsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="prescriptions" stroke="#1F4880" strokeWidth={2} name="Prescriptions" />
                    <Line type="monotone" dataKey="walkIn" stroke="#8FAF04" strokeWidth={2} name="Walk-in Sales" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Inventory by Category</CardTitle>
                <CardDescription>Current stock distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={inventoryCategories}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {inventoryCategories.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {inventoryCategories.map((category, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: category.color }}></div>
                        <span className="text-sm">{category.name}</span>
                      </div>
                      <span className="text-sm font-medium">{category.stock} units</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stock Alerts */}
          <Card>
            <CardHeader>
              <CardTitle>Critical Stock Alerts</CardTitle>
              <CardDescription>Items requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stockAlerts.map((alert, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-800 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <AlertTriangle className="h-8 w-8 text-red-500" />
                      <div className="space-y-1">
                        <p className="font-medium text-red-900 dark:text-red-100">{alert.drug}</p>
                        <p className="text-sm text-red-700 dark:text-red-300">
                          Current: {alert.currentStock} units (Min: {alert.minLevel})
                        </p>
                        <p className="text-xs text-red-600 dark:text-red-400">
                          Expires: {alert.expiry} • Supplier: {alert.supplier}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleReorderDrug({
                          id: `alert-${index}`,
                          name: alert.drug,
                          stock: alert.currentStock,
                          minLevel: alert.minLevel,
                          supplier: alert.supplier,
                          price: 200, // Default price for demo
                          costPrice: 140,
                          maxLevel: alert.minLevel * 3
                        })}
                      >
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Reorder
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
            </div>
          )}

          {activeTab === "inventory" && (
            <div className="space-y-6">
          {/* Search and Filter */}
          <div className="flex items-center space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search medications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="antibiotics">Antibiotics</SelectItem>
                <SelectItem value="pain-relief">Pain Relief</SelectItem>
                <SelectItem value="cardiovascular">Cardiovascular</SelectItem>
                <SelectItem value="diabetes">Diabetes</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleAddDrug}>
              <Package className="mr-2 h-4 w-4" />
              Add Drug
            </Button>
          </div>

          {/* Inventory Management */}
          <Card>
            <CardHeader>
              <CardTitle>Drug Inventory Management</CardTitle>
              <CardDescription>Manage your drug catalog with pricing and stock levels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Quick Actions */}
                <div className="flex flex-wrap gap-2">
                  <Button onClick={handleAddDrug}>
                    <Package className="mr-2 h-4 w-4" />
                    Add New Drug
                  </Button>
                  <Button variant="outline">
                    <FileText className="mr-2 h-4 w-4" />
                    Import CSV
                  </Button>
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export Inventory
                  </Button>
                  <Button variant="outline">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Stock Count
                  </Button>
                </div>

                {/* Inventory Grid */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {[
                    { id: '1', name: 'Paracetamol 500mg', brand: 'Emzor', stock: 245, minLevel: 100, price: 150, costPrice: 105, displayPrice: '₦150', expiryDate: '2025-06-15', category: 'Pain Relief', supplier: 'Lagos Pharmaceuticals', maxLevel: 300 },
                    { id: '2', name: 'Amoxicillin 250mg', brand: 'GSK', stock: 89, minLevel: 50, price: 280, costPrice: 196, displayPrice: '₦280', expiryDate: '2024-12-20', category: 'Antibiotics', supplier: 'Nigerian Drug Company', maxLevel: 150 },
                    { id: '3', name: 'Lisinopril 10mg', brand: 'Novartis', stock: 156, minLevel: 30, price: 420, costPrice: 294, displayPrice: '₦420', expiryDate: '2025-03-10', category: 'Cardiovascular', supplier: 'PharmaDistribute', maxLevel: 90 },
                    { id: '4', name: 'Metformin 500mg', brand: 'Teva', stock: 203, minLevel: 75, price: 180, costPrice: 126, displayPrice: '₦180', expiryDate: '2025-01-25', category: 'Diabetes', supplier: 'Lagos Pharmaceuticals', maxLevel: 225 },
                    { id: '5', name: 'Ibuprofen 400mg', brand: 'Pfizer', stock: 167, minLevel: 80, price: 220, costPrice: 154, displayPrice: '₦220', expiryDate: '2025-04-18', category: 'Pain Relief', supplier: 'Nigerian Drug Company', maxLevel: 240 },
                    { id: '6', name: 'Ciprofloxacin 500mg', brand: 'Bayer', stock: 34, minLevel: 40, price: 350, costPrice: 245, displayPrice: '₦350', expiryDate: '2024-11-30', category: 'Antibiotics', supplier: 'PharmaDistribute', maxLevel: 120 }
                  ].map((drug, index) => (
                    <Card key={index} className={`${drug.stock <= drug.minLevel ? 'border-red-200 bg-red-50 dark:bg-red-950/20' : ''}`}>
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-medium text-sm">{drug.name}</p>
                              <p className="text-xs text-muted-foreground">{drug.brand}</p>
                            </div>
                            <Badge variant={drug.stock <= drug.minLevel ? 'destructive' : 'default'} className="text-xs">
                              {drug.category}
                            </Badge>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Stock:</span>
                              <span className={drug.stock <= drug.minLevel ? 'text-red-600 font-medium' : 'font-medium'}>
                                {drug.stock} units
                              </span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Price:</span>
                              <span className="font-medium">{drug.displayPrice}/unit</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Expires:</span>
                              <span className="text-xs">{drug.expiryDate}</span>
                            </div>
                          </div>

                          {drug.stock <= drug.minLevel && (
                            <div className="flex items-center gap-1 text-xs text-red-600">
                              <AlertTriangle className="h-3 w-3" />
                              <span>Low stock alert</span>
                            </div>
                          )}

                          <div className="flex gap-1 pt-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="text-xs flex-1"
                              onClick={() => handleEditDrug(drug)}
                            >
                              <Edit className="mr-1 h-3 w-3" />
                              Edit
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="text-xs flex-1"
                              onClick={() => handleReorderDrug(drug)}
                            >
                              <ShoppingCart className="mr-1 h-3 w-3" />
                              Reorder
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Inventory Summary */}
                <Card className="bg-muted/50">
                  <CardContent className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold">1,247</p>
                        <p className="text-sm text-muted-foreground">Total Items</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-red-600">8</p>
                        <p className="text-sm text-muted-foreground">Low Stock</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-yellow-600">15</p>
                        <p className="text-sm text-muted-foreground">Expiring Soon</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-green-600">₦2.8M</p>
                        <p className="text-sm text-muted-foreground">Total Value</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
            </div>
          )}

          {activeTab === "staff" && (
            <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pharmacy Staff Management</CardTitle>
              <CardDescription>Manage pharmacists and pharmacy technicians</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pharmacyStaff.map((staff) => (
                  <div key={staff.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Pill className="h-6 w-6 text-primary" />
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
                        <p className="text-sm font-medium">{staff.rxDispensed} Rx</p>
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

          {activeTab === "suppliers" && (
            <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Supplier Management</CardTitle>
              <CardDescription>Manage drug suppliers and vendor relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button onClick={handleAddSupplier}>
                  <Truck className="mr-2 h-4 w-4" />
                  Add Supplier
                </Button>
                
                <div className="space-y-4">
                  {suppliers.map((supplier) => (
                    <div key={supplier.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <Truck className="h-6 w-6 text-primary" />
                        </div>
                        <div className="space-y-1">
                          <p className="font-medium">{supplier.name}</p>
                          <p className="text-sm text-muted-foreground">Contact: {supplier.contact}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{supplier.phone}</span>
                            <span>•</span>
                            <span>{supplier.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{supplier.products} products</span>
                            <span>•</span>
                            <span>Last delivery: {supplier.lastDelivery}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="default">
                          {supplier.status}
                        </Badge>
                        <Button variant="ghost" size="sm" onClick={() => handleSupplierAction(supplier)}>
                          <MoreHorizontal className="h-4 w-4" />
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

          {activeTab === "reports" && (
            <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pharmacy Performance Reports</CardTitle>
              <CardDescription>Analytics for dispensing, inventory, and financial performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Report Categories */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Pill className="h-4 w-4" />
                        Dispensing Analytics
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Prescription volumes, patterns, and dispensing metrics
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => handleOpenReport("dispensing")}>
                        <FileText className="mr-2 h-4 w-4" />
                        Generate Report
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Package className="h-4 w-4" />
                        Inventory Reports
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Stock levels, turnover rates, and expiry management
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => handleOpenReport("inventory")}>
                        <BarChart3 className="mr-2 h-4 w-4" />
                        View Analytics
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        Financial Performance
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Revenue analysis, cost of goods, and profit margins
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => handleOpenReport("financial")}>
                        <Download className="mr-2 h-4 w-4" />
                        View Report
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Truck className="h-4 w-4" />
                        Supplier Performance
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Delivery times, quality metrics, and cost analysis
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => handleOpenReport("supplier")}>
                        <TrendingUp className="mr-2 h-4 w-4" />
                        View Metrics
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Activity className="h-4 w-4" />
                        Clinical Safety
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Drug interactions, contraindications, and safety alerts
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => handleOpenReport("safety")}>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Safety Report
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Staff Performance
                      </CardTitle>
                      <CardDescription className="text-sm">
                        Productivity metrics, accuracy rates, and workload analysis
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button size="sm" className="w-full" onClick={() => handleOpenReport("staff")}>
                        <BarChart3 className="mr-2 h-4 w-4" />
                        Staff Analytics
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" onClick={() => toast.success("Refreshing all report data...")}>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Refresh Data
                  </Button>
                  <Button variant="outline" onClick={() => handleOpenReport("financial")}>
                    <Download className="mr-2 h-4 w-4" />
                    Export Summary
                  </Button>
                  <Button variant="outline" onClick={() => toast.success("Scheduled reports feature coming soon...")}>
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Reports
                  </Button>
                  <Button variant="outline" onClick={() => toast.success("Custom report builder coming soon...")}>
                    <FileText className="mr-2 h-4 w-4" />
                    Custom Report
                  </Button>
                </div>

                {/* Recent Reports Summary */}
                <Card className="bg-muted/50">
                  <CardHeader>
                    <CardTitle className="text-base">Recent Report Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                      <div>
                        <p className="text-lg font-bold">156</p>
                        <p className="text-sm text-muted-foreground">Rx Dispensed Today</p>
                      </div>
                      <div>
                        <p className="text-lg font-bold">₦89,450</p>
                        <p className="text-sm text-muted-foreground">Today's Revenue</p>
                      </div>
                      <div>
                        <p className="text-lg font-bold">8</p>
                        <p className="text-sm text-muted-foreground">Stock Alerts</p>
                      </div>
                      <div>
                        <p className="text-lg font-bold">94%</p>
                        <p className="text-sm text-muted-foreground">Accuracy Rate</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="space-y-6">
            {/* Pharmacy Operations Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Pharmacy Operations</CardTitle>
                <CardDescription>Configure operational parameters for pharmacy management</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Default Dispensing Window</label>
                    <Select defaultValue="30">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="45">45 minutes</SelectItem>
                        <SelectItem value="60">60 minutes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Prescription Validity Period</label>
                    <Select defaultValue="90">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30">30 days</SelectItem>
                        <SelectItem value="60">60 days</SelectItem>
                        <SelectItem value="90">90 days</SelectItem>
                        <SelectItem value="180">180 days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Minimum Stock Alert Level</label>
                    <Input placeholder="Enter percentage (e.g., 20)" defaultValue="20" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Maximum Refill Attempts</label>
                    <Select defaultValue="3">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 attempt</SelectItem>
                        <SelectItem value="2">2 attempts</SelectItem>
                        <SelectItem value="3">3 attempts</SelectItem>
                        <SelectItem value="5">5 attempts</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Inventory Management Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Inventory Management</CardTitle>
                <CardDescription>Configure stock monitoring and reorder settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Auto-reorder Threshold</label>
                    <Input placeholder="Enter percentage (e.g., 15)" defaultValue="15" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Expiry Alert Period</label>
                    <Select defaultValue="90">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30">30 days before</SelectItem>
                        <SelectItem value="60">60 days before</SelectItem>
                        <SelectItem value="90">90 days before</SelectItem>
                        <SelectItem value="180">180 days before</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Batch Tracking</label>
                    <Select defaultValue="enabled">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="enabled">Enabled for all drugs</SelectItem>
                        <SelectItem value="controlled">Controlled substances only</SelectItem>
                        <SelectItem value="disabled">Disabled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Stock Movement Logging</label>
                    <Select defaultValue="detailed">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="basic">Basic logging</SelectItem>
                        <SelectItem value="detailed">Detailed with reasons</SelectItem>
                        <SelectItem value="comprehensive">Full audit trail</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Clinical Safety Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Clinical Safety & Compliance</CardTitle>
                <CardDescription>Configure drug interaction alerts and safety protocols</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Drug Interaction Alerts</p>
                      <p className="text-sm text-muted-foreground">Alert on potential drug interactions</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Allergy Checking</p>
                      <p className="text-sm text-muted-foreground">Check patient allergies before dispensing</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Dosage Verification</p>
                      <p className="text-sm text-muted-foreground">Verify dosages against patient parameters</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Controlled Substance Tracking</p>
                      <p className="text-sm text-muted-foreground">Enhanced tracking for controlled drugs</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment & Billing Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Payment & Billing</CardTitle>
                <CardDescription>Configure payment processing and billing preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Default Payment Method</label>
                    <Select defaultValue="cash">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">Cash</SelectItem>
                        <SelectItem value="card">Card Payment</SelectItem>
                        <SelectItem value="transfer">Bank Transfer</SelectItem>
                        <SelectItem value="insurance">Insurance First</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Insurance Co-payment</label>
                    <Select defaultValue="patient">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="patient">Patient pays co-pay</SelectItem>
                        <SelectItem value="waive">Waive co-payment</SelectItem>
                        <SelectItem value="defer">Defer to later</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Receipt Format</label>
                    <Select defaultValue="detailed">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="basic">Basic receipt</SelectItem>
                        <SelectItem value="detailed">Detailed with drug info</SelectItem>
                        <SelectItem value="comprehensive">Full prescription details</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">VAT Rate (%)</label>
                    <Input placeholder="Enter VAT percentage" defaultValue="7.5" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Notifications & Alerts</CardTitle>
                <CardDescription>Configure staff notifications and system alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Low Stock Alerts</p>
                      <p className="text-sm text-muted-foreground">Notify when inventory reaches minimum levels</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Expiry Notifications</p>
                      <p className="text-sm text-muted-foreground">Alert before drug expiration dates</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">New Prescription Alerts</p>
                      <p className="text-sm text-muted-foreground">Notify staff of incoming prescriptions</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Daily Summary Reports</p>
                      <p className="text-sm text-muted-foreground">Send daily activity summaries to supervisors</p>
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
          )}
        </div>
      </div>

      {/* Modals */}
      <AddStaffModal 
        open={showAddStaffModal} 
        onOpenChange={setShowAddStaffModal}
        portalType="pharmacy"
        onStaffAdded={(staff) => {
          console.log('New pharmacy staff added:', staff);
          toast.success(`${staff.name} has been added to the pharmacy team`);
        }}
      />
      
      <StaffActionModal 
        open={showStaffActionModal} 
        onOpenChange={setShowStaffActionModal}
        staff={selectedStaff}
        onStaffUpdated={(staff) => {
          console.log('Pharmacy staff updated:', staff);
          toast.success(`${staff.name}'s information has been updated`);
        }}
        onStaffDeleted={(staffId) => {
          console.log('Pharmacy staff deleted:', staffId);
          toast.success('Staff member has been removed from the system');
        }}
      />

      {/* Drug Management Modals */}
      <AddDrugModal
        open={showAddDrugModal}
        onOpenChange={setShowAddDrugModal}
        onDrugAdded={handleDrugAdded}
      />

      <AddDrugModal
        open={showEditDrugModal}
        onOpenChange={setShowEditDrugModal}
        onDrugAdded={handleDrugAdded}
        editDrug={selectedDrug}
      />

      <ReorderModal
        open={showReorderModal}
        onOpenChange={setShowReorderModal}
        drug={selectedDrug}
        onReorderPlaced={handleReorderPlaced}
      />

      {/* Supplier Management Modals */}
      <AddSupplierModal
        open={showSupplierModal}
        onOpenChange={setShowSupplierModal}
        onSupplierAdded={handleSupplierAdded}
      />

      <SupplierActionModal
        open={showSupplierActionModal}
        onOpenChange={setShowSupplierActionModal}
        supplier={selectedSupplier}
        onSupplierUpdated={handleSupplierUpdated}
        onSupplierDeleted={handleSupplierDeleted}
      />

      {/* Reports Modal */}
      <ReportsModal
        open={showReportsModal}
        onOpenChange={setShowReportsModal}
        reportType={selectedReportType}
      />
    </div>
  );
}