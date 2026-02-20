import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Download, 
  Calendar as CalendarIcon, 
  Pill, 
  DollarSign, 
  Users, 
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
  Package,
  Activity,
  Eye,
  Filter,
  RefreshCw
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function PharmacyReports() {
  const [dateRange, setDateRange] = useState({ from: new Date(), to: new Date() });
  const [selectedReport, setSelectedReport] = useState("overview");
  const [filterPeriod, setFilterPeriod] = useState("30d");

  // Mock data - in real app would come from API
  const overviewMetrics = [
    {
      title: "Total Prescriptions",
      value: "1,247",
      change: "+12%",
      trend: "up",
      icon: Pill,
      description: "This month"
    },
    {
      title: "Revenue Generated",
      value: "₦2,450,000",
      change: "+8%",
      trend: "up", 
      icon: DollarSign,
      description: "This month"
    },
    {
      title: "Active Patients",
      value: "456",
      change: "+5%",
      trend: "up",
      icon: Users,
      description: "This month"
    },
    {
      title: "Avg Processing Time",
      value: "12 mins",
      change: "-3 mins",
      trend: "up",
      icon: Clock,
      description: "vs last month"
    }
  ];

  const prescriptionData = [
    {
      id: "RX-2025-001",
      patient: "Chioma Okoro",
      drug: "Paracetamol 500mg",
      prescriber: "Dr. Adebayo",
      date: "2025-01-15",
      status: "Dispensed",
      amount: "₦2,500"
    },
    {
      id: "RX-2025-002", 
      patient: "Ahmed Bello",
      drug: "Amoxicillin 250mg",
      prescriber: "Dr. Fatima",
      date: "2025-01-15",
      status: "Validated",
      amount: "₦4,800"
    },
    {
      id: "RX-2025-003",
      patient: "Kemi Adeyemi", 
      drug: "Lisinopril 10mg",
      prescriber: "Dr. Emeka",
      date: "2025-01-14",
      status: "Pending",
      amount: "₦3,200"
    }
  ];

  const inventoryData = [
    {
      drug: "Paracetamol 500mg",
      batch: "PCT2025A",
      stock: 150,
      reorderLevel: 100,
      dispensed: 45,
      revenue: "₦112,500",
      status: "In Stock"
    },
    {
      drug: "Amoxicillin 250mg", 
      batch: "AMX2025B",
      stock: 25,
      reorderLevel: 50,
      dispensed: 78,
      revenue: "₦187,200",
      status: "Low Stock"
    },
    {
      drug: "Lisinopril 10mg",
      batch: "LIS2025C", 
      stock: 0,
      reorderLevel: 30,
      dispensed: 12,
      revenue: "₦38,400",
      status: "Out of Stock"
    }
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      'Dispensed': 'default',
      'Validated': 'secondary', 
      'Pending': 'outline',
      'Rejected': 'destructive',
      'In Stock': 'default',
      'Low Stock': 'secondary',
      'Out of Stock': 'destructive'
    };
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? (
      <TrendingUp className="h-4 w-4 text-green-500" />
    ) : (
      <TrendingDown className="h-4 w-4 text-red-500" />
    );
  };

  const handleExportReport = (reportType: string) => {
    toast.success(`${reportType} report exported successfully`);
  };

  const formatCurrency = (amount: string) => {
    return amount;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold">Pharmacy Reports & Analytics</h1>
          <p className="text-muted-foreground">
            Comprehensive reporting and insights for pharmacy operations
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Reports
          </Button>
        </div>
      </div>

      {/* Date Range and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex items-center space-x-2">
              <Label>Period:</Label>
              <Select value={filterPeriod} onValueChange={setFilterPeriod}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="3m">Last 3 months</SelectItem>
                  <SelectItem value="6m">Last 6 months</SelectItem>
                  <SelectItem value="1y">Last year</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center space-x-2">
              <Label>Report Type:</Label>
              <Select value={selectedReport} onValueChange={setSelectedReport}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="overview">Overview</SelectItem>
                  <SelectItem value="prescriptions">Prescription Details</SelectItem>
                  <SelectItem value="inventory">Inventory Report</SelectItem>
                  <SelectItem value="financial">Financial Report</SelectItem>
                  <SelectItem value="compliance">Compliance Report</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-fit">
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  Custom Date
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="range"
                  selected={dateRange}
                  onSelect={(range) => range && setDateRange(range)}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
          </div>
        </CardContent>
      </Card>

      {/* Overview Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overviewMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <metric.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                {getTrendIcon(metric.trend)}
                <span className={metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                  {metric.change}
                </span>
                <span>{metric.description}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Report Tabs */}
      <Tabs value={selectedReport} onValueChange={setSelectedReport} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Daily Prescription Volume</CardTitle>
                <CardDescription>Number of prescriptions processed daily</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  <BarChart3 className="h-16 w-16 mb-4" />
                  <p>Chart visualization would go here</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue Trends</CardTitle>
                <CardDescription>Monthly revenue breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  <Activity className="h-16 w-16 mb-4" />
                  <p>Revenue chart would go here</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="prescriptions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Prescription Details Report</CardTitle>
              <CardDescription>Detailed breakdown of all prescriptions</CardDescription>
              <div className="flex gap-2">
                <Button size="sm" onClick={() => handleExportReport('Prescription')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
                <Button size="sm" variant="outline" onClick={() => handleExportReport('Prescription PDF')}>
                  <FileText className="h-4 w-4 mr-2" />
                  Export PDF
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Prescription ID</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Drug</TableHead>
                    <TableHead>Prescriber</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {prescriptionData.map((prescription) => (
                    <TableRow key={prescription.id}>
                      <TableCell className="font-medium">{prescription.id}</TableCell>
                      <TableCell>{prescription.patient}</TableCell>
                      <TableCell>{prescription.drug}</TableCell>
                      <TableCell>{prescription.prescriber}</TableCell>
                      <TableCell>{new Date(prescription.date).toLocaleDateString('en-NG')}</TableCell>
                      <TableCell>{getStatusBadge(prescription.status)}</TableCell>
                      <TableCell>{prescription.amount}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Inventory Analysis Report</CardTitle>
              <CardDescription>Stock levels, dispensing patterns, and revenue by drug</CardDescription>
              <div className="flex gap-2">
                <Button size="sm" onClick={() => handleExportReport('Inventory')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Drug Name</TableHead>
                    <TableHead>Batch</TableHead>
                    <TableHead>Current Stock</TableHead>
                    <TableHead>Reorder Level</TableHead>
                    <TableHead>Units Dispensed</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inventoryData.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{item.drug}</TableCell>
                      <TableCell>{item.batch}</TableCell>
                      <TableCell>{item.stock}</TableCell>
                      <TableCell>{item.reorderLevel}</TableCell>
                      <TableCell>{item.dispensed}</TableCell>
                      <TableCell>{item.revenue}</TableCell>
                      <TableCell>{getStatusBadge(item.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Total Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">₦2,450,000</div>
                <p className="text-sm text-muted-foreground">This month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Average Transaction</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₦1,965</div>
                <p className="text-sm text-muted-foreground">Per prescription</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Drug</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-lg font-bold">Amoxicillin</div>
                <p className="text-sm text-muted-foreground">₦187,200 revenue</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Regulatory Compliance</CardTitle>
                <CardDescription>FMOH and PCN compliance metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Prescription Validation Rate</span>
                  <Badge variant="default">98.5%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span>Audit Trail Completeness</span>
                  <Badge variant="default">100%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span>Controlled Substance Tracking</span>
                  <Badge variant="default">100%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span>Patient Privacy Compliance</span>
                  <Badge variant="default">100%</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quality Metrics</CardTitle>
                <CardDescription>Operational quality indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Prescription Error Rate</span>
                  <Badge variant="secondary">0.2%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span>Average Processing Time</span>
                  <Badge variant="default">12 minutes</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span>Patient Satisfaction</span>
                  <Badge variant="default">4.8/5</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span>Stock Accuracy</span>
                  <Badge variant="default">99.1%</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}