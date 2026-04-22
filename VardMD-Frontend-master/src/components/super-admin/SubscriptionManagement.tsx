import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { 
  CreditCard, 
  Search, 
  Filter, 
  Plus,
  Edit,
  Trash2,
  DollarSign,
  Calendar,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock
} from "lucide-react";
import { toast } from "sonner";

interface Subscription {
  id: string;
  tenantId: string;
  tenantName: string;
  plan: string;
  status: 'active' | 'pending' | 'cancelled' | 'suspended';
  billingCycle: 'monthly' | 'yearly';
  amount: number;
  startDate: string;
  renewalDate: string;
  paymentMethod: string;
}

const mockSubscriptions: Subscription[] = [
  {
    id: 'sub_001',
    tenantId: 'ten_001',
    tenantName: 'Lagos General Hospital',
    plan: 'EMR Enterprise',
    status: 'active',
    billingCycle: 'yearly',
    amount: 850000,
    startDate: '2024-01-15',
    renewalDate: '2025-01-15',
    paymentMethod: 'Bank Transfer'
  },
  {
    id: 'sub_002',
    tenantId: 'ten_002',
    tenantName: 'Victoria Medical Center',
    plan: 'Telemedicine Pro',
    status: 'active',
    billingCycle: 'monthly',
    amount: 35000,
    renewalDate: '2024-02-15',
    startDate: '2024-01-15',
    paymentMethod: 'Card'
  },
  {
    id: 'sub_003',
    tenantId: 'ten_003',
    tenantName: 'Abuja Clinic Network',
    plan: 'EMR Basic',
    status: 'pending',
    billingCycle: 'monthly',
    amount: 45000,
    startDate: '2024-01-20',
    renewalDate: '2024-02-20',
    paymentMethod: 'Card'
  },
  {
    id: 'sub_004',
    tenantId: 'ten_004',
    tenantName: 'Port Harcourt Health',
    plan: 'Telemedicine Basic',
    status: 'suspended',
    billingCycle: 'monthly',
    amount: 15000,
    startDate: '2023-12-01',
    renewalDate: '2024-01-01',
    paymentMethod: 'Bank Transfer'
  }
];

const plans = [
  { id: 'telemed_basic', name: 'Telemedicine Basic', price: 15000, features: ['Video Consultations', 'Basic EMR', 'Up to 100 patients'] },
  { id: 'telemed_pro', name: 'Telemedicine Pro', price: 35000, features: ['Video Consultations', 'Advanced EMR', 'Up to 500 patients', 'Analytics'] },
  { id: 'emr_basic', name: 'EMR Basic', price: 45000, features: ['Full EMR', 'Patient Management', 'Basic Reports'] },
  { id: 'emr_enterprise', name: 'EMR Enterprise', price: 85000, features: ['Full EMR', 'Advanced Analytics', 'Unlimited Patients', 'API Access'] }
];

export function SubscriptionManagement() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(mockSubscriptions);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [planFilter, setPlanFilter] = useState<string>('all');
  const [selectedSubscription, setSelectedSubscription] = useState<Subscription | null>(null);
  const [showChangeDialog, setShowChangeDialog] = useState(false);
  const [showNewSubscriptionDialog, setShowNewSubscriptionDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  const filteredSubscriptions = subscriptions.filter(subscription => {
    const matchesSearch = subscription.tenantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         subscription.plan.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || subscription.status === statusFilter;
    const matchesPlan = planFilter === 'all' || subscription.plan === planFilter;
    
    return matchesSearch && matchesStatus && matchesPlan;
  });

  const handleChangeSubscription = async (subscriptionId: string, newPlan: string, newBillingCycle: string) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedSubscriptions = subscriptions.map(sub => 
        sub.id === subscriptionId 
          ? { 
              ...sub, 
              plan: newPlan,
              billingCycle: newBillingCycle as 'monthly' | 'yearly',
              amount: plans.find(p => p.name === newPlan)?.price || sub.amount,
              status: 'pending' as const
            }
          : sub
      );
      
      setSubscriptions(updatedSubscriptions);
      setShowChangeDialog(false);
      toast.success('Subscription updated successfully');
    } catch (error) {
      toast.error('Failed to update subscription');
    } finally {
      setLoading(false);
    }
  };

  const handleSuspendSubscription = async (subscriptionId: string) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedSubscriptions = subscriptions.map(sub => 
        sub.id === subscriptionId ? { ...sub, status: 'suspended' as const } : sub
      );
      
      setSubscriptions(updatedSubscriptions);
      toast.success('Subscription suspended');
    } catch (error) {
      toast.error('Failed to suspend subscription');
    } finally {
      setLoading(false);
    }
  };

  const handleReactivateSubscription = async (subscriptionId: string) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedSubscriptions = subscriptions.map(sub => 
        sub.id === subscriptionId ? { ...sub, status: 'active' as const } : sub
      );
      
      setSubscriptions(updatedSubscriptions);
      toast.success('Subscription reactivated');
    } catch (error) {
      toast.error('Failed to reactivate subscription');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800';
      case 'pending': return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
      case 'suspended': return 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800';
      case 'cancelled': return 'bg-muted text-muted-foreground border-border';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'suspended': return <AlertTriangle className="h-4 w-4" />;
      case 'cancelled': return <Trash2 className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Subscription Management</h1>
          <p className="text-muted-foreground">Manage tenant subscriptions and billing cycles</p>
        </div>
        <Button onClick={() => setShowNewSubscriptionDialog(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Subscription
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Subscriptions</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subscriptions.length}</div>
            <div className="flex items-center text-xs text-green-600 dark:text-green-400">
              <TrendingUp className="h-3 w-3 mr-1" />
              +12% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {subscriptions.filter(s => s.status === 'active').length}
            </div>
            <div className="text-xs text-muted-foreground">
              {Math.round((subscriptions.filter(s => s.status === 'active').length / subscriptions.length) * 100)}% of total
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₦{subscriptions
                .filter(s => s.status === 'active')
                .reduce((sum, s) => sum + (s.billingCycle === 'yearly' ? s.amount / 12 : s.amount), 0)
                .toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">Recurring monthly</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Renewals This Month</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <div className="text-xs text-muted-foreground">Require attention</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Subscription List</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by tenant name or plan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={planFilter} onValueChange={setPlanFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by plan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Plans</SelectItem>
                {plans.map(plan => (
                  <SelectItem key={plan.id} value={plan.name}>
                    {plan.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Subscription List */}
          <div className="space-y-4">
            {filteredSubscriptions.map((subscription) => (
              <div key={subscription.id} className="border rounded-lg p-4 bg-card">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <h3 className="font-semibold text-lg">{subscription.tenantName}</h3>
                      <Badge className={getStatusColor(subscription.status)}>
                        <div className="flex items-center space-x-1">
                          {getStatusIcon(subscription.status)}
                          <span className="capitalize">{subscription.status}</span>
                        </div>
                      </Badge>
                    </div>
                    <div className="mt-2 grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                      <div>
                        <span className="font-medium">Plan:</span> {subscription.plan}
                      </div>
                      <div>
                        <span className="font-medium">Amount:</span> ₦{subscription.amount.toLocaleString()}/{subscription.billingCycle === 'yearly' ? 'year' : 'month'}
                      </div>
                      <div>
                        <span className="font-medium">Renewal:</span> {new Date(subscription.renewalDate).toLocaleDateString()}
                      </div>
                      <div>
                        <span className="font-medium">Payment:</span> {subscription.paymentMethod}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedSubscription(subscription);
                        setShowChangeDialog(true);
                      }}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Change Plan
                    </Button>
                    {subscription.status === 'active' ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSuspendSubscription(subscription.id)}
                        disabled={loading}
                      >
                        Suspend
                      </Button>
                    ) : subscription.status === 'suspended' ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleReactivateSubscription(subscription.id)}
                        disabled={loading}
                      >
                        Reactivate
                      </Button>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Change Subscription Dialog */}
      <Dialog open={showChangeDialog} onOpenChange={setShowChangeDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Change Subscription Plan</DialogTitle>
            <DialogDescription>
              Update the subscription plan and billing cycle for this tenant. Changes will be prorated based on the remaining billing period.
            </DialogDescription>
          </DialogHeader>
          {selectedSubscription && (
            <div className="space-y-6">
              {/* Current Plan */}
              <div className="p-4 bg-muted/50 rounded-lg">
                <h3 className="font-semibold mb-2">Current Plan</h3>
                <div className="text-sm text-muted-foreground">
                  <div><span className="font-medium">Tenant:</span> {selectedSubscription.tenantName}</div>
                  <div><span className="font-medium">Plan:</span> {selectedSubscription.plan}</div>
                  <div><span className="font-medium">Amount:</span> ₦{selectedSubscription.amount.toLocaleString()}/{selectedSubscription.billingCycle}</div>
                </div>
              </div>

              <Separator />

              {/* Plan Selection */}
              <div className="space-y-4">
                <h3 className="font-semibold">Select New Plan</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {plans.map((plan) => (
                    <div key={plan.id} className="border rounded-lg p-4 cursor-pointer hover:border-blue-500 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{plan.name}</h4>
                        <span className="font-bold text-lg">₦{plan.price.toLocaleString()}</span>
                      </div>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-center">
                            <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Billing Cycle */}
              <div className="space-y-2">
                <Label>Billing Cycle</Label>
                <Select defaultValue={selectedSubscription.billingCycle}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="yearly">Yearly (2 months free)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Proration Notice */}
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <h4 className="font-semibold text-blue-800 dark:text-blue-400 mb-1">Proration Notice</h4>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  The subscription will be prorated based on the remaining billing period. 
                  Any credit or charge will be applied to the next invoice.
                </p>
              </div>

              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowChangeDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={() => handleChangeSubscription(selectedSubscription.id, 'EMR Enterprise', 'monthly')}
                  disabled={loading}
                >
                  {loading ? 'Processing...' : 'Confirm Change'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* New Subscription Dialog */}
      <Dialog open={showNewSubscriptionDialog} onOpenChange={setShowNewSubscriptionDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Create New Subscription</DialogTitle>
            <DialogDescription>
              Set up a new subscription plan for a tenant.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            {/* Tenant Selection */}
            <div className="space-y-2">
              <Label>Select Tenant</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a tenant..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="luth">Lagos University Teaching Hospital</SelectItem>
                  <SelectItem value="eko">Eko Hospital Plc</SelectItem>
                  <SelectItem value="tmc">The Medical Centre</SelectItem>
                  <SelectItem value="reddington">Reddington Hospital</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Plan Selection */}
            <div className="space-y-4">
              <Label>Select Plan</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {plans.map((plan) => (
                  <div key={plan.id} className="border rounded-lg p-4 cursor-pointer hover:border-blue-500 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{plan.name}</h4>
                      <span className="font-bold text-lg">₦{plan.price.toLocaleString()}</span>
                    </div>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Billing Cycle */}
            <div className="space-y-2">
              <Label>Billing Cycle</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose billing cycle..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="yearly">Yearly (2 months free)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Payment Method */}
            <div className="space-y-2">
              <Label>Payment Method</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose payment method..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
                  <SelectItem value="card">Credit/Debit Card</SelectItem>
                  <SelectItem value="paystack">Paystack Integration</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="outline" onClick={() => setShowNewSubscriptionDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                toast.success('New subscription created successfully');
                setShowNewSubscriptionDialog(false);
              }}>
                Create Subscription
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}