import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { 
  Building, 
  CreditCard, 
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Activity,
  FileText,
  DollarSign
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Cell, Pie } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 2450000, subscriptions: 45, tenants: 118 },
  { month: 'Feb', revenue: 2680000, subscriptions: 52, tenants: 122 },
  { month: 'Mar', revenue: 2820000, subscriptions: 56, tenants: 125 },
  { month: 'Apr', revenue: 3150000, subscriptions: 63, tenants: 127 },
  { month: 'May', revenue: 3480000, subscriptions: 67, tenants: 130 },
  { month: 'Jun', revenue: 3750000, subscriptions: 72, tenants: 134 }
];

const subscriptionMix = [
  { name: 'Telemed Basic', value: 28, color: '#0088FE', amount: 15000 },
  { name: 'Telemed Pro', value: 22, color: '#00C49F', amount: 35000 },
  { name: 'EMR Basic', value: 18, color: '#FFBB28', amount: 45000 },
  { name: 'EMR Enterprise', value: 32, color: '#FF8042', amount: 85000 }
];

const complianceData = [
  { tenant: 'Lagos General Hospital', score: 98, issues: 1, lastAudit: '2024-01-15' },
  { tenant: 'Victoria Medical Center', score: 94, issues: 3, lastAudit: '2024-01-12' },
  { tenant: 'Abuja Clinic Network', score: 91, issues: 5, lastAudit: '2024-01-10' },
  { tenant: 'Port Harcourt Health', score: 89, issues: 7, lastAudit: '2024-01-08' },
  { tenant: 'Kano Medical Hub', score: 87, issues: 8, lastAudit: '2024-01-05' }
];

const alerts = [
  { 
    id: 1, 
    type: 'renewal', 
    message: '5 subscriptions renewing this week', 
    priority: 'medium',
    action: 'Manage Renewals',
    count: 5
  },
  { 
    id: 2, 
    type: 'payment', 
    message: 'Invoice INV-1002 for CityCare is overdue by 7 days', 
    priority: 'high',
    action: 'Retry Payment',
    amount: 45000
  },
  { 
    id: 3, 
    type: 'compliance', 
    message: '3 tenants with audit reports requiring review', 
    priority: 'high',
    action: 'Review Reports',
    count: 3
  },
  { 
    id: 4, 
    type: 'system', 
    message: 'Platform maintenance scheduled for Sunday 2AM', 
    priority: 'low',
    action: 'View Schedule'
  }
];

interface GlobalDashboardProps {
  onAddTenant?: () => void;
  onAdvancedAnalytics?: () => void;
}

export function GlobalDashboard({ onAddTenant, onAdvancedAnalytics }: GlobalDashboardProps) {
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const totalMRR = subscriptionMix.reduce((sum, plan) => sum + (plan.amount * plan.value), 0);

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Global Dashboard</h1>
          <p className="text-muted-foreground">Subscription & Tenant Lifecycle Overview</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <FileText className="h-4 w-4 mr-2" />
            Export Audit
          </Button>
          <Button size="sm" onClick={onAdvancedAnalytics}>
            <BarChart3 className="h-4 w-4 mr-2" />
            Advanced Analytics
          </Button>
        </div>
      </div>

      {/* KPI Cards - Focused on Subscription & Tenant Lifecycle */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="card-blue cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setSelectedMetric('tenants')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tenants</CardTitle>
            <Building className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">134</div>
            <div className="flex items-center text-xs">
              <TrendingUp className="h-3 w-3 mr-1" />
              +5.5% from last month
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
              <div className="text-center">
                <div className="font-semibold">128</div>
                <div className="text-white/80">Active</div>
              </div>
              <div className="text-center">
                <div className="font-semibold">4</div>
                <div className="text-white/80">Suspended</div>
              </div>
              <div className="text-center">
                <div className="font-semibold">2</div>
                <div className="text-white/80">Terminated</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-green cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setSelectedMetric('subscriptions')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
            <CreditCard className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">72</div>
            <div className="flex items-center text-xs">
              <TrendingUp className="h-3 w-3 mr-1" />
              +7.5% from last month
            </div>
            <div className="mt-3 flex justify-between text-xs">
              <div>
                <div className="font-semibold">48</div>
                <div className="text-muted-foreground">Monthly</div>
              </div>
              <div>
                <div className="font-semibold">24</div>
                <div className="text-muted-foreground">Yearly</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-purple cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setSelectedMetric('revenue')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Recurring Revenue</CardTitle>
            <DollarSign className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₦{(totalMRR / 1000000).toFixed(1)}M</div>
            <div className="flex items-center text-xs">
              <TrendingUp className="h-3 w-3 mr-1" />
              +15.2% from last month
            </div>
            <div className="mt-3 text-xs">
              <div className="text-muted-foreground">ARR: ₦{((totalMRR * 12) / 1000000).toFixed(1)}M</div>
              <div className="text-muted-foreground">Avg per tenant: ₦{Math.round(totalMRR / 134).toLocaleString()}</div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-red cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setSelectedMetric('overdue')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Invoices</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">8</div>
            <div className="flex items-center text-xs">
              <TrendingDown className="h-3 w-3 mr-1" />
              -2 from last week
            </div>
            <div className="mt-3 text-xs">
              <div className="font-semibold">₦156,000</div>
              <div className="text-muted-foreground">Total overdue amount</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue & Subscription Trends */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Revenue & Subscription Growth</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'revenue' ? `₦${(value / 1000000).toFixed(1)}M` : value,
                    name === 'revenue' ? 'Revenue' : name === 'subscriptions' ? 'Subscriptions' : 'Tenants'
                  ]}
                />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#8884d8" 
                  strokeWidth={3}
                  dot={{ fill: '#8884d8' }}
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="subscriptions" 
                  stroke="#82ca9d" 
                  strokeWidth={2}
                  dot={{ fill: '#82ca9d' }}
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="tenants" 
                  stroke="#ffc658" 
                  strokeWidth={2}
                  dot={{ fill: '#ffc658' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Platform Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5" />
              <span>Platform Alerts</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 max-h-80 overflow-y-auto">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex flex-col space-y-2 p-3 rounded-lg bg-muted/50 border-l-2 border-l-border">
                <div className="flex items-start justify-between">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    alert.priority === 'high' ? 'bg-red-500' : 
                    alert.priority === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`} />
                  <Badge 
                    variant={alert.priority === 'high' ? 'destructive' : alert.priority === 'medium' ? 'secondary' : 'outline'}
                    className="text-xs"
                  >
                    {alert.priority}
                  </Badge>
                </div>
                <div className="pl-4">
                  <p className="text-sm font-medium text-foreground">{alert.message}</p>
                  {alert.amount && (
                    <p className="text-xs text-muted-foreground">Amount: ₦{alert.amount.toLocaleString()}</p>
                  )}
                  {alert.count && (
                    <p className="text-xs text-muted-foreground">Affected: {alert.count} items</p>
                  )}
                </div>
                <Button variant="outline" size="sm" className="mt-2 text-xs">
                  {alert.action}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subscription Plan Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <PieChart className="h-5 w-5" />
              <span>Subscription Mix</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ResponsiveContainer width="100%" height={200}>
                <RechartsPieChart>
                  <Pie
                    dataKey="value"
                    data={subscriptionMix}
                    cx="50%"
                    cy="50%"
                    outerRadius={70}
                    label={({value}) => `${value}`}
                  >
                    {subscriptionMix.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value, name) => [`${value} subscriptions`, name]} />
                </RechartsPieChart>
              </ResponsiveContainer>
              <div className="space-y-3">
                {subscriptionMix.map((plan, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: plan.color }}
                      />
                      <span className="text-sm">{plan.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold">{plan.value}</div>
                      <div className="text-xs text-muted-foreground">₦{(plan.amount / 1000).toFixed(0)}k</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Compliance & Health Dashboard */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>Compliance & Health</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Platform Compliance Score</span>
                  <span className="font-semibold">93%</span>
                </div>
                <Progress value={93} className="h-2" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Security Health</span>
                  <span className="font-semibold">96%</span>
                </div>
                <Progress value={96} className="h-2" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>System Performance</span>
                  <span className="font-semibold">99.8%</span>
                </div>
                <Progress value={99.8} className="h-2" />
              </div>
            </div>
            
            <div className="mt-4">
              <h4 className="text-sm font-medium mb-3">Top Compliance Issues</h4>
              <div className="space-y-2">
                {complianceData.slice(0, 3).map((tenant, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                    <div className="flex-1">
                      <div className="text-sm font-medium text-foreground">{tenant.tenant}</div>
                      <div className="text-xs text-muted-foreground">{tenant.issues} open issues</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold">{tenant.score}%</div>
                      <Badge variant="outline" className="text-xs">
                        {tenant.score >= 95 ? 'Good' : tenant.score >= 85 ? 'Fair' : 'Needs Review'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}