import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";

import { 
  CreditCard, 
  Calendar, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp, 
  Users, 
  Database, 
  Clock,
  Download,
  RefreshCw,
  X,
  Crown,
  Zap,
  Building
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function SubscriptionManagement() {
  const [isLoading, setIsLoading] = useState(false);
  
  // Mock subscription data
  const [currentSubscription] = useState({
    plan: "Professional",
    status: "active",
    startDate: "2025-01-15",
    endDate: "2025-09-30",
    nextBillingDate: "2025-09-30",
    autoRenew: true,
    monthlyPrice: "₦45,000",
    yearlyPrice: "₦450,000",
    isYearly: false
  });

  // Mock usage data
  const [usageStats] = useState({
    staffUsed: 22,
    staffLimit: 50,
    consultationsThisMonth: 187,
    consultationsLimit: 500,
    storageUsed: 2.4, // GB
    storageLimit: 10 // GB
  });

  // Mock payment history
  const [paymentHistory] = useState([
    {
      id: "PAY-2025-0234",
      amount: "₦45,000",
      plan: "Professional (Monthly)",
      date: "2025-08-30",
      status: "paid",
      method: "Paystack",
      reference: "trx_1J5K6L7M8N9O0P"
    },
    {
      id: "PAY-2025-0233",
      amount: "₦45,000",
      plan: "Professional (Monthly)",
      date: "2025-07-30",
      status: "paid",
      method: "Paystack",
      reference: "trx_1I4J5K6L7M8N9O"
    },
    {
      id: "PAY-2025-0232",
      amount: "₦45,000",
      plan: "Professional (Monthly)",
      date: "2025-06-30",
      status: "paid",
      method: "Paystack",
      reference: "trx_1H3I4J5K6L7M8N"
    },
    {
      id: "PAY-2025-0231",
      amount: "₦45,000",
      plan: "Professional (Monthly)",
      date: "2025-05-30",
      status: "failed",
      method: "Paystack",
      reference: "trx_1G2H3I4J5K6L7M"
    }
  ]);

  // Available plans
  const plans = [
    {
      id: "basic",
      name: "Basic",
      monthlyPrice: "₦25,000",
      yearlyPrice: "₦250,000",
      description: "Perfect for small clinics",
      features: [
        "Up to 15 staff members",
        "200 consultations/month",
        "5GB storage",
        "Basic reporting",
        "Email support"
      ],
      limits: {
        staff: 15,
        consultations: 200,
        storage: 5
      },
      popular: false
    },
    {
      id: "professional",
      name: "Professional",
      monthlyPrice: "₦45,000",
      yearlyPrice: "₦450,000",
      description: "Great for growing practices",
      features: [
        "Up to 50 staff members",
        "500 consultations/month",
        "10GB storage",
        "Advanced reporting",
        "Priority support",
        "Custom branding"
      ],
      limits: {
        staff: 50,
        consultations: 500,
        storage: 10
      },
      popular: true
    },
    {
      id: "enterprise",
      name: "Enterprise",
      monthlyPrice: "₦85,000",
      yearlyPrice: "₦850,000",
      description: "For large healthcare organizations",
      features: [
        "Unlimited staff members",
        "Unlimited consultations",
        "50GB storage",
        "Custom reporting",
        "24/7 phone support",
        "Custom integrations",
        "Dedicated account manager"
      ],
      limits: {
        staff: "Unlimited",
        consultations: "Unlimited",
        storage: 50
      },
      popular: false
    }
  ];

  const handleUpgradePlan = (planId: string) => {
    setIsLoading(true);
    // Simulate Paystack integration
    setTimeout(() => {
      setIsLoading(false);
      toast.success(`Redirecting to Paystack for ${planId} plan upgrade...`);
      // In real app, redirect to Paystack checkout
    }, 1000);
  };

  const handleToggleAutoRenew = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Auto-renewal settings updated");
    }, 500);
  };

  const downloadReceipt = (paymentId: string) => {
    toast.success(`Downloading receipt for ${paymentId}...`);
  };

  const getDaysUntilExpiry = () => {
    const today = new Date();
    const expiry = new Date(currentSubscription.endDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilExpiry = getDaysUntilExpiry();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Subscription Management</h1>
        <p className="text-gray-600">Manage your organization's subscription and billing</p>
      </div>

      {/* Expiry Warning */}
      {daysUntilExpiry <= 7 && daysUntilExpiry > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center">
            <AlertCircle className="h-5 w-5 text-yellow-600 mr-3" />
            <div>
              <h3 className="text-sm font-medium text-yellow-800">Subscription Expiring Soon</h3>
              <p className="text-sm text-yellow-700">
                Your {currentSubscription.plan} plan expires in {daysUntilExpiry} days. Renew now to avoid service interruption.
              </p>
            </div>
            <Button size="sm" className="ml-auto">Renew Now</Button>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {/* Overview Section */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Current Plan */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="h-5 w-5 text-primary" />
                  Current Plan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">{currentSubscription.plan}</h3>
                    <p className="text-gray-600">{currentSubscription.monthlyPrice}/month</p>
                  </div>
                  <Badge variant={currentSubscription.status === 'active' ? 'default' : 'destructive'}>
                    {currentSubscription.status}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Start Date</span>
                    <span>{new Date(currentSubscription.startDate).toLocaleDateString('en-NG')}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Current Period Ends</span>
                    <span>{new Date(currentSubscription.endDate).toLocaleDateString('en-NG')}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Next Billing</span>
                    <span>{new Date(currentSubscription.nextBillingDate).toLocaleDateString('en-NG')}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    <RefreshCw className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">Auto-renewal</span>
                  </div>
                  <Badge variant={currentSubscription.autoRenew ? 'default' : 'secondary'}>
                    {currentSubscription.autoRenew ? 'Enabled' : 'Disabled'}
                  </Badge>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleToggleAutoRenew}
                    disabled={isLoading}
                  >
                    {currentSubscription.autoRenew ? 'Disable' : 'Enable'} Auto-renewal
                  </Button>
                  <Button variant="outline" size="sm">
                    Cancel Subscription
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded flex items-center justify-center">
                    <CreditCard className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium">Paystack</p>
                    <p className="text-sm text-gray-600">•••• •••• •••• 4242</p>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cardholder</span>
                    <span>Lagomed Healthcare</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Expires</span>
                    <span>12/27</span>
                  </div>
                </div>

                <Button variant="outline" size="sm" className="w-full">
                  Update Payment Method
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Upgrade Plan
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Download Invoice
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4" />
                  Billing History
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Change Plan Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Available Plans</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <Card key={plan.id} className={`relative ${plan.popular ? 'border-primary shadow-md' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-white">Most Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center gap-2">
                    {plan.id === 'basic' && <Building className="h-5 w-5 text-blue-500" />}
                    {plan.id === 'professional' && <Crown className="h-5 w-5 text-purple-500" />}
                    {plan.id === 'enterprise' && <Zap className="h-5 w-5 text-orange-500" />}
                    <CardTitle>{plan.name}</CardTitle>
                  </div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-3xl font-bold">{plan.monthlyPrice}</div>
                    <p className="text-sm text-gray-600">per month</p>
                    <p className="text-sm text-green-600">{plan.yearlyPrice} yearly (save 17%)</p>
                  </div>

                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button 
                    className="w-full" 
                    variant={plan.id === 'professional' ? 'secondary' : 'outline'}
                    onClick={() => handleUpgradePlan(plan.id)}
                    disabled={plan.id === 'professional' || isLoading}
                  >
                    {plan.id === 'professional' ? 'Current Plan' : 'Select Plan'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Usage & Limits Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Usage & Limits</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Staff Usage */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-500" />
                  Staff Members
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">{usageStats.staffUsed}</span>
                  <span className="text-gray-600">of {usageStats.staffLimit}</span>
                </div>
                <Progress value={(usageStats.staffUsed / usageStats.staffLimit) * 100} className="h-2" />
                <p className="text-sm text-gray-600">
                  {usageStats.staffLimit - usageStats.staffUsed} remaining
                </p>
              </CardContent>
            </Card>

            {/* Consultations Usage */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-green-500" />
                  Consultations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">{usageStats.consultationsThisMonth}</span>
                  <span className="text-gray-600">of {usageStats.consultationsLimit}</span>
                </div>
                <Progress value={(usageStats.consultationsThisMonth / usageStats.consultationsLimit) * 100} className="h-2" />
                <p className="text-sm text-gray-600">
                  This month • {usageStats.consultationsLimit - usageStats.consultationsThisMonth} remaining
                </p>
              </CardContent>
            </Card>

            {/* Storage Usage */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-purple-500" />
                  Storage
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">{usageStats.storageUsed}GB</span>
                  <span className="text-gray-600">of {usageStats.storageLimit}GB</span>
                </div>
                <Progress value={(usageStats.storageUsed / usageStats.storageLimit) * 100} className="h-2" />
                <p className="text-sm text-gray-600">
                  {(usageStats.storageLimit - usageStats.storageUsed).toFixed(1)}GB remaining
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Usage Alert */}
          {(usageStats.staffUsed / usageStats.staffLimit) > 0.8 && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-orange-600 mr-3" />
                <div>
                  <h3 className="text-sm font-medium text-orange-800">Approaching Staff Limit</h3>
                  <p className="text-sm text-orange-700">
                    You're using {Math.round((usageStats.staffUsed / usageStats.staffLimit) * 100)}% of your staff allocation. 
                    Consider upgrading your plan to add more team members.
                  </p>
                </div>
                <Button size="sm" className="ml-auto">Upgrade</Button>
              </div>
            </div>
          )}
        </div>

        {/* Payment History Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Payment History</h2>
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>Your subscription payment records</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {paymentHistory.map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        payment.status === 'paid' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      }`}>
                        {payment.status === 'paid' ? <CheckCircle className="h-5 w-5" /> : <X className="h-5 w-5" />}
                      </div>
                      <div>
                        <p className="font-medium">{payment.amount}</p>
                        <p className="text-sm text-gray-600">{payment.plan}</p>
                        <p className="text-xs text-gray-500">{payment.reference}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{new Date(payment.date).toLocaleDateString('en-NG')}</p>
                      <Badge variant={payment.status === 'paid' ? 'default' : 'destructive'}>
                        {payment.status}
                      </Badge>
                      {payment.status === 'paid' && (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => downloadReceipt(payment.id)}
                          className="mt-1"
                        >
                          <Download className="h-3 w-3 mr-1" />
                          Receipt
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}