import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { 
  TrendingUp, 
  TrendingDown,
  ArrowLeft,
  Download,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  DollarSign,
  Users,
  Building,
  AlertTriangle,
  Target,
  Zap
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
  Funnel,
  FunnelChart
} from 'recharts';

interface AdvancedAnalyticsProps {
  onBack: () => void;
}

const revenueAnalytics = [
  { month: 'Jul 2024', revenue: 3200000, newTenants: 8, churn: 2, mrr: 3200000, arr: 38400000 },
  { month: 'Aug 2024', revenue: 3450000, newTenants: 12, churn: 1, mrr: 3450000, arr: 41400000 },
  { month: 'Sep 2024', revenue: 3680000, newTenants: 15, churn: 3, mrr: 3680000, arr: 44160000 },
  { month: 'Oct 2024', revenue: 3920000, newTenants: 18, churn: 2, mrr: 3920000, arr: 47040000 },
  { month: 'Nov 2024', revenue: 4150000, newTenants: 14, churn: 1, mrr: 4150000, arr: 49800000 },
  { month: 'Dec 2024', revenue: 4380000, newTenants: 16, churn: 4, mrr: 4380000, arr: 52560000 },
  { month: 'Jan 2025', revenue: 4620000, newTenants: 20, churn: 2, mrr: 4620000, arr: 55440000 }
];

const tenantGrowthData = [
  { month: 'Jul', active: 98, suspended: 3, terminated: 1, total: 102 },
  { month: 'Aug', active: 108, suspended: 2, terminated: 2, total: 112 },
  { month: 'Sep', active: 118, suspended: 4, terminated: 3, total: 125 },
  { month: 'Oct', active: 128, suspended: 3, terminated: 4, total: 135 },
  { month: 'Nov', active: 134, suspended: 5, terminated: 4, total: 143 },
  { month: 'Dec', active: 142, suspended: 4, terminated: 5, total: 151 },
  { month: 'Jan', active: 156, suspended: 3, terminated: 5, total: 164 }
];

const subscriptionMixTrend = [
  { month: 'Jul', 'Telemed Basic': 28, 'Telemed Pro': 22, 'EMR Basic': 18, 'EMR Enterprise': 32 },
  { month: 'Aug', 'Telemed Basic': 30, 'Telemed Pro': 24, 'EMR Basic': 20, 'EMR Enterprise': 35 },
  { month: 'Sep', 'Telemed Basic': 32, 'Telemed Pro': 26, 'EMR Basic': 22, 'EMR Enterprise': 38 },
  { month: 'Oct', 'Telemed Basic': 34, 'Telemed Pro': 28, 'EMR Basic': 24, 'EMR Enterprise': 42 },
  { month: 'Nov', 'Telemed Basic': 36, 'Telemed Pro': 30, 'EMR Basic': 26, 'EMR Enterprise': 45 },
  { month: 'Dec', 'Telemed Basic': 38, 'Telemed Pro': 32, 'EMR Basic': 28, 'EMR Enterprise': 48 },
  { month: 'Jan', 'Telemed Basic': 40, 'Telemed Pro': 34, 'EMR Basic': 30, 'EMR Enterprise': 52 }
];

const customerJourneyData = [
  { stage: 'Prospects', count: 450, percentage: 100 },
  { stage: 'Demos', count: 180, percentage: 40 },
  { stage: 'Trials', count: 90, percentage: 20 },
  { stage: 'Negotiations', count: 54, percentage: 12 },
  { stage: 'Closed Won', count: 27, percentage: 6 }
];

const cohortData = [
  { cohort: 'Jan 2024', month1: 100, month3: 92, month6: 87, month12: 82 },
  { cohort: 'Apr 2024', cohort: 'Apr 2024', month1: 100, month3: 95, month6: 89, month9: 85 },
  { cohort: 'Jul 2024', month1: 100, month3: 97, month6: 92 },
  { cohort: 'Oct 2024', month1: 100, month3: 98 },
  { cohort: 'Jan 2025', month1: 100 }
];

const performanceMetrics = [
  { metric: 'Customer Acquisition Cost (CAC)', value: '₦285,000', change: -12.5, status: 'improving' },
  { metric: 'Customer Lifetime Value (CLV)', value: '₦2,400,000', change: 18.2, status: 'improving' },
  { metric: 'CLV:CAC Ratio', value: '8.4:1', change: 15.3, status: 'excellent' },
  { metric: 'Monthly Churn Rate', value: '2.1%', change: -0.8, status: 'improving' },
  { metric: 'Net Revenue Retention', value: '118%', change: 5.2, status: 'excellent' },
  { metric: 'Average Revenue Per User', value: '₦35,800', change: 8.7, status: 'good' }
];

const segmentAnalysis = [
  { segment: 'Hospitals (50+ beds)', count: 45, revenue: 2400000, avgTicket: 53333, satisfaction: 4.6 },
  { segment: 'Clinics (10-50 beds)', count: 62, revenue: 1580000, avgTicket: 25484, satisfaction: 4.4 },
  { segment: 'Diagnostic Centers', count: 28, revenue: 890000, avgTicket: 31786, satisfaction: 4.5 },
  { segment: 'Specialty Clinics', count: 34, revenue: 1120000, avgTicket: 32941, satisfaction: 4.3 },
  { segment: 'Pharmacies', count: 19, revenue: 380000, avgTicket: 20000, satisfaction: 4.2 }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function AdvancedAnalytics({ onBack }: AdvancedAnalyticsProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('6months');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Advanced Analytics</h1>
            <p className="text-muted-foreground">Deep insights into platform performance and growth</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3months">Last 3 months</SelectItem>
              <SelectItem value="6months">Last 6 months</SelectItem>
              <SelectItem value="12months">Last 12 months</SelectItem>
              <SelectItem value="24months">Last 24 months</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      <Tabs defaultValue="growth" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="growth">Growth Metrics</TabsTrigger>
          <TabsTrigger value="revenue">Revenue Analysis</TabsTrigger>
          <TabsTrigger value="retention">Retention & Cohorts</TabsTrigger>
          <TabsTrigger value="segments">Customer Segments</TabsTrigger>
          <TabsTrigger value="forecasting">Forecasting</TabsTrigger>
        </TabsList>

        <TabsContent value="growth" className="space-y-6">
          {/* Key Performance Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {performanceMetrics.map((metric, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{metric.metric}</p>
                      <p className="text-2xl font-bold mt-1">{metric.value}</p>
                    </div>
                    <Badge 
                      variant={metric.status === 'excellent' ? 'default' : metric.status === 'good' ? 'secondary' : 'outline'}
                      className="capitalize"
                    >
                      {metric.status}
                    </Badge>
                  </div>
                  <div className={`flex items-center text-sm mt-2 ${metric.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.change > 0 ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                    {Math.abs(metric.change)}% vs previous period
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Tenant Growth Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Tenant Growth Trajectory</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={tenantGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="active" stackId="1" stroke="#0088FE" fill="#0088FE" />
                    <Area type="monotone" dataKey="suspended" stackId="1" stroke="#FFBB28" fill="#FFBB28" />
                    <Area type="monotone" dataKey="terminated" stackId="1" stroke="#FF8042" fill="#FF8042" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customer Acquisition Funnel</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {customerJourneyData.map((stage, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{stage.stage}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm">{stage.count}</span>
                          <Badge variant="outline">{stage.percentage}%</Badge>
                        </div>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-300" 
                          style={{ width: `${stage.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Revenue Growth & Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={revenueAnalytics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip formatter={(value, name) => [
                      name.includes('revenue') || name.includes('mrr') || name.includes('arr') 
                        ? `₦${(value / 1000000).toFixed(1)}M` 
                        : value,
                      name
                    ]} />
                    <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#8884d8" strokeWidth={3} />
                    <Line yAxisId="left" type="monotone" dataKey="mrr" stroke="#82ca9d" strokeWidth={2} />
                    <Line yAxisId="right" type="monotone" dataKey="newTenants" stroke="#ffc658" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Subscription Mix Evolution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={subscriptionMixTrend.slice(-3)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="Telemed Basic" stackId="a" fill="#0088FE" />
                    <Bar dataKey="Telemed Pro" stackId="a" fill="#00C49F" />
                    <Bar dataKey="EMR Basic" stackId="a" fill="#FFBB28" />
                    <Bar dataKey="EMR Enterprise" stackId="a" fill="#FF8042" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="retention" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cohort Retention Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-6 gap-2 text-xs font-medium text-muted-foreground">
                    <div>Cohort</div>
                    <div>Month 1</div>
                    <div>Month 3</div>
                    <div>Month 6</div>
                    <div>Month 9</div>
                    <div>Month 12</div>
                  </div>
                  {cohortData.map((cohort, index) => (
                    <div key={index} className="grid grid-cols-6 gap-2 text-sm">
                      <div className="font-medium">{cohort.cohort}</div>
                      <div className="text-center">{cohort.month1}%</div>
                      <div className="text-center">{cohort.month3 || '-'}%</div>
                      <div className="text-center">{cohort.month6 || '-'}%</div>
                      <div className="text-center">{cohort.month9 || '-'}%</div>
                      <div className="text-center">{cohort.month12 || '-'}%</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Churn Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-600">2.1%</div>
                    <div className="text-sm text-muted-foreground">Monthly Churn Rate</div>
                    <div className="flex items-center justify-center text-sm text-green-600 mt-1">
                      <TrendingDown className="h-3 w-3 mr-1" />
                      0.8% improvement
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Voluntary Churn</span>
                      <span className="text-sm font-medium">1.3%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Involuntary Churn</span>
                      <span className="text-sm font-medium">0.8%</span>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <h4 className="font-medium mb-3">Top Churn Reasons</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Payment Issues</span>
                        <span>38%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Lack of Usage</span>
                        <span>25%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Competitor Switch</span>
                        <span>20%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Budget Constraints</span>
                        <span>17%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="segments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Customer Segment Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3">Segment</th>
                      <th className="text-right p-3">Count</th>
                      <th className="text-right p-3">Revenue</th>
                      <th className="text-right p-3">Avg Ticket</th>
                      <th className="text-right p-3">Satisfaction</th>
                      <th className="text-right p-3">Growth</th>
                    </tr>
                  </thead>
                  <tbody>
                    {segmentAnalysis.map((segment, index) => (
                      <tr key={index} className="border-b hover:bg-muted/50">
                        <td className="p-3 font-medium">{segment.segment}</td>
                        <td className="p-3 text-right">{segment.count}</td>
                        <td className="p-3 text-right">₦{(segment.revenue / 1000000).toFixed(1)}M</td>
                        <td className="p-3 text-right">₦{segment.avgTicket.toLocaleString()}</td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end space-x-1">
                            <span>{segment.satisfaction}</span>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-3 h-3 ${i < Math.floor(segment.satisfaction) ? 'text-yellow-400' : 'text-gray-300'}`}
                                >
                                  ★
                                </div>
                              ))}
                            </div>
                          </div>
                        </td>
                        <td className="p-3 text-right">
                          <Badge variant="outline" className="text-xs">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            {Math.floor(Math.random() * 20 + 5)}%
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="forecasting" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Forecasting</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">₦8.2M</div>
                    <div className="text-sm text-muted-foreground">Projected MRR (Next Quarter)</div>
                    <div className="flex items-center justify-center text-sm text-green-600 mt-1">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      78% confidence
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Best Case Scenario</span>
                      <span className="text-sm font-medium text-green-600">₦9.1M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Most Likely</span>
                      <span className="text-sm font-medium">₦8.2M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Worst Case</span>
                      <span className="text-sm font-medium text-red-600">₦7.3M</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Growth Targets vs Actuals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">New Tenants (Monthly)</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">20</span>
                        <Badge variant="outline">Target: 25</Badge>
                      </div>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '80%' }} />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Revenue Growth</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">15.2%</span>
                        <Badge variant="default">Target: 12%</Badge>
                      </div>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }} />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Churn Rate</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">2.1%</span>
                        <Badge variant="outline">Target: &lt;3%</Badge>
                      </div>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '90%' }} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}