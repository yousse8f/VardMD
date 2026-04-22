import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { 
  ArrowLeft,
  Calendar,
  CheckCircle,
  CreditCard,
  Crown,
  Star,
  AlertCircle,
  Settings,
  X,
  Check,
  Zap,
  Shield,
  Users,
  Heart,
  Phone,
  Video
} from "lucide-react";

interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: {
    monthly: number;
    yearly: number;
  };
  billingCycle: 'monthly' | 'yearly';
  features: string[];
  popular: boolean;
  recommended: boolean;
  color: string;
  icon: any;
}

interface ActiveSubscription {
  id: string;
  planId: string;
  planName: string;
  billingCycle: 'monthly' | 'yearly';
  price: number;
  status: 'active' | 'canceled' | 'expired' | 'paused';
  startDate: string;
  nextRenewal: string;
  paystackSubscriptionCode: string;
  paystackCustomerCode: string;
  paymentMethod: string;
  autoRenew: boolean;
}

interface SubscriptionManagementProps {
  onBack: () => void;
}

const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: "basic",
    name: "Basic Care",
    description: "Essential healthcare for individuals",
    price: {
      monthly: 5000,
      yearly: 50000
    },
    billingCycle: 'monthly',
    features: [
      "Up to 2 GP consultations per month",
      "Basic health monitoring",
      "Prescription refills",
      "24/7 chat support",
      "Health tips and reminders"
    ],
    popular: false,
    recommended: false,
    color: "border-gray-200",
    icon: Heart
  },
  {
    id: "standard",
    name: "Standard Plan",
    description: "Complete healthcare for families",
    price: {
      monthly: 15000,
      yearly: 150000
    },
    billingCycle: 'monthly',
    features: [
      "Unlimited GP consultations",
      "Up to 4 specialist consultations per month",
      "20% discount on lab tests",
      "Prescription delivery",
      "Priority booking",
      "Family member coverage (up to 4)",
      "Video consultations",
      "Health records management"
    ],
    popular: true,
    recommended: true,
    color: "border-blue-500",
    icon: Users
  },
  {
    id: "premium",
    name: "Premium Care",
    description: "Comprehensive healthcare with premium benefits",
    price: {
      monthly: 50000,
      yearly: 500000
    },
    billingCycle: 'yearly',
    features: [
      "Unlimited consultations (GP & Specialists)",
      "50% discount on all lab tests and imaging",
      "Free prescription delivery",
      "Emergency house calls",
      "Annual comprehensive health checkup",
      "Dedicated care coordinator",
      "Premium family coverage (up to 6)",
      "International telemedicine",
      "Wellness programs and nutrition counseling"
    ],
    popular: false,
    recommended: false,
    color: "border-purple-500",
    icon: Crown
  }
];

const mockActiveSubscription: ActiveSubscription = {
  id: "sub_001",
  planId: "standard",
  planName: "Standard Plan",
  billingCycle: "monthly",
  price: 15000,
  status: "active",
  startDate: "Aug 1, 2025",
  nextRenewal: "Sep 28, 2025",
  paystackSubscriptionCode: "SUB_abc123xyz",
  paystackCustomerCode: "CUS_def456uvw",
  paymentMethod: "Visa •••• 4567",
  autoRenew: true
};

export function SubscriptionManagement({ onBack }: SubscriptionManagementProps) {
  const [activeTab, setActiveTab] = useState<'current' | 'plans' | 'billing'>('current');
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [subscription, setSubscription] = useState(mockActiveSubscription);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'canceled': return 'bg-red-100 text-red-800';
      case 'expired': return 'bg-gray-100 text-gray-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'canceled': return <X className="h-4 w-4" />;
      case 'expired': return <AlertCircle className="h-4 w-4" />;
      case 'paused': return <AlertCircle className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const getCurrentPlan = () => {
    return subscriptionPlans.find(plan => plan.id === subscription.planId);
  };

  const getSavingsPercentage = (monthly: number, yearly: number) => {
    const monthlyCost = monthly * 12;
    const savings = ((monthlyCost - yearly) / monthlyCost) * 100;
    return Math.round(savings);
  };

  const handleCancelSubscription = () => {
    // Handle subscription cancellation
    setSubscription(prev => ({ ...prev, status: 'canceled', autoRenew: false }));
    setShowCancelConfirm(false);
  };

  const handleReactivateSubscription = () => {
    // Handle subscription reactivation
    setSubscription(prev => ({ ...prev, status: 'active', autoRenew: true }));
  };

  const handleUpgrade = (planId: string) => {
    // Handle plan upgrade
    const newPlan = subscriptionPlans.find(plan => plan.id === planId);
    if (newPlan) {
      console.log("Upgrading to:", newPlan.name);
      // Redirect to Paystack subscription update
    }
  };

  const handlePaymentMethodUpdate = () => {
    // Handle payment method update
    console.log("Updating payment method via Paystack");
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
            <Calendar className="h-6 w-6" />
            Subscription Management
          </h1>
          <p className="text-muted-foreground">Manage your healthcare plan and billing</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-muted p-1 rounded-lg">
        <Button
          variant={activeTab === 'current' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('current')}
          className="flex-1"
        >
          Current Plan
        </Button>
        <Button
          variant={activeTab === 'plans' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('plans')}
          className="flex-1"
        >
          Available Plans
        </Button>
        <Button
          variant={activeTab === 'billing' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('billing')}
          className="flex-1"
        >
          Billing Settings
        </Button>
      </div>

      {activeTab === 'current' && (
        <div className="space-y-6">
          {/* Current Subscription Status */}
          <Card className={`border ${subscription.status === 'active' ? 'border-green-200 bg-gradient-to-br from-green-50/80 to-emerald-50/50' : 'border-rose-200 bg-gradient-to-br from-rose-50/80 to-red-50/50'}`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-full border-2 flex items-center justify-center ${
                    subscription.status === 'active' ? 'bg-green-100 border-green-300' : 'bg-rose-100 border-rose-300'
                  }`}>
                    {(() => {
                      const currentPlan = getCurrentPlan();
                      if (currentPlan?.icon) {
                        const Icon = currentPlan.icon;
                        return <Icon className={`h-8 w-8 ${
                          subscription.status === 'active' ? 'text-green-600' : 'text-rose-600'
                        }`} />;
                      }
                      return null;
                    })()}
                  </div>
                  <div>
                    <h3 className={`text-xl font-semibold ${subscription.status === 'active' ? 'text-green-900' : 'text-rose-900'}`}>{subscription.planName}</h3>
                    <p className={`font-medium ${subscription.status === 'active' ? 'text-green-700' : 'text-rose-700'}`}>
                      {formatCurrency(subscription.price)} per {subscription.billingCycle === 'monthly' ? 'month' : 'year'}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className={subscription.status === 'active' ? 'bg-green-500 text-white border border-green-600' : 'bg-rose-500 text-white border border-rose-600'}>
                        {getStatusIcon(subscription.status)}
                        <span className="ml-1 capitalize">{subscription.status}</span>
                      </Badge>
                      {subscription.autoRenew && subscription.status === 'active' && (
                        <Badge className="border-green-300 text-green-700 bg-green-50" variant="outline">
                          Auto-renew enabled
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  {subscription.status === 'active' && (
                    <div className="space-y-2">
                      <p className="text-sm text-green-700 font-medium">Next renewal</p>
                      <p className="font-semibold text-green-900">{subscription.nextRenewal}</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Plan Features */}
          {getCurrentPlan() && (
            <Card className="border border-blue-200 bg-gradient-to-br from-blue-50/80 to-indigo-50/50">
              <CardHeader>
                <CardTitle className="text-blue-900">Your Plan Features</CardTitle>
                <CardDescription className="text-blue-700 font-medium">What's included in your {getCurrentPlan()!.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {getCurrentPlan()!.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-blue-600" />
                      <span className="text-sm text-blue-800 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Subscription Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border border-purple-200 bg-gradient-to-br from-purple-50/80 to-violet-50/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-900">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Subscription Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {subscription.status === 'active' ? (
                  <>
                    <Button variant="outline" className="w-full gap-2" onClick={() => setActiveTab('plans')}>
                      <Zap className="h-4 w-4" />
                      Upgrade Plan
                    </Button>
                    <Button 
                      variant="destructive" 
                      className="w-full gap-2"
                      onClick={() => setShowCancelConfirm(true)}
                    >
                      <X className="h-4 w-4" />
                      Cancel Subscription
                    </Button>
                  </>
                ) : (
                  <Button 
                    className="w-full gap-2"
                    onClick={handleReactivateSubscription}
                  >
                    <CheckCircle className="h-4 w-4" />
                    Reactivate Subscription
                  </Button>
                )}
              </CardContent>
            </Card>

            <Card className="border border-amber-200 bg-gradient-to-br from-amber-50/80 to-orange-50/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-900">
                  <CreditCard className="h-5 w-5 text-amber-600" />
                  Payment Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-amber-700 font-medium">Payment method</span>
                    <span className="text-amber-900 font-semibold">{subscription.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-amber-700 font-medium">Auto-renew</span>
                    <span className="text-amber-900 font-semibold">{subscription.autoRenew ? 'Enabled' : 'Disabled'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-amber-700 font-medium">Subscription ID</span>
                    <span className="font-mono text-xs text-amber-900 font-semibold">{subscription.paystackSubscriptionCode}</span>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full gap-2"
                  onClick={handlePaymentMethodUpdate}
                >
                  Update Payment Method
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Cancel Confirmation Modal */}
          {showCancelConfirm && (
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="text-red-700">Cancel Subscription</CardTitle>
                <CardDescription className="text-red-600">
                  Are you sure you want to cancel your subscription? This action cannot be undone.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-white rounded border text-sm">
                    <p className="font-medium mb-2">What happens when you cancel:</p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>Your subscription will remain active until {subscription.nextRenewal}</li>
                      <li>No further charges will be made</li>
                      <li>You'll lose access to premium features after the current period</li>
                      <li>You can reactivate anytime before the expiration date</li>
                    </ul>
                  </div>
                  
                  <div className="flex gap-3">
                    <Button 
                      variant="destructive"
                      onClick={handleCancelSubscription}
                      className="flex-1"
                    >
                      Yes, Cancel Subscription
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => setShowCancelConfirm(false)}
                      className="flex-1"
                    >
                      Keep Subscription
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {activeTab === 'plans' && (
        <div className="space-y-6">
          <div className="text-center">
            <h2>Choose Your Plan</h2>
            <p className="text-muted-foreground">Select the perfect healthcare plan for your needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subscriptionPlans.map((plan, idx) => {
              const Icon = plan.icon;
              const isCurrentPlan = plan.id === subscription.planId;
              const savings = getSavingsPercentage(plan.price.monthly, plan.price.yearly);
              
              // Define color themes for each plan
              const colorThemes = [
                { // Basic - Teal
                  border: 'border-teal-200',
                  bg: 'bg-gradient-to-br from-teal-50/80 to-cyan-50/50',
                  iconBg: 'bg-teal-100 border-2 border-teal-300',
                  iconColor: 'text-teal-600',
                  titleColor: 'text-teal-900',
                  descColor: 'text-teal-700',
                  priceColor: 'text-teal-900',
                  checkColor: 'text-teal-600',
                  textColor: 'text-teal-800'
                },
                { // Standard - Blue
                  border: 'border-blue-200',
                  bg: 'bg-gradient-to-br from-blue-50/80 to-indigo-50/50',
                  iconBg: 'bg-blue-100 border-2 border-blue-300',
                  iconColor: 'text-blue-600',
                  titleColor: 'text-blue-900',
                  descColor: 'text-blue-700',
                  priceColor: 'text-blue-900',
                  checkColor: 'text-blue-600',
                  textColor: 'text-blue-800'
                },
                { // Premium - Purple
                  border: 'border-purple-200',
                  bg: 'bg-gradient-to-br from-purple-50/80 to-violet-50/50',
                  iconBg: 'bg-purple-100 border-2 border-purple-300',
                  iconColor: 'text-purple-600',
                  titleColor: 'text-purple-900',
                  descColor: 'text-purple-700',
                  priceColor: 'text-purple-900',
                  checkColor: 'text-purple-600',
                  textColor: 'text-purple-800'
                }
              ];
              
              const theme = colorThemes[idx] || colorThemes[0];

              return (
                <Card 
                  key={plan.id} 
                  className={`relative border ${theme.border} ${theme.bg} ${plan.recommended ? 'ring-2 ring-blue-500' : ''}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-blue-600 text-white border border-blue-700">
                        <Star className="h-3 w-3 mr-1" />
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center">
                    <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 ${theme.iconBg}`}>
                      <Icon className={`h-8 w-8 ${theme.iconColor}`} />
                    </div>
                    <CardTitle className={`font-bold ${theme.titleColor}`}>{plan.name}</CardTitle>
                    <CardDescription className={`font-medium ${theme.descColor}`}>{plan.description}</CardDescription>
                    
                    <div className="space-y-2 mt-4">
                      <div className={`text-3xl font-bold ${theme.priceColor}`}>
                        {formatCurrency(plan.price.monthly)}
                        <span className={`text-base font-medium ${theme.descColor}`}>/month</span>
                      </div>
                      {plan.billingCycle === 'yearly' && (
                        <div className={`text-sm font-medium ${theme.descColor}`}>
                          {formatCurrency(plan.price.yearly)}/year 
                          <Badge className="ml-2 bg-green-500 text-white border border-green-600">
                            Save {savings}%
                          </Badge>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <Check className={`h-4 w-4 ${theme.checkColor} mt-0.5 flex-shrink-0`} />
                          <span className={`font-medium ${theme.textColor}`}>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {isCurrentPlan ? (
                      <Button variant="outline" className="w-full" disabled>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Current Plan
                      </Button>
                    ) : (
                      <Button 
                        className={`w-full ${plan.recommended ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
                        onClick={() => handleUpgrade(plan.id)}
                      >
                        {subscription.status === 'active' ? 'Upgrade to This Plan' : 'Subscribe Now'}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="border-dashed">
            <CardContent className="p-6 text-center">
              <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium mb-2">All Plans Include</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  24/7 support
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  HIPAA compliant
                </div>
                <div className="flex items-center gap-2">
                  <Video className="h-4 w-4" />
                  Secure video calls
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'billing' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Billing Information</CardTitle>
              <CardDescription>Manage your payment settings and billing preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Payment Method</label>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <CreditCard className="h-5 w-5 text-muted-foreground" />
                        <span>{subscription.paymentMethod}</span>
                      </div>
                      <Button variant="outline" size="sm" onClick={handlePaymentMethodUpdate}>
                        Update
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Billing Cycle</label>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="capitalize">{subscription.billingCycle}</span>
                      <Button variant="outline" size="sm">
                        Change
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Auto-renewal</span>
                    <Badge className={subscription.autoRenew ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                      {subscription.autoRenew ? 'Enabled' : 'Disabled'}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-muted-foreground">
                    {subscription.autoRenew 
                      ? 'Your subscription will automatically renew on the renewal date.'
                      : 'Your subscription will not renew automatically. You will need to manually renew.'
                    }
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Billing History</CardTitle>
              <CardDescription>Your recent subscription payments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-3 border-b">
                  <div>
                    <p className="font-medium">Standard Plan - August 2025</p>
                    <p className="text-sm text-muted-foreground">Aug 1, 2025</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{formatCurrency(15000)}</p>
                    <Badge className="bg-green-100 text-green-800">Paid</Badge>
                  </div>
                </div>
                
                <div className="flex items-center justify-between py-3 border-b">
                  <div>
                    <p className="font-medium">Standard Plan - July 2025</p>
                    <p className="text-sm text-muted-foreground">Jul 1, 2025</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{formatCurrency(15000)}</p>
                    <Badge className="bg-green-100 text-green-800">Paid</Badge>
                  </div>
                </div>
                
                <Button variant="outline" className="w-full mt-4">
                  View All Billing History
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}