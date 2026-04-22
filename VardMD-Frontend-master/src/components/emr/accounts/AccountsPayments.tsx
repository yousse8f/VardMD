import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import {
  CreditCard,
  Search,
  Plus,
  Download,
  Eye,
  CheckCircle,
  Clock,
  XCircle,
  DollarSign,
  Calendar,
  User,
  Filter,
  TrendingUp
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { RecordPaymentModal, ViewPaymentModal } from "./PaymentModals";

interface Payment {
  id: string;
  paymentId: string;
  transactionRef: string;
  patientName: string;
  patientId: string;
  invoiceNumber: string;
  amount: number;
  paymentMethod: 'cash' | 'card' | 'bank-transfer' | 'paystack' | 'mobile-money';
  status: 'completed' | 'pending' | 'failed';
  date: string;
  time: string;
  receivedBy: string;
  notes?: string;
}

export function AccountsPayments() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [methodFilter, setMethodFilter] = useState('all');
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);

  const mockPayments: Payment[] = [
    {
      id: '1',
      paymentId: 'PAY-2025-0456',
      transactionRef: 'TXN-PS-789456123',
      patientName: 'Adaeze Nwosu',
      patientId: 'PT-2024-0234',
      invoiceNumber: 'INV-2025-0245',
      amount: 125000,
      paymentMethod: 'paystack',
      status: 'completed',
      date: '2025-10-21',
      time: '14:30',
      receivedBy: 'Mrs. Blessing Adewale',
      notes: 'Online payment via Paystack'
    },
    {
      id: '2',
      paymentId: 'PAY-2025-0455',
      transactionRef: 'TXN-CASH-001',
      patientName: 'Chiamaka Obi',
      patientId: 'PT-2024-0891',
      invoiceNumber: 'INV-2025-0243',
      amount: 150000,
      paymentMethod: 'cash',
      status: 'completed',
      date: '2025-10-20',
      time: '10:15',
      receivedBy: 'Mr. Tunde Bakare',
      notes: 'Partial payment - Cash'
    },
    {
      id: '3',
      paymentId: 'PAY-2025-0454',
      transactionRef: 'TXN-BT-332211',
      patientName: 'Fatima Abubakar',
      patientId: 'PT-2024-0345',
      invoiceNumber: 'INV-2025-0241',
      amount: 95000,
      paymentMethod: 'bank-transfer',
      status: 'completed',
      date: '2025-10-19',
      time: '09:45',
      receivedBy: 'Mrs. Blessing Adewale',
      notes: 'Bank transfer confirmed'
    },
    {
      id: '4',
      paymentId: 'PAY-2025-0453',
      transactionRef: 'TXN-CARD-445566',
      patientName: 'Emeka Okafor',
      patientId: 'PT-2024-0678',
      invoiceNumber: 'INV-2025-0240',
      amount: 75000,
      paymentMethod: 'card',
      status: 'completed',
      date: '2025-10-18',
      time: '16:20',
      receivedBy: 'Mr. Tunde Bakare'
    },
    {
      id: '5',
      paymentId: 'PAY-2025-0452',
      transactionRef: 'TXN-PS-998877',
      patientName: 'Aisha Mohammed',
      patientId: 'PT-2024-0456',
      invoiceNumber: 'INV-2025-0239',
      amount: 50000,
      paymentMethod: 'paystack',
      status: 'pending',
      date: '2025-10-22',
      time: '11:30',
      receivedBy: 'Mrs. Blessing Adewale',
      notes: 'Awaiting confirmation'
    },
    {
      id: '6',
      paymentId: 'PAY-2025-0451',
      transactionRef: 'TXN-MM-112233',
      patientName: 'Chinedu Okonkwo',
      patientId: 'PT-2024-0789',
      invoiceNumber: 'INV-2025-0238',
      amount: 35000,
      paymentMethod: 'mobile-money',
      status: 'completed',
      date: '2025-10-17',
      time: '13:10',
      receivedBy: 'Mr. Tunde Bakare'
    }
  ];

  const formatCurrency = (amount: number) => {
    return `₦${amount.toLocaleString('en-NG')}`;
  };

  const getStatusBadge = (status: string) => {
    const configs = {
      completed: { className: 'bg-emerald-500 text-white', icon: CheckCircle, label: 'COMPLETED' },
      pending: { className: 'bg-amber-500 text-white', icon: Clock, label: 'PENDING' },
      failed: { className: 'bg-red-500 text-white', icon: XCircle, label: 'FAILED' }
    };

    const config = configs[status as keyof typeof configs] || configs.pending;
    const Icon = config.icon;

    return (
      <Badge className={config.className}>
        <Icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const getMethodBadge = (method: string) => {
    const configs = {
      cash: { className: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300', label: 'Cash' },
      card: { className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300', label: 'Card' },
      'bank-transfer': { className: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300', label: 'Bank Transfer' },
      paystack: { className: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300', label: 'Paystack' },
      'mobile-money': { className: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300', label: 'Mobile Money' }
    };

    const config = configs[method as keyof typeof configs] || configs.cash;
    return (
      <Badge variant="outline" className={config.className}>
        {config.label}
      </Badge>
    );
  };

  const filteredPayments = mockPayments.filter(payment => {
    const matchesSearch = 
      payment.paymentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.transactionRef.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter;
    const matchesMethod = methodFilter === 'all' || payment.paymentMethod === methodFilter;

    return matchesSearch && matchesStatus && matchesMethod;
  });

  const stats = {
    total: mockPayments.length,
    completed: mockPayments.filter(p => p.status === 'completed').length,
    pending: mockPayments.filter(p => p.status === 'pending').length,
    totalAmount: mockPayments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0),
    todayAmount: mockPayments.filter(p => 
      p.status === 'completed' && 
      p.date === new Date().toISOString().split('T')[0]
    ).reduce((sum, p) => sum + p.amount, 0)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <CreditCard className="h-6 w-6 text-[#1e3a8a] dark:text-blue-400" />
            Payments Management
          </h2>
          <p className="text-muted-foreground mt-1">
            Track and manage all payment transactions
          </p>
        </div>
        <Button 
          className="bg-[#1e3a8a] hover:bg-[#1e40af] dark:bg-blue-600 dark:hover:bg-blue-700 text-white"
          onClick={() => setShowRecordModal(true)}
        >
          <Plus className="h-4 w-4 mr-2" />
          Record Payment
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border border-emerald-200/50 dark:border-emerald-800/30 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm text-emerald-700 dark:text-emerald-400">Completed</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.completed}</p>
            <p className="text-sm text-muted-foreground mt-1">{formatCurrency(stats.totalAmount)}</p>
          </CardContent>
        </Card>

        <Card className="border border-amber-200/50 dark:border-amber-800/30 bg-amber-50/50 dark:bg-amber-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span className="text-sm text-amber-700 dark:text-amber-400">Pending</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.pending}</p>
            <p className="text-sm text-muted-foreground mt-1">Awaiting confirmation</p>
          </CardContent>
        </Card>

        <Card className="border border-blue-200/50 dark:border-blue-800/30 bg-blue-50/50 dark:bg-blue-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm text-blue-700 dark:text-blue-400">Today's Collections</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{formatCurrency(stats.todayAmount)}</p>
            <p className="text-sm text-muted-foreground mt-1">Current day</p>
          </CardContent>
        </Card>

        <Card className="border border-purple-200/50 dark:border-purple-800/30 bg-purple-50/50 dark:bg-purple-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm text-purple-700 dark:text-purple-400">Total Transactions</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.total}</p>
            <p className="text-sm text-muted-foreground mt-1">All time</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Payment Records</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search payments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select value={methodFilter} onValueChange={setMethodFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Methods</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="card">Card</SelectItem>
                  <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
                  <SelectItem value="paystack">Paystack</SelectItem>
                  <SelectItem value="mobile-money">Mobile Money</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Payment ID</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Invoice</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Received By</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPayments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-mono font-semibold">
                    {payment.paymentId}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-semibold">{payment.patientName}</p>
                      <p className="text-sm text-muted-foreground">{payment.patientId}</p>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {payment.invoiceNumber}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-semibold">{new Date(payment.date).toLocaleDateString('en-NG')}</p>
                      <p className="text-sm text-muted-foreground">{payment.time}</p>
                    </div>
                  </TableCell>
                  <TableCell className="font-bold text-emerald-600">
                    {formatCurrency(payment.amount)}
                  </TableCell>
                  <TableCell>
                    {getMethodBadge(payment.paymentMethod)}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(payment.status)}
                  </TableCell>
                  <TableCell className="text-sm">
                    {payment.receivedBy}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedPayment(payment);
                          setShowViewModal(true);
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => toast.success('Downloading receipt for ' + payment.paymentId)}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Modals */}
      <RecordPaymentModal 
        open={showRecordModal}
        onClose={() => setShowRecordModal(false)}
      />
      <ViewPaymentModal 
        payment={selectedPayment}
        open={showViewModal}
        onClose={() => {
          setShowViewModal(false);
          setSelectedPayment(null);
        }}
      />
    </div>
  );
}
