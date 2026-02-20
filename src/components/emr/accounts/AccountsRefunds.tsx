import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import {
  RefreshCw,
  Search,
  Plus,
  Download,
  Eye,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
  Calendar,
  User,
  DollarSign
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { RequestRefundModal, ViewRefundModal } from "./RefundModals";

interface Refund {
  id: string;
  refundId: string;
  patientName: string;
  patientId: string;
  invoiceNumber: string;
  originalAmount: number;
  refundAmount: number;
  reason: string;
  refundMethod: 'cash' | 'bank-transfer' | 'original-payment-method';
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  dateRequested: string;
  dateProcessed?: string;
  requestedBy: string;
  approvedBy?: string;
  notes?: string;
}

export function AccountsRefunds() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedRefund, setSelectedRefund] = useState<Refund | null>(null);

  const mockRefunds: Refund[] = [
    {
      id: '1',
      refundId: 'REF-2025-0123',
      patientName: 'Chidi Nnamdi',
      patientId: 'PT-2024-0789',
      invoiceNumber: 'INV-2025-0230',
      originalAmount: 150000,
      refundAmount: 150000,
      reason: 'Service cancelled by patient',
      refundMethod: 'bank-transfer',
      status: 'completed',
      dateRequested: '2025-10-15',
      dateProcessed: '2025-10-18',
      requestedBy: 'Mrs. Blessing Adewale',
      approvedBy: 'Mr. Kunle Ajayi',
      notes: 'Full refund processed'
    },
    {
      id: '2',
      refundId: 'REF-2025-0122',
      patientName: 'Ngozi Eze',
      patientId: 'PT-2024-0456',
      invoiceNumber: 'INV-2025-0228',
      originalAmount: 85000,
      refundAmount: 35000,
      reason: 'Duplicate payment',
      refundMethod: 'original-payment-method',
      status: 'approved',
      dateRequested: '2025-10-20',
      dateProcessed: '2025-10-21',
      requestedBy: 'Mr. Tunde Bakare',
      approvedBy: 'Mr. Kunle Ajayi',
      notes: 'Partial refund for overpayment'
    },
    {
      id: '3',
      refundId: 'REF-2025-0121',
      patientName: 'Aisha Bello',
      patientId: 'PT-2024-0234',
      invoiceNumber: 'INV-2025-0225',
      originalAmount: 200000,
      refundAmount: 100000,
      reason: 'Insurance claim approved after payment',
      refundMethod: 'bank-transfer',
      status: 'pending',
      dateRequested: '2025-10-21',
      requestedBy: 'Mrs. Blessing Adewale'
    },
    {
      id: '4',
      refundId: 'REF-2025-0120',
      patientName: 'Olu akande',
      patientId: 'PT-2024-0678',
      invoiceNumber: 'INV-2025-0220',
      originalAmount: 75000,
      refundAmount: 75000,
      reason: 'Medical procedure cancelled',
      refundMethod: 'cash',
      status: 'approved',
      dateRequested: '2025-10-19',
      dateProcessed: '2025-10-20',
      requestedBy: 'Mr. Tunde Bakare',
      approvedBy: 'Mr. Kunle Ajayi'
    },
    {
      id: '5',
      refundId: 'REF-2025-0119',
      patientName: 'Kemi Adeyemi',
      patientId: 'PT-2024-0891',
      invoiceNumber: 'INV-2025-0215',
      originalAmount: 45000,
      refundAmount: 45000,
      reason: 'Incorrect billing',
      refundMethod: 'original-payment-method',
      status: 'rejected',
      dateRequested: '2025-10-14',
      dateProcessed: '2025-10-16',
      requestedBy: 'Mrs. Blessing Adewale',
      approvedBy: 'Mr. Kunle Ajayi',
      notes: 'Billing was correct - request denied'
    }
  ];

  const formatCurrency = (amount: number) => {
    return `₦${amount.toLocaleString('en-NG')}`;
  };

  const getStatusBadge = (status: string) => {
    const configs = {
      completed: { className: 'bg-emerald-500 text-white', icon: CheckCircle, label: 'COMPLETED' },
      approved: { className: 'bg-blue-500 text-white', icon: CheckCircle, label: 'APPROVED' },
      pending: { className: 'bg-amber-500 text-white', icon: Clock, label: 'PENDING' },
      rejected: { className: 'bg-red-500 text-white', icon: XCircle, label: 'REJECTED' }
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
      'bank-transfer': { className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300', label: 'Bank Transfer' },
      'original-payment-method': { className: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300', label: 'Original Method' }
    };

    const config = configs[method as keyof typeof configs] || configs.cash;
    return (
      <Badge variant="outline" className={config.className}>
        {config.label}
      </Badge>
    );
  };

  const filteredRefunds = mockRefunds.filter(refund => {
    const matchesSearch = 
      refund.refundId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      refund.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      refund.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      refund.reason.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || refund.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: mockRefunds.length,
    pending: mockRefunds.filter(r => r.status === 'pending').length,
    approved: mockRefunds.filter(r => r.status === 'approved').length,
    completed: mockRefunds.filter(r => r.status === 'completed').length,
    rejected: mockRefunds.filter(r => r.status === 'rejected').length,
    totalAmount: mockRefunds.reduce((sum, r) => sum + r.refundAmount, 0),
    completedAmount: mockRefunds.filter(r => r.status === 'completed').reduce((sum, r) => sum + r.refundAmount, 0)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <RefreshCw className="h-6 w-6 text-[#1e3a8a] dark:text-blue-400" />
            Refunds & Adjustments
          </h2>
          <p className="text-muted-foreground mt-1">
            Process refunds and billing adjustments
          </p>
        </div>
        <Button 
          className="bg-[#1e3a8a] hover:bg-[#1e40af] dark:bg-blue-600 dark:hover:bg-blue-700 text-white"
          onClick={() => setShowRequestModal(true)}
        >
          <Plus className="h-4 w-4 mr-2" />
          Request Refund
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="border border-orange-200/50 dark:border-orange-800/30 bg-orange-50/50 dark:bg-orange-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <RefreshCw className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              <span className="text-sm text-orange-700 dark:text-orange-400">Total Refunds</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.total}</p>
            <p className="text-sm text-muted-foreground mt-1">{formatCurrency(stats.totalAmount)}</p>
          </CardContent>
        </Card>

        <Card className="border border-emerald-200/50 dark:border-emerald-800/30 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm text-emerald-700 dark:text-emerald-400">Completed</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.completed}</p>
            <p className="text-sm text-muted-foreground mt-1">{formatCurrency(stats.completedAmount)}</p>
          </CardContent>
        </Card>

        <Card className="border border-blue-200/50 dark:border-blue-800/30 bg-blue-50/50 dark:bg-blue-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm text-blue-700 dark:text-blue-400">Approved</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.approved}</p>
            <p className="text-sm text-muted-foreground mt-1">Ready for processing</p>
          </CardContent>
        </Card>

        <Card className="border border-amber-200/50 dark:border-amber-800/30 bg-amber-50/50 dark:bg-amber-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span className="text-sm text-amber-700 dark:text-amber-400">Pending</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.pending}</p>
            <p className="text-sm text-muted-foreground mt-1">Awaiting approval</p>
          </CardContent>
        </Card>

        <Card className="border border-red-200/50 dark:border-red-800/30 bg-red-50/50 dark:bg-red-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
              <span className="text-sm text-red-700 dark:text-red-400">Rejected</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.rejected}</p>
            <p className="text-sm text-muted-foreground mt-1">Not approved</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Refund Records</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search refunds..."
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
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Refund ID</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Invoice</TableHead>
                <TableHead>Original Amount</TableHead>
                <TableHead>Refund Amount</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRefunds.map((refund) => (
                <TableRow key={refund.id}>
                  <TableCell className="font-mono font-semibold">
                    {refund.refundId}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-semibold">{refund.patientName}</p>
                      <p className="text-sm text-muted-foreground">{refund.patientId}</p>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {refund.invoiceNumber}
                  </TableCell>
                  <TableCell className="font-semibold">
                    {formatCurrency(refund.originalAmount)}
                  </TableCell>
                  <TableCell className="font-bold text-red-600">
                    {formatCurrency(refund.refundAmount)}
                  </TableCell>
                  <TableCell className="max-w-xs">
                    <p className="text-sm truncate" title={refund.reason}>
                      {refund.reason}
                    </p>
                  </TableCell>
                  <TableCell>
                    {getMethodBadge(refund.refundMethod)}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(refund.status)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <span className="text-sm">{new Date(refund.dateRequested).toLocaleDateString('en-NG')}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedRefund(refund);
                          setShowViewModal(true);
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      {refund.status === 'completed' && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => toast.success('Downloading refund receipt for ' + refund.refundId)}
                        >
                          <Download className="h-4 w-4" />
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
      <RequestRefundModal 
        open={showRequestModal}
        onClose={() => setShowRequestModal(false)}
      />
      <ViewRefundModal 
        refund={selectedRefund}
        open={showViewModal}
        onClose={() => {
          setShowViewModal(false);
          setSelectedRefund(null);
        }}
      />
    </div>
  );
}
