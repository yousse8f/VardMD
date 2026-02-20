import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { 
  Package, 
  Search, 
  Plus,
  AlertTriangle,
  Calendar,
  TrendingDown,
  Edit,
  Trash2,
  FileText,
  Download,
  Upload,
  Barcode,
  ShoppingBag,
  AlertCircle,
  CheckCircle2,
  RefreshCw
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface InventoryItem {
  id: string;
  drugCode: string;
  drugName: string;
  genericName: string;
  strength: string;
  form: string;
  category: string;
  batchNumber: string;
  expiryDate: string;
  manufacturingDate: string;
  unitPrice: number;
  costPrice: number;
  currentStock: number;
  reorderLevel: number;
  maxStockLevel: number;
  supplier: string;
  barcode: string;
  location: string; // Shelf location
  status: 'in-stock' | 'low-stock' | 'out-of-stock' | 'expiring-soon' | 'expired';
  lastRestocked: string;
  addedBy: string;
}

interface StockAdjustment {
  id: string;
  itemId: string;
  type: 'addition' | 'reduction' | 'correction';
  quantity: number;
  reason: string;
  timestamp: string;
  performedBy: string;
}

export function InventoryManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAddItemDialog, setShowAddItemDialog] = useState(false);
  const [showAdjustStockDialog, setShowAdjustStockDialog] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [activeTab, setActiveTab] = useState('all-stock');

  // Mock inventory data
  const [inventory, setInventory] = useState<InventoryItem[]>([
    {
      id: "inv-001",
      drugCode: "PCM-500",
      drugName: "Paracetamol",
      genericName: "Acetaminophen",
      strength: "500mg",
      form: "Tablets",
      category: "Analgesics",
      batchNumber: "PCM-2024-08-003",
      expiryDate: "2027-03-15",
      manufacturingDate: "2024-03-15",
      unitPrice: 50,
      costPrice: 35,
      currentStock: 450,
      reorderLevel: 100,
      maxStockLevel: 1000,
      supplier: "Fidson Healthcare",
      barcode: "8901234567890",
      location: "A-01-03",
      status: 'in-stock',
      lastRestocked: "2024-10-15",
      addedBy: "Chinedu Okafor"
    },
    {
      id: "inv-002",
      drugCode: "AMX-250",
      drugName: "Amoxicillin",
      genericName: "Amoxicillin",
      strength: "250mg",
      form: "Capsules",
      category: "Antibiotics",
      batchNumber: "AMX-2024-08-001",
      expiryDate: "2026-08-30",
      manufacturingDate: "2023-08-30",
      unitPrice: 75,
      costPrice: 50,
      currentStock: 35,
      reorderLevel: 50,
      maxStockLevel: 500,
      supplier: "Emzor Pharmaceutical",
      barcode: "8901234567891",
      location: "B-02-05",
      status: 'low-stock',
      lastRestocked: "2024-09-20",
      addedBy: "Ngozi Eze"
    },
    {
      id: "inv-003",
      drugCode: "IBU-400",
      drugName: "Ibuprofen",
      genericName: "Ibuprofen",
      strength: "400mg",
      form: "Tablets",
      category: "Analgesics",
      batchNumber: "IBU-2024-08-001",
      expiryDate: "2025-01-15",
      manufacturingDate: "2022-01-15",
      unitPrice: 60,
      costPrice: 42,
      currentStock: 180,
      reorderLevel: 75,
      maxStockLevel: 600,
      supplier: "GSK Nigeria",
      barcode: "8901234567894",
      location: "A-01-05",
      status: 'expiring-soon',
      lastRestocked: "2024-08-10",
      addedBy: "Chinedu Okafor"
    },
    {
      id: "inv-004",
      drugCode: "CHL-250",
      drugName: "Chloroquine",
      genericName: "Chloroquine Phosphate",
      strength: "250mg",
      form: "Tablets",
      category: "Antimalarials",
      batchNumber: "CHL-2024-08-001",
      expiryDate: "2024-10-25",
      manufacturingDate: "2021-10-25",
      unitPrice: 40,
      costPrice: 28,
      currentStock: 25,
      reorderLevel: 100,
      maxStockLevel: 400,
      supplier: "May & Baker",
      barcode: "8901234567892",
      location: "C-03-02",
      status: 'expiring-soon',
      lastRestocked: "2024-07-05",
      addedBy: "Ngozi Eze"
    }
  ]);

  const categories = ['all', 'Analgesics', 'Antibiotics', 'Antimalarials', 'Vitamins', 'Antihistamines'];
  const statuses = ['all', 'in-stock', 'low-stock', 'expiring-soon', 'out-of-stock'];

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = 
      item.drugName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.drugCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.barcode.includes(searchTerm);
    
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getDaysToExpiry = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getStatusBadge = (item: InventoryItem) => {
    const daysToExpiry = getDaysToExpiry(item.expiryDate);
    
    if (item.currentStock === 0) {
      return <Badge variant="destructive">Out of Stock</Badge>;
    } else if (item.currentStock <= item.reorderLevel) {
      return <Badge variant="secondary" className="bg-orange-500/10 text-orange-500">Low Stock</Badge>;
    } else if (daysToExpiry <= 90 && daysToExpiry > 0) {
      return <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-500">Expiring Soon</Badge>;
    } else if (daysToExpiry <= 0) {
      return <Badge variant="destructive">Expired</Badge>;
    } else {
      return <Badge variant="default" className="bg-green-500/10 text-green-500">In Stock</Badge>;
    }
  };

  const handleAddNewItem = () => {
    toast.success('New inventory item added successfully');
    setShowAddItemDialog(false);
  };

  const handleStockAdjustment = (type: 'addition' | 'reduction') => {
    toast.success(`Stock ${type} recorded successfully`);
    setShowAdjustStockDialog(false);
  };

  const handleReorderClick = (item: InventoryItem) => {
    toast.info(`Generating purchase order for ${item.drugName}...`);
    setTimeout(() => {
      toast.success('Purchase order created and sent to supplier');
    }, 1500);
  };

  const generateBarcode = (item: InventoryItem) => {
    toast.info('🖨️ Printing barcode label...');
    setTimeout(() => {
      toast.success(`Barcode label printed for ${item.drugName}`);
    }, 1500);
  };

  const lowStockItems = inventory.filter(item => item.currentStock <= item.reorderLevel);
  const expiringItems = inventory.filter(item => {
    const days = getDaysToExpiry(item.expiryDate);
    return days > 0 && days <= 90;
  });
  const expiredItems = inventory.filter(item => getDaysToExpiry(item.expiryDate) <= 0);
  const totalValue = inventory.reduce((sum, item) => sum + (item.currentStock * item.costPrice), 0);

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-blue">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Package className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inventory.length}</div>
            <p className="text-xs mt-1">Unique products</p>
          </CardContent>
        </Card>

        <Card className="card-orange">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
            <AlertTriangle className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{lowStockItems.length}</div>
            <p className="text-xs mt-1">Need reorder</p>
          </CardContent>
        </Card>

        <Card className="card-red">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
            <Calendar className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{expiringItems.length}</div>
            <p className="text-xs mt-1">Within 90 days</p>
          </CardContent>
        </Card>

        <Card className="card-green">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
            <ShoppingBag className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₦{(totalValue / 1000000).toFixed(2)}M</div>
            <p className="text-xs mt-1">Total cost value</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Inventory Management</CardTitle>
              <CardDescription>Manage stock, expiry tracking, and reorder levels</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Dialog open={showAddItemDialog} onOpenChange={setShowAddItemDialog}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Item
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Add New Inventory Item</DialogTitle>
                    <DialogDescription>Enter details for the new product</DialogDescription>
                  </DialogHeader>
                  <div className="grid grid-cols-2 gap-4 py-4">
                    <div>
                      <Label htmlFor="drug-name">Drug Name</Label>
                      <Input id="drug-name" placeholder="e.g., Paracetamol" />
                    </div>
                    <div>
                      <Label htmlFor="generic-name">Generic Name</Label>
                      <Input id="generic-name" placeholder="e.g., Acetaminophen" />
                    </div>
                    <div>
                      <Label htmlFor="strength">Strength</Label>
                      <Input id="strength" placeholder="e.g., 500mg" />
                    </div>
                    <div>
                      <Label htmlFor="form">Form</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select form" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tablets">Tablets</SelectItem>
                          <SelectItem value="capsules">Capsules</SelectItem>
                          <SelectItem value="syrup">Syrup</SelectItem>
                          <SelectItem value="injection">Injection</SelectItem>
                          <SelectItem value="cream">Cream</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="analgesics">Analgesics</SelectItem>
                          <SelectItem value="antibiotics">Antibiotics</SelectItem>
                          <SelectItem value="antimalarials">Antimalarials</SelectItem>
                          <SelectItem value="vitamins">Vitamins</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="batch">Batch Number</Label>
                      <Input id="batch" placeholder="e.g., PCM-2024-08-001" />
                    </div>
                    <div>
                      <Label htmlFor="mfg-date">Manufacturing Date</Label>
                      <Input id="mfg-date" type="date" />
                    </div>
                    <div>
                      <Label htmlFor="exp-date">Expiry Date</Label>
                      <Input id="exp-date" type="date" />
                    </div>
                    <div>
                      <Label htmlFor="cost-price">Cost Price (₦)</Label>
                      <Input id="cost-price" type="number" placeholder="0.00" />
                    </div>
                    <div>
                      <Label htmlFor="unit-price">Selling Price (₦)</Label>
                      <Input id="unit-price" type="number" placeholder="0.00" />
                    </div>
                    <div>
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input id="quantity" type="number" placeholder="0" />
                    </div>
                    <div>
                      <Label htmlFor="reorder">Reorder Level</Label>
                      <Input id="reorder" type="number" placeholder="0" />
                    </div>
                    <div>
                      <Label htmlFor="max-stock">Max Stock Level</Label>
                      <Input id="max-stock" type="number" placeholder="0" />
                    </div>
                    <div>
                      <Label htmlFor="supplier">Supplier</Label>
                      <Input id="supplier" placeholder="e.g., Fidson Healthcare" />
                    </div>
                    <div>
                      <Label htmlFor="barcode">Barcode</Label>
                      <Input id="barcode" placeholder="Scan or enter barcode" />
                    </div>
                    <div>
                      <Label htmlFor="location">Shelf Location</Label>
                      <Input id="location" placeholder="e.g., A-01-03" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setShowAddItemDialog(false)}>Cancel</Button>
                    <Button onClick={handleAddNewItem}>Add Item</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, code, or barcode..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                {statuses.map(status => (
                  <SelectItem key={status} value={status}>
                    {status === 'all' ? 'All Status' : status.replace('-', ' ').toUpperCase()}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all-stock">All Stock</TabsTrigger>
              <TabsTrigger value="low-stock">Low Stock ({lowStockItems.length})</TabsTrigger>
              <TabsTrigger value="expiring">Expiring ({expiringItems.length})</TabsTrigger>
              <TabsTrigger value="expired">Expired ({expiredItems.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all-stock" className="space-y-4">
              {filteredInventory.map((item) => (
                <Card key={item.id} className="hover:bg-muted/50 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                          <p className="font-semibold">{item.drugName}</p>
                          <p className="text-sm text-muted-foreground">{item.genericName}</p>
                          <p className="text-xs text-muted-foreground">{item.strength} - {item.form}</p>
                          <Badge variant="outline" className="mt-1">{item.category}</Badge>
                        </div>

                        <div className="text-sm">
                          <p className="text-muted-foreground">Stock Info</p>
                          <p>Current: <strong>{item.currentStock}</strong></p>
                          <p>Reorder: {item.reorderLevel}</p>
                          <p>Location: {item.location}</p>
                        </div>

                        <div className="text-sm">
                          <p className="text-muted-foreground">Batch & Expiry</p>
                          <p>Batch: {item.batchNumber}</p>
                          <p>Expires: {new Date(item.expiryDate).toLocaleDateString('en-NG')}</p>
                          <p className="text-xs">
                            {getDaysToExpiry(item.expiryDate) > 0 
                              ? `${getDaysToExpiry(item.expiryDate)} days left`
                              : 'EXPIRED'
                            }
                          </p>
                        </div>

                        <div className="text-sm">
                          <p className="text-muted-foreground">Pricing</p>
                          <p>Cost: ₦{item.costPrice.toLocaleString('en-NG')}</p>
                          <p>Sell: ₦{item.unitPrice.toLocaleString('en-NG')}</p>
                          <p>Supplier: {item.supplier}</p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 ml-4">
                        {getStatusBadge(item)}
                        <div className="flex gap-1">
                          <Button size="sm" variant="outline" onClick={() => generateBarcode(item)}>
                            <Barcode className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                          {item.currentStock <= item.reorderLevel && (
                            <Button size="sm" onClick={() => handleReorderClick(item)}>
                              Reorder
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="low-stock">
              {lowStockItems.map((item) => (
                <Card key={item.id} className="border-orange-500/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">{item.drugName} ({item.strength})</p>
                        <p className="text-sm text-muted-foreground">
                          Current Stock: {item.currentStock} | Reorder Level: {item.reorderLevel}
                        </p>
                        <p className="text-xs text-muted-foreground">Supplier: {item.supplier}</p>
                      </div>
                      <Button onClick={() => handleReorderClick(item)}>
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Reorder Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="expiring">
              {expiringItems.map((item) => (
                <Card key={item.id} className="border-yellow-500/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">{item.drugName} ({item.strength})</p>
                        <p className="text-sm text-muted-foreground">
                          Batch: {item.batchNumber} | Expires: {new Date(item.expiryDate).toLocaleDateString('en-NG')}
                        </p>
                        <p className="text-xs font-medium text-yellow-600">
                          {getDaysToExpiry(item.expiryDate)} days remaining
                        </p>
                      </div>
                      <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-500">
                        {getDaysToExpiry(item.expiryDate)} days
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="expired">
              {expiredItems.map((item) => (
                <Card key={item.id} className="border-red-500/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">{item.drugName} ({item.strength})</p>
                        <p className="text-sm text-muted-foreground">
                          Batch: {item.batchNumber} | Expired: {new Date(item.expiryDate).toLocaleDateString('en-NG')}
                        </p>
                        <p className="text-xs font-medium text-red-600">
                          Dispose of this item immediately
                        </p>
                      </div>
                      <Button variant="destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Mark for Disposal
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
