import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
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
  AlertTriangle,
  Printer,
  Barcode,
  DollarSign,
  CreditCard,
  Smartphone,
  Clock,
  Calendar,
  Tag
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface POSItem {
  id: string;
  drugCode: string;
  drugName: string;
  genericName: string;
  strength: string;
  form: string;
  batchNumber: string;
  expiryDate: string;
  unitPrice: number;
  quantity: number;
  discount: number;
  tax: number;
  subtotal: number;
  availableStock: number;
  barcode?: string;
}

interface Customer {
  id?: string;
  name: string;
  phone: string;
  email?: string;
  loyaltyPoints?: number;
  previousPurchases?: number;
}

interface POSTransaction {
  id: string;
  transactionNumber: string;
  timestamp: string;
  customer: Customer;
  items: POSItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  amountPaid: number;
  change: number;
  paymentMethod: 'cash' | 'card' | 'transfer' | 'pos';
  cashier: string;
  status: 'completed' | 'pending' | 'cancelled';
}

export function POSInterface() {
  const [cart, setCart] = useState<POSItem[]>([]);
  const [customer, setCustomer] = useState<Customer>({ name: '', phone: '', email: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [barcodeSearch, setBarcodeSearch] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'transfer' | 'pos'>('cash');
  const [amountReceived, setAmountReceived] = useState<number>(0);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [showReceiptDialog, setShowReceiptDialog] = useState(false);
  const [currentTransaction, setCurrentTransaction] = useState<POSTransaction | null>(null);
  const [discount, setDiscount] = useState<number>(0);
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');

  // Mock inventory - Nigerian pharmaceutical brands
  const inventory = [
    {
      id: "inv-001",
      drugCode: "PCM-500",
      drugName: "Paracetamol",
      genericName: "Acetaminophen",
      strength: "500mg",
      form: "Tablets",
      batchNumber: "PCM-2024-08-003",
      expiryDate: "2027-03-15",
      unitPrice: 50,
      availableStock: 450,
      barcode: "8901234567890"
    },
    {
      id: "inv-002",
      drugCode: "AMX-250",
      drugName: "Amoxicillin",
      genericName: "Amoxicillin",
      strength: "250mg",
      form: "Capsules",
      batchNumber: "AMX-2024-08-001",
      expiryDate: "2026-08-30",
      unitPrice: 75,
      availableStock: 120,
      barcode: "8901234567891"
    },
    {
      id: "inv-003",
      drugCode: "ORS-20",
      drugName: "ORS Sachets",
      genericName: "Oral Rehydration Salt",
      strength: "20.5g",
      form: "Sachets",
      batchNumber: "ORS-2024-08-001",
      expiryDate: "2026-12-30",
      unitPrice: 200,
      availableStock: 200,
      barcode: "8901234567892"
    },
    {
      id: "inv-004",
      drugCode: "VTC-500",
      drugName: "Vitamin C",
      genericName: "Ascorbic Acid",
      strength: "500mg",
      form: "Tablets",
      batchNumber: "VTC-2024-08-002",
      expiryDate: "2027-06-20",
      unitPrice: 25,
      availableStock: 300,
      barcode: "8901234567893"
    },
    {
      id: "inv-005",
      drugCode: "IBU-400",
      drugName: "Ibuprofen",
      genericName: "Ibuprofen",
      strength: "400mg",
      form: "Tablets",
      batchNumber: "IBU-2024-08-001",
      expiryDate: "2026-10-15",
      unitPrice: 60,
      availableStock: 250,
      barcode: "8901234567894"
    }
  ];

  const filteredInventory = inventory.filter(item =>
    item.drugName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.drugCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (inventoryItem: typeof inventory[0]) => {
    const existingItem = cart.find(item => item.id === inventoryItem.id);
    
    if (existingItem) {
      if (existingItem.quantity >= inventoryItem.availableStock) {
        toast.error('Cannot exceed available stock');
        return;
      }
      updateQuantity(inventoryItem.id, existingItem.quantity + 1);
    } else {
      const newItem: POSItem = {
        id: inventoryItem.id,
        drugCode: inventoryItem.drugCode,
        drugName: inventoryItem.drugName,
        genericName: inventoryItem.genericName,
        strength: inventoryItem.strength,
        form: inventoryItem.form,
        batchNumber: inventoryItem.batchNumber,
        expiryDate: inventoryItem.expiryDate,
        unitPrice: inventoryItem.unitPrice,
        quantity: 1,
        discount: 0,
        tax: 0,
        subtotal: inventoryItem.unitPrice,
        availableStock: inventoryItem.availableStock,
        barcode: inventoryItem.barcode
      };
      setCart([...cart, newItem]);
      toast.success(`${inventoryItem.drugName} added to cart`);
    }
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    setCart(cart.map(item => {
      if (item.id === itemId) {
        const quantity = Math.max(1, Math.min(newQuantity, item.availableStock));
        return {
          ...item,
          quantity,
          subtotal: item.unitPrice * quantity
        };
      }
      return item;
    }));
  };

  const removeFromCart = (itemId: string) => {
    setCart(cart.filter(item => item.id !== itemId));
    toast.info('Item removed from cart');
  };

  const calculateTotals = () => {
    const subtotal = cart.reduce((sum, item) => sum + item.subtotal, 0);
    const discountAmount = discountType === 'percentage' 
      ? (subtotal * discount) / 100 
      : discount;
    const taxAmount = ((subtotal - discountAmount) * 5) / 100; // 5% VAT
    const total = subtotal - discountAmount + taxAmount;
    
    return { subtotal, discountAmount, taxAmount, total };
  };

  const handleBarcodeSearch = (barcode: string) => {
    const item = inventory.find(inv => inv.barcode === barcode);
    if (item) {
      addToCart(item);
      setBarcodeSearch('');
    } else {
      toast.error('Product not found');
    }
  };

  const handlePayment = () => {
    if (cart.length === 0) {
      toast.error('Cart is empty');
      return;
    }
    if (!customer.name || !customer.phone) {
      toast.error('Please enter customer details');
      return;
    }
    setShowPaymentDialog(true);
  };

  const completeTransaction = () => {
    const { total } = calculateTotals();
    
    if (paymentMethod === 'cash' && amountReceived < total) {
      toast.error('Insufficient amount received');
      return;
    }

    const transaction: POSTransaction = {
      id: `TRX-${Date.now()}`,
      transactionNumber: `POS-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
      timestamp: new Date().toISOString(),
      customer,
      items: cart,
      subtotal: calculateTotals().subtotal,
      discount: calculateTotals().discountAmount,
      tax: calculateTotals().taxAmount,
      total,
      amountPaid: paymentMethod === 'cash' ? amountReceived : total,
      change: paymentMethod === 'cash' ? Math.max(0, amountReceived - total) : 0,
      paymentMethod,
      cashier: 'Chinedu Okafor',
      status: 'completed'
    };

    setCurrentTransaction(transaction);
    setShowPaymentDialog(false);
    setShowReceiptDialog(true);
    
    toast.success('Transaction completed successfully!');
  };

  const printReceipt = () => {
    toast.info('🖨️ Printing receipt to thermal printer...');
    // Integration point for thermal printer
    setTimeout(() => {
      toast.success('Receipt printed successfully!');
    }, 1500);
  };

  const printLabel = (item: POSItem) => {
    toast.info('🏷️ Printing drug label...');
    // Integration point for label printer
    setTimeout(() => {
      toast.success(`Label printed for ${item.drugName}`);
    }, 1500);
  };

  const clearCart = () => {
    setCart([]);
    setCustomer({ name: '', phone: '', email: '' });
    setDiscount(0);
    setAmountReceived(0);
    setCurrentTransaction(null);
    setShowReceiptDialog(false);
  };

  const { subtotal, discountAmount, taxAmount, total } = calculateTotals();

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Point of Sale</h2>
          <p className="text-sm text-muted-foreground">Process walk-in sales and OTC purchases</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={clearCart}>
            <Trash2 className="mr-2 h-4 w-4" />
            Clear All
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product Selection & Search */}
        <div className="lg:col-span-2 space-y-4">
          {/* Barcode Scanner */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Barcode className="h-5 w-5" />
                Barcode Scanner
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Input
                  placeholder="Scan or enter barcode..."
                  value={barcodeSearch}
                  onChange={(e) => setBarcodeSearch(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleBarcodeSearch(barcodeSearch);
                    }
                  }}
                />
                <Button onClick={() => handleBarcodeSearch(barcodeSearch)}>
                  <Barcode className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Product Search */}
          <Card>
            <CardHeader>
              <CardTitle>Product Search</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, generic name, or code..."
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto">
                {filteredInventory.map((item) => (
                  <Card key={item.id} className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => addToCart(item)}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <p className="font-medium">{item.drugName}</p>
                          <p className="text-xs text-muted-foreground">{item.genericName}</p>
                          <p className="text-xs text-muted-foreground">{item.strength} - {item.form}</p>
                        </div>
                        <Badge variant={item.availableStock > 50 ? "default" : "destructive"}>
                          {item.availableStock}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold">₦{item.unitPrice.toLocaleString('en-NG')}</span>
                        <Button size="sm" variant="ghost" onClick={(e) => {
                          e.stopPropagation();
                          addToCart(item);
                        }}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Cart & Checkout */}
        <div className="space-y-4">
          {/* Customer Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Customer Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label htmlFor="customer-name">Name</Label>
                <Input
                  id="customer-name"
                  placeholder="Customer name"
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="customer-phone">Phone</Label>
                <Input
                  id="customer-phone"
                  placeholder="0801 234 5678"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="customer-email">Email (Optional)</Label>
                <Input
                  id="customer-email"
                  type="email"
                  placeholder="customer@email.com"
                  value={customer.email || ''}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Cart Items */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Cart ({cart.length} items)
              </CardTitle>
            </CardHeader>
            <CardContent>
              {cart.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Cart is empty</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[300px] overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.id} className="border border-border rounded-lg p-3">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{item.drugName}</p>
                          <p className="text-xs text-muted-foreground">{item.strength}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <div className="text-right">
                          <p className="text-sm">₦{item.unitPrice.toLocaleString('en-NG')}</p>
                          <p className="text-xs font-semibold">₦{item.subtotal.toLocaleString('en-NG')}</p>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full mt-2"
                        onClick={() => printLabel(item)}
                      >
                        <Tag className="h-3 w-3 mr-1" />
                        Print Label
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Totals & Discount */}
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Discount Input */}
              <div className="flex gap-2">
                <div className="flex-1">
                  <Label htmlFor="discount">Discount</Label>
                  <Input
                    id="discount"
                    type="number"
                    placeholder="0"
                    value={discount || ''}
                    onChange={(e) => setDiscount(Number(e.target.value))}
                  />
                </div>
                <div className="w-24">
                  <Label>Type</Label>
                  <Select value={discountType} onValueChange={(value: 'percentage' | 'fixed') => setDiscountType(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">%</SelectItem>
                      <SelectItem value="fixed">₦</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>₦{subtotal.toLocaleString('en-NG')}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Discount:</span>
                  <span>-₦{discountAmount.toLocaleString('en-NG')}</span>
                </div>
                <div className="flex justify-between">
                  <span>VAT (5%):</span>
                  <span>₦{taxAmount.toLocaleString('en-NG')}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>₦{total.toLocaleString('en-NG')}</span>
                </div>
              </div>

              <Button 
                className="w-full" 
                size="lg"
                onClick={handlePayment}
                disabled={cart.length === 0}
              >
                <CheckCircle className="mr-2 h-5 w-5" />
                Process Payment
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Payment Processing</DialogTitle>
            <DialogDescription>
              Select payment method and complete transaction
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label>Payment Method</Label>
              <Tabs value={paymentMethod} onValueChange={(value: any) => setPaymentMethod(value)}>
                <TabsList className="grid grid-cols-4 w-full">
                  <TabsTrigger value="cash">
                    <DollarSign className="h-4 w-4" />
                  </TabsTrigger>
                  <TabsTrigger value="card">
                    <CreditCard className="h-4 w-4" />
                  </TabsTrigger>
                  <TabsTrigger value="pos">
                    <Smartphone className="h-4 w-4" />
                  </TabsTrigger>
                  <TabsTrigger value="transfer">
                    Transfer
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="p-4 bg-muted rounded-lg">
              <div className="flex justify-between mb-2">
                <span className="text-sm">Total Amount:</span>
                <span className="text-lg font-bold">₦{total.toLocaleString('en-NG')}</span>
              </div>
            </div>

            {paymentMethod === 'cash' && (
              <div>
                <Label htmlFor="amount-received">Amount Received</Label>
                <Input
                  id="amount-received"
                  type="number"
                  placeholder="Enter amount"
                  value={amountReceived || ''}
                  onChange={(e) => setAmountReceived(Number(e.target.value))}
                />
                {amountReceived > 0 && (
                  <div className="mt-2 p-3 bg-green-50 dark:bg-green-950/30 rounded-lg">
                    <div className="flex justify-between text-sm">
                      <span>Change:</span>
                      <span className="font-bold">
                        ₦{Math.max(0, amountReceived - total).toLocaleString('en-NG')}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            <Button className="w-full" onClick={completeTransaction}>
              Complete Transaction
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Receipt Dialog */}
      <Dialog open={showReceiptDialog} onOpenChange={setShowReceiptDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Transaction Complete</DialogTitle>
            <DialogDescription>
              Receipt #{currentTransaction?.transactionNumber}
            </DialogDescription>
          </DialogHeader>
          
          {currentTransaction && (
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg space-y-2 text-sm">
                <div className="text-center border-b border-border pb-2">
                  <p className="font-bold">MedPlus Pharmacy</p>
                  <p className="text-xs">Victoria Island, Lagos</p>
                  <p className="text-xs">{new Date(currentTransaction.timestamp).toLocaleString('en-NG')}</p>
                </div>

                <div className="border-b border-border pb-2">
                  <p><strong>Customer:</strong> {currentTransaction.customer.name}</p>
                  <p><strong>Phone:</strong> {currentTransaction.customer.phone}</p>
                  <p><strong>Cashier:</strong> {currentTransaction.cashier}</p>
                </div>

                <div className="space-y-1">
                  {currentTransaction.items.map((item, index) => (
                    <div key={index} className="flex justify-between text-xs">
                      <span>{item.drugName} x{item.quantity}</span>
                      <span>₦{item.subtotal.toLocaleString('en-NG')}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-2 space-y-1">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>₦{currentTransaction.subtotal.toLocaleString('en-NG')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Discount:</span>
                    <span>-₦{currentTransaction.discount.toLocaleString('en-NG')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>VAT:</span>
                    <span>₦{currentTransaction.tax.toLocaleString('en-NG')}</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span>Total:</span>
                    <span>₦{currentTransaction.total.toLocaleString('en-NG')}</span>
                  </div>
                  {currentTransaction.paymentMethod === 'cash' && (
                    <>
                      <div className="flex justify-between">
                        <span>Paid:</span>
                        <span>₦{currentTransaction.amountPaid.toLocaleString('en-NG')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Change:</span>
                        <span>₦{currentTransaction.change.toLocaleString('en-NG')}</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="text-center text-xs border-t border-border pt-2">
                  <p>Thank you for your patronage!</p>
                  <p>Visit us again</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1" onClick={printReceipt}>
                  <Printer className="mr-2 h-4 w-4" />
                  Print Receipt
                </Button>
                <Button variant="outline" className="flex-1" onClick={clearCart}>
                  New Sale
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
