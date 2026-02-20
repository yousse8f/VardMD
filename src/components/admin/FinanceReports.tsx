import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { 
  TrendingUp, 
  DollarSign, 
  CreditCard, 
  FileText, 
  Download, 
  Calendar,
  Filter,
  Eye,
  RefreshCw,
  TrendingDown,
  AlertCircle,
  CheckCircle
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function FinanceReports() {
  const [dateRange, setDateRange] = useState("30");
  const [isLoading, setIsLoading] = useState(false);

  // Mock financial data
  const [financialSummary] = useState({
    totalRevenue: "₦2,450,000",
    monthlyRevenue: "₦850,000",
    outstandingPayments: "₦125,000",
    activeSubscriptions: 1,
    totalTransactions: 234,
    refundedAmount: "₦15,000"
  });

  // Revenue trend data
  const revenueData = [
    { month: 'Jan', revenue: 750000, consultations: 89, labs: 45, prescriptions: 67 },
    { month: 'Feb', revenue: 680000, consultations: 78, labs: 52, prescriptions: 59 },
    { month: 'Mar', revenue: 920000, consultations: 112, labs: 68, prescriptions: 84 },
    { month: 'Apr', revenue: 810000, consultations: 95, labs: 41, prescriptions: 73 },
    { month: 'May', revenue: 1100000, consultations: 134, labs: 76, prescriptions: 98 },
    { month: 'Jun', revenue: 950000, consultations: 118, labs: 63, prescriptions: 87 },
    { month: 'Jul', revenue: 1200000, consultations: 145, labs: 82, prescriptions: 105 },
    { month: 'Aug', revenue: 850000, consultations: 102, labs: 54, prescriptions: 76 }
  ];

  // Service breakdown data
  const serviceData = [
    { name: 'Consultations', value: 45, amount: 382500, color: '#1F4880' },
    { name: 'Lab Tests', value: 25, amount: 212500, color: '#059669' },
    { name: 'Imaging', value: 15, amount: 127500, color: '#DC2626' },
    { name: 'Prescriptions', value: 15, amount: 127500, color: '#7C3AED' }
  ];

  // Mock transactions data
  const [transactions] = useState([
    {
      id: "TXN-2025-0456",
      patientName: "Adebayo Ogundimu",
      serviceType: "Consultation",
      amount: "₦15,000",
      paymentMethod: "Paystack",
      status: "paid",
      date: "2025-08-29",
      reference: "PS_123456789"
    },
    {
      id: "TXN-2025-0455",
      patientName: "Chioma Okoro",
      serviceType: "Lab Test",
      amount: "₦8,500",
      paymentMethod: "Insurance (NHIS)",
      status: "paid",
      date: "2025-08-29",
      reference: "NHIS_987654321"
    },
    {
      id: "TXN-2025-0454",
      patientName: "Ibrahim Musa",
      serviceType: "Prescription",
      amount: "₦12,000",
      paymentMethod: "Cash",
      status: "pending",
      date: "2025-08-28",
      reference: "CASH_001234"
    },
    {
      id: "TXN-2025-0453",
      patientName: "Fatima Hassan",
      serviceType: "Imaging",
      amount: "₦25,000",
      paymentMethod: "Paystack",
      status: "paid",
      date: "2025-08-28",
      reference: "PS_987654321"
    },
    {
      id: "TXN-2025-0452",
      patientName: "Nkechi Okafor",
      serviceType: "Consultation",
      amount: "₦15,000",
      paymentMethod: "HMO (Hygeia)",
      status: "refunded",
      date: "2025-08-27",
      reference: "HMO_456789123"
    }
  ]);

  // Outstanding payments
  const [outstandingPayments] = useState([
    {
      id: "INV-2025-0234",
      patientName: "Ahmed Bello",
      serviceType: "Lab Test",
      amount: "₦6,500",
      dueDate: "2025-09-05",
      daysOverdue: 0,
      status: "pending"
    },
    {
      id: "INV-2025-0233",
      patientName: "Kemi Adeyemi",
      serviceType: "Consultation",
      amount: "₦15,000",
      dueDate: "2025-08-25",
      daysOverdue: 4,
      status: "overdue"
    },
    {
      id: "INV-2025-0232",
      patientName: "Tunde Oladipo",
      serviceType: "Prescription",
      amount: "₦8,200",
      dueDate: "2025-08-20",
      daysOverdue: 9,
      status: "overdue"
    }
  ]);

  const handleExportReport = (format: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success(`Exporting financial report as ${format.toUpperCase()}...`);
    }, 1000);
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      paid: { variant: 'default', icon: CheckCircle },
      pending: { variant: 'secondary', icon: AlertCircle },
      failed: { variant: 'destructive', icon: AlertCircle },
      refunded: { variant: 'outline', icon: RefreshCw },
      overdue: { variant: 'destructive', icon: AlertCircle }
    };
    
    const config = variants[status as keyof typeof variants];
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant as any} className="flex items-center gap-1">
        <Icon className="h-3 w-3" />
        {status}
      </Badge>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Finance Reports</h1>
          <p className="text-gray-600">Track and analyze your organization's financial performance</p>
        </div>
        <div className="flex gap-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-48">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 3 months</SelectItem>
              <SelectItem value="365">Last 12 months</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => handleExportReport('pdf')} disabled={isLoading}>
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{financialSummary.totalRevenue}</div>
            <p className="text-xs text-muted-foreground">
              +12% from last period
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{financialSummary.monthlyRevenue}</div>
            <p className="text-xs text-muted-foreground">
              {financialSummary.totalTransactions} transactions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{financialSummary.outstandingPayments}</div>
            <p className="text-xs text-muted-foreground">
              {outstandingPayments.length} pending invoices
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Subscription</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₦45,000</div>
            <p className="text-xs text-muted-foreground">
              Professional plan
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-8">
        {/* Overview Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Financial Overview</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trend</CardTitle>
                <CardDescription>Monthly revenue over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => `₦${(value / 1000)}k`} />
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    <Line type="monotone" dataKey="revenue" stroke="#1F4880" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Service Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue by Service</CardTitle>
                <CardDescription>Distribution of revenue sources</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={serviceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      dataKey="value"
                    >
                      {serviceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value, name) => [`${value}%`, name]} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Service Volume Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Service Volume</CardTitle>
              <CardDescription>Number of services provided by type</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="consultations" fill="#1F4880" name="Consultations" />
                  <Bar dataKey="labs" fill="#059669" name="Lab Tests" />
                  <Bar dataKey="prescriptions" fill="#7C3AED" name="Prescriptions" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Transactions Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Recent Transactions</h2>
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Recent Transactions</CardTitle>
                  <CardDescription>All payment transactions and their status</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Payment Method</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-mono text-xs">{transaction.id}</TableCell>
                      <TableCell>{transaction.patientName}</TableCell>
                      <TableCell>{transaction.serviceType}</TableCell>
                      <TableCell className="font-medium">{transaction.amount}</TableCell>
                      <TableCell>{transaction.paymentMethod}</TableCell>
                      <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                      <TableCell>{new Date(transaction.date).toLocaleDateString('en-NG')}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Outstanding Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Outstanding Payments</h2>
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Outstanding Payments</CardTitle>
                  <CardDescription>Unpaid invoices and overdue accounts</CardDescription>
                </div>
                <Badge variant="outline" className="px-3 py-1">
                  {outstandingPayments.length} pending
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice ID</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {outstandingPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-mono text-xs">{payment.id}</TableCell>
                      <TableCell>{payment.patientName}</TableCell>
                      <TableCell>{payment.serviceType}</TableCell>
                      <TableCell className="font-medium">{payment.amount}</TableCell>
                      <TableCell>
                        {new Date(payment.dueDate).toLocaleDateString('en-NG')}
                        {payment.daysOverdue > 0 && (
                          <p className="text-xs text-red-600">
                            {payment.daysOverdue} days overdue
                          </p>
                        )}
                      </TableCell>
                      <TableCell>{getStatusBadge(payment.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <FileText className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Analytics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Paystack</span>
                    <span className="font-medium">45%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Insurance/HMO</span>
                    <span className="font-medium">30%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Cash</span>
                    <span className="font-medium">25%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Collection Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">94.2%</div>
                <p className="text-sm text-gray-600">Average collection rate</p>
                <p className="text-xs text-gray-500 mt-2">+2.1% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Average Transaction</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">₦12,450</div>
                <p className="text-sm text-gray-600">Per transaction</p>
                <p className="text-xs text-gray-500 mt-2">+₦850 from last month</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Exports Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Export Reports</h2>
          <Card>
            <CardHeader>
              <CardTitle>Export Financial Reports</CardTitle>
              <CardDescription>Download detailed financial reports in various formats</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Standard Reports</h4>
                  <div className="space-y-2">
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => handleExportReport('pdf')}
                      disabled={isLoading}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      Monthly Financial Summary (PDF)
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => handleExportReport('xlsx')}
                      disabled={isLoading}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Transaction Details (Excel)
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => handleExportReport('csv')}
                      disabled={isLoading}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Outstanding Payments (CSV)
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium">Custom Reports</h4>
                  <div className="space-y-2">
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => handleExportReport('pdf')}
                      disabled={isLoading}
                    >
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Revenue Analysis Report
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => handleExportReport('pdf')}
                      disabled={isLoading}
                    >
                      <DollarSign className="h-4 w-4 mr-2" />
                      Payment Method Analysis
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => handleExportReport('pdf')}
                      disabled={isLoading}
                    >
                      <Calendar className="h-4 w-4 mr-2" />
                      Quarterly Financial Report
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}