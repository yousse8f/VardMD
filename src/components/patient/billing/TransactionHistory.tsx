import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  ArrowLeft,
  Search,
  Download,
  Receipt,
  CreditCard,
  Building,
  Smartphone,
  Wallet,
  CheckCircle,
  Filter,
  Calendar,
  FileText,
  Mail
} from "lucide-react";

interface Transaction {
  id: string;
  receiptNumber: string;
  invoiceIds: string[];
  amount: number;
  paymentMethod: 'card' | 'bank' | 'ussd' | 'wallet' | 'insurance';
  paymentDetails: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  date: string;
  time: string;
  description: string;
  processingFee?: number;
}

interface TransactionHistoryProps {
  onBack: () => void;
}

const mockTransactions: Transaction[] = [
  {
    id: "TXN-2025-008",
    receiptNumber: "REC-2025-008",
    invoiceIds: ["INV-2025-002"],
    amount: 4000,
    paymentMethod: "card",
    paymentDetails: "Visa •••• 4567",
    status: "completed",
    date: "Aug 14, 2025",
    time: "2:30 PM",
    description: "Lab Test Payment - CBC",
    processingFee: 50
  },
  {
    id: "TXN-2025-007",
    receiptNumber: "REC-2025-007",
    invoiceIds: ["INV-2025-004"],
    amount: 15000,
    paymentMethod: "bank",
    paymentDetails: "GTBank Transfer",
    status: "completed",
    date: "Aug 1, 2025",
    time: "9:15 AM",
    description: "Monthly Subscription - Standard Plan"
  },
  {
    id: "TXN-2025-006",
    receiptNumber: "REC-2025-006",
    invoiceIds: ["INV-2025-001", "INV-2025-003"],
    amount: 10800,
    paymentMethod: "ussd",
    paymentDetails: "GTBank *737#",
    status: "completed",
    date: "Jul 28, 2025",
    time: "4:45 PM",
    description: "Multiple Invoice Payment",
    processingFee: 100
  },
  {
    id: "TXN-2025-005",
    receiptNumber: "REC-2025-005",
    invoiceIds: ["INV-2025-007"],
    amount: 8500,
    paymentMethod: "wallet",
    paymentDetails: "Paystack Wallet",
    status: "completed",
    date: "Jul 25, 2025",
    time: "11:20 AM",
    description: "Pharmacy Payment - Medications"
  },
  {
    id: "TXN-2025-004",
    receiptNumber: "",
    invoiceIds: ["INV-2025-008"],
    amount: 12000,
    paymentMethod: "card",
    paymentDetails: "Mastercard •••• 9876",
    status: "failed",
    date: "Jul 22, 2025",
    time: "3:15 PM",
    description: "Consultation Payment - Failed"
  },
  {
    id: "TXN-2025-003",
    receiptNumber: "REC-2025-003",
    invoiceIds: ["INV-2025-006"],
    amount: 18000,
    paymentMethod: "insurance",
    paymentDetails: "AXA Mansard Direct",
    status: "completed",
    date: "Jul 20, 2025",
    time: "10:30 AM",
    description: "Specialist Consultation"
  }
];

export function TransactionHistory({ onBack }: TransactionHistoryProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [methodFilter, setMethodFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");

  const filteredTransactions = mockTransactions.filter(transaction => {
    const matchesSearch = transaction.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.invoiceIds.some(id => id.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === "all" || transaction.status === statusFilter;
    const matchesMethod = methodFilter === "all" || transaction.paymentMethod === methodFilter;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'refunded': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'card': return <CreditCard className="h-4 w-4" />;
      case 'bank': return <Building className="h-4 w-4" />;
      case 'ussd': return <Smartphone className="h-4 w-4" />;
      case 'wallet': return <Wallet className="h-4 w-4" />;
      case 'insurance': return <FileText className="h-4 w-4" />;
      default: return <CreditCard className="h-4 w-4" />;
    }
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'card': return 'text-blue-600';
      case 'bank': return 'text-green-600';
      case 'ussd': return 'text-purple-600';
      case 'wallet': return 'text-orange-600';
      case 'insurance': return 'text-indigo-600';
      default: return 'text-gray-600';
    }
  };

  const getTotalPaid = () => {
    return filteredTransactions
      .filter(txn => txn.status === 'completed')
      .reduce((sum, txn) => sum + txn.amount, 0);
  };

  const getTransactionStats = () => {
    const total = filteredTransactions.length;
    const completed = filteredTransactions.filter(txn => txn.status === 'completed').length;
    const pending = filteredTransactions.filter(txn => txn.status === 'pending').length;
    const failed = filteredTransactions.filter(txn => txn.status === 'failed').length;
    
    return { total, completed, pending, failed };
  };

  const stats = getTransactionStats();

  const handleDownloadReceipt = (receiptNumber: string) => {
    // Handle receipt download
    console.log("Downloading receipt:", receiptNumber);
  };

  const handleEmailReceipt = (receiptNumber: string) => {
    // Handle email receipt
    console.log("Emailing receipt:", receiptNumber);
  };

  const handleExportAll = () => {
    // Handle export all transactions
    console.log("Exporting all transactions");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Billing
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <Receipt className="h-6 w-6" />
            Transaction History
          </h1>
          <p className="text-muted-foreground">View and download your payment records</p>
        </div>
        
        <Button onClick={handleExportAll} className="gap-2">
          <Download className="h-4 w-4" />
          Export All
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold mb-1">{stats.total}</div>
            <div className="text-sm text-muted-foreground">Total Transactions</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">{stats.completed}</div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600 mb-1">{stats.pending}</div>
            <div className="text-sm text-muted-foreground">Pending</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600 mb-1">{stats.failed}</div>
            <div className="text-sm text-muted-foreground">Failed</div>
          </CardContent>
        </Card>
      </div>

      {/* Total Paid Card */}
      <Card className="border-l-4 border-l-green-500">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">Total Paid This Period</h3>
              <p className="text-3xl font-bold text-green-600">{formatCurrency(getTotalPaid())}</p>
              <p className="text-sm text-muted-foreground">From successful transactions</p>
            </div>
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search transactions..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
            <SelectItem value="refunded">Refunded</SelectItem>
          </SelectContent>
        </Select>

        <Select value={methodFilter} onValueChange={setMethodFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Payment Method" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Methods</SelectItem>
            <SelectItem value="card">Card</SelectItem>
            <SelectItem value="bank">Bank Transfer</SelectItem>
            <SelectItem value="ussd">USSD</SelectItem>
            <SelectItem value="wallet">Wallet</SelectItem>
            <SelectItem value="insurance">Insurance</SelectItem>
          </SelectContent>
        </Select>

        <Select value={dateFilter} onValueChange={setDateFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Date Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Time</SelectItem>
            <SelectItem value="last-7">Last 7 Days</SelectItem>
            <SelectItem value="last-30">Last 30 Days</SelectItem>
            <SelectItem value="last-90">Last 3 Months</SelectItem>
            <SelectItem value="last-year">Last Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Transaction List */}
      <div className="space-y-4">
        {filteredTransactions.map((transaction) => (
          <Card key={transaction.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className={`w-12 h-12 bg-muted rounded-full flex items-center justify-center ${getMethodColor(transaction.paymentMethod)}`}>
                    {getMethodIcon(transaction.paymentMethod)}
                  </div>
                  
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-medium">{transaction.receiptNumber || transaction.id}</h3>
                      <Badge className={getStatusColor(transaction.status)}>
                        {transaction.status}
                      </Badge>
                      {transaction.processingFee && (
                        <Badge variant="outline" className="text-xs">
                          +{formatCurrency(transaction.processingFee)} fee
                        </Badge>
                      )}
                    </div>
                    
                    <h4 className="text-sm">{transaction.description}</h4>
                    <p className="text-sm text-muted-foreground">{transaction.paymentDetails}</p>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {transaction.date} at {transaction.time}
                      </span>
                      <span>Invoices: {transaction.invoiceIds.join(', ')}</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-lg font-bold">{formatCurrency(transaction.amount)}</p>
                  
                  <div className="flex gap-2 mt-3">
                    {transaction.receiptNumber && transaction.status === 'completed' && (
                      <>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="gap-1"
                          onClick={() => handleDownloadReceipt(transaction.receiptNumber)}
                        >
                          <Download className="h-3 w-3" />
                          Download
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="gap-1"
                          onClick={() => handleEmailReceipt(transaction.receiptNumber)}
                        >
                          <Mail className="h-3 w-3" />
                          Email
                        </Button>
                      </>
                    )}
                    {transaction.status === 'failed' && (
                      <Button size="sm" className="gap-1">
                        <Receipt className="h-3 w-3" />
                        Retry
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {filteredTransactions.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <Receipt className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3>No transactions found</h3>
              <p className="text-muted-foreground">
                {searchTerm ? "Try adjusting your search terms." : "You have no transactions in this category."}
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Export Information */}
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Export Options
          </CardTitle>
          <CardDescription>
            Download your transaction history for record-keeping or tax purposes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="gap-2">
              <FileText className="h-4 w-4" />
              Download PDF
            </Button>
            <Button variant="outline" className="gap-2">
              <FileText className="h-4 w-4" />
              Download CSV
            </Button>
            <Button variant="outline" className="gap-2">
              <Mail className="h-4 w-4" />
              Email Summary
            </Button>
          </div>
          
          <div className="mt-4 text-sm text-muted-foreground">
            <p>• PDF includes detailed receipt information</p>
            <p>• CSV format for spreadsheet analysis</p>
            <p>• Email summary sent to your registered email</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}