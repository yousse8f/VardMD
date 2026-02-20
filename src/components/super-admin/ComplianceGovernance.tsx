import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Switch } from "../ui/switch";
import { Progress } from "../ui/progress";
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  FileText, 
  Clock,
  Search,
  Download,
  Upload,
  Eye,
  Settings,
  Calendar,
  Users,
  Activity,
  Database,
  Lock,
  Globe
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

// Mock compliance data
const tenantCompliance = [
  {
    id: 'TNT-001',
    name: 'Lagos University Teaching Hospital',
    hipaa: { score: 98, status: 'compliant', lastAudit: '2025-08-15', expires: '2026-08-15' },
    gdpr: { score: 95, status: 'compliant', lastAudit: '2025-07-20', expires: '2026-07-20' },
    ndpr: { score: 100, status: 'compliant', lastAudit: '2025-08-10', expires: '2026-08-10' },
    iso27001: { score: 92, status: 'compliant', lastAudit: '2025-06-30', expires: '2026-06-30' },
    incidents: 0,
    riskLevel: 'low'
  },
  {
    id: 'TNT-002',
    name: 'Eko Hospital Plc',
    hipaa: { score: 95, status: 'compliant', lastAudit: '2025-08-01', expires: '2026-08-01' },
    gdpr: { score: 92, status: 'compliant', lastAudit: '2025-07-15', expires: '2026-07-15' },
    ndpr: { score: 98, status: 'compliant', lastAudit: '2025-08-05', expires: '2026-08-05' },
    iso27001: { score: 88, status: 'warning', lastAudit: '2025-05-20', expires: '2025-11-20' },
    incidents: 1,
    riskLevel: 'medium'
  },
  {
    id: 'TNT-003',
    name: 'The Medical Centre',
    hipaa: { score: 88, status: 'warning', lastAudit: '2025-06-15', expires: '2025-12-15' },
    gdpr: { score: 90, status: 'compliant', lastAudit: '2025-07-01', expires: '2026-07-01' },
    ndpr: { score: 95, status: 'compliant', lastAudit: '2025-07-25', expires: '2026-07-25' },
    iso27001: { score: 82, status: 'non-compliant', lastAudit: '2025-04-10', expires: '2025-10-10' },
    incidents: 3,
    riskLevel: 'high'
  }
];

const auditLogs = [
  {
    id: 'AUD-001',
    timestamp: '2025-09-01 14:22:35',
    tenant: 'Lagos University Teaching Hospital',
    user: 'Dr. Adebayo Ogundimu',
    action: 'Patient record accessed',
    status: 'success',
    ipAddress: '192.168.1.10',
    details: 'Viewed patient record #PT-12345'
  },
  {
    id: 'AUD-002',
    timestamp: '2025-09-01 14:18:45',
    tenant: 'Eko Hospital Plc',
    user: 'System Admin',
    action: 'User role updated',
    status: 'success',
    ipAddress: '192.168.1.15',
    details: 'Changed Dr. Smith role from Doctor to Senior Doctor'
  },
  {
    id: 'AUD-003',
    timestamp: '2025-09-01 13:55:20',
    tenant: 'The Medical Centre',
    user: 'Unknown',
    action: 'Failed login attempt',
    status: 'warning',
    ipAddress: '203.154.23.45',
    details: 'Multiple failed login attempts for user admin@tmc.ng'
  },
  {
    id: 'AUD-004',
    timestamp: '2025-09-01 13:45:10',
    tenant: 'Reddington Hospital',
    user: 'Dr. Tunde Lawal',
    action: 'Data export',
    status: 'success',
    ipAddress: '192.168.1.20',
    details: 'Exported patient reports for insurance claim'
  },
  {
    id: 'AUD-005',
    timestamp: '2025-09-01 13:30:15',
    tenant: 'First Cardiology',
    user: 'Nurse Mary',
    action: 'Billing update',
    status: 'error',
    ipAddress: '192.168.1.25',
    details: 'Error updating patient billing information'
  }
];

const incidents = [
  {
    id: 'INC-001',
    title: 'Unauthorized Access Attempt',
    tenant: 'The Medical Centre',
    severity: 'high',
    status: 'investigating',
    reporter: 'System Alert',
    created: '2025-09-01',
    description: 'Multiple failed login attempts detected from suspicious IP addresses'
  },
  {
    id: 'INC-002',
    title: 'Data Backup Failure',
    tenant: 'Eko Hospital Plc',
    severity: 'medium',
    status: 'resolved',
    reporter: 'Dr. Funmi Adeyemi',
    created: '2025-08-28',
    description: 'Automated backup process failed for patient records database'
  },
  {
    id: 'INC-003',
    title: 'HIPAA Violation Report',
    tenant: 'The Medical Centre',
    severity: 'high',
    status: 'open',
    reporter: 'Compliance Officer',
    created: '2025-08-25',
    description: 'Patient information shared without proper authorization'
  }
];

const statusColors = {
  compliant: 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400',
  warning: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400',
  'non-compliant': 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400'
};

const severityColors = {
  low: 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400',
  medium: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400',
  high: 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400',
  critical: 'bg-red-200 dark:bg-red-900/30 text-red-900 dark:text-red-300'
};

export function ComplianceGovernance() {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIncident, setSelectedIncident] = useState<any>(null);

  const getComplianceIcon = (status: string) => {
    switch (status) {
      case 'compliant':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'non-compliant':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Shield className="h-4 w-4 text-gray-500" />;
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'low':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'medium':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'high':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'critical':
        return <AlertTriangle className="h-4 w-4 text-red-700" />;
      default:
        return <Shield className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Compliance & Governance</h1>
          <p className="text-gray-600">Regulatory compliance and audit management</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Audit Report
          </Button>
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Compliance Overview</TabsTrigger>
          <TabsTrigger value="standards">Regulatory Standards</TabsTrigger>
          <TabsTrigger value="audits">Audit Trails</TabsTrigger>
          <TabsTrigger value="incidents">Incident Management</TabsTrigger>
          <TabsTrigger value="policies">Policy Management</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Compliance KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Compliant Tenants</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">245</div>
                <div className="text-xs text-muted-foreground">94.2% of all tenants</div>
                <Progress value={94.2} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">At Risk</CardTitle>
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">12</div>
                <div className="text-xs text-muted-foreground">4.6% need attention</div>
                <Progress value={4.6} className="mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Open Incidents</CardTitle>
                <XCircle className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">8</div>
                <div className="text-xs text-muted-foreground">2 high priority</div>
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>High:</span>
                    <span className="text-red-600">2</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Medium:</span>
                    <span className="text-yellow-600">4</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Low:</span>
                    <span className="text-green-600">2</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Certifications</CardTitle>
                <Shield className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">158</div>
                <div className="text-xs text-muted-foreground">12 expiring soon</div>
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>HIPAA:</span>
                    <span>45</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>GDPR:</span>
                    <span>38</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>NDPR:</span>
                    <span>42</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>ISO 27001:</span>
                    <span>33</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tenant Compliance Matrix */}
          <Card>
            <CardHeader>
              <CardTitle>Tenant Compliance Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tenant</TableHead>
                      <TableHead>HIPAA</TableHead>
                      <TableHead>GDPR</TableHead>
                      <TableHead>NDPR</TableHead>
                      <TableHead>ISO 27001</TableHead>
                      <TableHead>Risk Level</TableHead>
                      <TableHead>Incidents</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tenantCompliance.map((tenant) => (
                      <TableRow key={tenant.id} className="hover:bg-gray-50">
                        <TableCell className="font-medium">{tenant.name}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getComplianceIcon(tenant.hipaa.status)}
                            <Badge className={statusColors[tenant.hipaa.status as keyof typeof statusColors]}>
                              {tenant.hipaa.score}%
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getComplianceIcon(tenant.gdpr.status)}
                            <Badge className={statusColors[tenant.gdpr.status as keyof typeof statusColors]}>
                              {tenant.gdpr.score}%
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getComplianceIcon(tenant.ndpr.status)}
                            <Badge className={statusColors[tenant.ndpr.status as keyof typeof statusColors]}>
                              {tenant.ndpr.score}%
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getComplianceIcon(tenant.iso27001.status)}
                            <Badge className={statusColors[tenant.iso27001.status as keyof typeof statusColors]}>
                              {tenant.iso27001.score}%
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={severityColors[tenant.riskLevel as keyof typeof severityColors]}>
                            {tenant.riskLevel.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          {tenant.incidents === 0 ? (
                            <CheckCircle className="h-4 w-4 text-green-500 mx-auto" />
                          ) : (
                            <Badge variant="destructive">{tenant.incidents}</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            Review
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

        <TabsContent value="standards" className="space-y-6">
          {/* Regulatory Standards Management */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>HIPAA Compliance</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Enforce globally</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span>Auto-audit enabled</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span>Violation alerts</span>
                  <Switch defaultChecked />
                </div>
                <Button variant="outline" className="w-full">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Certificate Template
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Globe className="h-5 w-5" />
                  <span>GDPR Compliance</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>EU tenants only</span>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <span>Data retention rules</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span>Right to deletion</span>
                  <Switch defaultChecked />
                </div>
                <Button variant="outline" className="w-full">
                  <Settings className="h-4 w-4 mr-2" />
                  Configure Settings
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>NDPR (Nigeria)</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Nigerian tenants only</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span>Local data storage</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span>NITDA compliance</span>
                  <Switch defaultChecked />
                </div>
                <Button variant="outline" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Download Guidelines
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lock className="h-5 w-5" />
                  <span>ISO 27001</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Security framework</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span>Annual assessments</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span>Risk management</span>
                  <Switch defaultChecked />
                </div>
                <Button variant="outline" className="w-full">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Audit
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="audits" className="space-y-6">
          {/* Search and Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search audit logs..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Select defaultValue="all">
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Tenant" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Tenants</SelectItem>
                      <SelectItem value="luth">LUTH</SelectItem>
                      <SelectItem value="eko">Eko Hospital</SelectItem>
                      <SelectItem value="tmc">Medical Centre</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select defaultValue="all">
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Action" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Actions</SelectItem>
                      <SelectItem value="access">Data Access</SelectItem>
                      <SelectItem value="export">Data Export</SelectItem>
                      <SelectItem value="login">Login</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Audit Logs Table */}
          <Card>
            <CardHeader>
              <CardTitle>Audit Trail Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>Tenant</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>IP Address</TableHead>
                      <TableHead>Details</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {auditLogs.map((log) => (
                      <TableRow key={log.id} className="hover:bg-gray-50">
                        <TableCell className="font-mono text-sm">{log.timestamp}</TableCell>
                        <TableCell className="font-medium">{log.tenant}</TableCell>
                        <TableCell>{log.user}</TableCell>
                        <TableCell>{log.action}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={log.status === 'success' ? 'default' : 
                                   log.status === 'warning' ? 'secondary' : 'destructive'}
                          >
                            {log.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{log.ipAddress}</TableCell>
                        <TableCell className="max-w-xs truncate">{log.details}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="incidents" className="space-y-6">
          {/* Incident Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Incidents</p>
                    <p className="text-2xl font-semibold">24</p>
                  </div>
                  <FileText className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Open</p>
                    <p className="text-2xl font-semibold text-red-600">8</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-red-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Investigating</p>
                    <p className="text-2xl font-semibold text-yellow-600">3</p>
                  </div>
                  <Activity className="h-8 w-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Resolved</p>
                    <p className="text-2xl font-semibold text-green-600">13</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Incidents Table */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Security Incidents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Incident ID</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Tenant</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {incidents.map((incident) => (
                      <TableRow key={incident.id} className="hover:bg-gray-50">
                        <TableCell className="font-medium">{incident.id}</TableCell>
                        <TableCell>{incident.title}</TableCell>
                        <TableCell>{incident.tenant}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getSeverityIcon(incident.severity)}
                            <Badge className={severityColors[incident.severity as keyof typeof severityColors]}>
                              {incident.severity.toUpperCase()}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={incident.status === 'resolved' ? 'default' : 'secondary'}>
                            {incident.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date(incident.created).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setSelectedIncident(incident)}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View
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

        <TabsContent value="policies" className="space-y-6">
          {/* Global Policy Settings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Password & Security Policies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Minimum Password Length</label>
                  <Select defaultValue="12">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="8">8 characters</SelectItem>
                      <SelectItem value="10">10 characters</SelectItem>
                      <SelectItem value="12">12 characters</SelectItem>
                      <SelectItem value="16">16 characters</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Require special characters</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Password expiry (90 days)</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Multi-factor authentication</span>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Retention Policies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Patient Records Retention</label>
                  <Select defaultValue="7">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5 years</SelectItem>
                      <SelectItem value="7">7 years</SelectItem>
                      <SelectItem value="10">10 years</SelectItem>
                      <SelectItem value="permanent">Permanent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Audit Log Retention</label>
                  <Select defaultValue="2">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 year</SelectItem>
                      <SelectItem value="2">2 years</SelectItem>
                      <SelectItem value="3">3 years</SelectItem>
                      <SelectItem value="5">5 years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Auto-archive old records</span>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Access Control Policies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Session Timeout</label>
                  <Select defaultValue="30">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="120">2 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">IP whitelisting enabled</span>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Geo-restriction enabled</span>
                  <Switch />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Max concurrent sessions</label>
                  <Select defaultValue="3">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 session</SelectItem>
                      <SelectItem value="3">3 sessions</SelectItem>
                      <SelectItem value="5">5 sessions</SelectItem>
                      <SelectItem value="unlimited">Unlimited</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Notification Policies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Security incident alerts</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Compliance violation alerts</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Failed login notifications</span>
                  <Switch defaultChecked />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Alert escalation after</label>
                  <Select defaultValue="24">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 hour</SelectItem>
                      <SelectItem value="4">4 hours</SelectItem>
                      <SelectItem value="24">24 hours</SelectItem>
                      <SelectItem value="72">72 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Incident Details Modal */}
      <Dialog open={!!selectedIncident} onOpenChange={() => setSelectedIncident(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5" />
              <span>Incident Details: {selectedIncident?.id}</span>
            </DialogTitle>
            <DialogDescription>
              View detailed information about this security incident including status, severity, and resolution actions.
            </DialogDescription>
          </DialogHeader>
          
          {selectedIncident && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Title</p>
                  <p className="text-lg">{selectedIncident.title}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Severity</p>
                  <Badge className={severityColors[selectedIncident.severity as keyof typeof severityColors]}>
                    {selectedIncident.severity.toUpperCase()}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Status</p>
                  <Badge variant={selectedIncident.status === 'resolved' ? 'default' : 'secondary'}>
                    {selectedIncident.status}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Reporter</p>
                  <p>{selectedIncident.reporter}</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-600">Description</p>
                <p className="mt-1 p-3 bg-gray-50 rounded-lg">{selectedIncident.description}</p>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t">
                <Button variant="outline">
                  <Users className="h-4 w-4 mr-2" />
                  Assign Investigator
                </Button>
                <Button>
                  <Activity className="h-4 w-4 mr-2" />
                  Update Status
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}