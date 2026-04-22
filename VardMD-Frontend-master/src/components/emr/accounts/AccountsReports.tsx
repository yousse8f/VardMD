import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import {
  BarChart3,
  Download,
  FileText,
  TrendingUp,
  DollarSign,
  Calendar,
  Filter,
  Eye,
  Printer,
  Mail
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { ReportViewModal } from "./ReportViewModal";

interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  category: 'revenue' | 'invoices' | 'payments' | 'claims' | 'general';
  icon: any;
  color: string;
}

export function AccountsReports() {
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [viewingReport, setViewingReport] = useState<{id: string; name: string} | null>(null);

  const reportTemplates: ReportTemplate[] = [
    {
      id: 'revenue-summary',
      name: 'Revenue Summary Report',
      description: 'Comprehensive overview of all revenue streams',
      category: 'revenue',
      icon: DollarSign,
      color: 'emerald'
    },
    {
      id: 'daily-collections',
      name: 'Daily Collections Report',
      description: 'Day-by-day breakdown of all payments received',
      category: 'revenue',
      icon: TrendingUp,
      color: 'green'
    },
    {
      id: 'invoice-aging',
      name: 'Invoice Aging Report',
      description: 'Outstanding invoices categorized by age',
      category: 'invoices',
      icon: FileText,
      color: 'blue'
    },
    {
      id: 'payment-methods',
      name: 'Payment Methods Analysis',
      description: 'Breakdown of payments by payment method',
      category: 'payments',
      icon: BarChart3,
      color: 'purple'
    },
    {
      id: 'hmo-claims',
      name: 'HMO Claims Report',
      description: 'Summary of insurance claims by provider',
      category: 'claims',
      icon: FileText,
      color: 'indigo'
    },
    {
      id: 'outstanding-balances',
      name: 'Outstanding Balances Report',
      description: 'All unpaid or partially paid invoices',
      category: 'invoices',
      icon: DollarSign,
      color: 'red'
    },
    {
      id: 'refund-summary',
      name: 'Refund Summary Report',
      description: 'All refunds processed within period',
      category: 'general',
      icon: BarChart3,
      color: 'orange'
    },
    {
      id: 'revenue-by-service',
      name: 'Revenue by Service Type',
      description: 'Revenue breakdown by medical services',
      category: 'revenue',
      icon: TrendingUp,
      color: 'cyan'
    },
    {
      id: 'monthly-comparison',
      name: 'Monthly Comparison Report',
      description: 'Month-over-month revenue analysis',
      category: 'revenue',
      icon: BarChart3,
      color: 'pink'
    }
  ];

  const quickStats = [
    { label: 'Total Revenue (MTD)', value: '₦2,450,000', trend: '+12%', color: 'emerald' },
    { label: 'Outstanding Invoices', value: '₦850,000', trend: '-5%', color: 'amber' },
    { label: 'Collections Today', value: '₦145,000', trend: '+8%', color: 'blue' },
    { label: 'Pending Claims', value: '₦320,000', trend: '+3%', color: 'purple' }
  ];

  const filteredReports = reportTemplates.filter(report => {
    if (selectedCategory === 'all') return true;
    return report.category === selectedCategory;
  });

  const handleGenerateReport = (reportId: string, reportName: string) => {
    setSelectedReport(reportId);
    setViewingReport({ id: reportId, name: reportName });
    setShowReportModal(true);
  };

  const handleDownloadReport = (format: 'pdf' | 'excel' | 'csv') => {
    toast.success(`Downloading report as ${format.toUpperCase()}...`);
  };

  const getColorClass = (color: string) => {
    const colorMap: Record<string, string> = {
      emerald: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
      green: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
      blue: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
      purple: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
      indigo: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300',
      red: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
      orange: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
      cyan: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300',
      pink: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300',
      amber: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-blue-600" />
            Financial Reports
          </h2>
          <p className="text-muted-foreground mt-1">
            Generate comprehensive financial reports and analytics
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => (
          <Card key={index} className={`border-2 border-${stat.color}-200 dark:border-${stat.color}-800`}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">{stat.label}</span>
                <Badge variant="outline" className={getColorClass(stat.color)}>
                  {stat.trend}
                </Badge>
              </div>
              <p className="text-3xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Report Filters
          </CardTitle>
          <CardDescription>
            Select date range and parameters for your reports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="dateFrom">From Date</Label>
              <Input
                id="dateFrom"
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="dateTo">To Date</Label>
              <Input
                id="dateTo"
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger id="category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="revenue">Revenue</SelectItem>
                  <SelectItem value="invoices">Invoices</SelectItem>
                  <SelectItem value="payments">Payments</SelectItem>
                  <SelectItem value="claims">Claims</SelectItem>
                  <SelectItem value="general">General</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                <Filter className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Templates */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Available Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredReports.map((report) => {
            const Icon = report.icon;
            return (
              <Card 
                key={report.id} 
                className={`hover:shadow-lg transition-shadow cursor-pointer border-2 ${
                  selectedReport === report.id ? 'border-blue-500' : 'border-border'
                }`}
                onClick={() => setSelectedReport(report.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${getColorClass(report.color)}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <Badge variant="outline" className={getColorClass(report.color)}>
                      {report.category}
                    </Badge>
                  </div>
                  <CardTitle className="mt-4 text-base">{report.name}</CardTitle>
                  <CardDescription className="text-sm">
                    {report.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleGenerateReport(report.id, report.name);
                      }}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownloadReport('pdf');
                      }}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Export Options */}
      {selectedReport && (
        <Card className="border-2 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              Export Options
            </CardTitle>
            <CardDescription>
              Export the selected report in various formats
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Button 
                variant="outline"
                onClick={() => handleDownloadReport('pdf')}
                className="flex-1"
              >
                <Download className="h-4 w-4 mr-2" />
                Export as PDF
              </Button>
              <Button 
                variant="outline"
                onClick={() => handleDownloadReport('excel')}
                className="flex-1"
              >
                <Download className="h-4 w-4 mr-2" />
                Export as Excel
              </Button>
              <Button 
                variant="outline"
                onClick={() => handleDownloadReport('csv')}
                className="flex-1"
              >
                <Download className="h-4 w-4 mr-2" />
                Export as CSV
              </Button>
              <Button 
                variant="outline"
                onClick={() => toast.success('Opening print preview...')}
                className="flex-1"
              >
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
              <Button 
                variant="outline"
                onClick={() => toast.success('Email report dialog opened')}
                className="flex-1"
              >
                <Mail className="h-4 w-4 mr-2" />
                Email
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Scheduled Reports */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Scheduled Reports
              </CardTitle>
              <CardDescription>
                Automatically generated reports sent to your email
              </CardDescription>
            </div>
            <Button variant="outline">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule New Report
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Card className="p-4 bg-muted/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">Daily Collections Report</p>
                  <p className="text-sm text-muted-foreground">Sent every day at 6:00 PM</p>
                </div>
                <Badge variant="outline" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300">
                  Active
                </Badge>
              </div>
            </Card>
            <Card className="p-4 bg-muted/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">Weekly Revenue Summary</p>
                  <p className="text-sm text-muted-foreground">Sent every Monday at 9:00 AM</p>
                </div>
                <Badge variant="outline" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300">
                  Active
                </Badge>
              </div>
            </Card>
            <Card className="p-4 bg-muted/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">Monthly Financial Report</p>
                  <p className="text-sm text-muted-foreground">Sent on 1st of every month</p>
                </div>
                <Badge variant="outline" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300">
                  Active
                </Badge>
              </div>
            </Card>
          </div>
        </CardContent>
      </Card>

      {/* Report View Modal */}
      <ReportViewModal
        reportId={viewingReport?.id || null}
        reportName={viewingReport?.name || ''}
        open={showReportModal}
        onClose={() => {
          setShowReportModal(false);
          setViewingReport(null);
        }}
      />
    </div>
  );
}
