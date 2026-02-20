import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import {
  FileText,
  Search,
  Filter,
  Plus,
  Download,
  Eye,
  Send,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Calendar,
  User,
  DollarSign
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { 
  CreateInvoiceModal, 
  ViewInvoiceModal, 
  SendInvoiceModal,
  type Invoice 
} from "./InvoiceModals";

export function AccountsInvoices() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showSendModal, setShowSendModal] = useState(false);
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  const mockInvoices: Invoice[] = [
    {
      id: '1',
      invoiceNumber: 'INV-2025-0245',
      patientName: 'Adaeze Nwosu',
      patientId: 'PT-2024-0234',
      patientEmail: 'adaeze.nwosu@email.com',
      patientPhone: '+234 803 456 7890',
      patientAddress: '45 Lekki Phase 1, Lagos',
      date: '2025-10-21',
      dueDate: '2025-10-28',
      amount: 125000,
      paidAmount: 125000,
      status: 'paid',
      paymentMethod: 'Paystack',
      services: [
        { name: 'Consultation', quantity: 1, rate: 25000, amount: 25000 },
        { name: 'Lab Tests', quantity: 3, rate: 15000, amount: 45000 },
        { name: 'Medications', quantity: 1, rate: 55000, amount: 55000 }
      ],
      issuedBy: 'Dr. Emeka Ogundimu',
      notes: 'Payment received via Paystack'
    },
    {
      id: '2',
      invoiceNumber: 'INV-2025-0244',
      patientName: 'Ibrahim Yusuf',
      patientId: 'PT-2024-0123',
      patientEmail: 'ibrahim.yusuf@email.com',
      patientPhone: '+234 806 123 4567',
      patientAddress: '12 Victoria Island, Lagos',
      date: '2025-10-20',
      dueDate: '2025-10-27',
      amount: 85000,
      paidAmount: 0,
      status: 'pending',
      services: [
        { name: 'Consultation', quantity: 1, rate: 25000, amount: 25000 },
        { name: 'X-Ray', quantity: 2, rate: 30000, amount: 60000 }
      ],
      issuedBy: 'Dr. Fatima Bello'
    },
    {
      id: '3',
      invoiceNumber: 'INV-2025-0243',
      patientName: 'Chiamaka Obi',
      patientId: 'PT-2024-0891',
      patientEmail: 'chiamaka.obi@email.com',
      patientPhone: '+234 805 987 6543',
      patientAddress: '78 Ikoyi Crescent, Lagos',
      date: '2025-10-15',
      dueDate: '2025-10-22',
      amount: 250000,
      paidAmount: 150000,
      status: 'partial',
      paymentMethod: 'Cash',
      services: [
        { name: 'Surgery', quantity: 1, rate: 150000, amount: 150000 },
        { name: 'Ward Admission', quantity: 3, rate: 20000, amount: 60000 },
        { name: 'Medications', quantity: 1, rate: 40000, amount: 40000 }
      ],
      issuedBy: 'Dr. Chidi Okonkwo'
    },
    {
      id: '4',
      invoiceNumber: 'INV-2025-0242',
      patientName: 'Musa Abdullahi',
      patientId: 'PT-2024-0567',
      patientEmail: 'musa.abdullahi@email.com',
      patientPhone: '+234 807 654 3210',
      patientAddress: '23 Surulere, Lagos',
      date: '2025-10-10',
      dueDate: '2025-10-17',
      amount: 45000,
      paidAmount: 0,
      status: 'overdue',
      services: [
        { name: 'Consultation', quantity: 1, rate: 25000, amount: 25000 },
        { name: 'Lab Tests', quantity: 2, rate: 10000, amount: 20000 }
      ],
      issuedBy: 'Dr. Grace Okoro'
    },
    {
      id: '5',
      invoiceNumber: 'INV-2025-0241',
      patientName: 'Fatima Abubakar',
      patientId: 'PT-2024-0345',
      patientEmail: 'fatima.abubakar@email.com',
      patientPhone: '+234 809 234 5678',
      patientAddress: '56 Yaba, Lagos',
      date: '2025-10-18',
      dueDate: '2025-10-25',
      amount: 95000,
      paidAmount: 95000,
      status: 'paid',
      paymentMethod: 'Bank Transfer',
      services: [
        { name: 'Consultation', quantity: 1, rate: 25000, amount: 25000 },
        { name: 'CT Scan', quantity: 1, rate: 50000, amount: 50000 },
        { name: 'Follow-up', quantity: 1, rate: 20000, amount: 20000 }
      ],
      issuedBy: 'Dr. Tunde Adeyemi'
    }
  ];

  const formatCurrency = (amount: number) => {
    return `₦${amount.toLocaleString('en-NG')}`;
  };

  const getStatusBadge = (status: string) => {
    const configs = {
      paid: { 
        variant: 'default' as const, 
        className: 'bg-emerald-500 hover:bg-emerald-600 text-white', 
        icon: CheckCircle,
        label: 'PAID'
      },
      pending: { 
        variant: 'secondary' as const, 
        className: 'bg-amber-500 hover:bg-amber-600 text-white', 
        icon: Clock,
        label: 'PENDING'
      },
      overdue: { 
        variant: 'destructive' as const, 
        className: 'bg-red-500 hover:bg-red-600 text-white', 
        icon: AlertCircle,
        label: 'OVERDUE'
      },
      cancelled: { 
        variant: 'outline' as const, 
        className: 'bg-gray-100 text-gray-800', 
        icon: XCircle,
        label: 'CANCELLED'
      },
      partial: { 
        variant: 'secondary' as const, 
        className: 'bg-blue-500 hover:bg-blue-600 text-white', 
        icon: DollarSign,
        label: 'PARTIAL'
      }
    };

    const config = configs[status as keyof typeof configs] || configs.pending;
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className={config.className}>
        <Icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const allInvoices = invoices.length > 0 ? invoices : mockInvoices;

  const filteredInvoices = allInvoices.filter(invoice => {
    const matchesSearch = 
      invoice.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.patientId.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleCreateInvoice = (invoiceData: Partial<Invoice>) => {
    const newInvoice: Invoice = {
      ...invoiceData as Invoice,
      id: Date.now().toString()
    };
    setInvoices([newInvoice, ...allInvoices]);
  };

  const handleViewInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setShowViewModal(true);
  };

  const handleSendInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setShowSendModal(true);
  };

  const handleSendEmail = (email: string, message: string) => {
    // In a real app, this would call an API to send the email
    console.log('Sending invoice to:', email, 'Message:', message);
  };

  const handleDownloadInvoice = (invoice: Invoice) => {
    toast.success(`Downloading invoice ${invoice.invoiceNumber}`);
    // In a real app, this would generate and download a PDF
  };

  const stats = {
    total: allInvoices.length,
    paid: allInvoices.filter(i => i.status === 'paid').length,
    pending: allInvoices.filter(i => i.status === 'pending').length,
    overdue: allInvoices.filter(i => i.status === 'overdue').length,
    totalAmount: allInvoices.reduce((sum, i) => sum + i.amount, 0),
    paidAmount: allInvoices.reduce((sum, i) => sum + i.paidAmount, 0)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <FileText className="h-6 w-6 text-[#1e3a8a] dark:text-blue-400" />
            Invoices Management
          </h2>
          <p className="text-muted-foreground mt-1">
            Generate, track, and manage patient invoices
          </p>
        </div>
        <Button 
          className="bg-[#1e3a8a] hover:bg-[#1e40af] dark:bg-blue-600 dark:hover:bg-blue-700 text-white"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Invoice
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border border-amber-200/50 dark:border-amber-800/30 bg-amber-50/50 dark:bg-amber-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span className="text-sm text-amber-700 dark:text-amber-400">Total Invoices</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.total}</p>
            <p className="text-sm text-muted-foreground mt-1">{formatCurrency(stats.totalAmount)}</p>
          </CardContent>
        </Card>

        <Card className="border border-emerald-200/50 dark:border-emerald-800/30 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm text-emerald-700 dark:text-emerald-400">Paid</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.paid}</p>
            <p className="text-sm text-muted-foreground mt-1">{formatCurrency(stats.paidAmount)}</p>
          </CardContent>
        </Card>

        <Card className="border border-purple-200/50 dark:border-purple-800/30 bg-purple-50/50 dark:bg-purple-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm text-purple-700 dark:text-purple-400">Pending</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.pending}</p>
            <p className="text-sm text-muted-foreground mt-1">Awaiting payment</p>
          </CardContent>
        </Card>

        <Card className="border border-red-200/50 dark:border-red-800/30 bg-red-50/50 dark:bg-red-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
              <span className="text-sm text-red-700 dark:text-red-400">Overdue</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.overdue}</p>
            <p className="text-sm text-muted-foreground mt-1">Requires follow-up</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Invoices</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search invoices..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="partial">Partial</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice #</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Paid</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-mono font-semibold">
                    {invoice.invoiceNumber}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-semibold">{invoice.patientName}</p>
                      <p className="text-sm text-muted-foreground">{invoice.patientId}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    {new Date(invoice.date).toLocaleDateString('en-NG')}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      {new Date(invoice.dueDate).toLocaleDateString('en-NG')}
                    </div>
                  </TableCell>
                  <TableCell className="font-bold">
                    {formatCurrency(invoice.amount)}
                  </TableCell>
                  <TableCell className="font-semibold text-emerald-600">
                    {formatCurrency(invoice.paidAmount)}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(invoice.status)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleViewInvoice(invoice)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDownloadInvoice(invoice)}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      {invoice.status !== 'paid' && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleSendInvoice(invoice)}
                        >
                          <Send className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Modals */}
      <CreateInvoiceModal
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSave={handleCreateInvoice}
      />

      <ViewInvoiceModal
        open={showViewModal}
        onClose={() => {
          setShowViewModal(false);
          setSelectedInvoice(null);
        }}
        invoice={selectedInvoice}
      />

      <SendInvoiceModal
        open={showSendModal}
        onClose={() => {
          setShowSendModal(false);
          setSelectedInvoice(null);
        }}
        invoice={selectedInvoice}
        onSend={handleSendEmail}
      />
    </div>
  );
}
