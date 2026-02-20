import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { 
  DollarSign,
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Package,
  FileText,
  Calendar,
  Download,
  Plus,
  Eye
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Purchase {
  id: string;
  purchaseOrderNumber: string;
  supplier: string;
  date: string;
  items: {
    drugName: string;
    quantity: number;
    unitCost: number;
    total: number;
  }[];
  subtotal: number;
  tax: number;
  total: number;
  paymentStatus: 'paid' | 'pending' | 'partial';
  paymentMethod?: string;
  invoiceNumber?: string;
}

interface Sale {
  id: string;
  receiptNumber: string;
  date: string;
  customer: string;
  type: 'walk-in' | 'prescription';
  items: {
    drugName: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentMethod: string;
  cashier: string;
}

export function PharmacyAccounting() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPeriod, setSelectedPeriod] = useState('today');
  const [showPurchaseDialog, setShowPurchaseDialog] = useState(false);

  // Mock data
  const accountingStats = {
    todaySales: 2450000,
    todayPurchases: 1200000,
    todayProfit: 1250000,
    monthlySales: 38500000,
    monthlyPurchases: 18200000,
    monthlyProfit: 20300000,
    outstandingPayables: 4500000,
    cashOnHand: 8750000
  };

  const recentPurchases: Purchase[] = [
    {
      id: "PO-001",
      purchaseOrderNumber: "PO-2024-0156",
      supplier: "Fidson Healthcare",
      date: "2024-10-20",
      items: [
        { drugName: "Paracetamol 500mg", quantity: 500, unitCost: 35, total: 17500 },
        { drugName: "Vitamin C 500mg", quantity: 300, unitCost: 18, total: 5400 }
      ],
      subtotal: 22900,
      tax: 1145,
      total: 24045,
      paymentStatus: 'paid',
      paymentMethod: 'Transfer',
      invoiceNumber: 'INV-FID-2024-089'
    },
    {
      id: "PO-002",
      purchaseOrderNumber: "PO-2024-0157",
      supplier: "Emzor Pharmaceutical",
      date: "2024-10-21",
      items: [
        { drugName: "Amoxicillin 250mg", quantity: 200, unitCost: 50, total: 10000 }
      ],
      subtotal: 10000,
      tax: 500,
      total: 10500,
      paymentStatus: 'pending',
      invoiceNumber: 'INV-EMZ-2024-234'
    }
  ];

  const recentSales: Sale[] = [
    {
      id: "SALE-001",
      receiptNumber: "RCP-2024-1245",
      date: "2024-10-23 14:30",
      customer: "Adebayo Ogundimu",
      type: 'walk-in',
      items: [
        { drugName: "Paracetamol 500mg", quantity: 10, unitPrice: 50, total: 500 },
        { drugName: "Vitamin C 500mg", quantity: 5, unitPrice: 25, total: 125 }
      ],
      subtotal: 625,
      discount: 0,
      tax: 31.25,
      total: 656.25,
      paymentMethod: 'Cash',
      cashier: 'Chinedu Okafor'
    },
    {
      id: "SALE-002",
      receiptNumber: "RCP-2024-1246",
      date: "2024-10-23 15:15",
      customer: "Ngozi Eze",
      type: 'prescription',
      items: [
        { drugName: "Amoxicillin 250mg", quantity: 15, unitPrice: 75, total: 1125 }
      ],
      subtotal: 1125,
      discount: 56.25,
      tax: 53.44,
      total: 1122.19,
      paymentMethod: 'Card',
      cashier: 'Chinedu Okafor'
    }
  ];

  const handleRecordPurchase = () => {
    toast.success('Purchase order recorded successfully');
    setShowPurchaseDialog(false);
  };

  const exportReport = (type: string) => {
    toast.info(`Generating ${type} report...`);
    setTimeout(() => {
      toast.success('Report downloaded successfully');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Accounting & Finance</h2>
          <p className="text-sm text-muted-foreground">Track purchases, sales, and financial performance</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => exportReport('financial')}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="card-green">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Sales</CardTitle>
            <ShoppingCart className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₦{(accountingStats.todaySales / 1000).toFixed(0)}k</div>
            <p className="text-xs mt-1 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +18.2% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card className="card-red">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Purchases</CardTitle>
            <Package className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₦{(accountingStats.todayPurchases / 1000).toFixed(0)}k</div>
            <p className="text-xs mt-1">Supplier payments</p>
          </CardContent>
        </Card>

        <Card className="card-blue">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Profit</CardTitle>
            <DollarSign className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₦{(accountingStats.todayProfit / 1000).toFixed(0)}k</div>
            <p className="text-xs mt-1">Net profit margin: 51%</p>
          </CardContent>
        </Card>

        <Card className="card-purple">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <TrendingUp className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₦{(accountingStats.monthlySales / 1000000).toFixed(1)}M</div>
            <p className="text-xs mt-1">October 2024</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for different sections */}
      <Card>
        <CardHeader>
          <CardTitle>Financial Records</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="sales">Sales</TabsTrigger>
              <TabsTrigger value="purchases">Purchases</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Monthly Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Total Sales:</span>
                      <span className="font-semibold">₦{(accountingStats.monthlySales / 1000000).toFixed(2)}M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Total Purchases:</span>
                      <span className="font-semibold">₦{(accountingStats.monthlyPurchases / 1000000).toFixed(2)}M</span>
                    </div>
                    <div className="flex justify-between border-t border-border pt-2">
                      <span className="text-sm font-medium">Net Profit:</span>
                      <span className="font-bold text-green-600">₦{(accountingStats.monthlyProfit / 1000000).toFixed(2)}M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Profit Margin:</span>
                      <span className="font-semibold">
                        {((accountingStats.monthlyProfit / accountingStats.monthlySales) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Cash Flow</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Cash on Hand:</span>
                      <span className="font-semibold">₦{(accountingStats.cashOnHand / 1000000).toFixed(2)}M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Outstanding Payables:</span>
                      <span className="font-semibold text-orange-600">₦{(accountingStats.outstandingPayables / 1000000).toFixed(2)}M</span>
                    </div>
                    <div className="flex justify-between border-t border-border pt-2">
                      <span className="text-sm font-medium">Available Cash:</span>
                      <span className="font-bold text-blue-600">
                        ₦{((accountingStats.cashOnHand - accountingStats.outstandingPayables) / 1000000).toFixed(2)}M
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="sales" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">Recent sales transactions</p>
                <Button variant="outline" size="sm" onClick={() => exportReport('sales')}>
                  <FileText className="mr-2 h-4 w-4" />
                  Export Sales
                </Button>
              </div>
              {recentSales.map((sale) => (
                <Card key={sale.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{sale.receiptNumber}</p>
                          <Badge variant={sale.type === 'walk-in' ? 'default' : 'secondary'}>
                            {sale.type}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Customer</p>
                            <p className="font-medium">{sale.customer}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Date & Time</p>
                            <p className="font-medium">{new Date(sale.date).toLocaleString('en-NG')}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Payment</p>
                            <p className="font-medium">{sale.paymentMethod}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Total</p>
                            <p className="font-bold text-green-600">₦{sale.total.toLocaleString('en-NG')}</p>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Items: {sale.items.map(item => `${item.drugName} (${item.quantity})`).join(', ')}
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="purchases" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">Purchase orders and supplier payments</p>
                <Dialog open={showPurchaseDialog} onOpenChange={setShowPurchaseDialog}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Record Purchase
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Record New Purchase</DialogTitle>
                      <DialogDescription>Enter supplier purchase details</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="supplier">Supplier</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select supplier" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="fidson">Fidson Healthcare</SelectItem>
                              <SelectItem value="emzor">Emzor Pharmaceutical</SelectItem>
                              <SelectItem value="gsk">GSK Nigeria</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="invoice">Invoice Number</Label>
                          <Input id="invoice" placeholder="INV-XXX-2024-XXX" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="date">Purchase Date</Label>
                          <Input id="date" type="date" />
                        </div>
                        <div>
                          <Label htmlFor="payment-method">Payment Method</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select method" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="cash">Cash</SelectItem>
                              <SelectItem value="transfer">Bank Transfer</SelectItem>
                              <SelectItem value="credit">Credit</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setShowPurchaseDialog(false)}>Cancel</Button>
                      <Button onClick={handleRecordPurchase}>Record Purchase</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
              {recentPurchases.map((purchase) => (
                <Card key={purchase.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{purchase.purchaseOrderNumber}</p>
                          <Badge 
                            variant={
                              purchase.paymentStatus === 'paid' ? 'default' : 
                              purchase.paymentStatus === 'pending' ? 'destructive' : 'secondary'
                            }
                          >
                            {purchase.paymentStatus}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Supplier</p>
                            <p className="font-medium">{purchase.supplier}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Date</p>
                            <p className="font-medium">{new Date(purchase.date).toLocaleDateString('en-NG')}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Invoice</p>
                            <p className="font-medium">{purchase.invoiceNumber}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Total</p>
                            <p className="font-bold text-red-600">₦{purchase.total.toLocaleString('en-NG')}</p>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Items: {purchase.items.map(item => `${item.drugName} (${item.quantity})`).join(', ')}
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="reports" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => exportReport('profit-loss')}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                        <TrendingUp className="h-6 w-6 text-green-500" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">Profit & Loss Statement</p>
                        <p className="text-sm text-muted-foreground">Revenue, expenses, and net profit</p>
                      </div>
                      <Download className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => exportReport('balance-sheet')}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <FileText className="h-6 w-6 text-blue-500" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">Balance Sheet</p>
                        <p className="text-sm text-muted-foreground">Assets, liabilities, and equity</p>
                      </div>
                      <Download className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => exportReport('cash-flow')}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
                        <DollarSign className="h-6 w-6 text-purple-500" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">Cash Flow Statement</p>
                        <p className="text-sm text-muted-foreground">Operating, investing, financing activities</p>
                      </div>
                      <Download className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => exportReport('tax')}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-orange-500/10 flex items-center justify-center">
                        <Calendar className="h-6 w-6 text-orange-500" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">Tax Report</p>
                        <p className="text-sm text-muted-foreground">VAT and tax compliance report</p>
                      </div>
                      <Download className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
