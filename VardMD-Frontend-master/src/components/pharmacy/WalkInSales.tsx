import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { 
  Plus, 
  Minus, 
  Trash2, 
  ShoppingCart, 
  Receipt, 
  User, 
  Package,
  Search,
  CheckCircle,
  AlertTriangle
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { SalesReceipt } from "./SalesReceipt";

// Walk-in customer interface
interface WalkInCustomer {
  name: string;
  phone: string;
  email?: string;
  address?: string;
}

// Sales item interface
interface SalesItem {
  id: string;
  medicationName: string;
  genericName: string;
  strength: string;
  form: string;
  batchNumber: string;
  expiryDate: string;
  unitPrice: number;
  quantity: number;
  maxQuantity: number; // Available stock
  supplier: string;
}

// Sales transaction interface
interface SalesTransaction {
  id: string;
  customer: WalkInCustomer;
  items: SalesItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'transfer';
  amountPaid: number;
  change: number;
  dispensedBy: string;
  timestamp: string;
  location: string;
  transactionType: 'walk-in';
}

export function WalkInSales() {
  const [customer, setCustomer] = useState<WalkInCustomer>({
    name: '',
    phone: '',
    email: '',
    address: ''
  });
  
  const [selectedItems, setSelectedItems] = useState<SalesItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'transfer'>('cash');
  const [amountPaid, setAmountPaid] = useState<number>(0);
  const [showReceipt, setShowReceipt] = useState(false);
  const [currentTransaction, setCurrentTransaction] = useState<SalesTransaction | null>(null);

  // Mock inventory data - Nigerian pharmaceutical brands
  const [availableInventory] = useState([
    {
      id: "inv-001",
      medicationName: "Paracetamol",
      genericName: "Acetaminophen",
      strength: "500mg",
      form: "Tablets",
      batchNumber: "PCM-2024-08-003",
      expiryDate: "2027-03-15",
      unitPrice: 50,
      stockQuantity: 450,
      supplier: "Fidson Healthcare"
    },
    {
      id: "inv-002",
      medicationName: "Amoxicillin",
      genericName: "Amoxicillin",
      strength: "250mg",
      form: "Capsules",
      batchNumber: "AMX-2024-08-001",
      expiryDate: "2026-08-30",
      unitPrice: 75,
      stockQuantity: 120,
      supplier: "Emzor Pharmaceutical Industries"
    },
    {
      id: "inv-003",
      medicationName: "ORS Sachets",
      genericName: "Oral Rehydration Salt",
      strength: "20.5g",
      form: "Sachets",
      batchNumber: "ORS-2024-08-001",
      expiryDate: "2026-12-30",
      unitPrice: 200,
      stockQuantity: 200,
      supplier: "Therapeutic Laboratories"
    },
    {
      id: "inv-004",
      medicationName: "Vitamin C",
      genericName: "Ascorbic Acid",
      strength: "500mg",
      form: "Tablets",
      batchNumber: "VTC-2024-08-002",
      expiryDate: "2027-06-20",
      unitPrice: 25,
      stockQuantity: 300,
      supplier: "Juhel Nigeria Limited"
    },
    {
      id: "inv-005",
      medicationName: "Ibuprofen",
      genericName: "Ibuprofen",
      strength: "400mg",
      form: "Tablets",
      batchNumber: "IBU-2024-08-001",
      expiryDate: "2026-10-15",
      unitPrice: 60,
      stockQuantity: 250,
      supplier: "GSK Nigeria"
    },
    {
      id: "inv-006",
      medicationName: "Chloroquine",
      genericName: "Chloroquine Phosphate",
      strength: "250mg",
      form: "Tablets",
      batchNumber: "CHL-2024-08-001",
      expiryDate: "2026-09-15",
      unitPrice: 40,
      stockQuantity: 180,
      supplier: "May & Baker Nigeria"
    },
    {
      id: "inv-007",
      medicationName: "Tetracycline",
      genericName: "Tetracycline HCl",
      strength: "250mg",
      form: "Capsules",
      batchNumber: "TET-2024-08-001",
      expiryDate: "2026-11-20",
      unitPrice: 85,
      stockQuantity: 150,
      supplier: "Pfizer Nigeria"
    },
    {
      id: "inv-008",
      medicationName: "Multivitamin",
      genericName: "Multivitamin Complex",
      strength: "Various",
      form: "Tablets",
      batchNumber: "MVT-2024-08-001",
      expiryDate: "2027-01-15",
      unitPrice: 150,
      stockQuantity: 100,
      supplier: "Emzor Pharmaceutical Industries"
    }
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const filteredInventory = availableInventory.filter(item =>
    item.medicationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.genericName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addItemToCart = (inventoryItem: typeof availableInventory[0]) => {
    const existingItem = selectedItems.find(item => item.id === inventoryItem.id);
    
    if (existingItem) {
      if (existingItem.quantity < inventoryItem.stockQuantity) {
        setSelectedItems(items =>
          items.map(item =>
            item.id === inventoryItem.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        );
        toast.success(`Increased quantity for ${inventoryItem.medicationName}`);
      } else {
        toast.error(`Cannot exceed available stock (${inventoryItem.stockQuantity})`);
      }
    } else {
      const newItem: SalesItem = {
        id: inventoryItem.id,
        medicationName: inventoryItem.medicationName,
        genericName: inventoryItem.genericName,
        strength: inventoryItem.strength,
        form: inventoryItem.form,
        batchNumber: inventoryItem.batchNumber,
        expiryDate: inventoryItem.expiryDate,
        unitPrice: inventoryItem.unitPrice,
        quantity: 1,
        maxQuantity: inventoryItem.stockQuantity,
        supplier: inventoryItem.supplier
      };
      setSelectedItems(prev => [...prev, newItem]);
      toast.success(`Added ${inventoryItem.medicationName} to cart`);
    }
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    const item = selectedItems.find(item => item.id === itemId);
    if (!item) return;

    if (newQuantity > item.maxQuantity) {
      toast.error(`Cannot exceed available stock (${item.maxQuantity})`);
      return;
    }

    if (newQuantity <= 0) {
      removeItem(itemId);
      return;
    }

    setSelectedItems(items =>
      items.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (itemId: string) => {
    setSelectedItems(items => items.filter(item => item.id !== itemId));
    toast.info("Item removed from cart");
  };

  const calculateSubtotal = () => {
    return selectedItems.reduce((total, item) => total + (item.unitPrice * item.quantity), 0);
  };

  const calculateTax = () => {
    // 7.5% VAT in Nigeria
    return calculateSubtotal() * 0.075;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const calculateChange = () => {
    return Math.max(0, amountPaid - calculateTotal());
  };

  const isTransactionValid = () => {
    return (
      customer.name.trim() !== '' &&
      customer.phone.trim() !== '' &&
      selectedItems.length > 0 &&
      amountPaid >= calculateTotal()
    );
  };

  const processSale = () => {
    if (!isTransactionValid()) {
      toast.error("Please complete all required fields and ensure payment is sufficient");
      return;
    }

    const transaction: SalesTransaction = {
      id: `TXN-${Date.now()}`,
      customer,
      items: selectedItems,
      subtotal: calculateSubtotal(),
      tax: calculateTax(),
      total: calculateTotal(),
      paymentMethod,
      amountPaid,
      change: calculateChange(),
      dispensedBy: "Pharm. Blessing Okoro", // Current user
      timestamp: new Date().toISOString(),
      location: "VardMD Pharmacy, Victoria Island, Lagos",
      transactionType: 'walk-in'
    };

    setCurrentTransaction(transaction);
    setShowReceipt(true);
    
    // Reset form after successful transaction
    setCustomer({ name: '', phone: '', email: '', address: '' });
    setSelectedItems([]);
    setAmountPaid(0);
    
    toast.success(`Sale completed successfully! Transaction ID: ${transaction.id}`);
  };

  const clearCart = () => {
    setSelectedItems([]);
    toast.info("Cart cleared");
  };

  if (showReceipt && currentTransaction) {
    return (
      <SalesReceipt 
        transaction={currentTransaction}
        onClose={() => setShowReceipt(false)}
        onNewSale={() => {
          setShowReceipt(false);
          setCurrentTransaction(null);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2>Walk-In Sales</h2>
          <p className="text-muted-foreground">Process over-the-counter medication sales</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={clearCart} disabled={selectedItems.length === 0}>
            <Trash2 className="h-4 w-4 mr-2" />
            Clear Cart
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Customer Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Customer Information
            </CardTitle>
            <CardDescription>Required for receipt and records</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="customer-name">Full Name *</Label>
              <Input
                id="customer-name"
                value={customer.name}
                onChange={(e) => setCustomer(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter customer's full name"
                required
              />
            </div>
            <div>
              <Label htmlFor="customer-phone">Phone Number *</Label>
              <Input
                id="customer-phone"
                value={customer.phone}
                onChange={(e) => setCustomer(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="+234 XXX XXX XXXX"
                required
              />
            </div>
            <div>
              <Label htmlFor="customer-email">Email Address</Label>
              <Input
                id="customer-email"
                type="email"
                value={customer.email}
                onChange={(e) => setCustomer(prev => ({ ...prev, email: e.target.value }))}
                placeholder="customer@email.com"
              />
            </div>
            <div>
              <Label htmlFor="customer-address">Address</Label>
              <Input
                id="customer-address"
                value={customer.address}
                onChange={(e) => setCustomer(prev => ({ ...prev, address: e.target.value }))}
                placeholder="Customer address"
              />
            </div>
          </CardContent>
        </Card>

        {/* Medication Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Available Medications
            </CardTitle>
            <CardDescription>Search and add items to cart</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search medications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <div className="max-h-96 overflow-y-auto space-y-2">
                {filteredInventory.map((item) => (
                  <div key={item.id} className="border rounded-lg p-3">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{item.medicationName}</h4>
                        <p className="text-sm text-muted-foreground">
                          {item.strength} {item.form}
                        </p>
                        <p className="text-sm text-green-600 font-medium">
                          {formatCurrency(item.unitPrice)}
                        </p>
                      </div>
                      <Button 
                        size="sm" 
                        onClick={() => addItemToCart(item)}
                        disabled={item.stockQuantity === 0}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">
                        Stock: {item.stockQuantity}
                      </span>
                      <Badge variant={item.stockQuantity > 50 ? "default" : "secondary"}>
                        {item.supplier}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Shopping Cart and Payment */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Shopping Cart ({selectedItems.length})
            </CardTitle>
            <CardDescription>Review items and process payment</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedItems.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No items in cart</p>
              </div>
            ) : (
              <>
                <div className="max-h-64 overflow-y-auto space-y-3">
                  {selectedItems.map((item) => (
                    <div key={item.id} className="border rounded-lg p-3">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <h5 className="font-medium text-sm">{item.medicationName}</h5>
                          <p className="text-xs text-muted-foreground">
                            {item.strength} {item.form}
                          </p>
                          <p className="text-sm font-medium text-green-600">
                            {formatCurrency(item.unitPrice * item.quantity)}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 0)}
                          className="w-16 text-center"
                          min="1"
                          max={item.maxQuantity}
                        />
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Order Summary */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span>{formatCurrency(calculateSubtotal())}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>VAT (7.5%):</span>
                    <span>{formatCurrency(calculateTax())}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium">
                    <span>Total:</span>
                    <span>{formatCurrency(calculateTotal())}</span>
                  </div>
                </div>

                <Separator />

                {/* Payment Section */}
                <div className="space-y-4">
                  <div>
                    <Label>Payment Method</Label>
                    <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">Cash</SelectItem>
                        <SelectItem value="card">Card/POS</SelectItem>
                        <SelectItem value="transfer">Bank Transfer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Amount Paid</Label>
                    <Input
                      type="number"
                      value={amountPaid || ''}
                      onChange={(e) => setAmountPaid(parseFloat(e.target.value) || 0)}
                      placeholder="Enter amount paid"
                      min="0"
                      step="0.01"
                    />
                  </div>

                  {amountPaid > 0 && (
                    <div className="flex justify-between text-sm">
                      <span>Change:</span>
                      <span className={calculateChange() >= 0 ? "text-green-600" : "text-red-600"}>
                        {formatCurrency(calculateChange())}
                      </span>
                    </div>
                  )}

                  {amountPaid < calculateTotal() && amountPaid > 0 && (
                    <div className="flex items-center gap-2 text-red-600 text-sm">
                      <AlertTriangle className="h-4 w-4" />
                      <span>Insufficient payment</span>
                    </div>
                  )}
                </div>

                <Button 
                  onClick={processSale}
                  disabled={!isTransactionValid()}
                  className="w-full"
                >
                  <Receipt className="h-4 w-4 mr-2" />
                  Process Sale & Print Receipt
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}