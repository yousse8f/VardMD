import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { 
  CreditCard,
  FileText,
  Shield,
  Calendar,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  MoreHorizontal,
  Receipt,
  Download,
  Settings
} from "lucide-react";
import { InvoiceList } from "./billing/InvoiceList";
import { InvoiceDetail } from "./billing/InvoiceDetail";
import { PaymentFlow } from "./billing/PaymentFlow";
import { InsuranceDetails } from "./billing/InsuranceDetails";
import { TransactionHistory } from "./billing/TransactionHistory";
import { SubscriptionManagement } from "./billing/SubscriptionManagement";

type BillingView = 'dashboard' | 'invoices' | 'invoice-detail' | 'payment' | 'insurance' | 'transactions' | 'subscriptions';

interface BillingSummary {
  outstandingBalance: number;
  lastPayment: {
    amount: number;
    date: string;
  };
  insuranceCoverage: {
    provider: string;
    coveragePercent: number;
  };
  totalPaidThisYear: number;
  activeSubscription?: {
    planName: string;
    nextRenewal: string;
    status: 'active' | 'canceled' | 'expired';
  };
}

const mockBillingSummary: BillingSummary = {
  outstandingBalance: 25000,
  lastPayment: {
    amount: 10000,
    date: "Aug 15, 2025"
  },
  insuranceCoverage: {
    provider: "AXA Mansard HMO",
    coveragePercent: 70
  },
  totalPaidThisYear: 75000,
  activeSubscription: {
    planName: "Standard Plan",
    nextRenewal: "Sep 28, 2025",
    status: "active"
  }
};

const recentInvoices = [
  {
    id: "INV-2025-001",
    service: "Consultation - Dr. Adebayo Okafor",
    date: "Aug 10, 2025",
    amount: 15000,
    status: "pending" as const,
    urgent: true
  },
  {
    id: "INV-2025-002", 
    service: "Lab Test - CBC",
    date: "Aug 8, 2025",
    amount: 5000,
    status: "paid" as const,
    urgent: false
  },
  {
    id: "INV-2025-003",
    service: "Prescription - Lisinopril",
    date: "Aug 5, 2025", 
    amount: 8000,
    status: "overdue" as const,
    urgent: true
  }
];

const quickActions = [
  {
    id: "make-payment",
    title: "Make a Payment",
    description: "Pay outstanding invoices",
    icon: CreditCard,
    color: "bg-blue-50 text-blue-600"
  },
  {
    id: "view-invoices",
    title: "View Invoices",
    description: "See all billing history",
    icon: FileText,
    color: "bg-purple-50 text-purple-600"
  },
  {
    id: "insurance-details",
    title: "Insurance Details",
    description: "Manage HMO coverage",
    icon: Shield,
    color: "bg-green-50 text-green-600"
  },
  {
    id: "subscriptions",
    title: "Subscriptions",
    description: "Manage care plans",
    icon: Calendar,
    color: "bg-orange-50 text-orange-600"
  }
];

export function Billing() {
  const [currentView, setCurrentView] = useState<BillingView>('dashboard');
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string>("");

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
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'overdue': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const handleQuickAction = (actionId: string) => {
    switch (actionId) {
      case 'make-payment':
        setCurrentView('payment');
        break;
      case 'view-invoices':
        setCurrentView('invoices');
        break;
      case 'insurance-details':
        setCurrentView('insurance');
        break;
      case 'subscriptions':
        setCurrentView('subscriptions');
        break;
    }
  };

  const handlePayInvoice = (invoiceId: string) => {
    setSelectedInvoiceId(invoiceId);
    setCurrentView('payment');
  };

  if (currentView === 'invoices') {
    return <InvoiceList 
      onBack={() => setCurrentView('dashboard')} 
      onSelectInvoice={setSelectedInvoiceId}
      onPayInvoice={handlePayInvoice}
    />;
  }

  if (currentView === 'invoice-detail') {
    return <InvoiceDetail invoiceId={selectedInvoiceId} onBack={() => setCurrentView('invoices')} />;
  }

  if (currentView === 'payment') {
    return <PaymentFlow 
      onBack={() => setCurrentView('dashboard')} 
      onComplete={() => setCurrentView('dashboard')}
      invoiceId={selectedInvoiceId}
    />;
  }

  if (currentView === 'insurance') {
    return <InsuranceDetails onBack={() => setCurrentView('dashboard')} />;
  }

  if (currentView === 'transactions') {
    return <TransactionHistory onBack={() => setCurrentView('dashboard')} />;
  }

  if (currentView === 'subscriptions') {
    return <SubscriptionManagement onBack={() => setCurrentView('dashboard')} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <CreditCard className="h-6 w-6" />
            Billing & Payments
          </h1>
          <p className="text-muted-foreground">Manage your healthcare payments and insurance</p>
        </div>
        
        <Button onClick={() => setCurrentView('payment')} className="gap-2">
          <CreditCard className="h-4 w-4" />
          Make Payment
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border border-rose-200 bg-gradient-to-br from-rose-50/80 to-red-50/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-rose-700 font-medium">Outstanding Balance</p>
                <p className="text-2xl font-semibold text-rose-900">
                  {formatCurrency(mockBillingSummary.outstandingBalance)}
                </p>
                {mockBillingSummary.outstandingBalance > 0 && (
                  <Button size="sm" className="mt-2" onClick={() => setCurrentView('payment')}>
                    Pay Now
                  </Button>
                )}
              </div>
              <div className="w-12 h-12 bg-rose-100 border-2 border-rose-300 rounded-full flex items-center justify-center">
                <AlertCircle className="h-6 w-6 text-rose-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-emerald-200 bg-gradient-to-br from-emerald-50/80 to-green-50/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-emerald-700 font-medium">Last Payment</p>
                <p className="text-2xl font-semibold text-emerald-900">
                  {formatCurrency(mockBillingSummary.lastPayment.amount)}
                </p>
                <p className="text-sm text-emerald-600 font-medium">{mockBillingSummary.lastPayment.date}</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 border-2 border-emerald-300 rounded-full flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-sky-200 bg-gradient-to-br from-sky-50/80 to-blue-50/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-sky-700 font-medium">Insurance Coverage</p>
                <p className="text-xl font-semibold text-sky-900">{mockBillingSummary.insuranceCoverage.coveragePercent}% Covered</p>
                <p className="text-sm text-sky-600 font-medium">{mockBillingSummary.insuranceCoverage.provider}</p>
                <Progress value={mockBillingSummary.insuranceCoverage.coveragePercent} className="mt-2 h-2" />
              </div>
              <div className="w-12 h-12 bg-sky-100 border-2 border-sky-300 rounded-full flex items-center justify-center">
                <Shield className="h-6 w-6 text-sky-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-violet-200 bg-gradient-to-br from-violet-50/80 to-purple-50/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-violet-700 font-medium">Total Paid This Year</p>
                <p className="text-2xl font-semibold text-violet-900">
                  {formatCurrency(mockBillingSummary.totalPaidThisYear)}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3 text-violet-600" />
                  <span className="text-xs text-violet-600 font-medium">Healthcare spending</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-violet-100 border-2 border-violet-300 rounded-full flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-violet-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subscription Status (if active) */}
      {mockBillingSummary.activeSubscription && (
        <Card className="border border-green-200 bg-gradient-to-br from-green-50/80 to-emerald-50/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 border-2 border-green-300 rounded-full flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-green-900">Active Subscription</h3>
                  <p className="text-sm text-green-700 font-medium">
                    {mockBillingSummary.activeSubscription.planName} • Renews {mockBillingSummary.activeSubscription.nextRenewal}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-green-500 text-white border border-green-600">
                  {mockBillingSummary.activeSubscription.status}
                </Badge>
                <Button variant="outline" size="sm" onClick={() => setCurrentView('subscriptions')}>
                  Manage
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common billing tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Button
                  key={action.id}
                  variant="outline"
                  className="h-auto p-4 justify-start"
                  onClick={() => handleQuickAction(action.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${action.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium">{action.title}</div>
                      <div className="text-sm text-muted-foreground">{action.description}</div>
                    </div>
                  </div>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Invoices */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Invoices</CardTitle>
              <CardDescription>Your latest billing activity</CardDescription>
            </div>
            <Button variant="outline" onClick={() => setCurrentView('invoices')}>
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentInvoices.map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                    {getStatusIcon(invoice.status)}
                  </div>
                  <div>
                    <h4 className="font-medium">{invoice.id}</h4>
                    <p className="text-sm text-muted-foreground">{invoice.service}</p>
                    <p className="text-xs text-muted-foreground">{invoice.date}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-medium">{formatCurrency(invoice.amount)}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className={getStatusColor(invoice.status)}>
                      {invoice.status}
                    </Badge>
                    {invoice.urgent && (
                      <Badge variant="destructive" className="text-xs">
                        Urgent
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Additional Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5" />
              Transaction History
            </CardTitle>
            <CardDescription>View all your payment records</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              variant="outline" 
              className="w-full gap-2"
              onClick={() => setCurrentView('transactions')}
            >
              <Download className="h-4 w-4" />
              View & Download Receipts
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Billing Settings
            </CardTitle>
            <CardDescription>Manage payment preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Auto-pay</span>
                <Badge variant="outline">Enabled</Badge>
              </div>
              <div className="flex justify-between">
                <span>Payment method</span>
                <span className="text-muted-foreground">•••• 4567</span>
              </div>
              <div className="flex justify-between">
                <span>Billing address</span>
                <span className="text-muted-foreground">Lagos, Nigeria</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}