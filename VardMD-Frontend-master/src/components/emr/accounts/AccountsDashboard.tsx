import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Users,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Receipt,
  CreditCard,
  Shield,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Filter
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";

interface AccountsMetrics {
  totalRevenue: number;
  pendingPayments: number;
  completedPayments: number;
  insuranceClaims: number;
  refundsProcessed: number;
  outstandingBalance: number;
}

export function AccountsDashboard() {
  const [timeRange, setTimeRange] = useState('this-month');

  const metrics: AccountsMetrics = {
    totalRevenue: 8450000,
    pendingPayments: 1250000,
    completedPayments: 7200000,
    insuranceClaims: 850000,
    refundsProcessed: 125000,
    outstandingBalance: 2100000
  };

  const recentTransactions = [
    {
      id: 'TXN001',
      patientName: 'Adaeze Nwosu',
      type: 'Payment',
      amount: 45000,
      status: 'completed',
      method: 'Paystack',
      date: '2025-10-21T14:30:00',
      invoice: 'INV-2025-0234'
    },
    {
      id: 'TXN002',
      patientName: 'Ibrahim Yusuf',
      type: 'Insurance Claim',
      amount: 125000,
      status: 'pending',
      method: 'HMO',
      date: '2025-10-21T13:15:00',
      invoice: 'INV-2025-0235'
    },
    {
      id: 'TXN003',
      patientName: 'Chiamaka Obi',
      type: 'Refund',
      amount: 15000,
      status: 'completed',
      method: 'Bank Transfer',
      date: '2025-10-21T11:45:00',
      invoice: 'INV-2025-0198'
    },
    {
      id: 'TXN004',
      patientName: 'Musa Abdullahi',
      type: 'Payment',
      amount: 78000,
      status: 'completed',
      method: 'Cash',
      date: '2025-10-21T10:20:00',
      invoice: 'INV-2025-0236'
    }
  ];

  const insuranceStats = [
    { name: 'Hygeia HMO', pending: 12, approved: 45, amount: 2340000 },
    { name: 'Reliance HMO', pending: 8, approved: 38, amount: 1890000 },
    { name: 'AXA Mansard', pending: 5, approved: 29, amount: 1450000 },
    { name: 'AIICO', pending: 3, approved: 22, amount: 980000 }
  ];

  const formatCurrency = (amount: number) => {
    return `₦${amount.toLocaleString('en-NG')}`;
  };

  const getStatusBadge = (status: string) => {
    const configs = {
      completed: { variant: 'default' as const, className: 'bg-emerald-500 hover:bg-emerald-600 text-white', icon: CheckCircle },
      pending: { variant: 'secondary' as const, className: 'bg-amber-500 hover:bg-amber-600 text-white', icon: Clock },
      rejected: { variant: 'destructive' as const, className: '', icon: AlertCircle },
      processing: { variant: 'outline' as const, className: 'bg-blue-100 text-blue-800', icon: RefreshCw }
    };

    const config = configs[status as keyof typeof configs] || configs.pending;
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className={config.className}>
        <Icon className="h-3 w-3 mr-1" />
        {status.toUpperCase()}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <DollarSign className="h-6 w-6 text-emerald-600" />
            Accounts Dashboard
          </h2>
          <p className="text-muted-foreground mt-1">
            Financial overview and payment tracking
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="this-week">This Week</SelectItem>
              <SelectItem value="this-month">This Month</SelectItem>
              <SelectItem value="this-year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      {/* Revenue Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border border-emerald-200/50 dark:border-emerald-800/30 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm text-emerald-700 dark:text-emerald-400">Total Revenue</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{formatCurrency(metrics.totalRevenue)}</p>
            <div className="flex items-center gap-1 mt-2 text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">+12.5% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-amber-200/50 dark:border-amber-800/30 bg-amber-50/50 dark:bg-amber-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span className="text-sm text-amber-700 dark:text-amber-400">Pending Payments</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{formatCurrency(metrics.pendingPayments)}</p>
            <p className="text-sm text-muted-foreground mt-2">
              From 24 outstanding invoices
            </p>
          </CardContent>
        </Card>

        <Card className="border border-blue-200/50 dark:border-blue-800/30 bg-blue-50/50 dark:bg-blue-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm text-blue-700 dark:text-blue-400">Completed Payments</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{formatCurrency(metrics.completedPayments)}</p>
            <p className="text-sm text-muted-foreground mt-2">
              156 transactions this month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border border-purple-200/50 dark:border-purple-800/30 bg-purple-50/50 dark:bg-purple-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm text-purple-700 dark:text-purple-400">Insurance Claims</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{formatCurrency(metrics.insuranceClaims)}</p>
            <p className="text-sm text-muted-foreground mt-2">
              28 claims pending approval
            </p>
          </CardContent>
        </Card>

        <Card className="border border-red-200/50 dark:border-red-800/30 bg-red-50/50 dark:bg-red-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <RefreshCw className="h-4 w-4 text-red-600 dark:text-red-400" />
              <span className="text-sm text-red-700 dark:text-red-400">Refunds Processed</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{formatCurrency(metrics.refundsProcessed)}</p>
            <p className="text-sm text-muted-foreground mt-2">
              8 refunds this month
            </p>
          </CardContent>
        </Card>

        <Card className="border border-orange-200/50 dark:border-orange-800/30 bg-orange-50/50 dark:bg-orange-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              <span className="text-sm text-orange-700 dark:text-orange-400">Outstanding Balance</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{formatCurrency(metrics.outstandingBalance)}</p>
            <p className="text-sm text-muted-foreground mt-2">
              Requires follow-up
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions & Insurance Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5 text-primary" />
              Recent Transactions
            </CardTitle>
            <CardDescription>Latest payment activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold">{transaction.patientName}</p>
                      <Badge variant="outline" className="text-xs">{transaction.type}</Badge>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span>{transaction.invoice}</span>
                      <span>•</span>
                      <span>{transaction.method}</span>
                      <span>•</span>
                      <span>{new Date(transaction.date).toLocaleDateString('en-NG')}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="font-bold text-lg">{formatCurrency(transaction.amount)}</p>
                    </div>
                    {getStatusBadge(transaction.status)}
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Transactions
            </Button>
          </CardContent>
        </Card>

        {/* Insurance Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Insurance Overview
            </CardTitle>
            <CardDescription>HMO claims by provider</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {insuranceStats.map((provider, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{provider.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {provider.pending} pending • {provider.approved} approved
                      </p>
                    </div>
                    <p className="font-bold">{formatCurrency(provider.amount)}</p>
                  </div>
                  <Progress value={(provider.approved / (provider.approved + provider.pending)) * 100} className="h-2" />
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Claims
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Payment Methods Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" />
            Payment Methods Breakdown
          </CardTitle>
          <CardDescription>Revenue distribution by payment type</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 border rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Cash Payments</p>
              <p className="text-2xl font-bold">₦2.4M</p>
              <p className="text-sm text-emerald-600 mt-1">28% of total</p>
            </div>
            <div className="p-4 border rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">POS/Card</p>
              <p className="text-2xl font-bold">₦3.1M</p>
              <p className="text-sm text-emerald-600 mt-1">37% of total</p>
            </div>
            <div className="p-4 border rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Bank Transfer</p>
              <p className="text-2xl font-bold">₦1.8M</p>
              <p className="text-sm text-emerald-600 mt-1">21% of total</p>
            </div>
            <div className="p-4 border rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">HMO/Insurance</p>
              <p className="text-2xl font-bold">₦1.2M</p>
              <p className="text-sm text-emerald-600 mt-1">14% of total</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
