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
  Activity,
  Users,
  Building,
  AlertTriangle,
  CheckCircle,
  Clock,
  XCircle,
  Target,
  BarChart3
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
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
  Funnel,
  FunnelChart
} from 'recharts';

interface LifecycleReportProps {
  onBack: () => void;
}

const tenantJourneyData = [
  { stage: 'Lead', count: 450, percentage: 100, avgDays: 0 },
  { stage: 'Demo Scheduled', count: 270, percentage: 60, avgDays: 3 },
  { stage: 'Trial Started', count: 180, percentage: 40, avgDays: 7 },
  { stage: 'Trial Completed', count: 135, percentage: 30, avgDays: 21 },
  { stage: 'Negotiation', count: 108, percentage: 24, avgDays: 35 },
  { stage: 'Contract Signed', count: 81, percentage: 18, avgDays: 42 },
  { stage: 'Onboarded', count: 72, percentage: 16, avgDays: 56 }
];

const lifecycleMetrics = [
  { month: 'Aug', leads: 85, demos: 51, trials: 34, conversions: 12, churn: 3 },
  { month: 'Sep', leads: 92, demos: 58, trials: 39, conversions: 15, churn: 2 },
  { month: 'Oct', leads: 88, demos: 55, trials: 37, conversions: 14, churn: 4 },
  { month: 'Nov', leads: 95, demos: 62, trials: 42, conversions: 18, churn: 1 },
  { month: 'Dec', leads: 103, demos: 68, trials: 46, conversions: 20, churn: 3 },
  { month: 'Jan', leads: 110, demos: 74, trials: 51, conversions: 22, churn: 2 }
];

const tenantHealthData = [
  { 
    id: 'TEN-001', 
    name: 'Lagos General Hospital', 
    stage: 'Active', 
    healthScore: 92, 
    daysInStage: 245, 
    risk: 'Low',
    lastActivity: '2025-01-02',
    usage: 'High',
    engagement: 95
  },
  { 
    id: 'TEN-002', 
    name: 'Victoria Medical Center', 
    stage: 'Active', 
    healthScore: 78, 
    daysInStage: 180, 
    risk: 'Medium',
    lastActivity: '2024-12-30',
    usage: 'Medium',
    engagement: 72
  },
  { 
    id: 'TEN-003', 
    name: 'Abuja Clinic Network', 
    stage: 'At Risk', 
    healthScore: 45, 
    daysInStage: 15, 
    risk: 'High',
    lastActivity: '2024-12-15',
    usage: 'Low',
    engagement: 31
  },
  { 
    id: 'TEN-004', 
    name: 'Port Harcourt Health', 
    stage: 'Trial', 
    healthScore: 68, 
    daysInStage: 12, 
    risk: 'Medium',
    lastActivity: '2025-01-01',
    usage: 'Medium',
    engagement: 58
  }
];

const churnAnalysis = [
  { reason: 'Payment Issues', count: 8, percentage: 32, trend: 'up' },
  { reason: 'Low Usage', count: 6, percentage: 24, trend: 'down' },
  { reason: 'Competitor Switch', count: 5, percentage: 20, trend: 'stable' },
  { reason: 'Feature Gaps', count: 4, percentage: 16, trend: 'down' },
  { reason: 'Support Issues', count: 2, percentage: 8, trend: 'stable' }
];

const stageDurations = [
  { stage: 'Lead to Demo', avgDays: 3.2, target: 2, performance: 'needs_improvement' },
  { stage: 'Demo to Trial', avgDays: 4.1, target: 3, performance: 'needs_improvement' },
  { stage: 'Trial to Negotiation', avgDays: 14.5, target: 14, performance: 'good' },
  { stage: 'Negotiation to Signed', avgDays: 7.8, target: 7, performance: 'good' },
  { stage: 'Signed to Onboarded', avgDays: 12.3, target: 10, performance: 'needs_improvement' }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function LifecycleReport({ onBack }: LifecycleReportProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('6months');
  const [selectedView, setSelectedView] = useState('overview');

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStageIcon = (stage: string) => {
    switch (stage.toLowerCase()) {
      case 'active': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'trial': return <Clock className="h-4 w-4 text-blue-600" />;
      case 'at risk': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'churned': return <XCircle className="h-4 w-4 text-gray-600" />;
      default: return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  const getPerformanceColor = (performance: string) => {
    switch (performance) {
      case 'excellent': return 'text-green-600';
      case 'good': return 'text-blue-600';
      case 'needs_improvement': return 'text-yellow-600';
      case 'poor': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Lifecycle
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Tenant Lifecycle Report</h1>
            <p className="text-muted-foreground">Comprehensive analysis of tenant journey and health</p>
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
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      <Tabs defaultValue="funnel" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="funnel">Conversion Funnel</TabsTrigger>
          <TabsTrigger value="health">Tenant Health</TabsTrigger>
          <TabsTrigger value="churn">Churn Analysis</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="funnel" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Lead Conversion</p>
                    <p className="text-2xl font-bold">16%</p>
                  </div>
                  <Target className="h-8 w-8 text-blue-600" />
                </div>
                <div className="flex items-center text-sm text-green-600 mt-2">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +2.3% vs previous period
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Sales Cycle</p>
                    <p className="text-2xl font-bold">56 days</p>
                  </div>
                  <Clock className="h-8 w-8 text-purple-600" />
                </div>
                <div className="flex items-center text-sm text-red-600 mt-2">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +3 days vs target
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Trial to Paid</p>
                    <p className="text-2xl font-bold">45%</p>
                  </div>
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <div className="flex items-center text-sm text-green-600 mt-2">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +5.2% vs previous period
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Monthly Churn</p>
                    <p className="text-2xl font-bold">2.1%</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-red-600" />
                </div>
                <div className="flex items-center text-sm text-green-600 mt-2">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  -0.8% vs previous period
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Conversion Funnel */}
            <Card>
              <CardHeader>
                <CardTitle>Tenant Acquisition Funnel</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tenantJourneyData.map((stage, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{stage.stage}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm">{stage.count}</span>
                          <Badge variant="outline">{stage.percentage}%</Badge>
                          {stage.avgDays > 0 && (
                            <span className="text-xs text-muted-foreground">{stage.avgDays}d avg</span>
                          )}
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-300" 
                          style={{ width: `${stage.percentage}%` }}
                        />
                      </div>
                      {index < tenantJourneyData.length - 1 && (
                        <div className="text-xs text-muted-foreground text-center">
                          {Math.round(((tenantJourneyData[index].count - tenantJourneyData[index + 1].count) / tenantJourneyData[index].count) * 100)}% drop-off
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Monthly Trends */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Lifecycle Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={lifecycleMetrics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="leads" stroke="#8884d8" strokeWidth={2} name="Leads" />
                    <Line type="monotone" dataKey="demos" stroke="#82ca9d" strokeWidth={2} name="Demos" />
                    <Line type="monotone" dataKey="trials" stroke="#ffc658" strokeWidth={2} name="Trials" />
                    <Line type="monotone" dataKey="conversions" stroke="#ff7300" strokeWidth={2} name="Conversions" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="health" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Tenant Health Dashboard</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3">Tenant</th>
                      <th className="text-center p-3">Stage</th>
                      <th className="text-center p-3">Health Score</th>
                      <th className="text-center p-3">Risk Level</th>
                      <th className="text-center p-3">Usage</th>
                      <th className="text-center p-3">Engagement</th>
                      <th className="text-center p-3">Days in Stage</th>
                      <th className="text-center p-3">Last Activity</th>
                      <th className="text-center p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tenantHealthData.map((tenant, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="p-3">
                          <div>
                            <div className="font-medium">{tenant.name}</div>
                            <div className="text-xs text-muted-foreground">{tenant.id}</div>
                          </div>
                        </td>
                        <td className="p-3 text-center">
                          <div className="flex items-center justify-center space-x-1">
                            {getStageIcon(tenant.stage)}
                            <span className="text-sm">{tenant.stage}</span>
                          </div>
                        </td>
                        <td className="p-3 text-center">
                          <div className="flex items-center justify-center space-x-2">
                            <div className="w-12 h-2 bg-gray-200 rounded-full">
                              <div 
                                className={`h-2 rounded-full ${
                                  tenant.healthScore >= 80 ? 'bg-green-500' : 
                                  tenant.healthScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${tenant.healthScore}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium">{tenant.healthScore}</span>
                          </div>
                        </td>
                        <td className="p-3 text-center">
                          <Badge className={getRiskColor(tenant.risk)}>
                            {tenant.risk}
                          </Badge>
                        </td>
                        <td className="p-3 text-center">
                          <Badge variant="outline">{tenant.usage}</Badge>
                        </td>
                        <td className="p-3 text-center">
                          <span className="text-sm">{tenant.engagement}%</span>
                        </td>
                        <td className="p-3 text-center">
                          <span className="text-sm">{tenant.daysInStage}</span>
                        </td>
                        <td className="p-3 text-center">
                          <span className="text-sm">{tenant.lastActivity}</span>
                        </td>
                        <td className="p-3 text-center">
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="churn" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Churn Reasons Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {churnAnalysis.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{item.reason}</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">{item.count} cases</span>
                            <Badge variant="outline">{item.percentage}%</Badge>
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                          <div 
                            className="bg-red-500 h-2 rounded-full" 
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </div>
                      <div className="ml-4">
                        {item.trend === 'up' && <TrendingUp className="h-4 w-4 text-red-600" />}
                        {item.trend === 'down' && <TrendingDown className="h-4 w-4 text-green-600" />}
                        {item.trend === 'stable' && <div className="h-4 w-4 rounded-full bg-gray-400" />}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Churn Prevention Opportunities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-yellow-900">High-Risk Tenants</h4>
                        <p className="text-sm text-yellow-800 mt-1">
                          3 tenants show declining usage patterns and should be contacted immediately.
                        </p>
                        <Button size="sm" className="mt-2" variant="outline">
                          View High-Risk List
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <Users className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-blue-900">Engagement Opportunities</h4>
                        <p className="text-sm text-blue-800 mt-1">
                          8 tenants have low feature adoption that could be improved with training.
                        </p>
                        <Button size="sm" className="mt-2" variant="outline">
                          Schedule Training
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-green-900">Success Stories</h4>
                        <p className="text-sm text-green-800 mt-1">
                          5 previously at-risk tenants have improved their health scores this month.
                        </p>
                        <Button size="sm" className="mt-2" variant="outline">
                          View Success Cases
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Stage Duration Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stageDurations.map((stage, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{stage.stage}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">
                          {stage.avgDays} days avg (Target: {stage.target} days)
                        </span>
                        <Badge 
                          className={getPerformanceColor(stage.performance)}
                          variant="outline"
                        >
                          {stage.performance.replace('_', ' ')}
                        </Badge>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          stage.performance === 'excellent' ? 'bg-green-500' :
                          stage.performance === 'good' ? 'bg-blue-500' :
                          stage.performance === 'needs_improvement' ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${Math.min((stage.target / stage.avgDays) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}