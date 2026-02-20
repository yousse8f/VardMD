import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Search,
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Users,
  Globe,
  Lock,
  Eye,
  EyeOff,
  Smartphone,
  Mail,
  Phone,
  Activity,
  TrendingUp,
  TrendingDown,
  MapPin,
  Clock,
  Monitor,
  Wifi,
  WifiOff,
  Ban,
  RefreshCw,
  Download,
  MoreVertical,
  Settings,
  UserX,
  Key,
  Fingerprint,
  Calendar,
  Building,
  Flag,
  Zap
} from "lucide-react";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { toast } from "sonner@2.0.3";

export function SecurityDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedTenant, setSelectedTenant] = useState<any>(null);
  const [selectedSession, setSelectedSession] = useState<any>(null);
  const [showMFADialog, setShowMFADialog] = useState(false);
  const [showTenantSecurityDialog, setShowTenantSecurityDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Mock security data with Nigerian context
  const [securityStats] = useState({
    totalActiveSessions: 1247,
    failedLoginsToday: 85,
    mfaAdoption: 72,
    suspiciousActivities: 5,
    tenantCount: 45,
    avgSessionDuration: "3h 25m",
    successfulLogins: 2156,
    blockedAttempts: 23
  });

  const [tenantSecurityData] = useState([
    {
      id: "TNT-001",
      name: "Lagos University Teaching Hospital",
      region: "Lagos",
      activeUsers: 450,
      mfaCoverage: 85,
      avgSessionDuration: "4h 15m",
      failedLogins: 5,
      suspiciousLogins: 1,
      lastSecurityReview: "2025-01-06",
      status: "secure",
      riskLevel: "low"
    },
    {
      id: "TNT-002", 
      name: "Eko Hospital Plc",
      region: "Lagos",
      activeUsers: 280,
      mfaCoverage: 65,
      avgSessionDuration: "2h 45m",
      failedLogins: 12,
      suspiciousLogins: 3,
      lastSecurityReview: "2025-01-05",
      status: "moderate",
      riskLevel: "medium"
    },
    {
      id: "TNT-003",
      name: "The Medical Centre",
      region: "Lagos",
      activeUsers: 180,
      mfaCoverage: 45,
      avgSessionDuration: "1h 30m",
      failedLogins: 18,
      suspiciousLogins: 5,
      lastSecurityReview: "2025-01-03",
      status: "at-risk",
      riskLevel: "high"
    },
    {
      id: "TNT-004",
      name: "University of Abuja Teaching Hospital",
      region: "Abuja",
      activeUsers: 320,
      mfaCoverage: 78,
      avgSessionDuration: "3h 20m",
      failedLogins: 8,
      suspiciousLogins: 2,
      lastSecurityReview: "2025-01-04",
      status: "secure",
      riskLevel: "low"
    },
    {
      id: "TNT-005",
      name: "University College Hospital Ibadan",
      region: "Ibadan",
      activeUsers: 390,
      mfaCoverage: 72,
      avgSessionDuration: "3h 55m",
      failedLogins: 6,
      suspiciousLogins: 1,
      lastSecurityReview: "2025-01-05",
      status: "secure",
      riskLevel: "low"
    }
  ]);

  const [activeSessions] = useState([
    {
      id: "SES-001",
      userId: "USR-001",
      userName: "Dr. Adunni Ogbonna",
      tenantName: "Lagos University Teaching Hospital",
      userRole: "provider",
      ipAddress: "197.210.55.23",
      location: "Lagos, Nigeria",
      device: "Chrome on Windows",
      loginTime: "2025-01-06T14:30:00Z",
      lastActivity: "2025-01-06T16:45:00Z",
      status: "active",
      mfaEnabled: true,
      riskScore: 2
    },
    {
      id: "SES-002", 
      userId: "USR-002",
      userName: "Nurse Grace Nwosu",
      tenantName: "Eko Hospital Plc",
      userRole: "staff",
      ipAddress: "41.73.252.14",
      location: "Abuja, Nigeria",
      device: "Safari on iPhone",
      loginTime: "2025-01-06T09:15:00Z",
      lastActivity: "2025-01-06T16:30:00Z",
      status: "active",
      mfaEnabled: false,
      riskScore: 6
    },
    {
      id: "SES-003",
      userId: "USR-003", 
      userName: "Admin Ibrahim Yusuf",
      tenantName: "The Medical Centre",
      userRole: "admin",
      ipAddress: "105.112.45.78",
      location: "Port Harcourt, Nigeria",
      device: "Firefox on Linux",
      loginTime: "2025-01-06T08:00:00Z",
      lastActivity: "2025-01-06T16:20:00Z",
      status: "suspicious",
      mfaEnabled: true,
      riskScore: 8
    }
  ]);

  const [securityEvents] = useState([
    {
      id: "EVT-001",
      type: "failed_login",
      severity: "medium",
      tenantName: "The Medical Centre",
      userName: "Dr. Kemi Adebayo",
      description: "Multiple failed login attempts from unusual location",
      ipAddress: "197.149.89.123",
      timestamp: "2025-01-06T16:45:00Z",
      status: "investigating"
    },
    {
      id: "EVT-002",
      type: "suspicious_activity",
      severity: "high", 
      tenantName: "Eko Hospital Plc",
      userName: "Admin Tunde Balogun",
      description: "Data export attempt outside business hours",
      ipAddress: "41.73.252.14",
      timestamp: "2025-01-06T03:22:00Z",
      status: "resolved"
    },
    {
      id: "EVT-003",
      type: "mfa_bypass_attempt",
      severity: "critical",
      tenantName: "Lagos University Teaching Hospital", 
      userName: "Dr. Emeka Okafor",
      description: "Attempted MFA bypass with old session token",
      ipAddress: "105.112.78.45",
      timestamp: "2025-01-06T15:30:00Z",
      status: "blocked"
    }
  ]);

  const securityTrends = [
    { date: "2025-01-01", successfulLogins: 1850, failedLogins: 65, suspiciousActivity: 8 },
    { date: "2025-01-02", successfulLogins: 1920, failedLogins: 78, suspiciousActivity: 12 },
    { date: "2025-01-03", successfulLogins: 2100, failedLogins: 92, suspiciousActivity: 15 },
    { date: "2025-01-04", successfulLogins: 1980, failedLogins: 71, suspiciousActivity: 6 },
    { date: "2025-01-05", successfulLogins: 2250, failedLogins: 89, suspiciousActivity: 9 },
    { date: "2025-01-06", successfulLogins: 2156, failedLogins: 85, suspiciousActivity: 5 }
  ];

  const mfaDistribution = [
    { method: "SMS", count: 580, percentage: 46.5, color: "#3B82F6" },
    { method: "Authenticator App", count: 420, percentage: 33.7, color: "#10B981" },
    { method: "Email", count: 180, percentage: 14.4, color: "#F59E0B" },
    { method: "Not Enabled", count: 67, percentage: 5.4, color: "#EF4444" }
  ];

  const riskLevelColors = {
    low: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800", 
    high: "bg-red-100 text-red-800"
  };

  const statusColors = {
    secure: "bg-green-100 text-green-800",
    moderate: "bg-yellow-100 text-yellow-800",
    "at-risk": "bg-red-100 text-red-800",
    active: "bg-green-100 text-green-800",
    suspicious: "bg-red-100 text-red-800",
    blocked: "bg-gray-100 text-gray-800"
  };

  const filteredTenants = tenantSecurityData.filter(tenant => {
    const matchesSearch = tenant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tenant.region.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || tenant.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleRevokeSessions = (tenant: any) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success(`All sessions revoked for ${tenant.name}`);
    }, 1500);
  };

  const handleForceMFAEnrollment = (tenant: any) => {
    setSelectedTenant(tenant);
    setShowMFADialog(true);
  };

  const handleSuspendTenant = (tenant: any) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success(`Security measures enforced for ${tenant.name}`);
    }, 1500);
  };

  const getSecurityIcon = (status: string) => {
    switch (status) {
      case 'secure':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'moderate':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'at-risk':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Shield className="h-4 w-4 text-gray-500" />;
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'low':
        return <Shield className="h-4 w-4 text-green-500" />;
      case 'medium':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'high':
        return <Flag className="h-4 w-4 text-red-500" />;
      default:
        return <Shield className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1>Platform Security Dashboard</h1>
          <p className="text-muted-foreground">Global security monitoring and threat management</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Security Report
          </Button>
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Security Settings
          </Button>
          <Button>
            <Zap className="h-4 w-4 mr-2" />
            Emergency Actions
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Security Overview</TabsTrigger>
          <TabsTrigger value="tenants">Tenant Security</TabsTrigger>
          <TabsTrigger value="sessions">Active Sessions</TabsTrigger>
          <TabsTrigger value="events">Security Events</TabsTrigger>
          <TabsTrigger value="mfa">MFA Management</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Security KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Sessions</p>
                    <p className="text-2xl font-bold">{securityStats.totalActiveSessions.toLocaleString()}</p>
                  </div>
                  <Activity className="h-8 w-8 text-green-500" />
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  Across {securityStats.tenantCount} tenants
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Failed Logins Today</p>
                    <p className="text-2xl font-bold text-red-600">{securityStats.failedLoginsToday}</p>
                  </div>
                  <XCircle className="h-8 w-8 text-red-500" />
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  {securityStats.blockedAttempts} blocked attempts
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">MFA Adoption</p>
                    <p className="text-2xl font-bold text-blue-600">{securityStats.mfaAdoption}%</p>
                  </div>
                  <Fingerprint className="h-8 w-8 text-blue-500" />
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  Platform-wide coverage
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Security Alerts</p>
                    <p className="text-2xl font-bold text-yellow-600">{securityStats.suspiciousActivities}</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-yellow-500" />
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  Require investigation
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Security Trends */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Login Activity Trends</CardTitle>
                <CardDescription>Daily login success and failure rates</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={securityTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString('en-NG', { month: 'short', day: 'numeric' })} />
                    <YAxis />
                    <Tooltip labelFormatter={(date) => new Date(date).toLocaleDateString('en-NG')} />
                    <Legend />
                    <Line type="monotone" dataKey="successfulLogins" stroke="#10B981" strokeWidth={2} name="Successful Logins" />
                    <Line type="monotone" dataKey="failedLogins" stroke="#EF4444" strokeWidth={2} name="Failed Logins" />
                    <Line type="monotone" dataKey="suspiciousActivity" stroke="#F59E0B" strokeWidth={2} name="Suspicious Activity" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>MFA Method Distribution</CardTitle>
                <CardDescription>How users are securing their accounts</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={mfaDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ method, percentage }) => `${method}: ${percentage}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {mfaDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Recent Security Events Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Security Events</CardTitle>
              <CardDescription>Critical security incidents requiring attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {securityEvents.slice(0, 3).map((event) => (
                  <div key={event.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className={`h-4 w-4 ${event.severity === 'critical' ? 'text-red-500' : event.severity === 'high' ? 'text-orange-500' : 'text-yellow-500'}`} />
                      <div>
                        <p className="font-medium">{event.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {event.tenantName} • {event.userName} • {event.ipAddress}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={statusColors[event.status as keyof typeof statusColors]}>
                        {event.status}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {new Date(event.timestamp).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tenants" className="space-y-6">
          {/* Tenant Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search tenants or regions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Security Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="secure">Secure</SelectItem>
                    <SelectItem value="moderate">Moderate Risk</SelectItem>
                    <SelectItem value="at-risk">At Risk</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Tenant Security Table */}
          <Card>
            <CardHeader>
              <CardTitle>Tenant Security Status ({filteredTenants.length})</CardTitle>
              <CardDescription>Security posture and compliance across all tenants</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tenant & Location</TableHead>
                    <TableHead>Security Status</TableHead>
                    <TableHead>MFA Coverage</TableHead>
                    <TableHead>Session Activity</TableHead>
                    <TableHead>Risk Indicators</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTenants.map((tenant) => (
                    <TableRow key={tenant.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{tenant.name}</p>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {tenant.region} • {tenant.activeUsers} users
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getSecurityIcon(tenant.status)}
                          <Badge className={statusColors[tenant.status as keyof typeof statusColors]}>
                            {tenant.status.replace('-', ' ')}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{tenant.mfaCoverage}%</p>
                          <div className="w-full bg-muted rounded-full h-2 mt-1">
                            <div 
                              className={`h-2 rounded-full ${tenant.mfaCoverage >= 80 ? 'bg-green-500' : tenant.mfaCoverage >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                              style={{ width: `${tenant.mfaCoverage}%` }}
                            />
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">Avg: {tenant.avgSessionDuration}</p>
                          <p className="text-xs text-muted-foreground">
                            Last review: {new Date(tenant.lastSecurityReview).toLocaleDateString('en-NG')}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            {getRiskIcon(tenant.riskLevel)}
                            <Badge variant="outline" className={riskLevelColors[tenant.riskLevel as keyof typeof riskLevelColors]}>
                              {tenant.riskLevel} risk
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {tenant.failedLogins} failed • {tenant.suspiciousLogins} suspicious
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setSelectedTenant(tenant)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleRevokeSessions(tenant)}>
                              <UserX className="h-4 w-4 mr-2" />
                              Revoke All Sessions
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleForceMFAEnrollment(tenant)}>
                              <Fingerprint className="h-4 w-4 mr-2" />
                              Force MFA Enrollment
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleSuspendTenant(tenant)}>
                              <Ban className="h-4 w-4 mr-2" />
                              Security Actions
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sessions" className="space-y-6">
          {/* Active Sessions Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Active</p>
                    <p className="text-xl font-bold">{activeSessions.length}</p>
                  </div>
                  <Wifi className="h-6 w-6 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Suspicious</p>
                    <p className="text-xl font-bold text-red-600">
                      {activeSessions.filter(s => s.status === 'suspicious').length}
                    </p>
                  </div>
                  <AlertTriangle className="h-6 w-6 text-red-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">MFA Protected</p>
                    <p className="text-xl font-bold text-blue-600">
                      {activeSessions.filter(s => s.mfaEnabled).length}
                    </p>
                  </div>
                  <Lock className="h-6 w-6 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">High Risk</p>
                    <p className="text-xl font-bold text-orange-600">
                      {activeSessions.filter(s => s.riskScore >= 7).length}
                    </p>
                  </div>
                  <Flag className="h-6 w-6 text-orange-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Active Sessions Table */}
          <Card>
            <CardHeader>
              <CardTitle>Active User Sessions</CardTitle>
              <CardDescription>Real-time monitoring of user sessions across the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User & Tenant</TableHead>
                    <TableHead>Location & Device</TableHead>
                    <TableHead>Session Info</TableHead>
                    <TableHead>Security Status</TableHead>
                    <TableHead>Risk Score</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeSessions.map((session) => (
                    <TableRow key={session.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{session.userName}</p>
                          <p className="text-sm text-muted-foreground">{session.tenantName}</p>
                          <Badge variant="outline" className="text-xs mt-1">
                            {session.userRole}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="flex items-center gap-1 text-sm">
                            <MapPin className="h-3 w-3" />
                            {session.location}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Monitor className="h-3 w-3" />
                            {session.device}
                          </div>
                          <p className="text-xs text-muted-foreground font-mono">{session.ipAddress}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="flex items-center gap-1 text-sm">
                            <Clock className="h-3 w-3" />
                            {new Date(session.loginTime).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Last: {new Date(session.lastActivity).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Badge className={statusColors[session.status as keyof typeof statusColors]}>
                            {session.status}
                          </Badge>
                          <div className="flex items-center gap-1">
                            {session.mfaEnabled ? (
                              <Lock className="h-3 w-3 text-green-500" />
                            ) : (
                              <XCircle className="h-3 w-3 text-red-500" />
                            )}
                            <span className="text-xs text-muted-foreground">
                              {session.mfaEnabled ? 'MFA' : 'No MFA'}
                            </span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${session.riskScore <= 3 ? 'bg-green-500' : session.riskScore <= 6 ? 'bg-yellow-500' : 'bg-red-500'}`} />
                          <span className="font-medium">{session.riskScore}/10</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setSelectedSession(session)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <WifiOff className="h-4 w-4 mr-2" />
                              Revoke Session
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <RefreshCw className="h-4 w-4 mr-2" />
                              Force Re-auth
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Ban className="h-4 w-4 mr-2" />
                              Block IP Address
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="events" className="space-y-6">
          {/* Security Events Table */}
          <Card>
            <CardHeader>
              <CardTitle>Security Events & Incidents</CardTitle>
              <CardDescription>Critical security events requiring investigation or action</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Event & Description</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>User & Tenant</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {securityEvents.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{event.description}</p>
                          <p className="text-sm text-muted-foreground capitalize">
                            {event.type.replace('_', ' ')}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={
                          event.severity === 'critical' ? 'border-red-500 text-red-700' :
                          event.severity === 'high' ? 'border-orange-500 text-orange-700' :
                          'border-yellow-500 text-yellow-700'
                        }>
                          {event.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{event.userName}</p>
                          <p className="text-sm text-muted-foreground">{event.tenantName}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-mono text-sm">{event.ipAddress}</p>
                      </TableCell>
                      <TableCell>
                        <Badge className={statusColors[event.status as keyof typeof statusColors]}>
                          {event.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              Investigate
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Ban className="h-4 w-4 mr-2" />
                              Block User
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Mark Resolved
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mfa" className="space-y-6">
          {/* MFA Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>MFA Adoption Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600">{securityStats.mfaAdoption}%</div>
                  <p className="text-sm text-muted-foreground">Platform-wide adoption</p>
                  <div className="w-full bg-muted rounded-full h-3 mt-3">
                    <div 
                      className="bg-blue-500 h-3 rounded-full" 
                      style={{ width: `${securityStats.mfaAdoption}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Most Popular Method</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <Phone className="h-8 w-8 text-blue-500" />
                  <div>
                    <p className="font-medium">SMS OTP</p>
                    <p className="text-sm text-muted-foreground">46.5% of users</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security Improvement</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="font-medium text-green-600">+15.3%</p>
                    <p className="text-sm text-muted-foreground">This month</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* MFA Management Tools */}
          <Card>
            <CardHeader>
              <CardTitle>MFA Management Tools</CardTitle>
              <CardDescription>Enforce and manage multi-factor authentication across tenants</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Force MFA for All Admins</p>
                      <p className="text-sm text-muted-foreground">Require MFA for admin roles across all tenants</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">MFA for High-Risk Logins</p>
                      <p className="text-sm text-muted-foreground">Auto-trigger MFA for suspicious activities</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">SMS Fallback</p>
                      <p className="text-sm text-muted-foreground">Allow SMS as backup MFA method</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>

                <div className="space-y-4">
                  <Button className="w-full" onClick={() => setShowMFADialog(true)}>
                    <Fingerprint className="h-4 w-4 mr-2" />
                    Bulk MFA Enforcement
                  </Button>
                  
                  <Button variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Export MFA Report
                  </Button>
                  
                  <Button variant="outline" className="w-full">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Reset MFA for Tenant
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* MFA Enforcement Dialog */}
      <Dialog open={showMFADialog} onOpenChange={setShowMFADialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Force MFA Enrollment</DialogTitle>
            <DialogDescription>
              Enforce multi-factor authentication for selected tenant users
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Target Tenant</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select tenant..." />
                </SelectTrigger>
                <SelectContent>
                  {tenantSecurityData.map(tenant => (
                    <SelectItem key={tenant.id} value={tenant.id}>
                      {tenant.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>User Roles</Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="admin-role" defaultChecked />
                  <label htmlFor="admin-role" className="text-sm">Administrators</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="provider-role" />
                  <label htmlFor="provider-role" className="text-sm">Healthcare Providers</label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="staff-role" />
                  <label htmlFor="staff-role" className="text-sm">Staff Members</label>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setShowMFADialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                toast.success('MFA enforcement initiated for selected users');
                setShowMFADialog(false);
              }}>
                Enforce MFA
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}