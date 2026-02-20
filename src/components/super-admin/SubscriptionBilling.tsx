import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { 
  Search, 
  TrendingUp, 
  TrendingDown,
  CreditCard, 
  DollarSign,
  Calendar,
  FileText,
  Download,
  MoreVertical,
  AlertTriangle,
  CheckCircle,
  XCircle,
  RefreshCw,
  Send,
  Plus,
  Edit,
  Eye,
  Building,
  Users,
  Shield,
  Crown,
  Star,
  Award,
  Activity,
  BarChart3,
  PieChart,
  Clock,
  Zap,
  Settings,
  Wallet,
  Phone,
  Mail,
  Archive,
  Receipt
} from "lucide-react";
import { BarChart, Bar, LineChart, Line, PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { toast } from "sonner@2.0.3";

export function SubscriptionBilling() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [planFilter, setPlanFilter] = useState('all');
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [selectedSubscription, setSelectedSubscription] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [showNewPlanDialog, setShowNewPlanDialog] = useState(false);
  const [showPaymentRetryDialog, setShowPaymentRetryDialog] = useState(false);
  const [showBulkInvoiceDialog, setShowBulkInvoiceDialog] = useState(false);
  const [showPaystackSettingsDialog, setShowPaystackSettingsDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Enhanced mock billing data with Nigerian context and Naira currency
  const [billingData] = useState([
    {
      id: 'INV-2025-001',
      tenant: 'Lagos University Teaching Hospital',
      tenantId: 'TNT-001',
      plan: 'emr_enterprise',
      planName: 'EMR Enterprise',
      amount: 2400000,
      status: 'paid',
      dueDate: '2025-09-15',
      paidDate: '2025-08-28',
      method: 'bank_transfer',
      reference: 'PS_LUTH_20250828_001',
      cycle: 'annual',
      contactEmail: 'billing@luth.edu.ng',
      contactPhone: '+234-803-123-4567',
      paystackCustomerId: 'CUS_2h3o6xi2koton2x',
      subscriptionCode: 'SUB_vsyqdmlzble3uii',
      nextBillingDate: '2026-08-28'
    },
    {
      id: 'INV-2025-002',
      tenant: 'Eko Hospital Plc',
      tenantId: 'TNT-002',
      plan: 'telemed_pro',
      planName: 'Telemedicine Professional',
      amount: 850000,
      status: 'paid',
      dueDate: '2025-09-10',
      paidDate: '2025-09-08',
      method: 'paystack_card',
      reference: 'PS_EKO_20250908_002',
      cycle: 'monthly',
      contactEmail: 'finance@ekohospital.com',
      contactPhone: '+234-805-987-6543',
      paystackCustomerId: 'CUS_2h3o6xi2koton3y',
      subscriptionCode: 'SUB_vsyqdmlzble3ujj',
      nextBillingDate: '2025-10-08'
    },
    {
      id: 'INV-2025-003',
      tenant: 'The Medical Centre',
      tenantId: 'TNT-003',
      plan: 'telemed_pro',
      planName: 'Telemedicine Professional',
      amount: 850000,
      status: 'overdue',
      dueDate: '2025-08-30',
      paidDate: null,
      method: 'paystack_card',
      reference: 'PS_TMC_20250830_003',
      cycle: 'monthly',
      contactEmail: 'admin@themedicalcentre.ng',
      contactPhone: '+234-807-555-4444',
      paystackCustomerId: 'CUS_2h3o6xi2koton4z',
      subscriptionCode: 'SUB_vsyqdmlzble3ukk',
      nextBillingDate: '2025-09-30',
      overdueDays: 7
    },
    {
      id: 'INV-2025-004',
      tenant: 'Reddington Hospital',
      tenantId: 'TNT-004',
      plan: 'emr_enterprise',
      planName: 'EMR Enterprise',
      amount: 2400000,
      status: 'pending',
      dueDate: '2025-09-20',
      paidDate: null,
      method: 'paystack_card',
      reference: 'PS_RED_20250920_004',
      cycle: 'annual',
      contactEmail: 'billing@reddingtonhospital.com',
      contactPhone: '+234-809-777-8888',
      paystackCustomerId: 'CUS_2h3o6xi2koton5a',
      subscriptionCode: 'SUB_vsyqdmlzble3ull',
      nextBillingDate: '2026-09-20'
    },
    {
      id: 'INV-2025-005',
      tenant: 'First Cardiology Consultants',
      tenantId: 'TNT-005',
      plan: 'telemed_basic',
      planName: 'Telemedicine Basic',
      amount: 350000,
      status: 'failed',
      dueDate: '2025-09-05',
      paidDate: null,
      method: 'paystack_card',
      reference: 'PS_FCC_20250905_005',
      cycle: 'monthly',
      contactEmail: 'admin@firstcardiology.ng',
      contactPhone: '+234-811-333-2222',
      paystackCustomerId: 'CUS_2h3o6xi2koton6b',
      subscriptionCode: 'SUB_vsyqdmlzble3umm',
      nextBillingDate: '2025-10-05',
      failureReason: 'Insufficient funds'
    },
    {
      id: 'INV-2025-006',
      tenant: 'Havana Specialist Hospital',
      tenantId: 'TNT-006',
      plan: 'telemed_pro',
      planName: 'Telemedicine Professional',
      amount: 850000,
      status: 'paid',
      dueDate: '2025-09-12',
      paidDate: '2025-09-10',
      method: 'paystack_ussd',
      reference: 'PS_HAV_20250910_006',
      cycle: 'monthly',
      contactEmail: 'billing@havana.com',
      contactPhone: '+234-813-666-7777',
      paystackCustomerId: 'CUS_2h3o6xi2koton7c',
      subscriptionCode: 'SUB_vsyqdmlzble3unn',
      nextBillingDate: '2025-10-10'
    }
  ]);

  // Subscription plans with Nigerian pricing
  const [subscriptionPlans] = useState([
    {
      id: 'telemed_basic',
      name: 'Telemedicine Basic',
      description: 'Essential telemedicine features for small clinics',
      monthlyPrice: 350000,
      annualPrice: 3500000,
      features: [
        'Up to 10 doctors',
        '500 patient consultations/month',
        'Basic video calling',
        'Patient messaging',
        'Basic reporting',
        'Email support'
      ],
      tenantCount: 45,
      monthlyRevenue: 15750000,
      icon: Star,
      color: 'bg-gray-100 text-gray-800'
    },
    {
      id: 'telemed_pro',
      name: 'Telemedicine Professional',
      description: 'Advanced telemedicine with comprehensive features',
      monthlyPrice: 850000,
      annualPrice: 8500000,
      features: [
        'Up to 50 doctors',
        '2,000 patient consultations/month',
        'HD video calling',
        'Prescription management',
        'Lab integration',
        'Advanced reporting',
        'Phone & email support'
      ],
      tenantCount: 65,
      monthlyRevenue: 55250000,
      icon: Crown,
      color: 'bg-blue-100 text-blue-800'
    },
    {
      id: 'emr_basic', 
      name: 'EMR Basic',
      description: 'Essential electronic medical records',
      monthlyPrice: 450000,
      annualPrice: 4500000,
      features: [
        'Up to 20 doctors',
        '1,000 patient records',
        'Basic EMR features',
        'Patient scheduling',
        'Billing integration',
        'Email support'
      ],
      tenantCount: 35,
      monthlyRevenue: 15750000,
      icon: Shield,
      color: 'bg-green-100 text-green-800'
    },
    {
      id: 'emr_enterprise',
      name: 'EMR Enterprise',
      description: 'Complete hospital management system',
      monthlyPrice: 2400000,
      annualPrice: 24000000,
      features: [
        'Unlimited doctors',
        'Unlimited patient records',
        'Full EMR + Telemedicine',
        'Advanced analytics',
        'Multi-department support',
        'Ward management',
        'Pharmacy integration',
        'Priority support'
      ],
      tenantCount: 25,
      monthlyRevenue: 60000000,
      icon: Award,
      color: 'bg-purple-100 text-purple-800'
    }
  ]);

  const revenueData = [
    { month: 'Jan', revenue: 146700000, tenants: 150, churn: 2.1, collections: 94.5 },
    { month: 'Feb', revenue: 158400000, tenants: 160, churn: 1.8, collections: 96.2 },
    { month: 'Mar', revenue: 171900000, tenants: 170, churn: 2.4, collections: 92.8 },
    { month: 'Apr', revenue: 183750000, tenants: 175, churn: 1.9, collections: 95.1 },
    { month: 'May', revenue: 196350000, tenants: 185, churn: 2.0, collections: 93.7 },
    { month: 'Jun', revenue: 210600000, tenants: 195, churn: 1.7, collections: 97.3 }
  ];

  const paymentMethods = [
    { name: 'Paystack Card', value: 45, transactions: 2250, color: '#3B82F6' },
    { name: 'Bank Transfer', value: 30, transactions: 1500, color: '#10B981' },
    { name: 'Paystack USSD', value: 15, transactions: 750, color: '#F59E0B' },
    { name: 'Direct Debit', value: 10, transactions: 500, color: '#8B5CF6' }
  ];

  const statusColors = {
    paid: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    overdue: 'bg-red-100 text-red-800',
    failed: 'bg-gray-100 text-gray-800',
    cancelled: 'bg-gray-100 text-gray-600'
  };

  const planColors = {
    telemed_basic: 'bg-gray-100 text-gray-800',
    telemed_pro: 'bg-blue-100 text-blue-800',
    emr_basic: 'bg-green-100 text-green-800',
    emr_enterprise: 'bg-purple-100 text-purple-800'
  };

  const filteredBilling = billingData.filter(item => {
    const matchesSearch = item.tenant.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.contactEmail.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesPlan = planFilter === 'all' || item.plan === planFilter;
    
    return matchesSearch && matchesStatus && matchesPlan;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'overdue':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'cancelled':
        return <Archive className="h-4 w-4 text-gray-500" />;
      default:
        return <FileText className="h-4 w-4 text-gray-500" />;
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'paystack_card':
        return <CreditCard className="h-4 w-4 text-blue-500" />;
      case 'paystack_ussd':
        return <Phone className="h-4 w-4 text-orange-500" />;
      case 'bank_transfer':
        return <Building className="h-4 w-4 text-green-500" />;
      case 'direct_debit':
        return <RefreshCw className="h-4 w-4 text-purple-500" />;
      default:
        return <Wallet className="h-4 w-4 text-gray-500" />;
    }
  };

  const totalRevenue = revenueData[revenueData.length - 1].revenue;
  const previousRevenue = revenueData[revenueData.length - 2].revenue;
  const revenueGrowth = ((totalRevenue - previousRevenue) / previousRevenue * 100).toFixed(1);

  const outstandingInvoices = billingData.filter(item => item.status === 'overdue' || item.status === 'pending');
  const outstandingAmount = outstandingInvoices.reduce((sum, item) => sum + item.amount, 0);
  const totalTenants = subscriptionPlans.reduce((sum, plan) => sum + plan.tenantCount, 0);
  const avgRevenuePerTenant = totalRevenue / totalTenants;

  const handleRetryPayment = (invoice: any) => {
    setSelectedInvoice(invoice);
    setShowPaymentRetryDialog(true);
  };

  const handleSendReminder = (invoice: any) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success(`Payment reminder sent to ${invoice.tenant}`);
    }, 1500);
  };

  const handleBulkInvoiceGeneration = () => {
    setShowBulkInvoiceDialog(true);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Platform Billing & Subscriptions</h1>
          <p className="text-muted-foreground">SaaS billing management with Paystack integration</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={() => setShowPaystackSettingsDialog(true)}>
            <Settings className="h-4 w-4 mr-2" />
            Paystack Settings
          </Button>
          <Button variant="outline" onClick={handleBulkInvoiceGeneration}>
            <Send className="h-4 w-4 mr-2" />
            Bulk Invoices
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button onClick={() => setShowNewPlanDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Plan
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Revenue Overview</TabsTrigger>
          <TabsTrigger value="invoices">Invoices & Payments</TabsTrigger>
          <TabsTrigger value="subscriptions">Subscription Plans</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="paystack">Paystack Integration</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Enhanced Revenue KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue (MTD)</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
                  +{revenueGrowth}% from last month
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Outstanding Amount</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{formatCurrency(outstandingAmount)}</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <AlertTriangle className="h-3 w-3 mr-1 text-red-500" />
                  {outstandingInvoices.length} pending invoices
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Tenants</CardTitle>
                <Building className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalTenants}</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
                  +8 new this month
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Revenue/Tenant</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(avgRevenuePerTenant)}</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <TrendingUp className="h-3 w-3 mr-1 text-blue-500" />
                  Monthly average
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Collection Rate</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {Math.round((totalRevenue / (totalRevenue + outstandingAmount)) * 100)}%
                </div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                  Payment efficiency
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Churn Rate</CardTitle>
                <TrendingDown className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1.7%</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <TrendingDown className="h-3 w-3 mr-1 text-green-500" />
                  -0.3% from last month
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue & Growth Trends</CardTitle>
                <CardDescription>Monthly revenue and collection performance</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value: any, name: string) => [
                        name === 'revenue' ? formatCurrency(value) : `${value}%`,
                        name === 'revenue' ? 'Revenue' : name === 'collections' ? 'Collection Rate' : 'Churn Rate'
                      ]}
                    />
                    <Legend />
                    <Bar dataKey="revenue" fill="#1F4880" name="revenue" />
                    <Line type="monotone" dataKey="collections" stroke="#10B981" strokeWidth={2} name="collections" />
                    <Line type="monotone" dataKey="churn" stroke="#EF4444" strokeWidth={2} name="churn" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue by Plan</CardTitle>
                <CardDescription>Monthly recurring revenue breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {subscriptionPlans.map((plan) => {
                    const percentage = (plan.monthlyRevenue / subscriptionPlans.reduce((sum, p) => sum + p.monthlyRevenue, 0)) * 100;
                    return (
                      <div key={plan.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <plan.icon className="h-5 w-5" />
                          <div>
                            <p className="font-medium">{plan.name}</p>
                            <p className="text-sm text-muted-foreground">{plan.tenantCount} tenants</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{formatCurrency(plan.monthlyRevenue)}</p>
                          <p className="text-sm text-muted-foreground">{percentage.toFixed(1)}%</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="invoices" className="space-y-6">
          {/* Enhanced Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search invoices, tenants, or emails..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="overdue">Overdue</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={planFilter} onValueChange={setPlanFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="All Plans" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Plans</SelectItem>
                    <SelectItem value="telemed_basic">Telemedicine Basic</SelectItem>
                    <SelectItem value="telemed_pro">Telemedicine Pro</SelectItem>
                    <SelectItem value="emr_basic">EMR Basic</SelectItem>
                    <SelectItem value="emr_enterprise">EMR Enterprise</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Enhanced Invoices Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Tenant Invoices ({filteredBilling.length})</CardTitle>
                  <CardDescription>Platform-level subscription billing and payments</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleBulkInvoiceGeneration}>
                    <Send className="h-4 w-4 mr-2" />
                    Bulk Actions
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Invoice & Tenant</TableHead>
                      <TableHead>Plan & Cycle</TableHead>
                      <TableHead>Amount & Status</TableHead>
                      <TableHead>Payment Details</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBilling.map((invoice) => (
                      <TableRow key={invoice.id} className="hover:bg-muted/50">
                        <TableCell>
                          <div>
                            <p className="font-medium">{invoice.id}</p>
                            <p className="text-sm text-muted-foreground">{invoice.tenant}</p>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Mail className="h-3 w-3" />
                              {invoice.contactEmail}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <Badge className={planColors[invoice.plan as keyof typeof planColors]}>
                              {invoice.planName}
                            </Badge>
                            <p className="text-xs text-muted-foreground mt-1 capitalize">{invoice.cycle}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{formatCurrency(invoice.amount)}</p>
                            <div className="flex items-center space-x-2">
                              {getStatusIcon(invoice.status)}
                              <Badge className={statusColors[invoice.status as keyof typeof statusColors]}>
                                {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                              </Badge>
                            </div>
                            {invoice.status === 'overdue' && invoice.overdueDays && (
                              <p className="text-xs text-red-500 mt-1">{invoice.overdueDays} days overdue</p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getPaymentMethodIcon(invoice.method)}
                            <div>
                              <p className="text-sm capitalize">{invoice.method.replace('_', ' ')}</p>
                              <p className="text-xs text-muted-foreground font-mono">{invoice.reference}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <p>{new Date(invoice.dueDate).toLocaleDateString('en-NG')}</p>
                            {invoice.paidDate && (
                              <p className="text-xs text-green-600">
                                Paid: {new Date(invoice.paidDate).toLocaleDateString('en-NG')}
                              </p>
                            )}
                            {invoice.failureReason && (
                              <p className="text-xs text-red-500">{invoice.failureReason}</p>
                            )}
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
                              <DropdownMenuItem onClick={() => setSelectedInvoice(invoice)}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Download className="h-4 w-4 mr-2" />
                                Download PDF
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleSendReminder(invoice)}>
                                <Send className="h-4 w-4 mr-2" />
                                Send Reminder
                              </DropdownMenuItem>
                              {(invoice.status === 'failed' || invoice.status === 'overdue') && (
                                <DropdownMenuItem onClick={() => handleRetryPayment(invoice)}>
                                  <RefreshCw className="h-4 w-4 mr-2" />
                                  Retry Payment
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem>
                                <Receipt className="h-4 w-4 mr-2" />
                                View in Paystack
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="subscriptions" className="space-y-6">
          {/* Enhanced Plan Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {subscriptionPlans.map((plan) => {
              const IconComponent = plan.icon;
              return (
                <Card key={plan.id} className="relative hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <IconComponent className="h-6 w-6" />
                        <CardTitle className="text-lg">{plan.name}</CardTitle>
                      </div>
                      <Badge className={plan.color}>
                        {plan.tenantCount} tenants
                      </Badge>
                    </div>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="text-3xl font-bold">
                          {formatCurrency(plan.monthlyPrice)}
                          <span className="text-base font-normal text-muted-foreground">/month</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {formatCurrency(plan.annualPrice)}/year (Save {Math.round((1 - (plan.annualPrice / (plan.monthlyPrice * 12))) * 100)}%)
                        </div>
                      </div>
                      
                      <ul className="space-y-1 text-sm">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle className="h-3 w-3 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      
                      <div className="pt-4 border-t space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Monthly Revenue:</span>
                          <span className="font-medium">{formatCurrency(plan.monthlyRevenue)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Avg. per Tenant:</span>
                          <span className="font-medium">{formatCurrency(plan.monthlyRevenue / plan.tenantCount)}</span>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2 pt-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Eye className="h-3 w-3 mr-1" />
                          View Tenants
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Plan Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Plan Performance & Metrics</CardTitle>
              <CardDescription>Revenue and adoption trends by subscription plan</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">
                    {formatCurrency(subscriptionPlans.reduce((sum, plan) => sum + plan.monthlyRevenue, 0))}
                  </div>
                  <p className="text-sm text-muted-foreground">Total MRR</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {formatCurrency(totalRevenue / totalTenants)}
                  </div>
                  <p className="text-sm text-muted-foreground">ARPU (Average Revenue per User)</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    {Math.round((subscriptionPlans.find(p => p.id === 'emr_enterprise')?.monthlyRevenue || 0) / subscriptionPlans.reduce((sum, plan) => sum + plan.monthlyRevenue, 0) * 100)}%
                  </div>
                  <p className="text-sm text-muted-foreground">Enterprise Plan Share</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Payment Methods Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Methods Distribution</CardTitle>
                <CardDescription>Transaction volume by payment method</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={paymentMethods}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {paymentMethods.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Collection Efficiency Trends</CardTitle>
                <CardDescription>Monthly payment success rates</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value}%`, 'Collection Rate']} />
                    <Bar dataKey="collections" fill="#22C55E" name="Collection Rate %" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Advanced Analytics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Transaction Volume</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {paymentMethods.map((method) => (
                    <div key={method.name} className="flex justify-between items-center">
                      <span className="text-sm">{method.name}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-muted rounded-full h-2">
                          <div 
                            className="h-2 rounded-full" 
                            style={{
                              width: `${method.value}%`,
                              backgroundColor: method.color
                            }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{method.transactions}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Success Rates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Paystack Card</span>
                    <span className="font-medium text-green-600">97.2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Bank Transfer</span>
                    <span className="font-medium text-green-600">99.1%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Paystack USSD</span>
                    <span className="font-medium text-green-600">94.8%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Direct Debit</span>
                    <span className="font-medium text-yellow-600">89.3%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Key Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">95.7%</div>
                    <p className="text-sm text-muted-foreground">Overall Success Rate</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">₦2.1M</div>
                    <p className="text-sm text-muted-foreground">Avg Transaction Size</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">3.2 days</div>
                    <p className="text-sm text-muted-foreground">Avg Settlement Time</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="paystack" className="space-y-6">
          {/* Paystack Integration Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Paystack Status</p>
                    <p className="text-xl font-bold text-green-600">Connected</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-500" />
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  API Key: pk_test_***abc123
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Webhooks</p>
                    <p className="text-xl font-bold text-green-600">Active</p>
                  </div>
                  <Activity className="h-8 w-8 text-green-500" />
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  Last event: 2 mins ago
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Transaction Fees</p>
                    <p className="text-xl font-bold">₦2.1M</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-orange-500" />
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  This month
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Settlement</p>
                    <p className="text-xl font-bold text-blue-600">T+2</p>
                  </div>
                  <Calendar className="h-8 w-8 text-blue-500" />
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  Business days
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Paystack Configuration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>  
              <CardHeader>
                <CardTitle>API Configuration</CardTitle>
                <CardDescription>Paystack API keys and webhook settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Public Key</Label>
                  <Input value="pk_test_***abc123" disabled />
                </div>
                <div className="space-y-2">
                  <Label>Secret Key</Label>
                  <Input type="password" value="sk_test_***xyz789" disabled />
                </div>
                <div className="space-y-2">
                  <Label>Webhook URL</Label>
                  <Input value="https://api.vardmd.com/webhooks/paystack" disabled />
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="webhook-active" defaultChecked />
                  <Label htmlFor="webhook-active">Webhook active</Label>
                </div>
                <Button variant="outline" className="w-full">
                  <Edit className="h-4 w-4 mr-2" />
                  Update Configuration
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Settings</CardTitle>
                <CardDescription>Configure payment options and limits</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Card Payments</p>
                    <p className="text-sm text-muted-foreground">Accept Visa, Mastercard, Verve</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Bank Transfer</p>
                    <p className="text-sm text-muted-foreground">Direct bank transfers</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">USSD Payments</p>
                    <p className="text-sm text-muted-foreground">Mobile banking codes</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="space-y-2">
                  <Label>Payment Timeout (minutes)</Label>
                  <Select defaultValue="15">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5 minutes</SelectItem>
                      <SelectItem value="10">10 minutes</SelectItem>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Paystack Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Paystack Activities</CardTitle>
              <CardDescription>Latest webhook events and API interactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <div>
                      <p className="font-medium">Payment Successful</p>
                      <p className="text-sm text-muted-foreground">
                        Eko Hospital Plc - {formatCurrency(850000)} - REF: PS_EKO_20250908_002
                      </p>
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground">2 minutes ago</span>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Activity className="h-4 w-4 text-blue-500" />
                    <div>
                      <p className="font-medium">Subscription Created</p>
                      <p className="text-sm text-muted-foreground">
                        New tenant subscription - SUB_vsyqdmlzble3unn
                      </p>
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground">1 hour ago</span>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <XCircle className="h-4 w-4 text-red-500" />
                    <div>
                      <p className="font-medium">Payment Failed</p>
                      <p className="text-sm text-muted-foreground">
                        First Cardiology - Insufficient funds - REF: PS_FCC_20250905_005
                      </p>
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground">3 hours ago</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Enhanced Invoice Details Dialog */}
      <Dialog open={!!selectedInvoice} onOpenChange={() => setSelectedInvoice(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Invoice Details: {selectedInvoice?.id}</span>
            </DialogTitle>
            <DialogDescription>
              Complete invoice information including tenant details, payment history, and available actions.
            </DialogDescription>
          </DialogHeader>
          
          {selectedInvoice && (
            <div className="space-y-6">
              {/* Tenant & Invoice Info */}
              <div className="grid grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Tenant Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Tenant Name</p>
                      <p className="text-lg">{selectedInvoice.tenant}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Contact Email</p>
                      <p>{selectedInvoice.contactEmail}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Contact Phone</p>
                      <p>{selectedInvoice.contactPhone}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Tenant ID</p>
                      <p className="font-mono">{selectedInvoice.tenantId}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Billing Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Plan</p>
                      <Badge className={planColors[selectedInvoice.plan as keyof typeof planColors]}>
                        {selectedInvoice.planName}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Amount</p>
                      <p className="text-2xl font-bold">{formatCurrency(selectedInvoice.amount)}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Billing Cycle</p>
                      <p className="capitalize">{selectedInvoice.cycle}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Status</p>
                      <div className="flex items-center space-x-2 mt-1">
                        {getStatusIcon(selectedInvoice.status)}
                        <Badge className={statusColors[selectedInvoice.status as keyof typeof statusColors]}>
                          {selectedInvoice.status.charAt(0).toUpperCase() + selectedInvoice.status.slice(1)}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Payment Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Payment Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Payment Method</p>
                      <div className="flex items-center gap-2 mt-1">
                        {getPaymentMethodIcon(selectedInvoice.method)}
                        <span className="capitalize">{selectedInvoice.method.replace('_', ' ')}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Reference</p>
                      <p className="font-mono">{selectedInvoice.reference}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Due Date</p>
                      <p>{new Date(selectedInvoice.dueDate).toLocaleDateString('en-NG')}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Next Billing</p>
                      <p>{new Date(selectedInvoice.nextBillingDate).toLocaleDateString('en-NG')}</p>
                    </div>
                  </div>
                  
                  {selectedInvoice.paidDate && (
                    <div className="mt-4 p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                      <p className="text-sm font-medium text-green-800 dark:text-green-200">
                        Payment Completed on {new Date(selectedInvoice.paidDate).toLocaleDateString('en-NG')}
                      </p>
                    </div>
                  )}
                  
                  {selectedInvoice.failureReason && (
                    <div className="mt-4 p-3 bg-red-50 dark:bg-red-950 rounded-lg">
                      <p className="text-sm font-medium text-red-800 dark:text-red-200">
                        Payment Failed: {selectedInvoice.failureReason}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Paystack Integration Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Paystack Integration</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Customer ID</p>
                      <p className="font-mono">{selectedInvoice.paystackCustomerId}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Subscription Code</p>
                      <p className="font-mono">{selectedInvoice.subscriptionCode}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end space-x-2 pt-4 border-t">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
                <Button variant="outline" onClick={() => handleSendReminder(selectedInvoice)}>
                  <Send className="h-4 w-4 mr-2" />
                  Send Reminder
                </Button>
                <Button variant="outline">
                  <Receipt className="h-4 w-4 mr-2" />
                  View in Paystack
                </Button>
                {(selectedInvoice.status === 'failed' || selectedInvoice.status === 'overdue') && (
                  <Button onClick={() => handleRetryPayment(selectedInvoice)}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Retry Payment
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Additional dialogs for New Plan, Payment Retry, Bulk Actions, etc. would go here */}
    </div>
  );
}