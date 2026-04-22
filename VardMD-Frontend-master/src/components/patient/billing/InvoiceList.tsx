import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { InvoiceDetailModal } from "./InvoiceDetailModal";
import { 
  ArrowLeft,
  Search,
  Filter,
  Download,
  Eye,
  CreditCard,
  FileText,
  AlertCircle,
  CheckCircle,
  Clock,
  Calendar,
  User,
  Stethoscope,
  FlaskConical,
  Pill
} from "lucide-react";

interface Invoice {
  id: string;
  consultationId?: string;
  serviceType: 'consultation' | 'lab' | 'pharmacy' | 'imaging' | 'subscription';
  service: string;
  provider: string;
  date: string;
  dueDate: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue' | 'processing';
  hasInsurance: boolean;
  insuranceAmount?: number;
  patientAmount: number;
  isUrgent: boolean;
}

interface InvoiceListProps {
  onBack: () => void;
  onSelectInvoice: (invoiceId: string) => void;
  onPayInvoice?: (invoiceId: string) => void;
}

const mockInvoices: Invoice[] = [
  {
    id: "INV-2025-001",
    consultationId: "CONS-001",
    serviceType: "consultation",
    service: "Cardiology Consultation",
    provider: "Dr. Adebayo Okafor",
    date: "Aug 15, 2025",
    dueDate: "Aug 25, 2025",
    amount: 20000,
    status: "pending",
    hasInsurance: true,
    insuranceAmount: 14000,
    patientAmount: 6000,
    isUrgent: true
  },
  {
    id: "INV-2025-002",
    consultationId: "CONS-002",
    serviceType: "lab",
    service: "Complete Blood Count (CBC)",
    provider: "Lagos Medical Laboratory",
    date: "Aug 12, 2025",
    dueDate: "Aug 22, 2025",
    amount: 8000,
    status: "paid",
    hasInsurance: true,
    insuranceAmount: 4000,
    patientAmount: 4000,
    isUrgent: false
  },
  {
    id: "INV-2025-003",
    serviceType: "pharmacy",
    service: "Lisinopril 10mg - 30 tablets",
    provider: "HealthPlus Pharmacy",
    date: "Aug 10, 2025",
    dueDate: "Aug 20, 2025",
    amount: 12000,
    status: "overdue",
    hasInsurance: true,
    insuranceAmount: 7200,
    patientAmount: 4800,
    isUrgent: true
  },
  {
    id: "INV-2025-004",
    serviceType: "subscription",
    service: "Standard Healthcare Plan - Monthly",
    provider: "TeleMedicine Nigeria",
    date: "Aug 1, 2025",
    dueDate: "Aug 31, 2025",
    amount: 15000,
    status: "paid",
    hasInsurance: false,
    patientAmount: 15000,
    isUrgent: false
  },
  {
    id: "INV-2025-005",
    consultationId: "CONS-003",
    serviceType: "imaging",
    service: "Chest X-Ray",
    provider: "Abuja Diagnostic Center",
    date: "Aug 8, 2025",
    dueDate: "Aug 18, 2025",
    amount: 10000,
    status: "processing",
    hasInsurance: true,
    insuranceAmount: 4000,
    patientAmount: 6000,
    isUrgent: false
  }
];

export function InvoiceList({ onBack, onSelectInvoice, onPayInvoice }: InvoiceListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [serviceFilter, setServiceFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredInvoices = mockInvoices.filter(invoice => {
    const matchesSearch = invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.provider.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || invoice.status === statusFilter;
    const matchesService = serviceFilter === "all" || invoice.serviceType === serviceFilter;
    
    return matchesSearch && matchesStatus && matchesService;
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
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'overdue': return <AlertCircle className="h-4 w-4" />;
      case 'processing': return <Clock className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch (serviceType) {
      case 'consultation': return <Stethoscope className="h-4 w-4 text-blue-600" />;
      case 'lab': return <FlaskConical className="h-4 w-4 text-purple-600" />;
      case 'pharmacy': return <Pill className="h-4 w-4 text-orange-600" />;
      case 'imaging': return <FileText className="h-4 w-4 text-green-600" />;
      case 'subscription': return <Calendar className="h-4 w-4 text-indigo-600" />;
      default: return <FileText className="h-4 w-4 text-gray-600" />;
    }
  };

  const getTotalOwed = () => {
    return filteredInvoices
      .filter(invoice => invoice.status === 'pending' || invoice.status === 'overdue')
      .reduce((sum, invoice) => sum + invoice.patientAmount, 0);
  };

  const getInvoiceStats = () => {
    const total = filteredInvoices.length;
    const paid = filteredInvoices.filter(inv => inv.status === 'paid').length;
    const pending = filteredInvoices.filter(inv => inv.status === 'pending').length;
    const overdue = filteredInvoices.filter(inv => inv.status === 'overdue').length;
    
    return { total, paid, pending, overdue };
  };

  const stats = getInvoiceStats();

  const handleViewInvoice = (invoice: Invoice, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedInvoice(invoice);
    setIsModalOpen(true);
  };

  const handlePayFromModal = () => {
    if (selectedInvoice && onPayInvoice) {
      setIsModalOpen(false);
      onPayInvoice(selectedInvoice.id);
    }
  };

  const handlePayInvoice = (invoice: Invoice, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onPayInvoice) {
      onPayInvoice(invoice.id);
    }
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
            <FileText className="h-6 w-6" />
            All Invoices
          </h1>
          <p className="text-muted-foreground">View and manage your billing history</p>
        </div>
        
        <Button className="gap-2">
          <Download className="h-4 w-4" />
          Export All
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border border-blue-200 bg-gradient-to-br from-blue-50/80 to-indigo-50/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-semibold text-blue-900 mb-1">{stats.total}</div>
            <div className="text-sm text-blue-700 font-medium">Total Invoices</div>
          </CardContent>
        </Card>
        
        <Card className="border border-green-200 bg-gradient-to-br from-green-50/80 to-emerald-50/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-semibold text-green-900 mb-1">{stats.paid}</div>
            <div className="text-sm text-green-700 font-medium">Paid</div>
          </CardContent>
        </Card>
        
        <Card className="border border-amber-200 bg-gradient-to-br from-amber-50/80 to-yellow-50/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-semibold text-amber-900 mb-1">{stats.pending}</div>
            <div className="text-sm text-amber-700 font-medium">Pending</div>
          </CardContent>
        </Card>
        
        <Card className="border border-rose-200 bg-gradient-to-br from-rose-50/80 to-red-50/50">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-semibold text-rose-900 mb-1">{stats.overdue}</div>
            <div className="text-sm text-rose-700 font-medium">Overdue</div>
          </CardContent>
        </Card>
      </div>

      {/* Outstanding Balance Alert */}
      {getTotalOwed() > 0 && (
        <Card className="border-l-4 border-l-red-500 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-6 w-6 text-red-600" />
                <div>
                  <h3 className="font-medium text-red-900">Outstanding Balance</h3>
                  <p className="text-sm text-red-700">
                    You have {formatCurrency(getTotalOwed())} in unpaid invoices
                  </p>
                </div>
              </div>
              <Button size="sm" className="bg-red-600 hover:bg-red-700">
                Pay Now
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search invoices..."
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
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="overdue">Overdue</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
          </SelectContent>
        </Select>

        <Select value={serviceFilter} onValueChange={setServiceFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Service Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Services</SelectItem>
            <SelectItem value="consultation">Consultation</SelectItem>
            <SelectItem value="lab">Lab Tests</SelectItem>
            <SelectItem value="pharmacy">Pharmacy</SelectItem>
            <SelectItem value="imaging">Imaging</SelectItem>
            <SelectItem value="subscription">Subscription</SelectItem>
          </SelectContent>
        </Select>

        <Select value={dateFilter} onValueChange={setDateFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Date Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Time</SelectItem>
            <SelectItem value="last-30">Last 30 Days</SelectItem>
            <SelectItem value="last-90">Last 3 Months</SelectItem>
            <SelectItem value="last-year">Last Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Invoice List */}
      <div className="space-y-4">
        {filteredInvoices.map((invoice) => (
          <Card 
            key={invoice.id} 
            className={`hover:shadow-md transition-shadow cursor-pointer ${
              invoice.isUrgent ? 'border-l-4 border-l-red-500' : ''
            }`}
            onClick={() => onSelectInvoice(invoice.id)}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                    {getServiceIcon(invoice.serviceType)}
                  </div>
                  
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-medium">{invoice.id}</h3>
                      {invoice.isUrgent && (
                        <Badge variant="destructive" className="text-xs">
                          Urgent
                        </Badge>
                      )}
                      <Badge className={`text-xs ${getStatusColor(invoice.status)}`}>
                        {getStatusIcon(invoice.status)}
                        <span className="ml-1">{invoice.status}</span>
                      </Badge>
                    </div>
                    
                    <h4 className="text-sm font-medium">{invoice.service}</h4>
                    <p className="text-sm text-muted-foreground">{invoice.provider}</p>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>Issued: {invoice.date}</span>
                      <span>Due: {invoice.dueDate}</span>
                      {invoice.consultationId && (
                        <span>Consultation: {invoice.consultationId}</span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="space-y-1">
                    <p className="text-lg font-bold">{formatCurrency(invoice.amount)}</p>
                    {invoice.hasInsurance && (
                      <div className="text-xs text-muted-foreground">
                        <p>Insurance: {formatCurrency(invoice.insuranceAmount || 0)}</p>
                        <p>Your part: {formatCurrency(invoice.patientAmount)}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-2 mt-3">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="gap-1"
                      onClick={(e) => handleViewInvoice(invoice, e)}
                    >
                      <Eye className="h-3 w-3" />
                      View
                    </Button>
                    {(invoice.status === 'pending' || invoice.status === 'overdue') && (
                      <Button 
                        size="sm" 
                        className="gap-1"
                        onClick={(e) => handlePayInvoice(invoice, e)}
                      >
                        <CreditCard className="h-3 w-3" />
                        Pay
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {filteredInvoices.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3>No invoices found</h3>
              <p className="text-muted-foreground">
                {searchTerm ? "Try adjusting your search terms." : "You have no invoices in this category."}
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Invoice Detail Modal */}
      <InvoiceDetailModal
        invoice={selectedInvoice}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onPay={handlePayFromModal}
      />
    </div>
  );
}