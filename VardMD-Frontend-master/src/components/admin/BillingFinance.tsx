import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Switch } from "../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { 
  CreditCard,
  DollarSign,
  FileText,
  Search,
  Filter,
  Download,
  Calendar,
  User,
  Activity,
  AlertTriangle,
  CheckCircle,
  Eye,
  Clock,
  Plus,
  Edit,
  Send,
  Receipt,
  RefreshCw,
  Building,
  Phone,
  Mail,
  Printer,
  Archive,
  MoreVertical,
  TrendingUp,
  PieChart,
  BarChart3,
  Wallet,
  Shield,
  Users,
  Settings
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function BillingFinance() {
  const [activeTab, setActiveTab] = useState("invoices");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("30");
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [selectedPayment, setSelectedPayment] = useState<any>(null);
  const [showNewInvoiceDialog, setShowNewInvoiceDialog] = useState(false);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [showAdjustmentDialog, setShowAdjustmentDialog] = useState(false);
  const [showReportsDialog, setShowReportsDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Mock billing data with Nigerian context
  const [invoices] = useState([
    {
      id: "INV-2025-001",
      invoiceNumber: "INV-2025-001",
      patientId: "PAT-001",
      patientName: "Adunni Ogbonna",
      patientPhone: "+234-803-123-4567",
      patientEmail: "adunni.ogbonna@gmail.com",
      amount: 45000,
      paidAmount: 45000,
      balanceDue: 0,
      status: "paid",
      dueDate: "2025-01-15",
      issueDate: "2025-01-01",
      services: [
        { name: "General Consultation", amount: 15000, quantity: 1 },
        { name: "Blood Test (FBC)", amount: 8000, quantity: 1 },
        { name: "ECG", amount: 12000, quantity: 1 },
        { name: "Prescription Drugs", amount: 10000, quantity: 1 }
      ],
      insurancePolicy: {
        provider: "AIICO Insurance",
        policyNumber: "AIC-2024-78901",
        coverage: 80,
        copay: 9000
      },
      payments: [
        {
          id: "PAY-001",
          amount: 36000,
          method: "paystack",
          reference: "PS_20250101_001",
          paidBy: "insurance",
          date: "2025-01-02"
        },
        {
          id: "PAY-002",
          amount: 9000,
          method: "paystack",
          reference: "PS_20250102_002",
          paidBy: "patient",
          date: "2025-01-02"
        }
      ]
    },
    {
      id: "INV-2025-002",
      invoiceNumber: "INV-2025-002",
      patientId: "PAT-002",
      patientName: "Dr. Emeka Okafor",
      patientPhone: "+234-805-987-6543",
      patientEmail: "emeka.okafor@yahoo.com",
      amount: 125000,
      paidAmount: 75000,
      balanceDue: 50000,
      status: "partially_paid",
      dueDate: "2025-01-20",
      issueDate: "2025-01-05",
      services: [
        { name: "Specialist Consultation", amount: 35000, quantity: 1 },
        { name: "MRI Scan", amount: 80000, quantity: 1 },
        { name: "Lab Panel Extended", amount: 10000, quantity: 1 }
      ],
      insurancePolicy: null,
      payments: [
        {
          id: "PAY-003",
          amount: 75000,
          method: "bank_transfer",
          reference: "TRF_20250106_001",
          paidBy: "patient",
          date: "2025-01-06"
        }
      ]
    },
    {
      id: "INV-2025-003",
      invoiceNumber: "INV-2025-003",
      patientId: "PAT-003",
      patientName: "Mrs. Fatima Ibrahim",
      patientPhone: "+234-807-555-4444",
      patientEmail: "fatima.ibrahim@hotmail.com",
      amount: 28000,
      paidAmount: 0,
      balanceDue: 28000,
      status: "unpaid",
      dueDate: "2025-01-25",
      issueDate: "2025-01-10",
      services: [
        { name: "Routine Check-up", amount: 12000, quantity: 1 },
        { name: "Blood Pressure Monitoring", amount: 6000, quantity: 1 },
        { name: "Diabetes Screening", amount: 10000, quantity: 1 }
      ],
      insurancePolicy: {
        provider: "LASACO Assurance",
        policyNumber: "LAS-2024-56789",
        coverage: 70,
        copay: 8400
      },
      payments: []
    }
  ]);

  const [payments] = useState([
    {
      id: "PAY-001",
      invoiceId: "INV-2025-001",
      patientName: "Adunni Ogbonna",
      amount: 36000,
      method: "paystack",
      type: "card",
      reference: "PS_20250101_001",
      status: "successful",
      paidBy: "insurance",
      date: "2025-01-02",
      processingFee: 720,
      netAmount: 35280
    },
    {
      id: "PAY-002",
      invoiceId: "INV-2025-001",
      patientName: "Adunni Ogbonna",
      amount: 9000,
      method: "paystack",
      type: "ussd",
      reference: "PS_20250102_002",
      status: "successful",
      paidBy: "patient",
      date: "2025-01-02",
      processingFee: 180,
      netAmount: 8820
    },
    {
      id: "PAY-003",
      invoiceId: "INV-2025-002",
      patientName: "Dr. Emeka Okafor",
      amount: 75000,
      method: "bank_transfer",
      type: "transfer",
      reference: "TRF_20250106_001",
      status: "successful",
      paidBy: "patient",
      date: "2025-01-06",
      processingFee: 52.5,
      netAmount: 74947.5
    }
  ]);

  const [billingAdjustments] = useState([
    {
      id: "ADJ-001",
      invoiceId: "INV-2024-987",
      patientName: "Ibrahim Yusuf",
      type: "refund",
      amount: 15000,
      reason: "Service not rendered due to equipment malfunction",
      status: "approved",
      requestedBy: "Dr. Sarah Ahmed",
      approvedBy: "Finance Manager",
      date: "2025-01-03"
    },
    {
      id: "ADJ-002",
      invoiceId: "INV-2024-988",
      patientName: "Grace Nwosu",
      type: "discount",
      amount: 5000,
      reason: "Senior citizen discount (65+ years)",
      status: "approved",
      requestedBy: "Reception Staff",
      approvedBy: "Admin Manager",
      date: "2025-01-04"
    }
  ]);

  // Billing statistics
  const billingStats = {
    totalRevenue: invoices.reduce((sum, inv) => sum + inv.paidAmount, 0),
    outstandingAmount: invoices.reduce((sum, inv) => sum + inv.balanceDue, 0),
    totalInvoices: invoices.length,
    paidInvoices: invoices.filter(inv => inv.status === 'paid').length,
    unpaidInvoices: invoices.filter(inv => inv.status === 'unpaid').length,
    partiallyPaidInvoices: invoices.filter(inv => inv.status === 'partially_paid').length,
    totalPayments: payments.length,
    successfulPayments: payments.filter(pay => pay.status === 'successful').length,
    processingFees: payments.reduce((sum, pay) => sum + pay.processingFee, 0)
  };

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = invoice.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || invoice.status === statusFilter;
    
    const invoiceDate = new Date(invoice.issueDate);
    const daysAgo = parseInt(dateFilter);
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysAgo);
    const matchesDate = daysAgo === 0 || invoiceDate >= cutoffDate;
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      paid: 'default',
      unpaid: 'destructive',
      partially_paid: 'secondary',
      cancelled: 'outline'
    };
    const labels = {
      paid: 'Paid',
      unpaid: 'Unpaid',
      partially_paid: 'Partially Paid',
      cancelled: 'Cancelled'
    };
    return <Badge variant={variants[status as keyof typeof variants]}>{labels[status as keyof typeof labels]}</Badge>;
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'paystack':
        return <CreditCard className="h-4 w-4 text-blue-500" />;
      case 'bank_transfer':
        return <Building className="h-4 w-4 text-green-500" />;
      case 'cash':
        return <Wallet className="h-4 w-4 text-yellow-500" />;
      case 'pos':
        return <CreditCard className="h-4 w-4 text-purple-500" />;
      default:
        return <DollarSign className="h-4 w-4 text-gray-500" />;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN'
    }).format(amount);
  };

  const handleSendInvoice = (invoice: any) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success(`Invoice ${invoice.invoiceNumber} sent to ${invoice.patientEmail}`);
    }, 1500);
  };

  const handleProcessPayment = (invoice: any) => {
    setSelectedInvoice(invoice);
    setShowPaymentDialog(true);
  };

  const handleCreateAdjustment = (invoice: any) => {
    setSelectedInvoice(invoice);
    setShowAdjustmentDialog(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1>Billing & Finance Management</h1>
          <p className="text-muted-foreground">Comprehensive billing, payments, and financial operations</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowReportsDialog(true)}>
            <BarChart3 className="h-4 w-4 mr-2" />
            Financial Reports
          </Button>
          <Button onClick={() => setShowNewInvoiceDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Invoice
          </Button>
        </div>
      </div>

      {/* Financial Overview Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold text-green-600">{formatCurrency(billingStats.totalRevenue)}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              MTD: +{formatCurrency(Math.floor(billingStats.totalRevenue * 0.3))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Outstanding</p>
                <p className="text-2xl font-bold text-orange-600">{formatCurrency(billingStats.outstandingAmount)}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-500" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              {billingStats.unpaidInvoices} unpaid invoices
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Invoices</p>
                <p className="text-2xl font-bold">{billingStats.totalInvoices}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-500" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              {billingStats.paidInvoices} paid this month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Payments</p>
                <p className="text-2xl font-bold text-green-600">{billingStats.totalPayments}</p>
              </div>
              <CreditCard className="h-8 w-8 text-green-500" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              {billingStats.successfulPayments} successful
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Processing Fees</p>
                <p className="text-2xl font-bold">{formatCurrency(billingStats.processingFees)}</p>
              </div>
              <Settings className="h-8 w-8 text-purple-500" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              Paystack charges
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Collection Rate</p>
                <p className="text-2xl font-bold text-blue-600">
                  {Math.round((billingStats.totalRevenue / (billingStats.totalRevenue + billingStats.outstandingAmount)) * 100)}%
                </p>
              </div>
              <PieChart className="h-8 w-8 text-blue-500" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              Payment efficiency
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="adjustments">Adjustments</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="invoices" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search invoices..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="unpaid">Unpaid</SelectItem>
                    <SelectItem value="partially_paid">Partially Paid</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger className="w-48">
                    <Calendar className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">Last 7 days</SelectItem>
                    <SelectItem value="30">Last 30 days</SelectItem>
                    <SelectItem value="90">Last 3 months</SelectItem>
                    <SelectItem value="0">All time</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Invoices Table */}
          <Card>
            <CardHeader>
              <CardTitle>Patient Invoices ({filteredInvoices.length})</CardTitle>
              <CardDescription>Billing invoices for consultations, treatments, and services</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice & Patient</TableHead>
                    <TableHead>Amount & Status</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Insurance</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInvoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{invoice.invoiceNumber}</p>
                          <p className="text-sm text-muted-foreground">{invoice.patientName}</p>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Phone className="h-3 w-3" />
                            {invoice.patientPhone}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{formatCurrency(invoice.amount)}</p>
                          {invoice.balanceDue > 0 && (
                            <p className="text-sm text-orange-600">Balance: {formatCurrency(invoice.balanceDue)}</p>
                          )}
                          {getStatusBadge(invoice.status)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <Clock className="h-3 w-3" />
                          {new Date(invoice.dueDate).toLocaleDateString('en-NG')}
                        </div>
                      </TableCell>
                      <TableCell>
                        {invoice.insurancePolicy ? (
                          <div>
                            <p className="text-sm font-medium">{invoice.insurancePolicy.provider}</p>
                            <p className="text-xs text-muted-foreground">
                              {invoice.insurancePolicy.coverage}% coverage
                            </p>
                          </div>
                        ) : (
                          <Badge variant="outline">Self-Pay</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setSelectedInvoice(invoice)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleSendInvoice(invoice)}>
                              <Send className="h-4 w-4 mr-2" />
                              Send Invoice
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleProcessPayment(invoice)}>
                              <CreditCard className="h-4 w-4 mr-2" />
                              Record Payment
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleCreateAdjustment(invoice)}>
                              <Edit className="h-4 w-4 mr-2" />
                              Create Adjustment
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Printer className="h-4 w-4 mr-2" />
                              Print Invoice
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {filteredInvoices.length === 0 && (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-muted-foreground">No invoices found matching your criteria</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-6">
          {/* Payment Methods Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Paystack Payments</p>
                    <p className="text-xl font-bold">
                      {payments.filter(p => p.method === 'paystack').length}
                    </p>
                  </div>
                  <CreditCard className="h-6 w-6 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Bank Transfers</p>
                    <p className="text-xl font-bold">
                      {payments.filter(p => p.method === 'bank_transfer').length}
                    </p>
                  </div>
                  <Building className="h-6 w-6 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Cash Payments</p>
                    <p className="text-xl font-bold">0</p>
                  </div>
                  <Wallet className="h-6 w-6 text-yellow-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">POS Payments</p>
                    <p className="text-xl font-bold">0</p>
                  </div>
                  <CreditCard className="h-6 w-6 text-purple-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payments Table */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Transactions</CardTitle>
              <CardDescription>All patient payments and transaction records</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Payment & Patient</TableHead>
                    <TableHead>Amount & Method</TableHead>
                    <TableHead>Status & Date</TableHead>
                    <TableHead>Reference</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{payment.id}</p>
                          <p className="text-sm text-muted-foreground">{payment.patientName}</p>
                          <p className="text-xs text-muted-foreground">Invoice: {payment.invoiceId}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getPaymentMethodIcon(payment.method)}
                          <div>
                            <p className="font-medium">{formatCurrency(payment.amount)}</p>
                            <p className="text-xs text-muted-foreground capitalize">
                              {payment.method.replace('_', ' ')} • {payment.type}
                            </p>
                            <p className="text-xs text-orange-600">
                              Fee: {formatCurrency(payment.processingFee)}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <Badge variant={payment.status === 'successful' ? 'default' : 'destructive'}>
                            {payment.status}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(payment.date).toLocaleDateString('en-NG')}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-mono text-sm">{payment.reference}</p>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setSelectedPayment(payment)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <RefreshCw className="h-4 w-4 mr-2" />
                              Verify Transaction
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Receipt className="h-4 w-4 mr-2" />
                              Print Receipt
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="adjustments" className="space-y-6">
          {/* Adjustment Types Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Refunds</p>
                    <p className="text-xl font-bold">
                      {billingAdjustments.filter(adj => adj.type === 'refund').length}
                    </p>
                  </div>
                  <RefreshCw className="h-6 w-6 text-red-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Discounts</p>
                    <p className="text-xl font-bold">
                      {billingAdjustments.filter(adj => adj.type === 'discount').length}
                    </p>
                  </div>
                  <DollarSign className="h-6 w-6 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Corrections</p>
                    <p className="text-xl font-bold">0</p>
                  </div>
                  <Edit className="h-6 w-6 text-blue-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Adjustments Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Billing Adjustments</CardTitle>
                  <CardDescription>Refunds, corrections, and discounts applied to invoices</CardDescription>
                </div>
                <Button onClick={() => setShowAdjustmentDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Adjustment
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Adjustment & Patient</TableHead>
                    <TableHead>Type & Amount</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Status & Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {billingAdjustments.map((adjustment) => (
                    <TableRow key={adjustment.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{adjustment.id}</p>
                          <p className="text-sm text-muted-foreground">{adjustment.patientName}</p>
                          <p className="text-xs text-muted-foreground">Invoice: {adjustment.invoiceId}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <Badge variant={adjustment.type === 'refund' ? 'destructive' : 'secondary'}>
                            {adjustment.type}
                          </Badge>
                          <p className="font-medium">{formatCurrency(adjustment.amount)}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm">{adjustment.reason}</p>
                      </TableCell>
                      <TableCell>
                        <div>
                          <Badge variant={adjustment.status === 'approved' ? 'default' : 'secondary'}>
                            {adjustment.status}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(adjustment.date).toLocaleDateString('en-NG')}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Approve
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Archive className="h-4 w-4 mr-2" />
                              Archive
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Financial Analytics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">Revenue trends chart would go here</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Methods Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Paystack (Online)</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-muted rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{width: '65%'}}></div>
                      </div>
                      <span className="text-sm">65%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Bank Transfer</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-muted rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{width: '30%'}}></div>
                      </div>
                      <span className="text-sm">30%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Cash/POS</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-muted rounded-full h-2">
                        <div className="bg-yellow-500 h-2 rounded-full" style={{width: '5%'}}></div>
                      </div>
                      <span className="text-sm">5%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Key Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Key Financial Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    {Math.round((billingStats.totalRevenue / (billingStats.totalRevenue + billingStats.outstandingAmount)) * 100)}%
                  </div>
                  <p className="text-sm text-muted-foreground">Collection Rate</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {formatCurrency(billingStats.totalRevenue / billingStats.totalInvoices)}
                  </div>
                  <p className="text-sm text-muted-foreground">Average Invoice Value</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">15 days</div>
                  <p className="text-sm text-muted-foreground">Average Collection Time</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Invoice Details Dialog */}
      <Dialog open={!!selectedInvoice} onOpenChange={() => setSelectedInvoice(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Invoice Details: {selectedInvoice?.invoiceNumber}</DialogTitle>
            <DialogDescription>
              Complete invoice information and payment history
            </DialogDescription>
          </DialogHeader>
          {selectedInvoice && (
            <div className="space-y-6">
              {/* Patient Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Patient Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Name</p>
                      <p>{selectedInvoice.patientName}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Phone</p>
                      <p>{selectedInvoice.patientPhone}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Email</p>
                      <p>{selectedInvoice.patientEmail}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Patient ID</p>
                      <p>{selectedInvoice.patientId}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Services & Billing */}
              <Card>
                <CardHeader>
                  <CardTitle>Services & Charges</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Service</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedInvoice.services.map((service: any, index: number) => (
                        <TableRow key={index}>
                          <TableCell>{service.name}</TableCell>
                          <TableCell>{service.quantity}</TableCell>
                          <TableCell>{formatCurrency(service.amount)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  <div className="mt-4 space-y-2 border-t pt-4">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>{formatCurrency(selectedInvoice.amount)}</span>
                    </div>
                    {selectedInvoice.insurancePolicy && (
                      <>
                        <div className="flex justify-between text-green-600">
                          <span>Insurance Coverage ({selectedInvoice.insurancePolicy.coverage}%):</span>
                          <span>-{formatCurrency(selectedInvoice.amount * selectedInvoice.insurancePolicy.coverage / 100)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Patient Copay:</span>
                          <span>{formatCurrency(selectedInvoice.insurancePolicy.copay)}</span>
                        </div>
                      </>
                    )}
                    <div className="flex justify-between font-bold text-lg border-t pt-2">
                      <span>Total Amount:</span>
                      <span>{formatCurrency(selectedInvoice.amount)}</span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span>Paid Amount:</span>
                      <span>{formatCurrency(selectedInvoice.paidAmount)}</span>
                    </div>
                    {selectedInvoice.balanceDue > 0 && (
                      <div className="flex justify-between text-orange-600 font-bold">
                        <span>Balance Due:</span>
                        <span>{formatCurrency(selectedInvoice.balanceDue)}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Payment History */}
              {selectedInvoice.payments && selectedInvoice.payments.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Payment History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {selectedInvoice.payments.map((payment: any) => (
                        <div key={payment.id} className="flex justify-between items-center p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{formatCurrency(payment.amount)}</p>
                            <p className="text-sm text-muted-foreground">
                              {payment.method} • {payment.paidBy} • {new Date(payment.date).toLocaleDateString('en-NG')}
                            </p>
                          </div>
                          <Badge variant="default">Successful</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="flex justify-end space-x-2 pt-4 border-t">
                <Button variant="outline" onClick={() => handleSendInvoice(selectedInvoice)}>
                  <Send className="h-4 w-4 mr-2" />
                  Send Invoice
                </Button>
                <Button variant="outline">
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </Button>
                <Button onClick={() => handleProcessPayment(selectedInvoice)}>
                  <CreditCard className="h-4 w-4 mr-2" />
                  Record Payment
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Additional dialogs would go here for New Invoice, Payment Processing, Adjustments, etc. */}

      {/* New Invoice Dialog */}
      <Dialog open={showNewInvoiceDialog} onOpenChange={setShowNewInvoiceDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Create New Invoice</DialogTitle>
            <DialogDescription>
              Generate a new invoice for patient services
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Patient</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select patient..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PAT-001">Adunni Ogbonna</SelectItem>
                    <SelectItem value="PAT-002">Dr. Emeka Okafor</SelectItem>
                    <SelectItem value="PAT-003">Mrs. Fatima Ibrahim</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Due Date</Label>
                <Input type="date" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Services</Label>
              <div className="border rounded-lg p-4 space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select service..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="consultation">General Consultation</SelectItem>
                      <SelectItem value="specialist">Specialist Consultation</SelectItem>
                      <SelectItem value="lab">Laboratory Test</SelectItem>
                      <SelectItem value="imaging">Medical Imaging</SelectItem>
                      <SelectItem value="procedure">Medical Procedure</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input placeholder="Quantity" type="number" defaultValue="1" />
                  <Input placeholder="Amount (₦)" type="number" />
                </div>
                <Button variant="outline" size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Service
                </Button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch id="insurance-coverage" />
              <Label htmlFor="insurance-coverage">Apply insurance coverage</Label>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setShowNewInvoiceDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                toast.success('Invoice created successfully');
                setShowNewInvoiceDialog(false);
              }}>
                Create Invoice
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}