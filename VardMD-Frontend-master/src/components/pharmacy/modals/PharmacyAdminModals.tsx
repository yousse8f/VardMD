import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Separator } from "../../ui/separator";
import { ScrollArea } from "../../ui/scroll-area";
import { toast } from "sonner@2.0.3";
import { 
  Package, 
  Truck, 
  Calendar, 
  DollarSign, 
  AlertTriangle, 
  Plus, 
  Minus,
  ShoppingCart,
  FileText,
  BarChart3,
  TrendingUp,
  Users,
  Activity,
  Download,
  RefreshCw,
  CheckCircle,
  Pill,
  Clock,
  MapPin,
  Phone,
  Mail,
  Building,
  CreditCard,
  Edit,
  Trash2
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from "recharts";

// Types
interface Drug {
  id?: string;
  name: string;
  genericName?: string;
  brand: string;
  dosage: string;
  category: string;
  price: number;
  costPrice?: number;
  stock: number;
  minLevel: number;
  maxLevel?: number;
  expiryDate: string;
  batchNumber?: string;
  supplier: string;
  location?: string;
  description?: string;
  prescriptionRequired?: boolean;
}

interface Supplier {
  id?: string;
  name: string;
  contact: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  licenseNumber: string;
  paymentTerms: string;
  products?: number;
  lastDelivery?: string;
  status: 'active' | 'inactive' | 'pending';
  bankDetails?: {
    bankName: string;
    accountNumber: string;
    accountName: string;
  };
}

// Mock data for reports
const dispensingData = [
  { month: 'Jan', prescriptions: 1240, walkIn: 890, revenue: 450000 },
  { month: 'Feb', prescriptions: 1380, walkIn: 960, revenue: 520000 },
  { month: 'Mar', prescriptions: 1520, walkIn: 1100, revenue: 580000 },
  { month: 'Apr', prescriptions: 1650, walkIn: 1250, revenue: 620000 },
  { month: 'May', prescriptions: 1420, walkIn: 1180, revenue: 560000 },
  { month: 'Jun', prescriptions: 1680, walkIn: 1340, revenue: 680000 }
];

const staffPerformanceData = [
  { name: 'Tunde Ogundimu', prescriptions: 245, accuracy: 98.5, avgTime: 12 },
  { name: 'Bisi Adebayo', prescriptions: 189, accuracy: 97.8, avgTime: 14 },
  { name: 'Mary Ogundipe', prescriptions: 156, accuracy: 96.2, avgTime: 16 }
];

const inventoryTurnover = [
  { category: 'Antibiotics', turnover: 8.5, value: 450000 },
  { category: 'Pain Relief', turnover: 12.3, value: 320000 },
  { category: 'Cardiovascular', turnover: 6.7, value: 280000 },
  { category: 'Diabetes', turnover: 9.2, value: 380000 }
];

// Add Drug Modal
interface AddDrugModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDrugAdded: (drug: Drug) => void;
  editDrug?: Drug | null;
}

export function AddDrugModal({ open, onOpenChange, onDrugAdded, editDrug }: AddDrugModalProps) {
  const [formData, setFormData] = useState<Drug>({
    name: editDrug?.name || '',
    genericName: editDrug?.genericName || '',
    brand: editDrug?.brand || '',
    dosage: editDrug?.dosage || '',
    category: editDrug?.category || '',
    price: editDrug?.price || 0,
    costPrice: editDrug?.costPrice || 0,
    stock: editDrug?.stock || 0,
    minLevel: editDrug?.minLevel || 0,
    maxLevel: editDrug?.maxLevel || 0,
    expiryDate: editDrug?.expiryDate || '',
    batchNumber: editDrug?.batchNumber || '',
    supplier: editDrug?.supplier || '',
    location: editDrug?.location || '',
    description: editDrug?.description || '',
    prescriptionRequired: editDrug?.prescriptionRequired || false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.brand || !formData.category) {
      toast.error("Please fill in all required fields");
      return;
    }
    
    onDrugAdded({ ...formData, id: editDrug?.id || Date.now().toString() });
    toast.success(editDrug ? "Drug updated successfully" : "New drug added to inventory");
    onOpenChange(false);
    
    // Reset form
    setFormData({
      name: '', genericName: '', brand: '', dosage: '', category: '', 
      price: 0, costPrice: 0, stock: 0, minLevel: 0, maxLevel: 0,
      expiryDate: '', batchNumber: '', supplier: '', location: '',
      description: '', prescriptionRequired: false
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            {editDrug ? 'Edit Drug' : 'Add New Drug'} to Inventory
          </DialogTitle>
          <DialogDescription>
            {editDrug ? 'Update drug information' : 'Add a new medication to your pharmacy inventory'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="basic">Basic Information</TabsTrigger>
              <TabsTrigger value="pricing">Pricing & Stock</TabsTrigger>
              <TabsTrigger value="additional">Additional Details</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Drug Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Paracetamol 500mg"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="genericName">Generic Name</Label>
                  <Input
                    id="genericName"
                    value={formData.genericName}
                    onChange={(e) => setFormData({ ...formData, genericName: e.target.value })}
                    placeholder="e.g., Acetaminophen"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="brand">Brand/Manufacturer *</Label>
                  <Input
                    id="brand"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    placeholder="e.g., Emzor Pharmaceuticals"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dosage">Dosage Form</Label>
                  <Input
                    id="dosage"
                    value={formData.dosage}
                    onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                    placeholder="e.g., 500mg tablets"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="antibiotics">Antibiotics</SelectItem>
                      <SelectItem value="pain-relief">Pain Relief</SelectItem>
                      <SelectItem value="cardiovascular">Cardiovascular</SelectItem>
                      <SelectItem value="diabetes">Diabetes</SelectItem>
                      <SelectItem value="respiratory">Respiratory</SelectItem>
                      <SelectItem value="gastrointestinal">Gastrointestinal</SelectItem>
                      <SelectItem value="vitamins">Vitamins & Supplements</SelectItem>
                      <SelectItem value="dermatology">Dermatology</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="supplier">Supplier</Label>
                  <Select value={formData.supplier} onValueChange={(value) => setFormData({ ...formData, supplier: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select supplier" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lagos-pharmaceuticals">Lagos Pharmaceuticals Ltd</SelectItem>
                      <SelectItem value="nigerian-drug-company">Nigerian Drug Company</SelectItem>
                      <SelectItem value="pharmadistribute">PharmaDistribute Nigeria</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="pricing" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="costPrice">Cost Price (₦)</Label>
                  <Input
                    id="costPrice"
                    type="number"
                    value={formData.costPrice}
                    onChange={(e) => setFormData({ ...formData, costPrice: parseFloat(e.target.value) || 0 })}
                    placeholder="0.00"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Selling Price (₦) *</Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="stock">Current Stock</Label>
                  <Input
                    id="stock"
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="minLevel">Minimum Level</Label>
                  <Input
                    id="minLevel"
                    type="number"
                    value={formData.minLevel}
                    onChange={(e) => setFormData({ ...formData, minLevel: parseInt(e.target.value) || 0 })}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxLevel">Maximum Level</Label>
                  <Input
                    id="maxLevel"
                    type="number"
                    value={formData.maxLevel}
                    onChange={(e) => setFormData({ ...formData, maxLevel: parseInt(e.target.value) || 0 })}
                    placeholder="0"
                  />
                </div>
              </div>

              {formData.costPrice && formData.price && (
                <Card className="bg-muted/50">
                  <CardContent className="p-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-lg font-bold text-green-600">
                          ₦{(formData.price - formData.costPrice).toFixed(2)}
                        </p>
                        <p className="text-sm text-muted-foreground">Profit per unit</p>
                      </div>
                      <div>
                        <p className="text-lg font-bold text-blue-600">
                          {((formData.price - formData.costPrice) / formData.costPrice * 100).toFixed(1)}%
                        </p>
                        <p className="text-sm text-muted-foreground">Margin</p>
                      </div>
                      <div>
                        <p className="text-lg font-bold text-purple-600">
                          ₦{(formData.stock * formData.price).toFixed(2)}
                        </p>
                        <p className="text-sm text-muted-foreground">Stock value</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="additional" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiryDate">Expiry Date</Label>
                  <Input
                    id="expiryDate"
                    type="date"
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="batchNumber">Batch Number</Label>
                  <Input
                    id="batchNumber"
                    value={formData.batchNumber}
                    onChange={(e) => setFormData({ ...formData, batchNumber: e.target.value })}
                    placeholder="e.g., BN240801"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Storage Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g., Shelf A-3, Refrigerated Section"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description/Notes</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Additional notes about this medication..."
                  rows={3}
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="prescriptionRequired"
                  checked={formData.prescriptionRequired}
                  onChange={(e) => setFormData({ ...formData, prescriptionRequired: e.target.checked })}
                />
                <Label htmlFor="prescriptionRequired">Prescription Required</Label>
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editDrug ? 'Update Drug' : 'Add Drug'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// Reorder Drug Modal
interface ReorderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  drug: Drug | null;
  onReorderPlaced: (order: any) => void;
}

export function ReorderModal({ open, onOpenChange, drug, onReorderPlaced }: ReorderModalProps) {
  const [quantity, setQuantity] = useState(100);
  const [urgentOrder, setUrgentOrder] = useState(false);
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!drug) return;

    const order = {
      drugId: drug.id,
      drugName: drug.name,
      supplier: drug.supplier,
      quantity,
      estimatedCost: quantity * (drug.costPrice || drug.price * 0.7),
      urgent: urgentOrder,
      notes,
      orderedAt: new Date().toISOString()
    };

    onReorderPlaced(order);
    toast.success(`Reorder placed for ${drug.name}`);
    onOpenChange(false);
  };

  if (!drug) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Reorder {drug.name}
          </DialogTitle>
          <DialogDescription>
            Place a reorder for this medication with your supplier
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Card>
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Current Stock:</span>
                  <span className={drug.stock <= drug.minLevel ? 'text-red-600 font-medium' : ''}>
                    {drug.stock} units
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Minimum Level:</span>
                  <span>{drug.minLevel} units</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Supplier:</span>
                  <span>{drug.supplier}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2">
            <Label htmlFor="quantity">Order Quantity</Label>
            <Input
              id="quantity"
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
              min="1"
              required
            />
            <p className="text-xs text-muted-foreground">
              Recommended: {Math.max(drug.maxLevel || drug.minLevel * 3, drug.minLevel * 2)} units
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Order Notes</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Special instructions for this order..."
              rows={3}
            />
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="urgent"
              checked={urgentOrder}
              onChange={(e) => setUrgentOrder(e.target.checked)}
            />
            <Label htmlFor="urgent">Mark as urgent order</Label>
          </div>

          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Estimated Cost:</span>
                  <span className="font-medium">
                    ₦{(quantity * (drug.costPrice || drug.price * 0.7)).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>After Reorder Stock:</span>
                  <span className="font-medium">{drug.stock + quantity} units</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Place Order
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// Add Supplier Modal
interface AddSupplierModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSupplierAdded: (supplier: Supplier) => void;
  editSupplier?: Supplier | null;
}

export function AddSupplierModal({ open, onOpenChange, onSupplierAdded, editSupplier }: AddSupplierModalProps) {
  const [formData, setFormData] = useState<Supplier>({
    name: editSupplier?.name || '',
    contact: editSupplier?.contact || '',
    phone: editSupplier?.phone || '',
    email: editSupplier?.email || '',
    address: editSupplier?.address || '',
    city: editSupplier?.city || '',
    state: editSupplier?.state || '',
    licenseNumber: editSupplier?.licenseNumber || '',
    paymentTerms: editSupplier?.paymentTerms || '',
    status: editSupplier?.status || 'pending',
    bankDetails: editSupplier?.bankDetails || {
      bankName: '',
      accountNumber: '',
      accountName: ''
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.contact || !formData.phone || !formData.email) {
      toast.error("Please fill in all required fields");
      return;
    }
    
    onSupplierAdded({ ...formData, id: editSupplier?.id || Date.now().toString() });
    toast.success(editSupplier ? "Supplier updated successfully" : "New supplier added");
    onOpenChange(false);
    
    // Reset form
    setFormData({
      name: '', contact: '', phone: '', email: '', address: '', city: '', state: '',
      licenseNumber: '', paymentTerms: '', status: 'pending',
      bankDetails: { bankName: '', accountNumber: '', accountName: '' }
    });
  };

  const nigerianStates = [
    'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
    'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT', 'Gombe', 'Imo',
    'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa',
    'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba',
    'Yobe', 'Zamfara'
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" />
            {editSupplier ? 'Edit Supplier' : 'Add New Supplier'}
          </DialogTitle>
          <DialogDescription>
            {editSupplier ? 'Update supplier information' : 'Add a new pharmaceutical supplier to your network'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="basic">Basic Information</TabsTrigger>
              <TabsTrigger value="contact">Contact & Location</TabsTrigger>
              <TabsTrigger value="business">Business Details</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Company Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Lagos Pharmaceuticals Ltd"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact">Primary Contact *</Label>
                  <Input
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    placeholder="e.g., Mr. Emeka Okafor"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+234 803 123 4567"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="supply@company.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Supplier Status</Label>
                <Select value={formData.status} onValueChange={(value: 'active' | 'inactive' | 'pending') => setFormData({ ...formData, status: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="pending">Pending Approval</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>

            <TabsContent value="contact" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Street address, building number..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g., Lagos"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Select value={formData.state} onValueChange={(value) => setFormData({ ...formData, state: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {nigerianStates.map((state) => (
                        <SelectItem key={state} value={state.toLowerCase()}>{state}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="business" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="licenseNumber">License Number</Label>
                  <Input
                    id="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                    placeholder="e.g., PCN/WD/123456"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentTerms">Payment Terms</Label>
                  <Select value={formData.paymentTerms} onValueChange={(value) => setFormData({ ...formData, paymentTerms: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment terms" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="net-30">Net 30 Days</SelectItem>
                      <SelectItem value="net-45">Net 45 Days</SelectItem>
                      <SelectItem value="net-60">Net 60 Days</SelectItem>
                      <SelectItem value="cod">Cash on Delivery</SelectItem>
                      <SelectItem value="advance">Advance Payment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Bank Details (Optional)</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bankName">Bank Name</Label>
                    <Input
                      id="bankName"
                      value={formData.bankDetails?.bankName || ''}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        bankDetails: { ...formData.bankDetails!, bankName: e.target.value }
                      })}
                      placeholder="e.g., First Bank of Nigeria"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="accountNumber">Account Number</Label>
                    <Input
                      id="accountNumber"
                      value={formData.bankDetails?.accountNumber || ''}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        bankDetails: { ...formData.bankDetails!, accountNumber: e.target.value }
                      })}
                      placeholder="0123456789"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountName">Account Name</Label>
                  <Input
                    id="accountName"
                    value={formData.bankDetails?.accountName || ''}
                    onChange={(e) => setFormData({ 
                      ...formData, 
                      bankDetails: { ...formData.bankDetails!, accountName: e.target.value }
                    })}
                    placeholder="Company account name"
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editSupplier ? 'Update Supplier' : 'Add Supplier'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// Supplier Action Modal
interface SupplierActionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  supplier: Supplier | null;
  onSupplierUpdated: (supplier: Supplier) => void;
  onSupplierDeleted: (supplierId: string) => void;
}

export function SupplierActionModal({ open, onOpenChange, supplier, onSupplierUpdated, onSupplierDeleted }: SupplierActionModalProps) {
  const [activeTab, setActiveTab] = useState("details");

  if (!supplier) return null;

  const handleEdit = () => {
    // This would typically open the edit supplier modal
    toast.success("Edit functionality would open here");
  };

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete ${supplier.name}?`)) {
      onSupplierDeleted(supplier.id!);
      onOpenChange(false);
    }
  };

  const handleStatusChange = (newStatus: 'active' | 'inactive' | 'pending') => {
    const updatedSupplier = { ...supplier, status: newStatus };
    onSupplierUpdated(updatedSupplier);
    toast.success(`Supplier status updated to ${newStatus}`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" />
            {supplier.name}
          </DialogTitle>
          <DialogDescription>
            Manage supplier information and relationship
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="actions">Actions</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Supplier Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-muted-foreground">Contact Person</Label>
                    <p className="font-medium">{supplier.contact}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Status</Label>
                    <div className="flex items-center gap-2">
                      <Badge variant={supplier.status === 'active' ? 'default' : supplier.status === 'pending' ? 'secondary' : 'destructive'}>
                        {supplier.status}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-muted-foreground">Phone</Label>
                    <p className="font-medium">{supplier.phone}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Email</Label>
                    <p className="font-medium">{supplier.email}</p>
                  </div>
                </div>

                <div>
                  <Label className="text-sm text-muted-foreground">Address</Label>
                  <p className="font-medium">{supplier.address}</p>
                  <p className="text-sm text-muted-foreground">{supplier.city}, {supplier.state}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-muted-foreground">License Number</Label>
                    <p className="font-medium">{supplier.licenseNumber}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Payment Terms</Label>
                    <p className="font-medium">{supplier.paymentTerms}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Recent Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { id: 'PO-001', date: '2024-08-15', items: 12, amount: 245000, status: 'delivered' },
                    { id: 'PO-002', date: '2024-08-10', items: 8, amount: 180000, status: 'delivered' },
                    { id: 'PO-003', date: '2024-08-05', items: 15, amount: 320000, status: 'pending' }
                  ].map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.date} • {order.items} items</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">₦{order.amount.toLocaleString()}</p>
                        <Badge variant={order.status === 'delivered' ? 'default' : 'secondary'}>
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Delivery Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">On-time delivery:</span>
                      <span className="font-medium text-green-600">92%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Average lead time:</span>
                      <span className="font-medium">3.2 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Quality score:</span>
                      <span className="font-medium text-green-600">4.8/5</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Financial Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Total orders:</span>
                      <span className="font-medium">24</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Total value:</span>
                      <span className="font-medium">₦2.8M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Average order:</span>
                      <span className="font-medium">₦116,667</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="actions" className="space-y-4">
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Supplier Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Button onClick={handleEdit} className="flex-1">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Details
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <FileText className="mr-2 h-4 w-4" />
                      Generate Report
                    </Button>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <Label>Change Status</Label>
                    <div className="flex gap-2">
                      <Button 
                        variant={supplier.status === 'active' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleStatusChange('active')}
                      >
                        Active
                      </Button>
                      <Button 
                        variant={supplier.status === 'pending' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleStatusChange('pending')}
                      >
                        Pending
                      </Button>
                      <Button 
                        variant={supplier.status === 'inactive' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleStatusChange('inactive')}
                      >
                        Inactive
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <Label className="text-destructive">Danger Zone</Label>
                    <Button variant="destructive" onClick={handleDelete} className="w-full">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete Supplier
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Comprehensive Reports Modal
interface ReportsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reportType: string;
}

export function ReportsModal({ open, onOpenChange, reportType }: ReportsModalProps) {
  const [dateRange, setDateRange] = useState({ from: '2024-01-01', to: '2024-08-31' });
  
  const getReportContent = () => {
    switch (reportType) {
      case 'dispensing':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Dispensing Volume Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={dispensingData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="prescriptions" stroke="#1F4880" strokeWidth={2} name="Prescriptions" />
                    <Line type="monotone" dataKey="walkIn" stroke="#8FAF04" strokeWidth={2} name="Walk-in Sales" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Key Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Total Prescriptions:</span>
                      <span className="font-medium">8,890</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Walk-in Sales:</span>
                      <span className="font-medium">6,730</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Average Daily Volume:</span>
                      <span className="font-medium">86 Rx</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Peak Month:</span>
                      <span className="font-medium">June 2024</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Growth Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Month-over-Month:</span>
                      <span className="font-medium text-green-600">+12.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Year-over-Year:</span>
                      <span className="font-medium text-green-600">+28.3%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Rx vs Walk-in Ratio:</span>
                      <span className="font-medium">57:43</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Busiest Day:</span>
                      <span className="font-medium">Fridays</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'inventory':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Inventory Turnover by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={inventoryTurnover}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="turnover" fill="#1F4880" name="Turnover Rate" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Stock Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Total Items:</span>
                      <span className="font-medium">1,247</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Low Stock Items:</span>
                      <span className="font-medium text-red-600">8</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Expiring Soon:</span>
                      <span className="font-medium text-yellow-600">15</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Total Value:</span>
                      <span className="font-medium">₦2.8M</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Movement Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Fast Movers:</span>
                      <span className="font-medium">234 items</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Slow Movers:</span>
                      <span className="font-medium">89 items</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Dead Stock:</span>
                      <span className="font-medium text-red-600">12 items</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Avg Turnover:</span>
                      <span className="font-medium">8.7x/year</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Procurement</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Pending Orders:</span>
                      <span className="font-medium">6</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Order Value:</span>
                      <span className="font-medium">₦890K</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Lead Time:</span>
                      <span className="font-medium">3.2 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Stock-outs:</span>
                      <span className="font-medium text-red-600">2 items</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'financial':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Revenue Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={dispensingData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="revenue" stroke="#1F4880" strokeWidth={2} name="Revenue (₦)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-green-600">₦3.4M</p>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600">₦2.1M</p>
                  <p className="text-sm text-muted-foreground">COGS</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-purple-600">₦1.3M</p>
                  <p className="text-sm text-muted-foreground">Gross Profit</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-orange-600">38.2%</p>
                  <p className="text-sm text-muted-foreground">Margin</p>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'staff':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Staff Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {staffPerformanceData.map((staff, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{staff.name}</p>
                        <p className="text-sm text-muted-foreground">{staff.prescriptions} prescriptions processed</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-right">
                        <div>
                          <p className="font-medium text-green-600">{staff.accuracy}%</p>
                          <p className="text-xs text-muted-foreground">Accuracy</p>
                        </div>
                        <div>
                          <p className="font-medium">{staff.avgTime}min</p>
                          <p className="text-xs text-muted-foreground">Avg Time</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'safety':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Clinical Safety Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl font-bold text-green-600">12</p>
                      <p className="text-sm text-muted-foreground">Interactions Prevented</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl font-bold text-blue-600">98.7%</p>
                      <p className="text-sm text-muted-foreground">Safety Score</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-2xl font-bold text-purple-600">5</p>
                      <p className="text-sm text-muted-foreground">Allergy Alerts</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Recent Safety Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { type: 'Drug Interaction', description: 'Warfarin + Aspirin flagged for Mr. Adebayo', severity: 'high' },
                    { type: 'Allergy Alert', description: 'Penicillin allergy detected for Mrs. Okafor', severity: 'critical' },
                    { type: 'Dosage Check', description: 'High dose metformin reviewed for diabetic patient', severity: 'medium' }
                  ].map((alert, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{alert.type}</p>
                        <p className="text-sm text-muted-foreground">{alert.description}</p>
                      </div>
                      <Badge variant={alert.severity === 'critical' ? 'destructive' : alert.severity === 'high' ? 'secondary' : 'default'}>
                        {alert.severity}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return (
          <div className="text-center py-8">
            <p className="text-muted-foreground">Report content would be displayed here</p>
          </div>
        );
    }
  };

  const getReportTitle = () => {
    switch (reportType) {
      case 'dispensing': return 'Dispensing Analytics Report';
      case 'inventory': return 'Inventory Analysis Report';
      case 'financial': return 'Financial Performance Report';
      case 'staff': return 'Staff Performance Report';
      case 'safety': return 'Clinical Safety Report';
      case 'supplier': return 'Supplier Performance Report';
      default: return 'Pharmacy Report';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            {getReportTitle()}
          </DialogTitle>
          <DialogDescription>
            Comprehensive analytics for the selected period: {dateRange.from} to {dateRange.to}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Date Range Controls */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Label htmlFor="from">From:</Label>
                  <Input
                    id="from"
                    type="date"
                    value={dateRange.from}
                    onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                    className="w-auto"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Label htmlFor="to">To:</Label>
                  <Input
                    id="to"
                    type="date"
                    value={dateRange.to}
                    onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                    className="w-auto"
                  />
                </div>
                <Button variant="outline" size="sm">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Refresh
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export PDF
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Report Content */}
          <ScrollArea className="max-h-[60vh]">
            {getReportContent()}
          </ScrollArea>
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}