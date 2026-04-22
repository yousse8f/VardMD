import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  AlertTriangle,
  Clock,
  TrendingUp,
  TrendingDown,
  Activity,
  Users,
  CheckCircle2,
  BarChart3,
  Download,
  Calendar,
  Timer,
  Target
} from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { format, subDays } from "date-fns";

interface EmergencyMetrics {
  totalCases: number;
  criticalCases: number;
  urgentCases: number;
  stableCases: number;
  averageResponseTime: number;
  averageTriageTime: number;
  averageConsultationTime: number;
  admissionRate: number;
  mortalityRate: number;
  successRate: number;
}

export function EmergencyMetricsDashboard() {
  const [timeRange, setTimeRange] = useState('7days');
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data - in real app would come from API
  const metrics: EmergencyMetrics = {
    totalCases: 145,
    criticalCases: 23,
    urgentCases: 67,
    stableCases: 55,
    averageResponseTime: 8.5, // minutes
    averageTriageTime: 6.2,
    averageConsultationTime: 32.4,
    admissionRate: 42,
    mortalityRate: 2.1,
    successRate: 94.5
  };

  // Response time trend data
  const responseTimeTrend = [
    { date: 'Mon', avgTime: 9.2, target: 10 },
    { date: 'Tue', avgTime: 8.5, target: 10 },
    { date: 'Wed', avgTime: 7.8, target: 10 },
    { date: 'Thu', avgTime: 8.9, target: 10 },
    { date: 'Fri', avgTime: 9.5, target: 10 },
    { date: 'Sat', avgTime: 7.2, target: 10 },
    { date: 'Sun', avgTime: 8.1, target: 10 },
  ];

  // Case volume by severity
  const severityDistribution = [
    { name: 'Critical', value: metrics.criticalCases, color: '#EF4444' },
    { name: 'Urgent', value: metrics.urgentCases, color: '#F59E0B' },
    { name: 'Stable', value: metrics.stableCases, color: '#22C55E' },
  ];

  // Hourly emergency volume
  const hourlyVolume = [
    { hour: '00:00', cases: 3 },
    { hour: '02:00', cases: 2 },
    { hour: '04:00', cases: 1 },
    { hour: '06:00', cases: 5 },
    { hour: '08:00', cases: 12 },
    { hour: '10:00', cases: 15 },
    { hour: '12:00', cases: 18 },
    { hour: '14:00', cases: 16 },
    { hour: '16:00', cases: 14 },
    { hour: '18:00', cases: 19 },
    { hour: '20:00', cases: 22 },
    { hour: '22:00', cases: 18 },
  ];

  // Recent emergency cases
  const recentCases = [
    {
      id: 'TEMP-2025-00045',
      name: 'Unknown Male',
      arrivalTime: '14:23',
      triageTime: '14:28',
      consultationStart: '14:35',
      disposition: 'Admitted',
      severity: 'Critical',
      responseTime: 12,
      totalTime: 87
    },
    {
      id: 'TEMP-2025-00044',
      name: 'Amina Hassan',
      arrivalTime: '13:45',
      triageTime: '13:50',
      consultationStart: '13:57',
      disposition: 'Discharged',
      severity: 'Urgent',
      responseTime: 12,
      totalTime: 45
    },
    {
      id: 'TEMP-2025-00043',
      name: 'Chidi Okoro',
      arrivalTime: '12:15',
      triageTime: '12:20',
      consultationStart: '12:28',
      disposition: 'Referred',
      severity: 'Urgent',
      responseTime: 13,
      totalTime: 62
    },
    {
      id: 'TEMP-2025-00042',
      name: 'Unknown Female',
      arrivalTime: '11:30',
      triageTime: '11:33',
      consultationStart: '11:38',
      disposition: 'Admitted',
      severity: 'Critical',
      responseTime: 8,
      totalTime: 95
    },
  ];

  const handleExportReport = () => {
    toast.success("Report exported successfully", {
      description: `Emergency_Metrics_${format(new Date(), 'yyyy-MM-dd')}.pdf`,
      duration: 3000
    });
  };

  const getResponseTimeColor = (time: number) => {
    if (time <= 10) return 'text-green-600 dark:text-green-400';
    if (time <= 15) return 'text-amber-600 dark:text-amber-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return <Badge className="bg-red-500 text-white">🟥 Critical</Badge>;
      case 'Urgent':
        return <Badge className="bg-amber-500 text-white">🟨 Urgent</Badge>;
      case 'Stable':
        return <Badge className="bg-green-500 text-white">🟩 Stable</Badge>;
      default:
        return <Badge variant="outline">{severity}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="mb-2">Emergency Metrics & Analytics</h1>
          <p className="text-muted-foreground">
            Track response times, case volumes, and emergency department performance
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="7days">Last 7 Days</SelectItem>
              <SelectItem value="30days">Last 30 Days</SelectItem>
              <SelectItem value="90days">Last 90 Days</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={handleExportReport} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="card-blue">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Users className="h-4 w-4" />
              Total Emergency Cases
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-medium">{metrics.totalCases}</p>
            <div className="flex items-center gap-1 mt-1 text-xs">
              <TrendingUp className="h-3 w-3" />
              <span>12% vs last week</span>
            </div>
          </CardContent>
        </Card>

        <Card className="card-red">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Critical Cases
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-medium">{metrics.criticalCases}</p>
            <p className="text-xs mt-1">
              {((metrics.criticalCases / metrics.totalCases) * 100).toFixed(1)}% of total
            </p>
          </CardContent>
        </Card>

        <Card className="card-green">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Timer className="h-4 w-4" />
              Avg Response Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-medium">{metrics.averageResponseTime}</p>
            <p className="text-xs mt-1">minutes (Target: <10 min)</p>
          </CardContent>
        </Card>

        <Card className="card-purple">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Target className="h-4 w-4" />
              Success Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-medium">{metrics.successRate}%</p>
            <div className="flex items-center gap-1 mt-1 text-xs">
              <TrendingUp className="h-3 w-3" />
              <span>Excellent performance</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Different Views */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="overview">
            <BarChart3 className="h-4 w-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="response-times">
            <Clock className="h-4 w-4 mr-2" />
            Response Times
          </TabsTrigger>
          <TabsTrigger value="case-analysis">
            <Activity className="h-4 w-4 mr-2" />
            Case Analysis
          </TabsTrigger>
          <TabsTrigger value="recent-cases">
            <Users className="h-4 w-4 mr-2" />
            Recent Cases
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Severity Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Case Distribution by Severity</CardTitle>
                <CardDescription>Breakdown of emergency cases by triage level</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={severityDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {severityDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Hourly Volume */}
            <Card>
              <CardHeader>
                <CardTitle>Emergency Volume by Hour</CardTitle>
                <CardDescription>24-hour distribution of emergency arrivals</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={hourlyVolume}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="cases" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Additional Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Average Triage Time</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-medium">{metrics.averageTriageTime} min</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Time from arrival to triage completion
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Average Consultation Time</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-medium">{metrics.averageConsultationTime} min</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Time spent in doctor consultation
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Admission Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-medium">{metrics.admissionRate}%</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Cases requiring hospital admission
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Response Times Tab */}
        <TabsContent value="response-times" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Response Time Trend</CardTitle>
              <CardDescription>
                Average time from patient arrival to doctor consultation (Target: <10 minutes)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={responseTimeTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="avgTime" 
                    stroke="#3B82F6" 
                    strokeWidth={2}
                    name="Average Response Time"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="target" 
                    stroke="#EF4444" 
                    strokeDasharray="5 5"
                    name="Target (10 min)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-green-50 dark:bg-green-950/20">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  Within Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-medium text-green-700 dark:text-green-300">78%</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Cases with response time <10 min
                </p>
              </CardContent>
            </Card>

            <Card className="bg-amber-50 dark:bg-amber-950/20">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Clock className="h-5 w-5 text-amber-600" />
                  Delayed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-medium text-amber-700 dark:text-amber-300">18%</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Response time 10-15 minutes
                </p>
              </CardContent>
            </Card>

            <Card className="bg-red-50 dark:bg-red-950/20">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  Critical Delay
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-medium text-red-700 dark:text-red-300">4%</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Response time >15 minutes
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Case Analysis Tab */}
        <TabsContent value="case-analysis" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Disposition Breakdown</CardTitle>
                <CardDescription>Patient outcomes after emergency care</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <span className="font-medium">Admitted to Ward</span>
                    <Badge variant="outline">{metrics.admissionRate}%</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <span className="font-medium">Discharged Home</span>
                    <Badge variant="outline">45%</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg">
                    <span className="font-medium">Referred/Transferred</span>
                    <Badge variant="outline">11%</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                    <span className="font-medium">Deceased</span>
                    <Badge variant="outline">{metrics.mortalityRate}%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Incident Types</CardTitle>
                <CardDescription>Most common emergency presentations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { type: 'Accident', count: 34, percentage: 23 },
                    { type: 'Cardiac Event', count: 28, percentage: 19 },
                    { type: 'Respiratory Distress', count: 21, percentage: 14 },
                    { type: 'Collapse', count: 18, percentage: 12 },
                    { type: 'Trauma', count: 15, percentage: 10 },
                  ].map((incident) => (
                    <div key={incident.type} className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium">{incident.type}</p>
                        <div className="w-full bg-muted h-2 rounded-full mt-1">
                          <div 
                            className="bg-primary h-2 rounded-full"
                            style={{ width: `${incident.percentage}%` }}
                          />
                        </div>
                      </div>
                      <div className="ml-4 text-right">
                        <p className="text-sm font-medium">{incident.count}</p>
                        <p className="text-xs text-muted-foreground">{incident.percentage}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Recent Cases Tab */}
        <TabsContent value="recent-cases" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Emergency Cases</CardTitle>
              <CardDescription>Detailed timeline and metrics for recent emergencies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Temp ID</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Arrival</TableHead>
                      <TableHead>Response Time</TableHead>
                      <TableHead>Total Time</TableHead>
                      <TableHead>Disposition</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentCases.map((caseItem) => (
                      <TableRow key={caseItem.id}>
                        <TableCell className="font-mono text-sm">{caseItem.id}</TableCell>
                        <TableCell>{caseItem.name}</TableCell>
                        <TableCell>{getSeverityBadge(caseItem.severity)}</TableCell>
                        <TableCell>{caseItem.arrivalTime}</TableCell>
                        <TableCell className={getResponseTimeColor(caseItem.responseTime)}>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {caseItem.responseTime} min
                          </div>
                        </TableCell>
                        <TableCell>{caseItem.totalTime} min</TableCell>
                        <TableCell>
                          <Badge variant="outline">{caseItem.disposition}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
