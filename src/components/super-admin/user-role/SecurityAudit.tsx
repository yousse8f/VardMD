import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Progress } from "../../ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { toast } from "sonner@2.0.3";
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Eye,
  Download,
  RefreshCw,
  Search,
  Filter,
  Clock,
  User,
  Building,
  Activity,
  Lock,
  Unlock,
  ArrowLeft,
  FileText,
  TrendingUp,
  TrendingDown,
  Globe,
  Smartphone,
  Monitor,
  MapPin
} from "lucide-react";

interface SecurityAuditProps {
  onBack: () => void;
}

// Mock security audit data
const securityMetrics = {
  overall: {
    score: 87,
    status: 'good',
    lastAudit: '2025-09-01',
    criticalIssues: 2,
    warningIssues: 8,
    totalChecks: 45
  },
  categories: [
    { name: 'Authentication', score: 92, status: 'excellent', issues: 1 },
    { name: 'Authorization', score: 88, status: 'good', issues: 2 },
    { name: 'Data Protection', score: 85, status: 'good', issues: 3 },
    { name: 'Access Control', score: 90, status: 'excellent', issues: 1 },
    { name: 'Audit Logging', score: 95, status: 'excellent', issues: 0 },
    { name: 'Session Management', score: 78, status: 'warning', issues: 4 }
  ]
};

const securityFindings = [
  {
    id: 'SEC-001',
    category: 'Authentication',
    severity: 'critical',
    title: 'Weak Password Policies',
    description: '15 super admin accounts have passwords that do not meet complexity requirements',
    affected: '15 accounts',
    tenant: 'Platform',
    discovered: '2025-09-01',
    status: 'open',
    recommendation: 'Enforce stronger password policies and require immediate password updates'
  },
  {
    id: 'SEC-002',
    category: 'Access Control',
    severity: 'high',
    title: 'Excessive Privileges',
    description: '8 users have more permissions than required for their role',
    affected: '8 accounts',
    tenant: 'Multiple Tenants',
    discovered: '2025-08-30',
    status: 'investigating',
    recommendation: 'Review and revoke unnecessary permissions following principle of least privilege'
  },
  {
    id: 'SEC-003',
    category: 'Session Management',
    severity: 'medium',
    title: 'Long Session Timeouts',
    description: 'Some admin sessions remain active for over 8 hours',
    affected: '12 sessions',
    tenant: 'Platform',
    discovered: '2025-08-29',
    status: 'open',
    recommendation: 'Implement shorter session timeouts for administrative accounts'
  },
  {
    id: 'SEC-004',
    category: 'Data Protection',
    severity: 'medium',
    title: 'Unencrypted Sensitive Data',
    description: 'Some tenant configuration data stored without encryption',
    affected: '5 tenants',
    tenant: 'Multiple Tenants',
    discovered: '2025-08-28',
    status: 'resolved',
    recommendation: 'Encrypt all sensitive configuration data at rest'
  },
  {
    id: 'SEC-005',
    category: 'Authorization',
    severity: 'low',
    title: 'Missing Resource-Level Permissions',
    description: 'Some API endpoints lack fine-grained permission checks',
    affected: '12 endpoints',
    tenant: 'Platform',
    discovered: '2025-08-27',
    status: 'open',
    recommendation: 'Implement resource-level authorization for all sensitive endpoints'
  }
];

const suspiciousActivities = [
  {
    id: 'ACT-001',
    timestamp: '2025-09-01 23:45:00',
    user: 'admin@suspicious.com',
    activity: 'Multiple failed login attempts',
    location: 'Lagos, Nigeria',
    ipAddress: '203.154.23.45',
    device: 'Unknown Device',
    riskLevel: 'high',
    status: 'blocked'
  },
  {
    id: 'ACT-002',
    timestamp: '2025-09-01 22:30:00',
    user: 'john.doe@platform.ng',
    activity: 'Access from new location',
    location: 'Abuja, Nigeria',
    ipAddress: '192.168.45.123',
    device: 'Chrome on Windows',
    riskLevel: 'medium',
    status: 'investigating'
  },
  {
    id: 'ACT-003',
    timestamp: '2025-09-01 20:15:00',
    user: 'support@platform.ng',
    activity: 'Bulk data export',
    location: 'Lagos, Nigeria',
    ipAddress: '192.168.1.100',
    device: 'Firefox on Mac',
    riskLevel: 'medium',
    status: 'cleared'
  },
  {
    id: 'ACT-004',
    timestamp: '2025-09-01 18:45:00',
    user: 'Unknown',
    activity: 'API rate limit exceeded',
    location: 'Unknown',
    ipAddress: '10.0.0.25',
    device: 'Automated Script',
    riskLevel: 'low',
    status: 'monitoring'
  }
];

const activeThreats = [
  {
    id: 'THR-001',
    type: 'Brute Force Attack',
    severity: 'high',
    targetedAccounts: 25,
    attempts: 1250,
    origin: 'Multiple IPs',
    status: 'active',
    firstSeen: '2025-09-01 14:30:00',
    lastSeen: '2025-09-01 23:45:00'
  },
  {
    id: 'THR-002',
    type: 'Credential Stuffing',
    severity: 'medium',
    targetedAccounts: 8,
    attempts: 320,
    origin: '203.154.0.0/16',
    status: 'monitoring',
    firstSeen: '2025-08-30 10:15:00',
    lastSeen: '2025-09-01 16:20:00'
  },
  {
    id: 'THR-003',
    type: 'Suspicious API Usage',
    severity: 'low',
    targetedAccounts: 3,
    attempts: 150,
    origin: '192.168.100.50',
    status: 'investigating',
    firstSeen: '2025-08-29 08:45:00',
    lastSeen: '2025-09-01 12:10:00'
  }
];

export function SecurityAudit({ onBack }: SecurityAuditProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const severityColors = {
    critical: 'bg-red-100 text-red-800',
    high: 'bg-orange-100 text-orange-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-blue-100 text-blue-800'
  };

  const statusColors = {
    open: 'bg-red-100 text-red-800',
    investigating: 'bg-yellow-100 text-yellow-800',
    resolved: 'bg-green-100 text-green-800',
    blocked: 'bg-gray-100 text-gray-800',
    cleared: 'bg-green-100 text-green-800',
    monitoring: 'bg-blue-100 text-blue-800',
    active: 'bg-red-100 text-red-800'
  };

  const riskColors = {
    high: 'bg-red-100 text-red-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-green-100 text-green-800'
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreStatus = (score: number) => {
    if (score >= 90) return 'excellent';
    if (score >= 75) return 'good';
    if (score >= 60) return 'warning';
    return 'critical';
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'medium':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'low':
        return <CheckCircle className="h-4 w-4 text-blue-500" />;
      default:
        return <Shield className="h-4 w-4 text-gray-500" />;
    }
  };

  const handleRunAudit = () => {
    toast.success("Security audit initiated. This may take a few minutes...");
  };

  const handleExportReport = () => {
    toast.success("Security audit report exported successfully");
  };

  const filteredFindings = securityFindings.filter(finding => {
    const matchesSearch = finding.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         finding.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = severityFilter === 'all' || finding.severity === severityFilter;
    const matchesStatus = statusFilter === 'all' || finding.status === statusFilter;
    
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to User Management
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">Security Audit</h1>
            <p className="text-gray-600">Platform security monitoring and threat detection</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleExportReport}>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button onClick={handleRunAudit}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Run Security Audit
          </Button>
        </div>
      </div>

      {/* Security Score Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Security Score</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getScoreColor(securityMetrics.overall.score)}`}>
              {securityMetrics.overall.score}%
            </div>
            <div className="text-xs text-muted-foreground">
              Status: {getScoreStatus(securityMetrics.overall.score)}
            </div>
            <Progress value={securityMetrics.overall.score} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Issues</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {securityMetrics.overall.criticalIssues}
            </div>
            <div className="text-xs text-muted-foreground">
              Require immediate attention
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Warning Issues</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {securityMetrics.overall.warningIssues}
            </div>
            <div className="text-xs text-muted-foreground">
              Should be addressed soon
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Last Audit</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Date(securityMetrics.overall.lastAudit).toLocaleDateString()}
            </div>
            <div className="text-xs text-muted-foreground">
              {Math.floor((new Date().getTime() - new Date(securityMetrics.overall.lastAudit).getTime()) / (1000 * 60 * 60 * 24))} days ago
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Security Overview</TabsTrigger>
          <TabsTrigger value="findings">Security Findings</TabsTrigger>
          <TabsTrigger value="activities">Suspicious Activities</TabsTrigger>
          <TabsTrigger value="threats">Active Threats</TabsTrigger>
          <TabsTrigger value="compliance">Compliance Status</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Security Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Security Categories Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {securityMetrics.categories.map((category, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`w-3 h-3 rounded-full ${
                        category.status === 'excellent' ? 'bg-green-500' :
                        category.status === 'good' ? 'bg-blue-500' :
                        category.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                      }`} />
                      <div>
                        <p className="font-medium">{category.name}</p>
                        <p className="text-sm text-gray-600">{category.issues} issue(s) found</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${getScoreColor(category.score)}`}>
                        {category.score}%
                      </p>
                      <Badge variant="outline" className={
                        category.status === 'excellent' ? 'text-green-600' :
                        category.status === 'good' ? 'text-blue-600' :
                        category.status === 'warning' ? 'text-yellow-600' : 'text-red-600'
                      }>
                        {category.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Security Events */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Security Events</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <XCircle className="h-5 w-5 text-red-500" />
                      <div>
                        <p className="font-medium text-red-900">Critical vulnerability detected</p>
                        <p className="text-sm text-red-700">Weak password policies affecting 15 accounts</p>
                      </div>
                    </div>
                    <span className="text-xs text-red-600">2 hours ago</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className="h-5 w-5 text-yellow-500" />
                      <div>
                        <p className="font-medium text-yellow-900">Suspicious login activity</p>
                        <p className="text-sm text-yellow-700">Multiple failed attempts from unknown IP</p>
                      </div>
                    </div>
                    <span className="text-xs text-yellow-600">4 hours ago</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="font-medium text-green-900">Security patch applied</p>
                        <p className="text-sm text-green-700">Session management vulnerability resolved</p>
                      </div>
                    </div>
                    <span className="text-xs text-green-600">1 day ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Failed Login Attempts (24h)</span>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-red-500" />
                      <span className="font-medium text-red-600">+23%</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Security Violations (7d)</span>
                    <div className="flex items-center space-x-2">
                      <TrendingDown className="h-4 w-4 text-green-500" />
                      <span className="font-medium text-green-600">-12%</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">MFA Adoption Rate</span>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span className="font-medium text-green-600">87%</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Password Strength Score</span>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-blue-500" />
                      <span className="font-medium text-blue-600">82%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="findings" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search security findings..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Select value={severityFilter} onValueChange={setSeverityFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Severity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severity</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="investigating">Investigating</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    More Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Security Findings Table */}
          <Card>
            <CardHeader>
              <CardTitle>Security Findings ({filteredFindings.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Affected</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Discovered</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredFindings.map((finding) => (
                      <TableRow key={finding.id} className="hover:bg-gray-50">
                        <TableCell className="font-medium">{finding.id}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getSeverityIcon(finding.severity)}
                            <Badge className={severityColors[finding.severity as keyof typeof severityColors]}>
                              {finding.severity.toUpperCase()}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>{finding.category}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{finding.title}</p>
                            <p className="text-sm text-gray-600 max-w-xs truncate">{finding.description}</p>
                          </div>
                        </TableCell>
                        <TableCell>{finding.affected}</TableCell>
                        <TableCell>
                          <Badge className={statusColors[finding.status as keyof typeof statusColors]}>
                            {finding.status.replace('-', ' ').toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date(finding.discovered).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activities" className="space-y-6">
          {/* Suspicious Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Suspicious Activities (Last 24 Hours)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Time</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Activity</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Device</TableHead>
                      <TableHead>Risk Level</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {suspiciousActivities.map((activity) => (
                      <TableRow key={activity.id} className="hover:bg-gray-50">
                        <TableCell className="font-mono text-sm">
                          {new Date(activity.timestamp).toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <User className="h-4 w-4 text-gray-400" />
                            <span>{activity.user}</span>
                          </div>
                        </TableCell>
                        <TableCell>{activity.activity}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4 text-gray-400" />
                            <div>
                              <p>{activity.location}</p>
                              <p className="text-xs text-gray-500">{activity.ipAddress}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {activity.device.includes('Chrome') ? <Monitor className="h-4 w-4 text-gray-400" /> :
                             activity.device.includes('Mobile') ? <Smartphone className="h-4 w-4 text-gray-400" /> :
                             <Globe className="h-4 w-4 text-gray-400" />}
                            <span className="text-sm">{activity.device}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={riskColors[activity.riskLevel as keyof typeof riskColors]}>
                            {activity.riskLevel.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={statusColors[activity.status as keyof typeof statusColors]}>
                            {activity.status.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-1">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            {activity.status === 'investigating' && (
                              <Button variant="ghost" size="sm">
                                <Lock className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="threats" className="space-y-6">
          {/* Active Threats */}
          <Card>
            <CardHeader>
              <CardTitle>Active Security Threats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeThreats.map((threat) => (
                  <Card key={threat.id} className="border-l-4 border-l-red-500">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <Badge className={severityColors[threat.severity as keyof typeof severityColors]}>
                              {threat.severity.toUpperCase()}
                            </Badge>
                            <Badge className={statusColors[threat.status as keyof typeof statusColors]}>
                              {threat.status.toUpperCase()}
                            </Badge>
                          </div>
                          <h4 className="font-medium text-lg">{threat.type}</h4>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3 text-sm">
                            <div>
                              <span className="text-gray-600">Targeted Accounts:</span>
                              <p className="font-medium">{threat.targetedAccounts}</p>
                            </div>
                            <div>
                              <span className="text-gray-600">Total Attempts:</span>
                              <p className="font-medium">{threat.attempts.toLocaleString()}</p>
                            </div>
                            <div>
                              <span className="text-gray-600">Origin:</span>
                              <p className="font-medium">{threat.origin}</p>
                            </div>
                            <div>
                              <span className="text-gray-600">Duration:</span>
                              <p className="font-medium">
                                {Math.ceil((new Date(threat.lastSeen).getTime() - new Date(threat.firstSeen).getTime()) / (1000 * 60 * 60))} hours
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            Details
                          </Button>
                          <Button variant="destructive" size="sm">
                            <Lock className="h-4 w-4 mr-2" />
                            Block
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          {/* Compliance Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>Security Standards</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span>ISO 27001</span>
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span>SOC 2 Type II</span>
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span>NIST Framework</span>
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span>OWASP Top 10</span>
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Privacy Regulations</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span>NDPR (Nigeria)</span>
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span>GDPR (EU)</span>
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span>HIPAA (US)</span>
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span>PIPEDA (Canada)</span>
                  <XCircle className="h-5 w-5 text-red-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5" />
                  <span>Audit Schedule</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span>Security Audit</span>
                  <span className="text-sm text-green-600">Completed</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Compliance Review</span>
                  <span className="text-sm text-yellow-600">In Progress</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Penetration Test</span>
                  <span className="text-sm text-gray-600">Scheduled</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Risk Assessment</span>
                  <span className="text-sm text-red-600">Overdue</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}