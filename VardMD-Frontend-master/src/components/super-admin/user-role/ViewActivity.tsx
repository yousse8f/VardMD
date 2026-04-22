import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { toast } from "sonner@2.0.3";
import { 
  ArrowLeft,
  Activity,
  User,
  Clock,
  MapPin,
  Monitor,
  Smartphone,
  Globe,
  Search,
  Filter,
  Download,
  RefreshCw,
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Calendar,
  TrendingUp,
  TrendingDown,
  BarChart3
} from "lucide-react";

interface ViewActivityProps {
  onBack: () => void;
  userId?: string;
}

// Mock activity data
const userActivities = [
  {
    id: 'ACT-001',
    timestamp: '2025-09-01 15:30:25',
    action: 'User Login',
    resource: 'Platform Dashboard',
    ipAddress: '192.168.1.100',
    location: 'Lagos, Nigeria',
    device: 'Chrome 117 on Windows 11',
    status: 'success',
    details: 'Successful login with MFA verification'
  },
  {
    id: 'ACT-002',
    timestamp: '2025-09-01 14:45:12',
    action: 'Patient Record Access',
    resource: 'Patient ID: PT-12345',
    ipAddress: '192.168.1.100',
    location: 'Lagos, Nigeria',
    device: 'Chrome 117 on Windows 11',
    status: 'success',
    details: 'Viewed patient medical history'
  },
  {
    id: 'ACT-003',
    timestamp: '2025-09-01 14:30:08',
    action: 'Prescription Created',
    resource: 'Prescription ID: RX-67890',
    ipAddress: '192.168.1.100',
    location: 'Lagos, Nigeria',
    device: 'Chrome 117 on Windows 11',
    status: 'success',
    details: 'Created prescription for Amoxicillin 500mg'
  },
  {
    id: 'ACT-004',
    timestamp: '2025-09-01 13:15:45',
    action: 'Failed Login Attempt',
    resource: 'Login Page',
    ipAddress: '203.154.23.45',
    location: 'Abuja, Nigeria',
    device: 'Unknown Browser',
    status: 'failed',
    details: 'Invalid password entered'
  },
  {
    id: 'ACT-005',
    timestamp: '2025-09-01 12:00:33',
    action: 'Lab Order Created',
    resource: 'Lab Order ID: LAB-11111',
    ipAddress: '192.168.1.100',
    location: 'Lagos, Nigeria',
    device: 'Chrome 117 on Windows 11',
    status: 'success',
    details: 'Ordered Complete Blood Count (CBC)'
  },
  {
    id: 'ACT-006',
    timestamp: '2025-09-01 11:45:22',
    action: 'Data Export',
    resource: 'Patient Reports',
    ipAddress: '192.168.1.100',
    location: 'Lagos, Nigeria',
    device: 'Chrome 117 on Windows 11',
    status: 'warning',
    details: 'Exported 50 patient records to CSV'
  },
  {
    id: 'ACT-007',
    timestamp: '2025-09-01 10:30:15',
    action: 'Password Change',
    resource: 'User Profile',
    ipAddress: '192.168.1.100',
    location: 'Lagos, Nigeria',
    device: 'Chrome 117 on Windows 11',
    status: 'success',
    details: 'User changed their password'
  },
  {
    id: 'ACT-008',
    timestamp: '2025-09-01 09:15:08',
    action: 'User Logout',
    resource: 'Platform Dashboard',
    ipAddress: '192.168.1.100',
    location: 'Lagos, Nigeria',
    device: 'Chrome 117 on Windows 11',
    status: 'success',
    details: 'User logged out normally'
  }
];

const sessionData = [
  {
    id: 'SES-001',
    startTime: '2025-09-01 08:30:00',
    endTime: '2025-09-01 17:45:00',
    duration: '9h 15m',
    ipAddress: '192.168.1.100',
    location: 'Lagos, Nigeria',
    device: 'Chrome 117 on Windows 11',
    actions: 45,
    status: 'ended'
  },
  {
    id: 'SES-002',
    startTime: '2025-08-31 14:20:00',
    endTime: '2025-08-31 18:30:00',
    duration: '4h 10m',
    ipAddress: '192.168.1.100',
    location: 'Lagos, Nigeria',
    device: 'Chrome 117 on Windows 11',
    actions: 28,
    status: 'ended'
  },
  {
    id: 'SES-003',
    startTime: '2025-08-31 09:00:00',
    endTime: '2025-08-31 12:30:00',
    duration: '3h 30m',
    ipAddress: '192.168.1.100',
    location: 'Lagos, Nigeria',
    device: 'Safari 16 on iPhone',
    actions: 12,
    status: 'ended'
  },
  {
    id: 'SES-004',
    startTime: '2025-08-30 16:15:00',
    endTime: '2025-08-30 17:45:00',
    duration: '1h 30m',
    ipAddress: '10.0.0.25',
    location: 'Lagos, Nigeria',
    device: 'Chrome 117 on Android',
    actions: 8,
    status: 'ended'
  }
];

const securityEvents = [
  {
    id: 'SEC-001',
    timestamp: '2025-09-01 13:15:45',
    event: 'Failed Login Attempt',
    severity: 'medium',
    ipAddress: '203.154.23.45',
    location: 'Abuja, Nigeria',
    details: 'Multiple failed password attempts from new location'
  },
  {
    id: 'SEC-002',
    timestamp: '2025-08-30 22:30:00',
    event: 'Unusual Access Time',
    severity: 'low',
    ipAddress: '192.168.1.100',
    location: 'Lagos, Nigeria',
    details: 'Login outside normal business hours'
  },
  {
    id: 'SEC-003',
    timestamp: '2025-08-29 14:45:00',
    event: 'New Device Login',
    severity: 'medium',
    ipAddress: '192.168.1.150',
    location: 'Lagos, Nigeria',
    details: 'First login from unrecognized device'
  },
  {
    id: 'SEC-004',
    timestamp: '2025-08-28 16:20:00',
    event: 'Bulk Data Access',
    severity: 'high',
    ipAddress: '192.168.1.100',
    location: 'Lagos, Nigeria',
    details: 'Accessed more than 100 patient records in 1 hour'
  }
];

// Mock user for display
const selectedUser = {
  id: 'USR-001',
  name: 'Dr. Adebayo Ogundimu',
  email: 'adebayo@luth.edu.ng',
  role: 'Super Admin Owner',
  tenant: 'Platform',
  lastLogin: '2025-09-01 15:30:25'
};

export function ViewActivity({ onBack, userId }: ViewActivityProps) {
  const [activeTab, setActiveTab] = useState('activities');
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRange, setDateRange] = useState('7days');

  const statusColors = {
    success: 'bg-green-100 text-green-800',
    failed: 'bg-red-100 text-red-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800'
  };

  const severityColors = {
    low: 'bg-blue-100 text-blue-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800',
    critical: 'bg-red-200 text-red-900'
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      default:
        return <Activity className="h-4 w-4 text-blue-500" />;
    }
  };

  const getDeviceIcon = (device: string) => {
    if (device.includes('iPhone') || device.includes('Android') || device.includes('Mobile')) {
      return <Smartphone className="h-4 w-4 text-gray-400" />;
    } else if (device.includes('Chrome') || device.includes('Safari') || device.includes('Firefox')) {
      return <Monitor className="h-4 w-4 text-gray-400" />;
    } else {
      return <Globe className="h-4 w-4 text-gray-400" />;
    }
  };

  const filteredActivities = userActivities.filter(activity => {
    const matchesSearch = activity.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         activity.resource.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         activity.details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAction = actionFilter === 'all' || activity.action.toLowerCase().includes(actionFilter.toLowerCase());
    const matchesStatus = statusFilter === 'all' || activity.status === statusFilter;
    
    return matchesSearch && matchesAction && matchesStatus;
  });

  const handleExportActivity = () => {
    toast.success("Activity report exported successfully");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Users
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">User Activity</h1>
            <p className="text-gray-600">View detailed user activity and security events</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleExportActivity}>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
        </div>
      </div>

      {/* User Information */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-medium">
                  {selectedUser.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </span>
              </div>
              <div>
                <h3 className="font-semibold">{selectedUser.name}</h3>
                <p className="text-sm text-gray-600">{selectedUser.email}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge variant="outline">{selectedUser.role}</Badge>
                  <Badge variant="outline">{selectedUser.tenant}</Badge>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Last Activity</p>
              <p className="font-medium">{new Date(selectedUser.lastLogin).toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activity Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Activities</p>
                <p className="text-2xl font-semibold">247</p>
              </div>
              <Activity className="h-8 w-8 text-blue-500" />
            </div>
            <div className="flex items-center space-x-1 mt-2">
              <TrendingUp className="h-3 w-3 text-green-500" />
              <span className="text-xs text-green-600">+12% vs last week</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Login Sessions</p>
                <p className="text-2xl font-semibold">28</p>
              </div>
              <User className="h-8 w-8 text-green-500" />
            </div>
            <div className="flex items-center space-x-1 mt-2">
              <TrendingDown className="h-3 w-3 text-red-500" />
              <span className="text-xs text-red-600">-5% vs last week</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Security Events</p>
                <p className="text-2xl font-semibold">4</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
            </div>
            <div className="flex items-center space-x-1 mt-2">
              <TrendingUp className="h-3 w-3 text-yellow-500" />
              <span className="text-xs text-yellow-600">2 new this week</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Session</p>
                <p className="text-2xl font-semibold">4.5h</p>
              </div>
              <Clock className="h-8 w-8 text-purple-500" />
            </div>
            <div className="flex items-center space-x-1 mt-2">
              <TrendingUp className="h-3 w-3 text-green-500" />
              <span className="text-xs text-green-600">+30min vs last week</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="activities">Recent Activities</TabsTrigger>
          <TabsTrigger value="sessions">Login Sessions</TabsTrigger>
          <TabsTrigger value="security">Security Events</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="activities" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search activities..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Select value={actionFilter} onValueChange={setActionFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Action" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Actions</SelectItem>
                      <SelectItem value="login">Login</SelectItem>
                      <SelectItem value="patient">Patient</SelectItem>
                      <SelectItem value="prescription">Prescription</SelectItem>
                      <SelectItem value="lab">Lab Order</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="success">Success</SelectItem>
                      <SelectItem value="failed">Failed</SelectItem>
                      <SelectItem value="warning">Warning</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={dateRange} onValueChange={setDateRange}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Period" />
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

          {/* Activities Table */}
          <Card>
            <CardHeader>
              <CardTitle>User Activities ({filteredActivities.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Resource</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Device</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredActivities.map((activity) => (
                      <TableRow key={activity.id} className="hover:bg-gray-50">
                        <TableCell className="font-mono text-sm">
                          {new Date(activity.timestamp).toLocaleString()}
                        </TableCell>
                        <TableCell className="font-medium">{activity.action}</TableCell>
                        <TableCell className="max-w-xs truncate">{activity.resource}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4 text-gray-400" />
                            <div>
                              <p className="text-sm">{activity.location}</p>
                              <p className="text-xs text-gray-500">{activity.ipAddress}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getDeviceIcon(activity.device)}
                            <span className="text-sm">{activity.device}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(activity.status)}
                            <Badge className={statusColors[activity.status as keyof typeof statusColors]}>
                              {activity.status}
                            </Badge>
                          </div>
                        </TableCell>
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

        <TabsContent value="sessions" className="space-y-6">
          {/* Sessions Table */}
          <Card>
            <CardHeader>
              <CardTitle>Login Sessions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Session ID</TableHead>
                      <TableHead>Start Time</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Device</TableHead>
                      <TableHead>Actions</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sessionData.map((session) => (
                      <TableRow key={session.id} className="hover:bg-gray-50">
                        <TableCell className="font-medium">{session.id}</TableCell>
                        <TableCell className="font-mono text-sm">
                          {new Date(session.startTime).toLocaleString()}
                        </TableCell>
                        <TableCell>{session.duration}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4 text-gray-400" />
                            <div>
                              <p className="text-sm">{session.location}</p>
                              <p className="text-xs text-gray-500">{session.ipAddress}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getDeviceIcon(session.device)}
                            <span className="text-sm">{session.device}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{session.actions} actions</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={statusColors[session.status === 'ended' ? 'success' : 'info' as keyof typeof statusColors]}>
                            {session.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          {/* Security Events */}
          <Card>
            <CardHeader>
              <CardTitle>Security Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {securityEvents.map((event) => (
                  <div key={event.id} className="flex items-start space-x-4 p-4 border rounded-lg">
                    <div className="flex-shrink-0">
                      <AlertTriangle className={`h-5 w-5 ${
                        event.severity === 'high' ? 'text-red-500' :
                        event.severity === 'medium' ? 'text-yellow-500' : 'text-blue-500'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{event.event}</h4>
                        <Badge className={severityColors[event.severity as keyof typeof severityColors]}>
                          {event.severity.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{event.details}</p>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                        <span>{new Date(event.timestamp).toLocaleString()}</span>
                        <span>{event.location}</span>
                        <span>{event.ipAddress}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Analytics Charts Placeholder */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5" />
                  <span>Activity by Hour</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <p className="text-gray-500">Activity chart would be displayed here</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>Weekly Activity Trend</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <p className="text-gray-500">Trend chart would be displayed here</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Device Usage</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Monitor className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">Desktop</span>
                  </div>
                  <span className="text-sm font-medium">78%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Smartphone className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">Mobile</span>
                  </div>
                  <span className="text-sm font-medium">22%</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Locations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">Lagos, Nigeria</span>
                  </div>
                  <span className="text-sm font-medium">92%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">Abuja, Nigeria</span>
                  </div>
                  <span className="text-sm font-medium">8%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}