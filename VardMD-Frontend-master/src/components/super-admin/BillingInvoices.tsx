import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { 
  FileText, 
  Search, 
  Download,
  Eye,
  RefreshCw,
  CreditCard,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  DollarSign
} from "lucide-react";
import { toast } from "sonner";

interface Invoice {
  id: string;
  tenantId: string;
  tenantName: string;
  amount: number;
  status: 'paid' | 'unpaid' | 'overdue' | 'partially_paid';
  dueDate: string;
  createdDate: string;
  paymentMethod: string;
  subscriptionPlan: string;
}

interface Payment {
  id: string;
  invoiceId: string;
  amount: number;
  method: string;
  transactionRef: string;
  status: 'successful' | 'failed' | 'pending';
  createdDate: string;
}

const mockInvoices: Invoice[] = [
  {
    id: 'INV-1001',
    tenantId: 'ten_001',
    tenantName: 'Lagos General Hospital',
    amount: 850000,
    status: 'paid',
    dueDate: '2024-01-15',
    createdDate: '2024-01-01',
    paymentMethod: 'Bank Transfer',
    subscriptionPlan: 'EMR Enterprise'
  },
  {
    id: 'INV-1002',
    tenantId: 'ten_002',
    tenantName: 'Victoria Medical Center',
    amount: 35000,
    status: 'overdue',
    dueDate: '2024-01-20',
    createdDate: '2024-01-05',
    paymentMethod: 'Card',
    subscriptionPlan: 'Telemedicine Pro'
  },
  {
    id: 'INV-1003',
    tenantId: 'ten_003',
    tenantName: 'Abuja Clinic Network',
    amount: 45000,
    status: 'unpaid',
    dueDate: '2024-02-01',
    createdDate: '2024-01-15',
    paymentMethod: 'Card',
    subscriptionPlan: 'EMR Basic'
  },
  {
    id: 'INV-1004',
    tenantId: 'ten_004',
    tenantName: 'Port Harcourt Health',
    amount: 15000,
    status: 'partially_paid',
    dueDate: '2024-01-25',
    createdDate: '2024-01-10',
    paymentMethod: 'Bank Transfer',
    subscriptionPlan: 'Telemedicine Basic'
  }
];

const mockPayments: Payment[] = [
  {
    id: 'pay_001',
    invoiceId: 'INV-1001',
    amount: 850000,
    method: 'Bank Transfer',
    transactionRef: 'TXN_20240115_001',
    status: 'successful',
    createdDate: '2024-01-15'
  },
  {
    id: 'pay_002',
    invoiceId: 'INV-1002',
    amount: 35000,
    method: 'Card',
    transactionRef: 'TXN_20240120_002',
    status: 'failed',
    createdDate: '2024-01-20'
  },
  {
    id: 'pay_003',
    invoiceId: 'INV-1004',
    amount: 7500,
    method: 'Bank Transfer',
    transactionRef: 'TXN_20240125_003',
    status: 'successful',
    createdDate: '2024-01-25'
  }
];

interface BillingInvoicesProps {
  onGenerateInvoice?: () => void;
}

export function BillingInvoices({ onGenerateInvoice }: BillingInvoicesProps) {
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices);
  const [payments] = useState<Payment[]>(mockPayments);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [showInvoiceDetail, setShowInvoiceDetail] = useState(false);
  const [loading, setLoading] = useState(false);

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = invoice.tenantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         invoice.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleRetryPayment = async (invoiceId: string) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate payment success/failure
      const success = Math.random() > 0.3; // 70% success rate
      
      if (success) {
        const updatedInvoices = invoices.map(inv => 
          inv.id === invoiceId ? { ...inv, status: 'paid' as const } : inv
        );
        setInvoices(updatedInvoices);
        toast.success('Payment processed successfully');
      } else {
        toast.error('Payment failed. Please check payment method.');
      }
    } catch (error) {
      toast.error('Failed to process payment');
    } finally {
      setLoading(false);
    }
  };

  const handleSendReminder = async (invoiceId: string) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Payment reminder sent to tenant');
    } catch (error) {
      toast.error('Failed to send reminder');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800';
      case 'unpaid': return 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800';
      case 'overdue': return 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800';
      case 'partially_paid': return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-4 w-4" />;
      case 'unpaid': return <Clock className="h-4 w-4" />;
      case 'overdue': return <AlertTriangle className="h-4 w-4" />;
      case 'partially_paid': return <CreditCard className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getDaysOverdue = (dueDate: string) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = today.getTime() - due.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Billing & Invoices</h1>
          <p className="text-muted-foreground">Manage tenant invoices and payment tracking</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Invoices
          </Button>
          <Button onClick={onGenerateInvoice}>
            <FileText className="h-4 w-4 mr-2" />
            Generate Invoice
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invoices</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{invoices.length}</div>
            <div className="flex items-center text-xs text-green-600 dark:text-green-400">
              <TrendingUp className="h-3 w-3 mr-1" />
              +8% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paid Invoices</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {invoices.filter(i => i.status === 'paid').length}
            </div>
            <div className="text-xs text-muted-foreground">
              {Math.round((invoices.filter(i => i.status === 'paid').length / invoices.length) * 100)}% of total
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding Amount</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              ₦{invoices
                .filter(i => i.status === 'unpaid' || i.status === 'overdue')
                .reduce((sum, i) => sum + i.amount, 0)
                .toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">
              {invoices.filter(i => i.status === 'unpaid' || i.status === 'overdue').length} invoices
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Invoices</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {invoices.filter(i => i.status === 'overdue').length}
            </div>
            <div className="text-xs text-muted-foreground">
              Avg {Math.round(invoices.filter(i => i.status === 'overdue').reduce((sum, i) => sum + getDaysOverdue(i.dueDate), 0) / invoices.filter(i => i.status === 'overdue').length || 0)} days overdue
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Invoice List */}
      <Card>
        <CardHeader>
          <CardTitle>Invoice Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by tenant name or invoice ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="unpaid">Unpaid</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
                <SelectItem value="partially_paid">Partially Paid</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            {filteredInvoices.map((invoice) => (
              <div key={invoice.id} className="border rounded-lg p-4 bg-card">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <h3 className="font-semibold text-lg">{invoice.id}</h3>
                      <Badge className={getStatusColor(invoice.status)}>
                        <div className="flex items-center space-x-1">
                          {getStatusIcon(invoice.status)}
                          <span className="capitalize">{invoice.status.replace('_', ' ')}</span>
                        </div>
                      </Badge>
                      {invoice.status === 'overdue' && (
                        <Badge variant="destructive" className="text-xs">
                          {getDaysOverdue(invoice.dueDate)} days overdue
                        </Badge>
                      )}
                    </div>
                    <div className="mt-2 grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                      <div>
                        <span className="font-medium">Tenant:</span> {invoice.tenantName}
                      </div>
                      <div>
                        <span className="font-medium">Amount:</span> ₦{invoice.amount.toLocaleString()}
                      </div>
                      <div>
                        <span className="font-medium">Due Date:</span> {new Date(invoice.dueDate).toLocaleDateString()}
                      </div>
                      <div>
                        <span className="font-medium">Plan:</span> {invoice.subscriptionPlan}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedInvoice(invoice);
                        setShowInvoiceDetail(true);
                      }}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    {(invoice.status === 'unpaid' || invoice.status === 'overdue') && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRetryPayment(invoice.id)}
                          disabled={loading}
                        >
                          <RefreshCw className="h-4 w-4 mr-1" />
                          Retry Payment
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleSendReminder(invoice.id)}
                          disabled={loading}
                        >
                          Send Reminder
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Invoice Detail Dialog */}
      <Dialog open={showInvoiceDetail} onOpenChange={setShowInvoiceDetail}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Invoice Details</DialogTitle>
            <DialogDescription>
              View detailed information about this invoice including payment history and current status.
            </DialogDescription>
          </DialogHeader>
          {selectedInvoice && (
            <div className="space-y-6">
              {/* Invoice Header */}
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold">{selectedInvoice.id}</h2>
                  <p className="text-muted-foreground">{selectedInvoice.tenantName}</p>
                </div>
                <Badge className={getStatusColor(selectedInvoice.status)} className="text-lg px-3 py-1">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(selectedInvoice.status)}
                    <span className="capitalize">{selectedInvoice.status.replace('_', ' ')}</span>
                  </div>
                </Badge>
              </div>

              {/* Invoice Details */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">Invoice Information</h3>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Created:</span> {new Date(selectedInvoice.createdDate).toLocaleDateString()}</div>
                    <div><span className="font-medium">Due Date:</span> {new Date(selectedInvoice.dueDate).toLocaleDateString()}</div>
                    <div><span className="font-medium">Subscription Plan:</span> {selectedInvoice.subscriptionPlan}</div>
                    <div><span className="font-medium">Payment Method:</span> {selectedInvoice.paymentMethod}</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">Amount</h3>
                  <div className="text-3xl font-bold">₦{selectedInvoice.amount.toLocaleString()}</div>
                  {selectedInvoice.status === 'overdue' && (
                    <div className="text-red-600 dark:text-red-400 text-sm">
                      {getDaysOverdue(selectedInvoice.dueDate)} days overdue
                    </div>
                  )}
                </div>
              </div>

              {/* Payment History */}
              <div className="space-y-3">
                <h3 className="font-semibold text-lg">Payment History</h3>
                <div className="space-y-2">
                  {payments
                    .filter(p => p.invoiceId === selectedInvoice.id)
                    .map(payment => (
                      <div key={payment.id} className="flex justify-between items-center p-3 bg-muted/50 rounded">
                        <div>
                          <div className="font-medium">₦{payment.amount.toLocaleString()}</div>
                          <div className="text-sm text-muted-foreground">{payment.method} • {payment.transactionRef}</div>
                        </div>
                        <div className="text-right">
                          <Badge variant={payment.status === 'successful' ? 'default' : payment.status === 'failed' ? 'destructive' : 'secondary'}>
                            {payment.status}
                          </Badge>
                          <div className="text-sm text-muted-foreground">{new Date(payment.createdDate).toLocaleDateString()}</div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowInvoiceDetail(false)}>
                  Close
                </Button>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}