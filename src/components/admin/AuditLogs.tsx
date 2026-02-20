import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Switch } from "../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { 
  Shield, 
  Search, 
  Filter, 
  Download, 
  Calendar,
  User,
  Activity,
  AlertTriangle,
  CheckCircle,
  Eye,
  MapPin,
  Clock,
  FileText,
  Settings,
  Database,
  CreditCard,
  X,
  Flag,
  MoreVertical,
  Trash2,
  Archive,
  Send,
  Bell,
  TrendingUp,
  BarChart3,
  Users,
  Lock,
  Unlock,
  RefreshCw,
  Plus,
  Edit
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function AuditLogs() {
  const [activeTab, setActiveTab] = useState("logs");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterUser, setFilterUser] = useState("all");
  const [filterAction, setFilterAction] = useState("all");
  const [filterDate, setFilterDate] = useState("7");
  const [selectedLog, setSelectedLog] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showNewAlertDialog, setShowNewAlertDialog] = useState(false);
  const [showComplianceReportDialog, setShowComplianceReportDialog] = useState(false);
  const [showAdvancedFiltersDialog, setShowAdvancedFiltersDialog] = useState(false);

  // Mock audit logs data
  const [auditLogs] = useState([
    {
      id: 1,
      userId: "USR-001",
      userName: "Dr. Adebayo Ogundimu",
      userRole: "Doctor",
      action: "Created prescription",
      actionType: "create",
      entity: "prescription",
      entityId: "RX-2025-0456",
      timestamp: "2025-08-29 14:30:15",
      ipAddress: "192.168.1.105",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/91.0",
      details: {
        patientName: "Chioma Okoro",
        medications: ["Paracetamol 500mg", "Amoxicillin 250mg"],
        changes: {}
      },
      flagged: false,
      location: "Lagos, Nigeria"
    },
    {
      id: 2,
      userId: "USR-002", 
      userName: "Finance Admin",
      userRole: "Finance Officer",
      action: "Processed payment",
      actionType: "update",
      entity: "billing",
      entityId: "INV-2025-0234",
      timestamp: "2025-08-29 13:45:30",
      ipAddress: "192.168.1.102",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/91.0",
      details: {
        paymentMethod: "Paystack",
        amount: "₦15,000",
        reference: "PS_123456789"
      },
      flagged: false,
      location: "Lagos, Nigeria"
    },
    {
      id: 3,
      userId: "USR-003",
      userName: "Nurse Nkechi Okafor", 
      userRole: "Nurse",
      action: "Uploaded lab result",
      actionType: "create",
      entity: "lab_result",
      entityId: "LAB-2025-0789",
      timestamp: "2025-08-29 11:20:45",
      ipAddress: "192.168.1.108",
      userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/537.36",
      details: {
        patientName: "Ahmed Bello",
        testType: "Complete Blood Count",
        results: "Normal values"
      },
      flagged: false,
      location: "Lagos, Nigeria"
    },
    {
      id: 4,
      userId: "USR-004",
      userName: "Unknown User",
      userRole: "System",
      action: "Failed login attempt",
      actionType: "security",
      entity: "authentication",
      entityId: null,
      timestamp: "2025-08-29 02:15:22",
      ipAddress: "41.203.45.67",
      userAgent: "Unknown",
      details: {
        loginAttempts: 5,
        reason: "Invalid credentials",
        blockedAccount: "suspicious.email@example.com"
      },
      flagged: true,
      location: "Unknown Location"
    },
    {
      id: 5,
      userId: "USR-001",
      userName: "Admin Tunde Adeyemi",
      userRole: "Admin",
      action: "Modified user permissions",
      actionType: "update",
      entity: "user_permissions",
      entityId: "USR-005",
      timestamp: "2025-08-28 16:30:00",
      ipAddress: "192.168.1.101",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/91.0",
      details: {
        targetUser: "Pharmacist Fatima Hassan",
        permissionsAdded: ["view_inventory", "dispense_medication"],
        permissionsRemoved: []
      },
      flagged: false,
      location: "Lagos, Nigeria"
    },
    {
      id: 6,
      userId: "USR-006",
      userName: "System Backup",
      userRole: "System",
      action: "Database backup completed",
      actionType: "system",
      entity: "database",
      entityId: "BCK-2025-0829",
      timestamp: "2025-08-29 00:00:00",
      ipAddress: "127.0.0.1",
      userAgent: "System Process",
      details: {
        backupSize: "2.4 GB",
        duration: "15 minutes",
        status: "Success"
      },
      flagged: false,
      location: "Server"
    }
  ]);

  // Mock compliance flags
  const [complianceFlags] = useState([
    {
      id: 1,
      logId: 4,
      flagType: "security",
      severity: "high",
      reason: "Multiple failed login attempts from unknown IP",
      status: "unresolved",
      createdAt: "2025-08-29 02:15:22",
      resolvedAt: null,
      resolvedBy: null,
      notes: ""
    },
    {
      id: 2,
      logId: null,
      flagType: "compliance",
      severity: "medium", 
      reason: "HIPAA audit required for patient data access patterns",
      status: "in_progress",
      createdAt: "2025-08-25 09:00:00",
      resolvedAt: null,
      resolvedBy: "Compliance Team",
      notes: "Reviewing access logs for Q3 2025"
    }
  ]);

  const actionTypes = [
    { value: "all", label: "All Actions" },
    { value: "create", label: "Create" },
    { value: "update", label: "Update" },
    { value: "delete", label: "Delete" },
    { value: "view", label: "View" },
    { value: "security", label: "Security" },
    { value: "system", label: "System" }
  ];

  const users = [
    { value: "all", label: "All Users" },
    { value: "USR-001", label: "Dr. Adebayo Ogundimu" },
    { value: "USR-002", label: "Finance Admin" },
    { value: "USR-003", label: "Nurse Nkechi Okafor" },
    { value: "USR-005", label: "Admin Tunde Adeyemi" }
  ];

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.entity.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesUser = filterUser === "all" || log.userId === filterUser;
    const matchesAction = filterAction === "all" || log.actionType === filterAction;
    
    // Simple date filtering (last N days)
    const logDate = new Date(log.timestamp);
    const daysAgo = parseInt(filterDate);
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysAgo);
    const matchesDate = daysAgo === 0 || logDate >= cutoffDate;
    
    return matchesSearch && matchesUser && matchesAction && matchesDate;
  });

  // Enhanced audit statistics
  const auditStats = {
    totalLogs: auditLogs.length,
    flaggedLogs: auditLogs.filter(log => log.flagged).length,
    securityEvents: auditLogs.filter(log => log.actionType === 'security').length,
    systemEvents: auditLogs.filter(log => log.actionType === 'system').length,
    userActions: auditLogs.filter(log => log.actionType !== 'system').length,
    complianceFlags: complianceFlags.filter(f => f.status !== 'resolved').length
  };

  const handleExportLogs = (format: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success(`Exporting audit logs as ${format.toUpperCase()}...`);
    }, 1000);
  };

  const handleResolveFlag = (flagId: number) => {
    toast.success("Compliance flag marked as resolved");
  };

  const getActionIcon = (actionType: string) => {
    switch (actionType) {
      case 'create':
        return <Activity className="h-4 w-4 text-green-500" />;
      case 'update':
        return <Settings className="h-4 w-4 text-blue-500" />;
      case 'delete':
        return <X className="h-4 w-4 text-red-500" />;
      case 'security':
        return <Shield className="h-4 w-4 text-orange-500" />;
      case 'system':
        return <Database className="h-4 w-4 text-purple-500" />;
      default:
        return <Eye className="h-4 w-4 text-gray-500" />;
    }
  };

  const getSeverityBadge = (severity: string) => {
    const variants = {
      high: 'destructive',
      medium: 'secondary', 
      low: 'outline'
    };
    return <Badge variant={variants[severity as keyof typeof variants]}>{severity}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      unresolved: 'destructive',
      in_progress: 'secondary',
      resolved: 'default'
    };
    return (
      <Badge variant={variants[status as keyof typeof variants]}>
        {status.replace('_', ' ')}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1>Audit & Compliance Management</h1>
          <p className="text-muted-foreground">Comprehensive system activity tracking and compliance monitoring</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowAdvancedFiltersDialog(true)}>
            <Filter className="h-4 w-4 mr-2" />
            Advanced Filters
          </Button>
          <Button variant="outline" onClick={() => setShowComplianceReportDialog(true)}>
            <FileText className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Button variant="outline" onClick={() => handleExportLogs('pdf')} disabled={isLoading}>
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button onClick={() => setShowNewAlertDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Alert Rule
          </Button>
        </div>
      </div>

      {/* Audit Statistics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Events</p>
                <p className="text-2xl font-bold">{auditStats.totalLogs.toLocaleString()}</p>
              </div>
              <Activity className="h-8 w-8 text-blue-500" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              Last 24 hours: +{Math.floor(auditStats.totalLogs * 0.1)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Security Events</p>
                <p className="text-2xl font-bold text-orange-600">{auditStats.securityEvents}</p>
              </div>
              <Shield className="h-8 w-8 text-orange-500" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              {auditStats.securityEvents > 0 ? 'Requires attention' : 'All clear'}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Flagged Logs</p>
                <p className="text-2xl font-bold text-red-600">{auditStats.flaggedLogs}</p>
              </div>
              <Flag className="h-8 w-8 text-red-500" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              Need investigation
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">User Actions</p>
                <p className="text-2xl font-bold text-green-600">{auditStats.userActions}</p>
              </div>
              <Users className="h-8 w-8 text-green-500" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              Normal activity
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">System Events</p>
                <p className="text-2xl font-bold">{auditStats.systemEvents}</p>
              </div>
              <Database className="h-8 w-8 text-purple-500" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              Automated processes
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Compliance Issues</p>
                <p className="text-2xl font-bold text-red-600">{auditStats.complianceFlags}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              Open issues
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Alerts */}
      {complianceFlags.filter(f => f.status !== 'resolved').length > 0 && (
        <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <div className="flex items-center">
            <AlertTriangle className="h-5 w-5 text-red-600 mr-3" />
            <div>
              <h3 className="text-sm font-medium text-red-800 dark:text-red-200">Compliance Issues Detected</h3>
              <p className="text-sm text-red-700 dark:text-red-300">
                {complianceFlags.filter(f => f.status !== 'resolved').length} unresolved compliance flags require attention.
              </p>
            </div>
          </div>
        </div>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="logs">Activity Logs</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="alerts">Alert Rules</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="logs" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search logs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={filterUser} onValueChange={setFilterUser}>
                  <SelectTrigger className="w-48">
                    <User className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {users.map(user => (
                      <SelectItem key={user.value} value={user.value}>{user.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={filterAction} onValueChange={setFilterAction}>
                  <SelectTrigger className="w-48">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {actionTypes.map(action => (
                      <SelectItem key={action.value} value={action.value}>{action.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={filterDate} onValueChange={setFilterDate}>
                  <SelectTrigger className="w-48">
                    <Calendar className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Last 24 hours</SelectItem>
                    <SelectItem value="7">Last 7 days</SelectItem>
                    <SelectItem value="30">Last 30 days</SelectItem>
                    <SelectItem value="90">Last 3 months</SelectItem>
                    <SelectItem value="0">All time</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Logs Table */}
          <Card>
            <CardHeader>
              <CardTitle>System Activity</CardTitle>
              <CardDescription>Comprehensive log of all user and system activities</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User & Action</TableHead>
                    <TableHead>Entity</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.map((log) => (
                    <TableRow key={log.id} className={log.flagged ? 'bg-red-50 dark:bg-red-950' : ''}>
                      <TableCell>
                        <div className="flex items-start gap-3">
                          {getActionIcon(log.actionType)}
                          <div>
                            <p className="font-medium">{log.userName}</p>
                            <p className="text-sm text-muted-foreground">{log.action}</p>
                            <p className="text-xs text-muted-foreground">{log.userRole}</p>
                          </div>
                          {log.flagged && (
                            <Flag className="h-4 w-4 text-red-500" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium capitalize">{log.entity.replace('_', ' ')}</p>
                          {log.entityId && (
                            <p className="text-xs text-muted-foreground font-mono">{log.entityId}</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <Clock className="h-3 w-3" />
                          {new Date(log.timestamp).toLocaleString('en-NG')}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <MapPin className="h-3 w-3" />
                          <div>
                            <p>{log.location}</p>
                            <p className="text-xs text-muted-foreground">{log.ipAddress}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {log.flagged ? (
                          <Badge variant="destructive">Flagged</Badge>
                        ) : (
                          <Badge variant="outline">Normal</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setSelectedLog(log)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Flag className="h-4 w-4 mr-2" />
                              {log.flagged ? 'Remove Flag' : 'Flag for Review'}
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Archive className="h-4 w-4 mr-2" />
                              Archive Log
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Send className="h-4 w-4 mr-2" />
                              Send to Investigation
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {filteredLogs.length === 0 && (
                <div className="text-center py-8">
                  <Shield className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-muted-foreground">No audit logs found matching your criteria</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          {/* Compliance Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2 text-green-500" />
                  HIPAA Compliance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">98.5%</div>
                <p className="text-sm text-muted-foreground">Compliance score</p>
                <div className="mt-2 text-xs text-green-600">All requirements met</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Database className="h-5 w-5 mr-2 text-blue-500" />
                  Data Retention
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">7 Years</div>
                <p className="text-sm text-muted-foreground">Current policy</p>
                <div className="mt-2 text-xs text-blue-600">Auto-archival enabled</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lock className="h-5 w-5 mr-2 text-purple-500" />
                  Access Controls
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">Secure</div>
                <p className="text-sm text-muted-foreground">Role-based access</p>
                <div className="mt-2 text-xs text-green-600">MFA enforced</div>
              </CardContent>
            </Card>
          </div>

          {/* Compliance Flags */}
          <Card>
            <CardHeader>
              <CardTitle>Compliance Issues</CardTitle>
              <CardDescription>Issues requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {complianceFlags.map((flag) => (
                  <div key={flag.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className={`h-5 w-5 mt-1 ${
                          flag.severity === 'high' ? 'text-red-500' : 
                          flag.severity === 'medium' ? 'text-yellow-500' : 
                          'text-blue-500'
                        }`} />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-medium">{flag.reason}</h4>
                            {getSeverityBadge(flag.severity)}
                            {getStatusBadge(flag.status)}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Flagged on {new Date(flag.createdAt).toLocaleString('en-NG')}
                          </p>
                          {flag.resolvedBy && (
                            <p className="text-sm text-muted-foreground">
                              Being handled by {flag.resolvedBy}
                            </p>
                          )}
                          {flag.notes && (
                            <p className="text-sm mt-2">{flag.notes}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {flag.status === 'unresolved' && (
                          <Button 
                            size="sm" 
                            onClick={() => handleResolveFlag(flag.id)}
                          >
                            Mark Resolved
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Analytics Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Activity Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">Activity trends chart would go here</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>User Activity Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Medical Staff Actions</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-muted rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{width: '75%'}}></div>
                      </div>
                      <span className="text-sm">75%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Administrative Actions</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-muted rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{width: '15%'}}></div>
                      </div>
                      <span className="text-sm">15%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>System Actions</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-muted rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{width: '10%'}}></div>
                      </div>
                      <span className="text-sm">10%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Top Activities (Last 30 Days)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>Patient record access</span>
                  <span className="font-medium">2,847 events</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Prescription creation</span>
                  <span className="font-medium">1,234 events</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Lab result uploads</span>
                  <span className="font-medium">856 events</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Payment processing</span>
                  <span className="font-medium">543 events</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>User login/logout</span>
                  <span className="font-medium">1,987 events</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-6">
          {/* Alert Rules Management */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Alert Rules</CardTitle>
                  <CardDescription>Automated monitoring and notification rules</CardDescription>
                </div>
                <Button onClick={() => setShowNewAlertDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Rule
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Failed Login Attempts</h4>
                      <p className="text-sm text-muted-foreground">Alert when &gt;3 failed attempts from same IP</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch defaultChecked />
                      <Badge variant="secondary">Active</Badge>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Unusual Access Patterns</h4>
                      <p className="text-sm text-muted-foreground">Detect anomalous user behavior</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch defaultChecked />
                      <Badge variant="secondary">Active</Badge>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Privilege Escalation</h4>
                      <p className="text-sm text-muted-foreground">Monitor role and permission changes</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch defaultChecked />
                      <Badge variant="secondary">Active</Badge>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          {/* Audit Settings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Audit Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Enable Detailed Logging</p>
                    <p className="text-sm text-muted-foreground">Log all user interactions</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Real-time Monitoring</p>
                    <p className="text-sm text-muted-foreground">Monitor events as they happen</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Automatic Flagging</p>
                    <p className="text-sm text-muted-foreground">Auto-flag suspicious activities</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="space-y-2">
                  <Label>Log Retention Period</Label>
                  <Select defaultValue="7years">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1year">1 Year</SelectItem>
                      <SelectItem value="3years">3 Years</SelectItem>
                      <SelectItem value="7years">7 Years (HIPAA Compliant)</SelectItem>
                      <SelectItem value="indefinite">Indefinite</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Email Alerts</p>
                    <p className="text-sm text-muted-foreground">Send email for critical events</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">SMS Notifications</p>
                    <p className="text-sm text-muted-foreground">SMS for urgent security events</p>
                  </div>
                  <Switch />
                </div>
                <div className="space-y-2">
                  <Label>Notification Recipients</Label>
                  <Textarea 
                    placeholder="admin@hospital.ng, security@hospital.ng"
                    defaultValue="admin@luth.edu.ng, security@luth.edu.ng"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Report Frequency</Label>
                  <Select defaultValue="weekly">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Enhanced Log Details Dialog */}
      <Dialog open={!!selectedLog} onOpenChange={() => setSelectedLog(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Audit Log Details</DialogTitle>
            <DialogDescription>
              Comprehensive information about this activity
            </DialogDescription>
          </DialogHeader>
          {selectedLog && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">User</Label>
                  <p>{selectedLog.userName} ({selectedLog.userRole})</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Action</Label>
                  <p>{selectedLog.action}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Entity</Label>
                  <p className="capitalize">{selectedLog.entity.replace('_', ' ')}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Timestamp</Label>
                  <p>{new Date(selectedLog.timestamp).toLocaleString('en-NG')}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">IP Address</Label>
                  <p className="font-mono">{selectedLog.ipAddress}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Location</Label>
                  <p>{selectedLog.location}</p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">User Agent</Label>
                <p className="text-sm text-muted-foreground">{selectedLog.userAgent}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">Details</Label>
                <pre className="text-sm bg-muted p-3 rounded overflow-auto">
                  {JSON.stringify(selectedLog.details, null, 2)}
                </pre>
              </div>
              <div className="flex justify-between pt-4 border-t">
                <div className="flex gap-2">
                  {selectedLog.flagged ? (
                    <Button variant="outline">
                      <Flag className="h-4 w-4 mr-2" />
                      Remove Flag
                    </Button>
                  ) : (
                    <Button variant="destructive">
                      <Flag className="h-4 w-4 mr-2" />
                      Flag for Review
                    </Button>
                  )}
                  <Button variant="outline">
                    <Send className="h-4 w-4 mr-2" />
                    Forward to Investigation
                  </Button>
                </div>
                <Button variant="outline" onClick={() => setSelectedLog(null)}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* New Alert Rule Dialog */}
      <Dialog open={showNewAlertDialog} onOpenChange={setShowNewAlertDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Alert Rule</DialogTitle>
            <DialogDescription>
              Set up automated monitoring and notifications for specific events
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Rule Name</Label>
              <Input placeholder="e.g., Multiple Failed Login Attempts" />
            </div>
            <div className="space-y-2">
              <Label>Event Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select event type..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="login">Login Events</SelectItem>
                  <SelectItem value="access">Data Access</SelectItem>
                  <SelectItem value="modification">Data Modification</SelectItem>
                  <SelectItem value="permission">Permission Changes</SelectItem>
                  <SelectItem value="system">System Events</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Condition</Label>
              <Textarea placeholder="Define the condition that triggers this alert..." />
            </div>
            <div className="space-y-2">
              <Label>Severity Level</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select severity..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="enable-rule" defaultChecked />
              <Label htmlFor="enable-rule">Enable this rule immediately</Label>
            </div>
            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setShowNewAlertDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                toast.success('Alert rule created successfully');
                setShowNewAlertDialog(false);
              }}>
                Create Rule
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Compliance Report Dialog */}
      <Dialog open={showComplianceReportDialog} onOpenChange={setShowComplianceReportDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Generate Compliance Report</DialogTitle>
            <DialogDescription>
              Create comprehensive compliance and audit reports
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Report Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select report type..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hipaa">HIPAA Compliance Report</SelectItem>
                  <SelectItem value="security">Security Audit Report</SelectItem>
                  <SelectItem value="access">Access Control Report</SelectItem>
                  <SelectItem value="activity">Activity Summary Report</SelectItem>
                  <SelectItem value="custom">Custom Report</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date Range</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select range..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">Last 7 days</SelectItem>
                    <SelectItem value="30">Last 30 days</SelectItem>
                    <SelectItem value="90">Last 3 months</SelectItem>
                    <SelectItem value="365">Last year</SelectItem>
                    <SelectItem value="custom">Custom range</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Format</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="excel">Excel</SelectItem>
                    <SelectItem value="csv">CSV</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="include-sensitive" />
              <Label htmlFor="include-sensitive">Include sensitive data (requires additional authorization)</Label>
            </div>
            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setShowComplianceReportDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                toast.success('Report generation started. You will receive an email when ready.');
                setShowComplianceReportDialog(false);
              }}>
                Generate Report
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Advanced Filters Dialog */}
      <Dialog open={showAdvancedFiltersDialog} onOpenChange={setShowAdvancedFiltersDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Advanced Audit Filters</DialogTitle>
            <DialogDescription>
              Apply detailed filters to narrow down audit log results
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>IP Address Range</Label>
                <Input placeholder="e.g., 192.168.1.0/24" />
              </div>
              <div className="space-y-2">
                <Label>Entity Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="All entities..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Entities</SelectItem>
                    <SelectItem value="patient">Patient Records</SelectItem>
                    <SelectItem value="prescription">Prescriptions</SelectItem>
                    <SelectItem value="billing">Billing</SelectItem>
                    <SelectItem value="user">User Management</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Risk Level</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="All risk levels..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="low">Low Risk</SelectItem>
                    <SelectItem value="medium">Medium Risk</SelectItem>
                    <SelectItem value="high">High Risk</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Department</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="All departments..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                    <SelectItem value="pharmacy">Pharmacy</SelectItem>
                    <SelectItem value="lab">Laboratory</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Custom Query</Label>
              <Textarea placeholder="Enter advanced query parameters..." />
            </div>
            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setShowAdvancedFiltersDialog(false)}>
                Cancel
              </Button>
              <Button variant="outline">
                Save as Preset
              </Button>
              <Button onClick={() => {
                toast.success('Advanced filters applied');
                setShowAdvancedFiltersDialog(false);
              }}>
                Apply Filters
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}