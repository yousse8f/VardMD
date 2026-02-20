import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { 
  ArrowLeft,
  Download,
  CreditCard,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  Receipt,
  Wallet,
  BarChart3
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";

// Mock billing data
const billingData = {
  currentPlan: {
    name: 'Enterprise',
    price: '₦125,000',
    billingCycle: 'Monthly',
    nextBilling: '2025-10-01',
    status: 'active'
  },
  usage: {
    users: { current: 1250, limit: 1500, percentage: 83 },
    storage: { current: 2.8, limit: 5.0, percentage: 56 },
    apiCalls: { current: 89500, limit: 100000, percentage: 90 },
    bandwidth: { current: 4.2, limit: 10.0, percentage: 42 }
  },
  revenue: {
    thisMonth: 125000,
    lastMonth: 115000,
    change: 8.7,
    yearToDate: 1380000
  }
};

const invoiceHistory = [
  {
    id: 'INV-2025-09-001',
    date: '2025-09-01',
    amount: '₦125,000',
    status: 'paid',
    dueDate: '2025-09-15',
    description: 'Enterprise Plan - September 2025',
    paymentMethod: 'Bank Transfer'
  },
  {
    id: 'INV-2025-08-001',
    date: '2025-08-01',
    amount: '₦125,000',
    status: 'paid',
    dueDate: '2025-08-15',
    description: 'Enterprise Plan - August 2025',
    paymentMethod: 'Paystack'
  },
  {
    id: 'INV-2025-07-001',
    date: '2025-07-01',
    amount: '₦115,000',
    status: 'paid',
    dueDate: '2025-07-15',
    description: 'Professional Plan - July 2025',
    paymentMethod: 'Bank Transfer'
  },
  {
    id: 'INV-2025-06-001',
    date: '2025-06-01',
    amount: '₦115,000',
    status: 'overdue',
    dueDate: '2025-06-15',
    description: 'Professional Plan - June 2025',
    paymentMethod: 'Pending'
  },
  {
    id: 'INV-2025-05-001',
    date: '2025-05-01',
    amount: '₦95,000',
    status: 'paid',
    dueDate: '2025-05-15',
    description: 'Professional Plan - May 2025',
    paymentMethod: 'Paystack'
  }
];

const statusColors = {
  paid: 'bg-green-100 text-green-800',
  pending: 'bg-yellow-100 text-yellow-800',
  overdue: 'bg-red-100 text-red-800',
  cancelled: 'bg-gray-100 text-gray-800'
};

interface TenantBillingDetailsProps {
  tenant: any;
  onClose: () => void;
}

export function TenantBillingDetails({ tenant, onClose }: TenantBillingDetailsProps) {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={onClose}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">Billing Details</h1>
            <p className="text-gray-600">{tenant?.name || 'Unknown Tenant'} - Financial Overview</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline" size="sm">
            <Receipt className="h-4 w-4 mr-2" />
            Generate Invoice
          </Button>
        </div>
      </div>

      {/* Current Plan & Revenue Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="h-5 w-5" />
              <span>Current Subscription</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Plan</span>
              <Badge className="bg-purple-100 text-purple-800">
                {billingData.currentPlan.name}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Monthly Cost</span>
              <span className="font-semibold">{billingData.currentPlan.price}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Billing Cycle</span>
              <span className="text-sm">{billingData.currentPlan.billingCycle}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Next Billing</span>
              <span className="text-sm">{new Date(billingData.currentPlan.nextBilling).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Status</span>
              <Badge className="bg-green-100 text-green-800">
                {billingData.currentPlan.status}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Revenue Overview</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Wallet className="h-6 w-6 text-blue-500" />
                </div>
                <p className="text-2xl font-bold">₦{(billingData.revenue.thisMonth / 1000).toFixed(0)}K</p>
                <p className="text-sm text-gray-600">This Month</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Calendar className="h-6 w-6 text-purple-500" />
                </div>
                <p className="text-2xl font-bold">₦{(billingData.revenue.lastMonth / 1000).toFixed(0)}K</p>
                <p className="text-sm text-gray-600">Last Month</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  {billingData.revenue.change > 0 ? 
                    <TrendingUp className="h-6 w-6 text-green-500" /> : 
                    <TrendingDown className="h-6 w-6 text-red-500" />
                  }
                </div>
                <p className="text-2xl font-bold text-green-600">+{billingData.revenue.change}%</p>
                <p className="text-sm text-gray-600">Growth</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <DollarSign className="h-6 w-6 text-orange-500" />
                </div>
                <p className="text-2xl font-bold">₦{(billingData.revenue.yearToDate / 1000000).toFixed(1)}M</p>
                <p className="text-sm text-gray-600">Year to Date</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Usage Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Usage & Limits</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Active Users</span>
                <span className="text-sm text-gray-600">
                  {billingData.usage.users.current.toLocaleString()} / {billingData.usage.users.limit.toLocaleString()}
                </span>
              </div>
              <Progress value={billingData.usage.users.percentage} className="h-2" />
              <p className="text-xs text-gray-500">{billingData.usage.users.percentage}% of limit used</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Storage (GB)</span>
                <span className="text-sm text-gray-600">
                  {billingData.usage.storage.current} / {billingData.usage.storage.limit}
                </span>
              </div>
              <Progress value={billingData.usage.storage.percentage} className="h-2" />
              <p className="text-xs text-gray-500">{billingData.usage.storage.percentage}% of limit used</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">API Calls</span>
                <span className="text-sm text-gray-600">
                  {billingData.usage.apiCalls.current.toLocaleString()} / {billingData.usage.apiCalls.limit.toLocaleString()}
                </span>
              </div>
              <Progress value={billingData.usage.apiCalls.percentage} className="h-2" />
              <p className="text-xs text-gray-500">{billingData.usage.apiCalls.percentage}% of limit used</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Bandwidth (GB)</span>
                <span className="text-sm text-gray-600">
                  {billingData.usage.bandwidth.current} / {billingData.usage.bandwidth.limit}
                </span>
              </div>
              <Progress value={billingData.usage.bandwidth.percentage} className="h-2" />
              <p className="text-xs text-gray-500">{billingData.usage.bandwidth.percentage}% of limit used</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Invoice History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Invoice History</span>
            <Button variant="outline" size="sm">
              <FileText className="h-4 w-4 mr-2" />
              Download All
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoiceHistory.map((invoice) => (
                  <TableRow key={invoice.id} className="hover:bg-gray-50">
                    <TableCell className="font-medium">{invoice.id}</TableCell>
                    <TableCell>{new Date(invoice.date).toLocaleDateString()}</TableCell>
                    <TableCell className="max-w-xs">{invoice.description}</TableCell>
                    <TableCell className="font-semibold">{invoice.amount}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3 text-gray-400" />
                        <span className="text-sm">{new Date(invoice.dueDate).toLocaleDateString()}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        {invoice.status === 'paid' && <CheckCircle className="h-3 w-3 text-green-500" />}
                        {invoice.status === 'pending' && <Clock className="h-3 w-3 text-yellow-500" />}
                        {invoice.status === 'overdue' && <AlertTriangle className="h-3 w-3 text-red-500" />}
                        <Badge className={statusColors[invoice.status as keyof typeof statusColors]}>
                          {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>{invoice.paymentMethod}</TableCell>
                    <TableCell>
                      <div className="flex space-x-1">
                        <Button variant="outline" size="sm">
                          <Download className="h-3 w-3 mr-1" />
                          PDF
                        </Button>
                        {invoice.status === 'overdue' && (
                          <Button variant="outline" size="sm" className="text-orange-600">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Remind
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}