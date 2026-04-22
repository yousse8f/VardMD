import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { 
  Pill, 
  Package, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Search,
  Filter,
  Plus,
  Minus,
  BarChart3,
  Calendar,
  User,
  FileText,
  AlertCircle,
  Truck,
  Eye,
  ShoppingCart
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function MedicationPharmacy() {
  const [activeView, setActiveView] = useState<'inventory' | 'dispensing' | 'orders'>('inventory');
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedMedication, setSelectedMedication] = useState<any>(null);
  const [showDispenseModal, setShowDispenseModal] = useState(false);
  const [showReceiveModal, setShowReceiveModal] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);

  // Mock inventory data
  const [inventory] = useState([
    {
      id: 1,
      drugName: "Paracetamol",
      genericName: "Acetaminophen",
      strength: "500mg",
      form: "Tablets",
      manufacturer: "Emzor Pharmaceuticals",
      batchNumber: "PCT2025A",
      expiryDate: "2025-12-15",
      quantityInStock: 450,
      reorderLevel: 500,
      costPerUnit: 25.50,
      location: "Shelf A-15",
      supplier: "Fidson Healthcare",
      status: "low_stock",
      lastUpdated: "2025-08-29 10:30"
    },
    {
      id: 2,
      drugName: "Amoxicillin",
      genericName: "Amoxicillin",
      strength: "250mg",
      form: "Capsules",
      manufacturer: "May & Baker",
      batchNumber: "AMX2025B",
      expiryDate: "2025-10-20",
      quantityInStock: 150,
      reorderLevel: 300,
      costPerUnit: 85.00,
      location: "Refrigerator B-3",
      supplier: "Pharma Deko",
      status: "critical",
      lastUpdated: "2025-08-28 16:45"
    },
    {
      id: 3,
      drugName: "Ibuprofen",
      genericName: "Ibuprofen",
      strength: "400mg",
      form: "Tablets",
      manufacturer: "GlaxoSmithKline",
      batchNumber: "IBU2025C",
      expiryDate: "2025-09-30",
      quantityInStock: 250,
      reorderLevel: 200,
      costPerUnit: 45.75,
      location: "Shelf C-8",
      supplier: "Fidson Healthcare",
      status: "expiring_soon",
      lastUpdated: "2025-08-29 08:15"
    },
    {
      id: 4,
      drugName: "Morphine",
      genericName: "Morphine Sulfate",
      strength: "10mg/ml",
      form: "Injection",
      manufacturer: "Roche Nigeria",
      batchNumber: "MOR2025D",
      expiryDate: "2026-03-10",
      quantityInStock: 75,
      reorderLevel: 50,
      costPerUnit: 250.00,
      location: "Controlled Drugs Safe",
      supplier: "Roche Nigeria",
      status: "adequate",
      lastUpdated: "2025-08-29 14:20"
    }
  ]);

  // Mock dispensing requests
  const [dispensingRequests] = useState([
    {
      id: 1,
      patientName: "Chioma Okoro",
      patientMrn: "MRN-001234",
      ward: "Medical Ward A",
      bed: "A01",
      prescriptionId: "RX-2025-0456",
      medication: "Paracetamol 500mg",
      dose: "2 tablets",
      frequency: "TID",
      duration: "5 days",
      totalQuantity: 30,
      prescribedBy: "Dr. Adebayo Ogundimu",
      requestedAt: "2025-08-29 14:30",
      status: "pending",
      priority: "routine",
      instructions: "Take with food"
    },
    {
      id: 2,
      patientName: "Ahmed Bello",
      patientMrn: "MRN-001235",
      ward: "Surgical Ward B",
      bed: "B08",
      prescriptionId: "RX-2025-0457",
      medication: "Amoxicillin 250mg",
      dose: "1 capsule",
      frequency: "QID",
      duration: "7 days",
      totalQuantity: 28,
      prescribedBy: "Dr. Fatima Hassan",
      requestedAt: "2025-08-29 11:15",
      status: "dispensed",
      priority: "urgent",
      dispensedBy: "Pharmacist Kemi",
      dispensedAt: "2025-08-29 11:45",
      batchUsed: "AMX2025B"
    },
    {
      id: 3,
      patientName: "Kemi Adeyemi",
      patientMrn: "MRN-001236",
      ward: "ICU",
      bed: "ICU-05",
      prescriptionId: "RX-2025-0458",
      medication: "Morphine 10mg/ml",
      dose: "5mg",
      frequency: "PRN",
      duration: "As needed",
      totalQuantity: 10,
      prescribedBy: "Dr. Emeka Okafor",
      requestedAt: "2025-08-29 08:45",
      status: "verified",
      priority: "stat",
      instructions: "For severe pain only"
    }
  ]);

  // Mock purchase orders
  const [purchaseOrders] = useState([
    {
      id: "PO-2025-0023",
      supplier: "Fidson Healthcare",
      orderDate: "2025-08-25",
      expectedDelivery: "2025-08-30",
      status: "pending_delivery",
      totalAmount: "₦125,000",
      items: [
        { drug: "Paracetamol 500mg", quantity: 1000, unitCost: "₦25.50" },
        { drug: "Ibuprofen 400mg", quantity: 500, unitCost: "₦45.75" }
      ]
    },
    {
      id: "PO-2025-0024",
      supplier: "Pharma Deko",
      orderDate: "2025-08-27",
      expectedDelivery: "2025-09-02",
      status: "approved",
      totalAmount: "₦95,000",
      items: [
        { drug: "Amoxicillin 250mg", quantity: 500, unitCost: "₦85.00" }
      ]
    }
  ]);

  const getStatusBadge = (status: string) => {
    const variants = {
      adequate: 'default',
      low_stock: 'secondary',
      critical: 'destructive',
      expiring_soon: 'destructive',
      pending: 'secondary',
      verified: 'default',
      dispensed: 'outline',
      approved: 'default',
      pending_delivery: 'secondary'
    };
    return <Badge variant={variants[status as keyof typeof variants]}>{status.replace('_', ' ')}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const variants = {
      stat: 'destructive',
      urgent: 'secondary',
      routine: 'outline'
    };
    return <Badge variant={variants[priority as keyof typeof variants]}>{priority}</Badge>;
  };

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.drugName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.batchNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || item.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const filteredRequests = dispensingRequests.filter(request => {
    const matchesSearch = request.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.patientMrn.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.medication.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || request.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleDispenseMedication = () => {
    toast.success("Medication dispensed successfully");
    setShowDispenseModal(false);
  };

  const handleReceiveStock = () => {
    toast.success("Stock received and updated");
    setShowReceiveModal(false);
  };

  const handleCreateOrder = () => {
    toast.success("Purchase order created");
    setShowOrderModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Medication & Pharmacy</h1>
          <p className="text-gray-600">Manage medication inventory and dispensing</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowReceiveModal(true)}>
            <Truck className="h-4 w-4 mr-2" />
            Receive Stock
          </Button>
          <Button onClick={() => setShowOrderModal(true)}>
            <ShoppingCart className="h-4 w-4 mr-2" />
            Create Order
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="card-cyan">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Package className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">847</div>
            <p className="text-xs">Active medications</p>
          </CardContent>
        </Card>
        <Card className="card-orange">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
            <AlertTriangle className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs">Require reordering</p>
          </CardContent>
        </Card>
        <Card className="card-indigo">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
            <Clock className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs">Awaiting dispensing</p>
          </CardContent>
        </Card>
        <Card className="card-red">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
            <Calendar className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs">Next 30 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex bg-gray-100 rounded-lg p-1">
        <Button
          variant={activeView === 'inventory' ? 'default' : 'ghost'}
          onClick={() => setActiveView('inventory')}
          className="flex-1"
        >
          <Package className="h-4 w-4 mr-2" />
          Inventory
        </Button>
        <Button
          variant={activeView === 'dispensing' ? 'default' : 'ghost'}
          onClick={() => setActiveView('dispensing')}
          className="flex-1"
        >
          <Pill className="h-4 w-4 mr-2" />
          Dispensing
        </Button>
        <Button
          variant={activeView === 'orders' ? 'default' : 'ghost'}
          onClick={() => setActiveView('orders')}
          className="flex-1"
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          Purchase Orders
        </Button>
      </div>

      {/* Inventory View */}
      {activeView === 'inventory' && (
        <div className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search medications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-48">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="adequate">Adequate</SelectItem>
                    <SelectItem value="low_stock">Low Stock</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="expiring_soon">Expiring Soon</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Inventory Table */}
          <Card>
            <CardHeader>
              <CardTitle>Medication Inventory</CardTitle>
              <CardDescription>Current stock levels and medication details</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Medication</TableHead>
                    <TableHead>Batch & Expiry</TableHead>
                    <TableHead>Stock Level</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{item.drugName}</p>
                          <p className="text-sm text-gray-600">{item.strength} {item.form}</p>
                          <p className="text-xs text-gray-500">{item.manufacturer}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{item.batchNumber}</p>
                          <p className="text-sm text-gray-600">
                            Exp: {new Date(item.expiryDate).toLocaleDateString('en-NG')}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{item.quantityInStock} units</p>
                          <p className="text-sm text-gray-600">Min: {item.reorderLevel}</p>
                          <p className="text-xs text-gray-500">₦{item.costPerUnit}/unit</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Package className="h-3 w-3" />
                          <span className="text-sm">{item.location}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(item.status)}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setSelectedMedication(item)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setShowReceiveModal(true)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Dispensing View */}
      {activeView === 'dispensing' && (
        <div className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search requests..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-48">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="verified">Verified</SelectItem>
                    <SelectItem value="dispensed">Dispensed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Dispensing Requests Table */}
          <Card>
            <CardHeader>
              <CardTitle>Dispensing Requests</CardTitle>
              <CardDescription>Patient medication requests requiring processing</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient & Location</TableHead>
                    <TableHead>Medication</TableHead>
                    <TableHead>Prescriber</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{request.patientName}</p>
                          <p className="text-sm text-gray-600">{request.patientMrn}</p>
                          <p className="text-xs text-gray-500">{request.ward} - {request.bed}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{request.medication}</p>
                          <p className="text-sm text-gray-600">{request.dose} {request.frequency}</p>
                          <p className="text-xs text-gray-500">Total: {request.totalQuantity} units</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-blue-500" />
                          <span className="text-sm">{request.prescribedBy}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getPriorityBadge(request.priority)}
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(request.status)}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {request.status === 'pending' && (
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => setShowDispenseModal(true)}
                            >
                              Verify
                            </Button>
                          )}
                          {request.status === 'verified' && (
                            <Button 
                              size="sm"
                              onClick={() => handleDispenseMedication()}
                            >
                              Dispense
                            </Button>
                          )}
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Purchase Orders View */}
      {activeView === 'orders' && (
        <Card>
          <CardHeader>
            <CardTitle>Purchase Orders</CardTitle>
            <CardDescription>Medication procurement and delivery tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {purchaseOrders.map((order) => (
                <div key={order.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-medium">{order.id}</h4>
                      <p className="text-sm text-gray-600">Supplier: {order.supplier}</p>
                      <p className="text-xs text-gray-500">
                        Ordered: {new Date(order.orderDate).toLocaleDateString('en-NG')} • 
                        Expected: {new Date(order.expectedDelivery).toLocaleDateString('en-NG')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{order.totalAmount}</p>
                      {getStatusBadge(order.status)}
                    </div>
                  </div>
                  <div className="space-y-2">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded text-sm">
                        <span>{item.drug}</span>
                        <span>Qty: {item.quantity} @ {item.unitCost}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Medication Detail Modal */}
      {selectedMedication && (
        <Dialog open={!!selectedMedication} onOpenChange={() => setSelectedMedication(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedMedication.drugName} - Inventory Details</DialogTitle>
              <DialogDescription>Complete medication information and stock history</DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Medication Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Brand Name:</span> {selectedMedication.drugName}</div>
                    <div><span className="font-medium">Generic:</span> {selectedMedication.genericName}</div>
                    <div><span className="font-medium">Strength:</span> {selectedMedication.strength}</div>
                    <div><span className="font-medium">Form:</span> {selectedMedication.form}</div>
                    <div><span className="font-medium">Manufacturer:</span> {selectedMedication.manufacturer}</div>
                    <div><span className="font-medium">Supplier:</span> {selectedMedication.supplier}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Stock Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Current Stock:</span> {selectedMedication.quantityInStock} units</div>
                    <div><span className="font-medium">Reorder Level:</span> {selectedMedication.reorderLevel} units</div>
                    <div><span className="font-medium">Cost per Unit:</span> ₦{selectedMedication.costPerUnit}</div>
                    <div><span className="font-medium">Location:</span> {selectedMedication.location}</div>
                    <div><span className="font-medium">Batch Number:</span> {selectedMedication.batchNumber}</div>
                    <div><span className="font-medium">Expiry Date:</span> {new Date(selectedMedication.expiryDate).toLocaleDateString('en-NG')}</div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setSelectedMedication(null)}>
                  Close
                </Button>
                <Button onClick={() => setShowReceiveModal(true)}>
                  Add Stock
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Dispense Modal */}
      <Dialog open={showDispenseModal} onOpenChange={setShowDispenseModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dispense Medication</DialogTitle>
            <DialogDescription>Verify and dispense medication to patient</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Patient</Label>
                <Input value="Chioma Okoro" disabled />
              </div>
              <div>
                <Label>Medication</Label>
                <Input value="Paracetamol 500mg" disabled />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Quantity to Dispense</Label>
                <Input type="number" value="30" />
              </div>
              <div>
                <Label>Batch Number</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select batch" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PCT2025A">PCT2025A (Exp: Dec 2025)</SelectItem>
                    <SelectItem value="PCT2025B">PCT2025B (Exp: Jan 2026)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Dispensing Notes</Label>
              <Textarea placeholder="Add any notes about the dispensing..." />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowDispenseModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleDispenseMedication}>
                Dispense Medication
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Receive Stock Modal */}
      <Dialog open={showReceiveModal} onOpenChange={setShowReceiveModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Receive Stock</DialogTitle>
            <DialogDescription>Add new stock to inventory</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Medication</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select medication" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="paracetamol">Paracetamol 500mg</SelectItem>
                  <SelectItem value="amoxicillin">Amoxicillin 250mg</SelectItem>
                  <SelectItem value="ibuprofen">Ibuprofen 400mg</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Quantity Received</Label>
                <Input type="number" placeholder="1000" />
              </div>
              <div>
                <Label>Batch Number</Label>
                <Input placeholder="PCT2025E" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Expiry Date</Label>
                <Input type="date" />
              </div>
              <div>
                <Label>Cost per Unit (₦)</Label>
                <Input type="number" placeholder="25.50" />
              </div>
            </div>
            <div>
              <Label>Supplier</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select supplier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fidson">Fidson Healthcare</SelectItem>
                  <SelectItem value="pharma-deko">Pharma Deko</SelectItem>
                  <SelectItem value="emzor">Emzor Pharmaceuticals</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowReceiveModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleReceiveStock}>
                Receive Stock
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Order Modal */}
      <Dialog open={showOrderModal} onOpenChange={setShowOrderModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create Purchase Order</DialogTitle>
            <DialogDescription>Generate new purchase order for medication restocking</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Supplier</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select supplier" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fidson">Fidson Healthcare</SelectItem>
                    <SelectItem value="pharma-deko">Pharma Deko</SelectItem>
                    <SelectItem value="emzor">Emzor Pharmaceuticals</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Expected Delivery</Label>
                <Input type="date" />
              </div>
            </div>
            <div>
              <Label>Order Items</Label>
              <div className="space-y-2 max-h-40 overflow-y-auto border rounded p-2">
                <div className="flex justify-between items-center p-2 border rounded">
                  <span>Paracetamol 500mg (500 units)</span>
                  <span>₦12,750</span>
                </div>
                <div className="flex justify-between items-center p-2 border rounded">
                  <span>Amoxicillin 250mg (300 units)</span>
                  <span>₦25,500</span>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-2">
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </Button>
            </div>
            <div className="bg-gray-50 p-3 rounded">
              <div className="flex justify-between font-medium">
                <span>Total Amount:</span>
                <span>₦38,250</span>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowOrderModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateOrder}>
                Create Order
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}