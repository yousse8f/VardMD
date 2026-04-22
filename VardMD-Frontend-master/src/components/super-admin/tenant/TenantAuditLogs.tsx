import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  ArrowLeft,
  Search,
  Filter,
  Download,
  Calendar,
  User,
  Activity,
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  FileText
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";

// Mock audit log data
const auditLogs = [
  {
    id: 'AUD-001',
    timestamp: '2025-09-01T14:30:00Z',
    user: 'Dr. Adebayo Ogundimu',
    action: 'User Login',
    resource: 'Authentication System',
    details: 'Successful login from IP: 197.210.84.23',
    severity: 'info',
    category: 'Authentication'
  },
  {
    id: 'AUD-002',
    timestamp: '2025-09-01T14:25:00Z',
    user: 'System Admin',
    action: 'Patient Data Access',
    resource: 'Patient Record #PAT-8901',
    details: 'Viewed patient medical history for consultation',
    severity: 'medium',
    category: 'Data Access'
  },
  {
    id: 'AUD-003',
    timestamp: '2025-09-01T14:20:00Z',
    user: 'Dr. Funmi Adeyemi',
    action: 'Data Export',
    resource: 'Lab Results Module',
    details: 'Exported 45 lab results for monthly report',
    severity: 'high',
    category: 'Data Export'
  },
  {
    id: 'AUD-004',
    timestamp: '2025-09-01T14:15:00Z',
    user: 'Nurse Mary Okafor',
    action: 'Failed Login Attempt',
    resource: 'Authentication System',
    details: 'Failed login attempt from IP: 102.89.45.12',
    severity: 'warning',
    category: 'Security'
  },
  {
    id: 'AUD-005',
    timestamp: '2025-09-01T14:10:00Z',
    user: 'System',
    action: 'Configuration Change',
    resource: 'System Settings',
    details: 'Updated HIPAA compliance settings',
    severity: 'critical',
    category: 'Configuration'
  },
  {
    id: 'AUD-006',
    timestamp: '2025-09-01T14:05:00Z',
    user: 'Dr. Kemi Ogunjimi',
    action: 'Prescription Created',
    resource: 'Prescription Module',
    details: 'Created prescription for patient PAT-5623',
    severity: 'info',
    category: 'Clinical'
  },
  {
    id: 'AUD-007',
    timestamp: '2025-09-01T14:00:00Z',
    user: 'Lab Technician',
    action: 'Report Generated',
    resource: 'Lab Results',
    details: 'Generated pathology report for patient PAT-7834',
    severity: 'info',
    category: 'Lab Results'
  },
  {
    id: 'AUD-008',
    timestamp: '2025-09-01T13:55:00Z',
    user: 'System',
    action: 'Backup Completed',
    resource: 'Database',
    details: 'Daily backup completed successfully - 2.4GB',
    severity: 'info',
    category: 'System'
  }
];

const severityColors = {
  info: 'bg-blue-100 text-blue-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-orange-100 text-orange-800',
  warning: 'bg-amber-100 text-amber-800',
  critical: 'bg-red-100 text-red-800'
};

const severityIcons = {
  info: CheckCircle,
  medium: Eye,
  high: AlertTriangle,
  warning: AlertTriangle,
  critical: Shield
};

interface TenantAuditLogsProps {
  tenantId: string;
  tenantName: string;
  onBack: () => void;
}

export function TenantAuditLogs({ tenantId, tenantName, onBack }: TenantAuditLogsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [dateRange, setDateRange] = useState('7days');

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.resource.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = severityFilter === 'all' || log.severity === severityFilter;
    const matchesCategory = categoryFilter === 'all' || log.category === categoryFilter;
    
    return matchesSearch && matchesSeverity && matchesCategory;
  });

  const getSeverityIcon = (severity: string) => {
    const Icon = severityIcons[severity as keyof typeof severityIcons] || CheckCircle;
    return <Icon className="h-4 w-4" />;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">Audit Logs</h1>
            <p className="text-gray-600">{tenantName} - Security and Activity Monitoring</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Logs
          </Button>
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Schedule Report
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Events</p>
                <p className="text-2xl font-semibold">1,247</p>
              </div>
              <Activity className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Security Events</p>
                <p className="text-2xl font-semibold text-amber-600">23</p>
              </div>
              <Shield className="h-8 w-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Failed Logins</p>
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
                <p className="text-sm text-gray-600">Data Exports</p>
                <p className="text-2xl font-semibold text-purple-600">156</p>
              </div>
              <FileText className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search logs by user, action, or resource..."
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
                  <SelectItem value="info">Info</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>

              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Authentication">Authentication</SelectItem>
                  <SelectItem value="Data Access">Data Access</SelectItem>
                  <SelectItem value="Data Export">Data Export</SelectItem>
                  <SelectItem value="Security">Security</SelectItem>
                  <SelectItem value="Configuration">Configuration</SelectItem>
                  <SelectItem value="Clinical">Clinical</SelectItem>
                  <SelectItem value="System">System</SelectItem>
                </SelectContent>
              </Select>

              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Date Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1day">Last 24h</SelectItem>
                  <SelectItem value="7days">Last 7 days</SelectItem>
                  <SelectItem value="30days">Last 30 days</SelectItem>
                  <SelectItem value="90days">Last 90 days</SelectItem>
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

      {/* Audit Logs Table */}
      <Card>
        <CardHeader>
          <CardTitle>Audit Logs ({filteredLogs.length} events)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Resource</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map((log) => (
                  <TableRow key={log.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-3 w-3 text-gray-400" />
                        <div>
                          <p className="text-sm">{new Date(log.timestamp).toLocaleDateString()}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(log.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <User className="h-3 w-3 text-gray-400" />
                        <span className="text-sm">{log.user}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{log.action}</TableCell>
                    <TableCell className="text-sm text-gray-600">{log.resource}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="text-xs">
                        {log.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        {getSeverityIcon(log.severity)}
                        <Badge className={severityColors[log.severity as keyof typeof severityColors]}>
                          {log.severity.charAt(0).toUpperCase() + log.severity.slice(1)}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm text-gray-600 max-w-xs truncate" title={log.details}>
                        {log.details}
                      </p>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}