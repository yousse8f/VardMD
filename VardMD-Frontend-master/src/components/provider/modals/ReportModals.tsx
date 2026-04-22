import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Switch } from "../../ui/switch";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Checkbox } from "../../ui/checkbox";
import { Progress } from "../../ui/progress";
import { toast } from "sonner@2.0.3";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import { 
  FileText, 
  Calendar, 
  Users,
  Download,
  BarChart3,
  TrendingUp,
  Clock,
  DollarSign,
  Star,
  Activity,
  Filter,
  CheckCircle,
  Info,
  Mail,
  Printer,
  Save,
  RefreshCw,
  Eye,
  Share2
} from "lucide-react";

interface GenerateReportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onReportGenerated: (report: any) => void;
}

interface ViewAnalyticsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface ExportDataModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onExportComplete: (exportInfo: any) => void;
}

// Mock analytics data
const performanceData = [
  { month: 'Jan', consultations: 120, revenue: 600000, rating: 4.6 },
  { month: 'Feb', consultations: 135, revenue: 675000, rating: 4.7 },
  { month: 'Mar', consultations: 125, revenue: 625000, rating: 4.5 },
  { month: 'Apr', consultations: 148, revenue: 740000, rating: 4.8 },
  { month: 'May', consultations: 162, revenue: 810000, rating: 4.7 },
  { month: 'Jun', consultations: 155, revenue: 775000, rating: 4.9 }
];

const providerMetrics = [
  { name: 'Dr. Adebayo Okafor', consultations: 89, revenue: 445000, rating: 4.8, noShows: 3 },
  { name: 'Dr. Kemi Bakare', consultations: 76, revenue: 380000, rating: 4.9, noShows: 2 },
  { name: 'Nurse Funmi Adeyemi', consultations: 45, revenue: 225000, rating: 4.7, noShows: 1 }
];

const consultationTypes = [
  { name: 'General', value: 45, color: '#1F4880' },
  { name: 'Specialist', value: 30, color: '#8FAF04' },
  { name: 'Follow-up', value: 25, color: '#dc2626' }
];

export function GenerateReportModal({ open, onOpenChange, onReportGenerated }: GenerateReportModalProps) {
  const [reportConfig, setReportConfig] = useState({
    reportType: 'performance',
    title: '',
    dateRange: 'last-30-days',
    customStartDate: '',
    customEndDate: '',
    providers: [],
    includeMetrics: {
      consultations: true,
      revenue: true,
      ratings: true,
      noShows: true,
      responseTime: false,
      patientSatisfaction: true
    },
    groupBy: 'provider',
    format: 'pdf',
    includeCharts: true,
    includeRawData: false,
    scheduleDelivery: false,
    deliveryFrequency: 'weekly',
    emailRecipients: '',
    notes: ''
  });

  const handleGenerateReport = () => {
    if (!reportConfig.title) {
      toast.error("Please enter a report title");
      return;
    }

    const report = {
      id: Math.random().toString(36).substr(2, 9),
      ...reportConfig,
      generatedDate: new Date().toISOString(),
      status: 'generated'
    };

    onReportGenerated(report);
    toast.success(`Report "${reportConfig.title}" has been generated successfully`);
    onOpenChange(false);
  };

  const handleMetricToggle = (metric: string, checked: boolean) => {
    setReportConfig({
      ...reportConfig,
      includeMetrics: {
        ...reportConfig.includeMetrics,
        [metric]: checked
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Generate Provider Report
          </DialogTitle>
          <DialogDescription>
            Create a customized report for provider performance and analytics
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="metrics">Metrics</TabsTrigger>
            <TabsTrigger value="format">Format</TabsTrigger>
            <TabsTrigger value="delivery">Delivery</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Report Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g., Monthly Provider Performance Report"
                  value={reportConfig.title}
                  onChange={(e) => setReportConfig({ ...reportConfig, title: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="reportType">Report Type</Label>
                <Select 
                  value={reportConfig.reportType} 
                  onValueChange={(value) => setReportConfig({ ...reportConfig, reportType: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="performance">Provider Performance</SelectItem>
                    <SelectItem value="financial">Financial Summary</SelectItem>
                    <SelectItem value="scheduling">Scheduling Analytics</SelectItem>
                    <SelectItem value="patient-satisfaction">Patient Satisfaction</SelectItem>
                    <SelectItem value="operational">Operational Metrics</SelectItem>
                    <SelectItem value="custom">Custom Report</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateRange">Date Range</Label>
                <Select 
                  value={reportConfig.dateRange} 
                  onValueChange={(value) => setReportConfig({ ...reportConfig, dateRange: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="last-7-days">Last 7 days</SelectItem>
                    <SelectItem value="last-30-days">Last 30 days</SelectItem>
                    <SelectItem value="last-90-days">Last 90 days</SelectItem>
                    <SelectItem value="this-month">This month</SelectItem>
                    <SelectItem value="last-month">Last month</SelectItem>
                    <SelectItem value="this-quarter">This quarter</SelectItem>
                    <SelectItem value="custom">Custom range</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="groupBy">Group Results By</Label>
                <Select 
                  value={reportConfig.groupBy} 
                  onValueChange={(value) => setReportConfig({ ...reportConfig, groupBy: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="provider">Individual Providers</SelectItem>
                    <SelectItem value="specialty">Medical Specialty</SelectItem>
                    <SelectItem value="consultation-type">Consultation Type</SelectItem>
                    <SelectItem value="time-period">Time Period</SelectItem>
                    <SelectItem value="location">Location/Clinic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {reportConfig.dateRange === 'custom' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="customStartDate">Start Date</Label>
                  <Input
                    id="customStartDate"
                    type="date"
                    value={reportConfig.customStartDate}
                    onChange={(e) => setReportConfig({ ...reportConfig, customStartDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customEndDate">End Date</Label>
                  <Input
                    id="customEndDate"
                    type="date"
                    value={reportConfig.customEndDate}
                    onChange={(e) => setReportConfig({ ...reportConfig, customEndDate: e.target.value })}
                  />
                </div>
              </div>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Provider Selection</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[
                    'Dr. Adebayo Okafor - Cardiologist',
                    'Dr. Kemi Bakare - Pediatrician', 
                    'Nurse Funmi Adeyemi - General Nursing'
                  ].map((provider) => (
                    <div key={provider} className="flex items-center space-x-2">
                      <Checkbox 
                        id={provider}
                        checked={reportConfig.providers.includes(provider)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setReportConfig({
                              ...reportConfig,
                              providers: [...reportConfig.providers, provider]
                            });
                          } else {
                            setReportConfig({
                              ...reportConfig,
                              providers: reportConfig.providers.filter(p => p !== provider)
                            });
                          }
                        }}
                      />
                      <Label htmlFor={provider} className="text-sm">{provider}</Label>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Leave all unchecked to include all providers
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="metrics" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Performance Metrics</CardTitle>
                <p className="text-sm text-muted-foreground">Select which metrics to include in your report</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { key: 'consultations', label: 'Total Consultations', icon: Users },
                    { key: 'revenue', label: 'Revenue Generated', icon: DollarSign },
                    { key: 'ratings', label: 'Patient Ratings', icon: Star },
                    { key: 'noShows', label: 'No-Show Rates', icon: Clock },
                    { key: 'responseTime', label: 'Response Time', icon: Activity },
                    { key: 'patientSatisfaction', label: 'Patient Satisfaction', icon: TrendingUp }
                  ].map((metric) => (
                    <div key={metric.key} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <metric.icon className="h-4 w-4 text-muted-foreground" />
                        <Label>{metric.label}</Label>
                      </div>
                      <Switch
                        checked={reportConfig.includeMetrics[metric.key as keyof typeof reportConfig.includeMetrics]}
                        onCheckedChange={(checked) => handleMetricToggle(metric.key, checked)}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-2">
                  <Info className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div className="text-sm text-blue-700 dark:text-blue-300">
                    <p className="font-medium">Metric Calculations</p>
                    <p>All metrics are calculated based on your selected date range and provider filters.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="format" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Report Format</Label>
                <Select 
                  value={reportConfig.format} 
                  onValueChange={(value) => setReportConfig({ ...reportConfig, format: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF Document</SelectItem>
                    <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                    <SelectItem value="csv">CSV Data File</SelectItem>
                    <SelectItem value="powerpoint">PowerPoint Presentation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Include Charts and Visualizations</Label>
                  <p className="text-sm text-muted-foreground">Add graphs and charts to make data more visual</p>
                </div>
                <Switch
                  checked={reportConfig.includeCharts}
                  onCheckedChange={(checked) => setReportConfig({ ...reportConfig, includeCharts: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Include Raw Data Tables</Label>
                  <p className="text-sm text-muted-foreground">Add detailed data tables for analysis</p>
                </div>
                <Switch
                  checked={reportConfig.includeRawData}
                  onCheckedChange={(checked) => setReportConfig({ ...reportConfig, includeRawData: checked })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Report Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Add any specific notes or context for this report..."
                value={reportConfig.notes}
                onChange={(e) => setReportConfig({ ...reportConfig, notes: e.target.value })}
                rows={3}
              />
            </div>
          </TabsContent>

          <TabsContent value="delivery" className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Schedule Automatic Delivery</Label>
                <p className="text-sm text-muted-foreground">Automatically generate and send this report periodically</p>
              </div>
              <Switch
                checked={reportConfig.scheduleDelivery}
                onCheckedChange={(checked) => setReportConfig({ ...reportConfig, scheduleDelivery: checked })}
              />
            </div>

            {reportConfig.scheduleDelivery && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Delivery Frequency</Label>
                  <Select 
                    value={reportConfig.deliveryFrequency} 
                    onValueChange={(value) => setReportConfig({ ...reportConfig, deliveryFrequency: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="bi-weekly">Bi-weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emailRecipients">Email Recipients</Label>
                  <Textarea
                    id="emailRecipients"
                    placeholder="Enter email addresses separated by commas..."
                    value={reportConfig.emailRecipients}
                    onChange={(e) => setReportConfig({ ...reportConfig, emailRecipients: e.target.value })}
                    rows={2}
                  />
                </div>
              </div>
            )}

            <Card className="bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-2">
                  <Mail className="h-4 w-4 text-yellow-600 mt-0.5" />
                  <div className="text-sm text-yellow-700 dark:text-yellow-300">
                    <p className="font-medium">Delivery Options</p>
                    <p>Reports will be generated automatically and sent to specified recipients. You can modify or cancel scheduled reports anytime.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleGenerateReport}>
            <FileText className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ViewAnalyticsModal({ open, onOpenChange }: ViewAnalyticsModalProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [timeRange, setTimeRange] = useState("6-months");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[1000px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Provider Analytics Dashboard
          </DialogTitle>
          <DialogDescription>
            Comprehensive analytics and insights for provider performance
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-between mb-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="financial">Financial</TabsTrigger>
              <TabsTrigger value="trends">Trends</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-2">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30-days">Last 30 days</SelectItem>
                <SelectItem value="3-months">Last 3 months</SelectItem>
                <SelectItem value="6-months">Last 6 months</SelectItem>
                <SelectItem value="1-year">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Consultations</p>
                      <p className="text-2xl font-bold">945</p>
                    </div>
                    <Users className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div className="flex items-center mt-2 text-xs">
                    <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                    <span className="text-green-500">+12.5%</span>
                    <span className="text-muted-foreground ml-1">vs last period</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Revenue</p>
                      <p className="text-2xl font-bold">₦4.73M</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div className="flex items-center mt-2 text-xs">
                    <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                    <span className="text-green-500">+8.2%</span>
                    <span className="text-muted-foreground ml-1">vs last period</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Avg. Rating</p>
                      <p className="text-2xl font-bold">4.7</p>
                    </div>
                    <Star className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div className="flex items-center mt-2 text-xs">
                    <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                    <span className="text-green-500">+0.3</span>
                    <span className="text-muted-foreground ml-1">vs last period</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">No-Show Rate</p>
                      <p className="text-2xl font-bold">3.2%</p>
                    </div>
                    <Clock className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div className="flex items-center mt-2 text-xs">
                    <TrendingUp className="h-3 w-3 text-red-500 mr-1 rotate-180" />
                    <span className="text-green-500">-0.8%</span>
                    <span className="text-muted-foreground ml-1">vs last period</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Consultation Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="consultations" stroke="#1F4880" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Consultation Types</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={consultationTypes}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                      >
                        {consultationTypes.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex justify-center mt-4 space-x-4">
                    {consultationTypes.map((type, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: type.color }}></div>
                        <span className="text-sm">{type.name}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "performance" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Individual Provider Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {providerMetrics.map((provider, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <Users className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{provider.name}</p>
                          <p className="text-sm text-muted-foreground">{provider.consultations} consultations</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-6 text-right">
                        <div>
                          <p className="text-sm font-medium">₦{provider.revenue.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">Revenue</p>
                        </div>
                        <div>
                          <div className="flex items-center">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                            <span className="text-sm font-medium">{provider.rating}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">Rating</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">{provider.noShows}</p>
                          <p className="text-xs text-muted-foreground">No-shows</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "financial" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Revenue Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#1F4880" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "trends" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Rating Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[4.0, 5.0]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="rating" stroke="#8FAF04" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button>
            <Share2 className="mr-2 h-4 w-4" />
            Share Analytics
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ExportDataModal({ open, onOpenChange, onExportComplete }: ExportDataModalProps) {
  const [exportConfig, setExportConfig] = useState({
    dataType: 'all',
    format: 'excel',
    dateRange: 'last-30-days',
    customStartDate: '',
    customEndDate: '',
    providers: [],
    includePersonalData: false,
    includeFinancialData: true,
    includeMetrics: true,
    compression: 'none',
    passwordProtect: false,
    password: '',
    splitByProvider: false,
    emailDelivery: false,
    emailAddress: ''
  });

  const [exportProgress, setExportProgress] = useState(0);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = () => {
    if (exportConfig.passwordProtect && !exportConfig.password) {
      toast.error("Please enter a password for protection");
      return;
    }

    setIsExporting(true);
    setExportProgress(0);

    // Simulate export process
    const interval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          onExportComplete({
            format: exportConfig.format,
            recordCount: 1247,
            fileSize: '2.3 MB',
            exportDate: new Date().toISOString()
          });
          toast.success("Data export completed successfully!");
          onOpenChange(false);
          return 100;
        }
        return prev + 20;
      });
    }, 500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Export Provider Data
          </DialogTitle>
          <DialogDescription>
            Configure and export provider data for analysis or backup
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Data Type</Label>
              <Select 
                value={exportConfig.dataType} 
                onValueChange={(value) => setExportConfig({ ...exportConfig, dataType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Provider Data</SelectItem>
                  <SelectItem value="consultations">Consultations Only</SelectItem>
                  <SelectItem value="financial">Financial Records</SelectItem>
                  <SelectItem value="ratings">Ratings & Reviews</SelectItem>
                  <SelectItem value="schedules">Schedule Data</SelectItem>
                  <SelectItem value="performance">Performance Metrics</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Export Format</Label>
              <Select 
                value={exportConfig.format} 
                onValueChange={(value) => setExportConfig({ ...exportConfig, format: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                  <SelectItem value="csv">CSV (.csv)</SelectItem>
                  <SelectItem value="json">JSON (.json)</SelectItem>
                  <SelectItem value="pdf">PDF Report (.pdf)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Date Range</Label>
              <Select 
                value={exportConfig.dateRange} 
                onValueChange={(value) => setExportConfig({ ...exportConfig, dateRange: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last-7-days">Last 7 days</SelectItem>
                  <SelectItem value="last-30-days">Last 30 days</SelectItem>
                  <SelectItem value="last-90-days">Last 90 days</SelectItem>
                  <SelectItem value="this-year">This year</SelectItem>
                  <SelectItem value="all-time">All time</SelectItem>
                  <SelectItem value="custom">Custom range</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Compression</Label>
              <Select 
                value={exportConfig.compression} 
                onValueChange={(value) => setExportConfig({ ...exportConfig, compression: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No compression</SelectItem>
                  <SelectItem value="zip">ZIP archive</SelectItem>
                  <SelectItem value="gzip">GZIP compression</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {exportConfig.dateRange === 'custom' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Start Date</Label>
                <Input
                  type="date"
                  value={exportConfig.customStartDate}
                  onChange={(e) => setExportConfig({ ...exportConfig, customStartDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>End Date</Label>
                <Input
                  type="date"
                  value={exportConfig.customEndDate}
                  onChange={(e) => setExportConfig({ ...exportConfig, customEndDate: e.target.value })}
                />
              </div>
            </div>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Data Inclusion Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Include Personal Data</Label>
                  <p className="text-sm text-muted-foreground">Names, contact information, personal details</p>
                </div>
                <Switch
                  checked={exportConfig.includePersonalData}
                  onCheckedChange={(checked) => setExportConfig({ ...exportConfig, includePersonalData: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Include Financial Data</Label>
                  <p className="text-sm text-muted-foreground">Revenue, payments, billing information</p>
                </div>
                <Switch
                  checked={exportConfig.includeFinancialData}
                  onCheckedChange={(checked) => setExportConfig({ ...exportConfig, includeFinancialData: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Include Performance Metrics</Label>
                  <p className="text-sm text-muted-foreground">Ratings, consultation counts, analytics</p>
                </div>
                <Switch
                  checked={exportConfig.includeMetrics}
                  onCheckedChange={(checked) => setExportConfig({ ...exportConfig, includeMetrics: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Split by Provider</Label>
                  <p className="text-sm text-muted-foreground">Create separate files for each provider</p>
                </div>
                <Switch
                  checked={exportConfig.splitByProvider}
                  onCheckedChange={(checked) => setExportConfig({ ...exportConfig, splitByProvider: checked })}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Security Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Password Protection</Label>
                  <p className="text-sm text-muted-foreground">Protect exported file with password</p>
                </div>
                <Switch
                  checked={exportConfig.passwordProtect}
                  onCheckedChange={(checked) => setExportConfig({ ...exportConfig, passwordProtect: checked })}
                />
              </div>

              {exportConfig.passwordProtect && (
                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input
                    type="password"
                    placeholder="Enter export password"
                    value={exportConfig.password}
                    onChange={(e) => setExportConfig({ ...exportConfig, password: e.target.value })}
                  />
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Email Delivery</Label>
                  <p className="text-sm text-muted-foreground">Send export file via email</p>
                </div>
                <Switch
                  checked={exportConfig.emailDelivery}
                  onCheckedChange={(checked) => setExportConfig({ ...exportConfig, emailDelivery: checked })}
                />
              </div>

              {exportConfig.emailDelivery && (
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input
                    type="email"
                    placeholder="Enter email address"
                    value={exportConfig.emailAddress}
                    onChange={(e) => setExportConfig({ ...exportConfig, emailAddress: e.target.value })}
                  />
                </div>
              )}
            </CardContent>
          </Card>

          {isExporting && (
            <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Exporting data...</span>
                  <span className="text-sm">{exportProgress}%</span>
                </div>
                <Progress value={exportProgress} className="w-full" />
              </CardContent>
            </Card>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isExporting}>
            Cancel
          </Button>
          <Button onClick={handleExport} disabled={isExporting}>
            {isExporting ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Download className="mr-2 h-4 w-4" />
                Start Export
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}