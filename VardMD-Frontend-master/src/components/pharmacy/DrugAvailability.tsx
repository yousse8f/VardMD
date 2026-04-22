import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Alert, AlertDescription } from "../ui/alert";
import { Search, Package, AlertTriangle, CheckCircle, Clock, Plus, Eye, Filter, TrendingUp, TrendingDown, Calendar, MapPin } from "lucide-react";

interface DrugInventory {
  id: string;
  drugName: string;
  genericName: string;
  category: string;
  manufacturer: string;
  supplier: string;
  batchNumber: string;
  expiryDate: string;
  quantityInStock: number;
  reorderLevel: number;
  unitPrice: number;
  costPrice: number;
  location: string;
  status: 'in-stock' | 'low-stock' | 'out-of-stock' | 'expired' | 'near-expiry';
  lastRestocked: string;
  dailyUsage: number;
  prescriptionsToday: number;
}

interface DrugAvailabilityProps {
  onBack?: () => void;
}

export function DrugAvailability({ onBack }: DrugAvailabilityProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedDrug, setSelectedDrug] = useState<DrugInventory | null>(null);
  const [activeTab, setActiveTab] = useState("inventory");

  // Mock inventory data with Nigerian pharmaceutical context
  const mockInventory: DrugInventory[] = [
    {
      id: "inv-001",
      drugName: "Amoxicillin",
      genericName: "Amoxicillin Trihydrate",
      category: "Antibiotics",
      manufacturer: "Emzor Pharmaceutical",
      supplier: "Juhel Nigeria Limited",
      batchNumber: "AMX2024-08-001",
      expiryDate: "2025-08-30",
      quantityInStock: 150,
      reorderLevel: 50,
      unitPrice: 250,
      costPrice: 180,
      location: "Shelf A-2",
      status: "in-stock",
      lastRestocked: "2024-08-25",
      dailyUsage: 8,
      prescriptionsToday: 12
    },
    {
      id: "inv-002",
      drugName: "Paracetamol",
      genericName: "Acetaminophen",
      category: "Analgesics",
      manufacturer: "May & Baker Nigeria",
      supplier: "Drugfield Pharmaceuticals",
      batchNumber: "PCM2024-07-015",
      expiryDate: "2026-07-15",
      quantityInStock: 500,
      reorderLevel: 100,
      unitPrice: 50,
      costPrice: 35,
      location: "Shelf B-1",
      status: "in-stock",
      lastRestocked: "2024-08-20",
      dailyUsage: 25,
      prescriptionsToday: 30
    },
    {
      id: "inv-003",
      drugName: "Artemether/Lumefantrine",
      genericName: "Coartem",
      category: "Antimalarials",
      manufacturer: "Novartis Nigeria",
      supplier: "Pharma-Deko Limited",
      batchNumber: "COA2024-08-005",
      expiryDate: "2025-12-31",
      quantityInStock: 25,
      reorderLevel: 30,
      unitPrice: 1500,
      costPrice: 1200,
      location: "Refrigerated Section",
      status: "low-stock",
      lastRestocked: "2024-08-15",
      dailyUsage: 3,
      prescriptionsToday: 5
    },
    {
      id: "inv-004",
      drugName: "Ferrous Sulfate",
      genericName: "Iron Supplement",
      category: "Supplements",
      manufacturer: "Fidson Healthcare",
      supplier: "NICO Pharmaceutical",
      batchNumber: "FER2024-06-020",
      expiryDate: "2025-06-30",
      quantityInStock: 80,
      reorderLevel: 40,
      unitPrice: 150,
      costPrice: 100,
      location: "Shelf C-3",
      status: "in-stock",
      lastRestocked: "2024-08-18",
      dailyUsage: 4,
      prescriptionsToday: 6
    },
    {
      id: "inv-005",
      drugName: "Amlodipine",
      genericName: "Amlodipine Besylate",
      category: "Cardiovascular",
      manufacturer: "Ranbaxy Nigeria",
      supplier: "Swiss Pharma",
      batchNumber: "AML2024-09-001",
      expiryDate: "2025-09-15",
      quantityInStock: 200,
      reorderLevel: 60,
      unitPrice: 300,
      costPrice: 220,
      location: "Shelf D-1",
      status: "in-stock",
      lastRestocked: "2024-08-28",
      dailyUsage: 6,
      prescriptionsToday: 8
    },
    {
      id: "inv-006",
      drugName: "Azithromycin",
      genericName: "Azithromycin Dihydrate",
      category: "Antibiotics",
      manufacturer: "Emzor Pharmaceutical",
      supplier: "Juhel Nigeria Limited",
      batchNumber: "AZI2023-12-008",
      expiryDate: "2024-12-31",
      quantityInStock: 12,
      reorderLevel: 25,
      unitPrice: 450,
      costPrice: 350,
      location: "Shelf A-4",
      status: "near-expiry",
      lastRestocked: "2024-07-10",
      dailyUsage: 2,
      prescriptionsToday: 1
    },
    {
      id: "inv-007",
      drugName: "Metformin",
      genericName: "Metformin Hydrochloride",
      category: "Diabetes",
      manufacturer: "Sanofi Nigeria",
      supplier: "Pharmacare Limited",
      batchNumber: "MET2024-08-012",
      expiryDate: "2026-08-20",
      quantityInStock: 0,
      reorderLevel: 50,
      unitPrice: 200,
      costPrice: 160,
      location: "Shelf E-2",
      status: "out-of-stock",
      lastRestocked: "2024-08-10",
      dailyUsage: 7,
      prescriptionsToday: 10
    }
  ];

  const categories = ["all", "Antibiotics", "Analgesics", "Antimalarials", "Supplements", "Cardiovascular", "Diabetes"];
  const statuses = ["all", "in-stock", "low-stock", "out-of-stock", "near-expiry", "expired"];

  const filteredInventory = mockInventory.filter(drug => {
    const matchesSearch = drug.drugName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         drug.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         drug.manufacturer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || drug.category === selectedCategory;
    const matchesStatus = statusFilter === "all" || drug.status === statusFilter;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in-stock':
        return <Badge className="bg-green-100 text-green-800 border-green-200">
          <CheckCircle className="h-3 w-3 mr-1" />
          In Stock
        </Badge>;
      case 'low-stock':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
          <AlertTriangle className="h-3 w-3 mr-1" />
          Low Stock
        </Badge>;
      case 'out-of-stock':
        return <Badge variant="destructive">
          <AlertTriangle className="h-3 w-3 mr-1" />
          Out of Stock
        </Badge>;
      case 'near-expiry':
        return <Badge className="bg-orange-100 text-orange-800 border-orange-200">
          <Clock className="h-3 w-3 mr-1" />
          Near Expiry
        </Badge>;
      case 'expired':
        return <Badge variant="destructive">
          <AlertTriangle className="h-3 w-3 mr-1" />
          Expired
        </Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-NG', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const getDaysUntilExpiry = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getStockLevelPercentage = (current: number, reorder: number) => {
    const maxStock = reorder * 3; // Assume max stock is 3x reorder level
    return Math.min((current / maxStock) * 100, 100);
  };

  const getInventoryStats = () => {
    const total = mockInventory.length;
    const inStock = mockInventory.filter(item => item.status === 'in-stock').length;
    const lowStock = mockInventory.filter(item => item.status === 'low-stock').length;
    const outOfStock = mockInventory.filter(item => item.status === 'out-of-stock').length;
    const nearExpiry = mockInventory.filter(item => item.status === 'near-expiry').length;
    const totalValue = mockInventory.reduce((sum, item) => sum + (item.quantityInStock * item.costPrice), 0);
    
    return { total, inStock, lowStock, outOfStock, nearExpiry, totalValue };
  };

  const stats = getInventoryStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Drug Availability & Inventory</h2>
          <p className="text-gray-600">Monitor stock levels and manage pharmaceutical inventory</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Advanced Filters
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Stock
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Package className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">{stats.total}</div>
              <div className="text-sm text-gray-600">Total Items</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">{stats.inStock}</div>
              <div className="text-sm text-gray-600">In Stock</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">{stats.lowStock}</div>
              <div className="text-sm text-gray-600">Low Stock</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">{stats.outOfStock}</div>
              <div className="text-sm text-gray-600">Out of Stock</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Clock className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">{stats.nearExpiry}</div>
              <div className="text-sm text-gray-600">Near Expiry</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <TrendingUp className="h-5 w-5 text-primary" />
            </div>
            <div>
              <div className="text-lg font-semibold text-gray-900">{formatCurrency(stats.totalValue)}</div>
              <div className="text-sm text-gray-600">Total Value</div>
            </div>
          </div>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="inventory">Inventory View</TabsTrigger>
          <TabsTrigger value="alerts">Stock Alerts</TabsTrigger>
          <TabsTrigger value="analytics">Usage Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="inventory" className="space-y-4">
          {/* Search and Filters */}
          <Card className="p-4">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search drugs, generics, manufacturers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category === "all" ? "All Categories" : category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status === "all" ? "All Status" : status.replace("-", " ").toUpperCase()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Inventory Table */}
          <Card>
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Drug Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Stock Level</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Unit Price</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Expiry</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((drug) => {
                    const stockPercentage = getStockLevelPercentage(drug.quantityInStock, drug.reorderLevel);
                    const daysToExpiry = getDaysUntilExpiry(drug.expiryDate);
                    
                    return (
                      <TableRow key={drug.id} className="hover:bg-gray-50">
                        <TableCell>
                          <div>
                            <div className="font-medium">{drug.drugName}</div>
                            <div className="text-sm text-gray-500">{drug.genericName}</div>
                            <div className="text-xs text-gray-400">Batch: {drug.batchNumber}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{drug.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium">{drug.quantityInStock}</span>
                              <span className="text-sm text-gray-500">/ {drug.reorderLevel} min</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full transition-all ${
                                  stockPercentage > 50 ? 'bg-green-500' : 
                                  stockPercentage > 25 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${Math.max(stockPercentage, 5)}%` }}
                              />
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(drug.status)}</TableCell>
                        <TableCell className="font-medium">{formatCurrency(drug.unitPrice)}</TableCell>
                        <TableCell>
                          <div>
                            <div className="text-sm">{drug.supplier}</div>
                            <div className="text-xs text-gray-500">{drug.manufacturer}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="text-sm">{formatDate(drug.expiryDate)}</div>
                            <div className={`text-xs ${
                              daysToExpiry < 30 ? 'text-red-600' : 
                              daysToExpiry < 90 ? 'text-yellow-600' : 'text-gray-500'
                            }`}>
                              {daysToExpiry > 0 ? `${daysToExpiry} days left` : 'Expired'}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setSelectedDrug(drug)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Drug Details - {drug.drugName}</DialogTitle>
                                <DialogDescription>
                                  Comprehensive inventory and clinical information for {drug.drugName}
                                </DialogDescription>
                              </DialogHeader>
                              {selectedDrug && (
                                <div className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <Label className="text-sm text-gray-500">Generic Name</Label>
                                      <p className="font-medium">{selectedDrug.genericName}</p>
                                    </div>
                                    <div>
                                      <Label className="text-sm text-gray-500">Category</Label>
                                      <p className="font-medium">{selectedDrug.category}</p>
                                    </div>
                                    <div>
                                      <Label className="text-sm text-gray-500">Manufacturer</Label>
                                      <p className="font-medium">{selectedDrug.manufacturer}</p>
                                    </div>
                                    <div>
                                      <Label className="text-sm text-gray-500">Supplier</Label>
                                      <p className="font-medium">{selectedDrug.supplier}</p>
                                    </div>
                                    <div>
                                      <Label className="text-sm text-gray-500">Batch Number</Label>
                                      <p className="font-medium">{selectedDrug.batchNumber}</p>
                                    </div>
                                    <div>
                                      <Label className="text-sm text-gray-500">Location</Label>
                                      <div className="flex items-center space-x-1">
                                        <MapPin className="h-4 w-4 text-gray-400" />
                                        <span className="font-medium">{selectedDrug.location}</span>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <Label className="text-sm text-gray-500">Current Stock</Label>
                                      <p className="text-2xl font-semibold text-gray-900">{selectedDrug.quantityInStock}</p>
                                    </div>
                                    <div>
                                      <Label className="text-sm text-gray-500">Reorder Level</Label>
                                      <p className="text-2xl font-semibold text-gray-900">{selectedDrug.reorderLevel}</p>
                                    </div>
                                    <div>
                                      <Label className="text-sm text-gray-500">Unit Price</Label>
                                      <p className="text-xl font-semibold text-gray-900">{formatCurrency(selectedDrug.unitPrice)}</p>
                                    </div>
                                    <div>
                                      <Label className="text-sm text-gray-500">Cost Price</Label>
                                      <p className="text-xl font-semibold text-gray-900">{formatCurrency(selectedDrug.costPrice)}</p>
                                    </div>
                                  </div>

                                  <div className="grid grid-cols-3 gap-4">
                                    <div>
                                      <Label className="text-sm text-gray-500">Daily Usage</Label>
                                      <p className="font-medium">{selectedDrug.dailyUsage} units/day</p>
                                    </div>
                                    <div>
                                      <Label className="text-sm text-gray-500">Prescriptions Today</Label>
                                      <p className="font-medium">{selectedDrug.prescriptionsToday}</p>
                                    </div>
                                    <div>
                                      <Label className="text-sm text-gray-500">Last Restocked</Label>
                                      <p className="font-medium">{formatDate(selectedDrug.lastRestocked)}</p>
                                    </div>
                                  </div>

                                  <div>
                                    <Label className="text-sm text-gray-500">Status</Label>
                                    <div className="mt-1">{getStatusBadge(selectedDrug.status)}</div>
                                  </div>
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <div className="space-y-4">
            {/* Critical Stock Alerts */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Critical Stock Alerts</h3>
              <div className="space-y-3">
                {mockInventory.filter(drug => drug.status === 'out-of-stock' || drug.status === 'low-stock').map((drug) => (
                  <Alert key={drug.id} className="border-red-200 bg-red-50">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                    <AlertDescription>
                      <div className="flex justify-between items-center">
                        <div>
                          <strong>{drug.drugName}</strong> is {drug.status === 'out-of-stock' ? 'out of stock' : 'running low'}.
                          Current stock: <strong>{drug.quantityInStock}</strong> | Reorder level: <strong>{drug.reorderLevel}</strong>
                        </div>
                        <Button size="sm" variant="outline">
                          Reorder Now
                        </Button>
                      </div>
                    </AlertDescription>
                  </Alert>
                ))}
              </div>
            </Card>

            {/* Expiry Alerts */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Expiry Alerts</h3>
              <div className="space-y-3">
                {mockInventory.filter(drug => {
                  const daysToExpiry = getDaysUntilExpiry(drug.expiryDate);
                  return daysToExpiry <= 90;
                }).map((drug) => {
                  const daysToExpiry = getDaysUntilExpiry(drug.expiryDate);
                  return (
                    <Alert key={drug.id} className="border-orange-200 bg-orange-50">
                      <Clock className="h-4 w-4 text-orange-600" />
                      <AlertDescription>
                        <div className="flex justify-between items-center">
                          <div>
                            <strong>{drug.drugName}</strong> (Batch: {drug.batchNumber}) expires in <strong>{daysToExpiry} days</strong>.
                            Current stock: <strong>{drug.quantityInStock}</strong> units
                          </div>
                          <Button size="sm" variant="outline">
                            Mark for Discount
                          </Button>
                        </div>
                      </AlertDescription>
                    </Alert>
                  );
                })}
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Top Moving Drugs</h3>
              <div className="space-y-3">
                {mockInventory.sort((a, b) => b.dailyUsage - a.dailyUsage).slice(0, 5).map((drug, index) => (
                  <div key={drug.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-sm font-medium text-primary">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-medium">{drug.drugName}</div>
                        <div className="text-sm text-gray-500">{drug.category}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{drug.dailyUsage}/day</div>
                      <div className="text-sm text-gray-500">{drug.prescriptionsToday} Rx today</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Category Distribution</h3>
              <div className="space-y-3">
                {categories.slice(1).map((category) => {
                  const categoryCount = mockInventory.filter(drug => drug.category === category).length;
                  const percentage = ((categoryCount / mockInventory.length) * 100).toFixed(1);
                  return (
                    <div key={category} className="flex items-center justify-between">
                      <span className="text-sm">{category}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full transition-all" 
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-500 w-12">{percentage}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}