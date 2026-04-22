import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { Textarea } from "../ui/textarea";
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
  Lock,
  Eye,
  EyeOff,
  Smartphone,
  Mail,
  Phone,
  Activity,
  Clock,
  Monitor,
  WifiOff,
  Ban,
  RefreshCw,
  Download,
  MoreVertical,
  Settings,
  UserX,
  Key,
  Fingerprint,
  QrCode,
  Copy,
  MapPin,
  Globe,
  Edit,
  Trash2,
  Plus,
  User,
  UserCheck
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function SecurityManagement() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [selectedSession, setSelectedSession] = useState<any>(null);
  const [showMFASetupDialog, setShowMFASetupDialog] = useState(false);
  const [showRolePermissionDialog, setShowRolePermissionDialog] = useState(false);
  const [showPasswordResetDialog, setShowPasswordResetDialog] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock tenant security data
  const [tenantStats] = useState({
    totalUsers: 124,
    activeSessionsToday: 89,
    failedLoginsToday: 12,
    mfaEnabledUsers: 78,
    lockedAccounts: 2,
    passwordResetsThisWeek: 5,
    suspiciousActivities: 3
  });

  // Mock user data with Nigerian context
  const [users] = useState([
    {
      id: "USR-001",
      name: "Dr. Adunni Ogbonna",
      email: "adunni.ogbonna@luth.edu.ng",
      role: "provider",
      department: "Cardiology",
      lastLogin: "2025-01-06T16:30:00Z",
      status: "active",
      mfaEnabled: true,
      mfaMethod: "auth_app",
      failedLogins: 0,
      accountLocked: false,
      lastPasswordChange: "2024-12-15",
      ipAddress: "197.210.55.23",
      location: "Lagos, Nigeria",
      deviceInfo: "Chrome on Windows"
    },
    {
      id: "USR-002", 
      name: "Nurse Grace Nwosu",
      email: "grace.nwosu@luth.edu.ng",
      role: "staff",
      department: "Emergency",
      lastLogin: "2025-01-06T14:15:00Z",
      status: "active",
      mfaEnabled: false,
      mfaMethod: null,
      failedLogins: 2,
      accountLocked: false,
      lastPasswordChange: "2024-11-20",
      ipAddress: "197.210.55.45",
      location: "Lagos, Nigeria",
      deviceInfo: "Safari on iPhone"
    },
    {
      id: "USR-003",
      name: "Admin Ibrahim Yusuf", 
      email: "ibrahim.yusuf@luth.edu.ng",
      role: "admin",
      department: "IT Administration",
      lastLogin: "2025-01-06T15:45:00Z",
      status: "active",
      mfaEnabled: true,
      mfaMethod: "sms",
      failedLogins: 0,
      accountLocked: false,
      lastPasswordChange: "2024-12-28",
      ipAddress: "197.210.55.67",
      location: "Lagos, Nigeria",
      deviceInfo: "Firefox on Linux"
    },
    {
      id: "USR-004",
      name: "Dr. Kemi Adebayo",
      email: "kemi.adebayo@luth.edu.ng", 
      role: "provider",
      department: "Pediatrics",
      lastLogin: "2025-01-05T18:20:00Z",
      status: "locked",
      mfaEnabled: false,
      mfaMethod: null,
      failedLogins: 5,
      accountLocked: true,
      lastPasswordChange: "2024-10-12",
      ipAddress: "105.112.45.123",
      location: "Unknown",
      deviceInfo: "Unknown"
    }
  ]);

  // Mock active sessions
  const [activeSessions] = useState([
    {
      id: "SES-001",
      userId: "USR-001",
      userName: "Dr. Adunni Ogbonna",
      role: "provider",
      ipAddress: "197.210.55.23",
      location: "Lagos, Nigeria",
      device: "Chrome on Windows",
      loginTime: "2025-01-06T14:30:00Z",
      lastActivity: "2025-01-06T16:45:00Z",
      status: "active"
    },
    {
      id: "SES-002",
      userId: "USR-002", 
      userName: "Nurse Grace Nwosu",
      role: "staff",
      ipAddress: "197.210.55.45",
      location: "Lagos, Nigeria",
      device: "Safari on iPhone",
      loginTime: "2025-01-06T14:15:00Z",
      lastActivity: "2025-01-06T16:30:00Z",
      status: "active"
    }
  ]);

  // Mock roles and permissions
  const [roles] = useState([
    {
      id: "patient",
      name: "Patient",
      description: "End-user accessing own medical data",
      userCount: 1200,
      permissions: ["view_own_records", "message_providers", "book_appointments", "view_billing"]
    },
    {
      id: "provider",
      name: "Healthcare Provider",
      description: "Doctors, nurses, and clinical staff", 
      userCount: 45,
      permissions: ["view_patient_records", "edit_patient_records", "issue_prescriptions", "order_labs", "schedule_appointments", "access_emr"]
    },
    {
      id: "staff",
      name: "Administrative Staff",
      description: "Non-clinical staff members",
      userCount: 25,
      permissions: ["view_patient_info", "schedule_appointments", "manage_billing", "basic_reports"]
    },
    {
      id: "admin", 
      name: "Administrator",
      description: "System administrators with full access",
      userCount: 8,
      permissions: ["manage_users", "view_all_records", "system_settings", "audit_logs", "export_data", "manage_billing", "advanced_reports", "security_settings"]
    }
  ]);

  const allPermissions = [
    { id: "view_own_records", name: "View Own Records", category: "Patient Access" },
    { id: "message_providers", name: "Message Providers", category: "Communication" },
    { id: "book_appointments", name: "Book Appointments", category: "Scheduling" },
    { id: "view_billing", name: "View Billing", category: "Financial" },
    { id: "view_patient_records", name: "View Patient Records", category: "Clinical Access" },
    { id: "edit_patient_records", name: "Edit Patient Records", category: "Clinical Access" },
    { id: "issue_prescriptions", name: "Issue Prescriptions", category: "Clinical Actions" },
    { id: "order_labs", name: "Order Lab Tests", category: "Clinical Actions" },
    { id: "schedule_appointments", name: "Schedule Appointments", category: "Scheduling" },
    { id: "access_emr", name: "Access EMR System", category: "System Access" },
    { id: "view_patient_info", name: "View Patient Information", category: "Administrative" },
    { id: "manage_billing", name: "Manage Billing", category: "Financial" },
    { id: "basic_reports", name: "Generate Basic Reports", category: "Reporting" },
    { id: "manage_users", name: "Manage Users", category: "User Management" },
    { id: "view_all_records", name: "View All Records", category: "Administrative" },
    { id: "system_settings", name: "System Settings", category: "Administration" },
    { id: "audit_logs", name: "Audit Logs", category: "Security" },
    { id: "export_data", name: "Export Data", category: "Data Management" },
    { id: "advanced_reports", name: "Advanced Reports", category: "Reporting" },
    { id: "security_settings", name: "Security Settings", category: "Security" }
  ];

  const statusColors = {
    active: "bg-green-100 text-green-800",
    locked: "bg-red-100 text-red-800",
    suspended: "bg-yellow-100 text-yellow-800",
    inactive: "bg-gray-100 text-gray-800"
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleRevokeSession = (session: any) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success(`Session revoked for ${session.userName}`);
    }, 1000);
  };

  const handleLockAccount = (user: any) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success(`Account locked for ${user.name}`);
    }, 1000);
  };

  const handleUnlockAccount = (user: any) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success(`Account unlocked for ${user.name}`);
    }, 1000);
  };

  const handleSetupMFA = (user: any) => {
    setSelectedUser(user);
    // Generate mock QR code URL and backup codes
    setQrCodeUrl("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==");
    setBackupCodes([
      "1234-5678-9012",
      "3456-7890-1234", 
      "5678-9012-3456",
      "7890-1234-5678",
      "9012-3456-7890"
    ]);
    setShowMFASetupDialog(true);
  };

  const handlePasswordReset = (user: any) => {
    setSelectedUser(user);
    setShowPasswordResetDialog(true);
  };

  const handleSendPasswordReset = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success(`Password reset email sent to ${selectedUser?.email}`);
      setShowPasswordResetDialog(false);
    }, 1000);
  };

  const copyBackupCodes = () => {
    navigator.clipboard.writeText(backupCodes.join('\n'));
    toast.success('Backup codes copied to clipboard');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1>Security Management</h1>
          <p className="text-muted-foreground">User authentication, sessions, and security settings</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowRolePermissionDialog(true)}>
            <Settings className="h-4 w-4 mr-2" />
            Role Settings
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Security Report
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Security Overview</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="sessions">Active Sessions</TabsTrigger>
          <TabsTrigger value="roles">Roles & Permissions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Security Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Users</p>
                    <p className="text-2xl font-bold">{tenantStats.totalUsers}</p>
                  </div>
                  <Users className="h-8 w-8 text-blue-500" />
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  {tenantStats.activeSessionsToday} active today
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">MFA Coverage</p>
                    <p className="text-2xl font-bold text-green-600">
                      {Math.round((tenantStats.mfaEnabledUsers / tenantStats.totalUsers) * 100)}%
                    </p>
                  </div>
                  <Fingerprint className="h-8 w-8 text-green-500" />
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  {tenantStats.mfaEnabledUsers} users protected
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Failed Logins</p>
                    <p className="text-2xl font-bold text-yellow-600">{tenantStats.failedLoginsToday}</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-yellow-500" />
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  Today's attempts
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Security Alerts</p>
                    <p className="text-2xl font-bold text-red-600">{tenantStats.suspiciousActivities}</p>
                  </div>
                  <Shield className="h-8 w-8 text-red-500" />
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  {tenantStats.lockedAccounts} locked accounts
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Security Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Security Actions</CardTitle>
                <CardDescription>Common security management tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={() => setShowMFASetupDialog(true)}>
                  <Fingerprint className="h-4 w-4 mr-2" />
                  Setup MFA for User
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => setShowPasswordResetDialog(true)}>
                  <Key className="h-4 w-4 mr-2" />
                  Force Password Reset
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Ban className="h-4 w-4 mr-2" />
                  Block Suspicious IP
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Revoke All Sessions
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>Configure security policies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Enforce MFA for Admins</p>
                    <p className="text-sm text-muted-foreground">Require 2FA for admin accounts</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Session Timeout</p>
                    <p className="text-sm text-muted-foreground">Auto-logout after inactivity</p>
                  </div>
                  <Select defaultValue="8">
                    <SelectTrigger className="w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2">2h</SelectItem>
                      <SelectItem value="4">4h</SelectItem>
                      <SelectItem value="8">8h</SelectItem>
                      <SelectItem value="24">24h</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Failed Login Lockout</p>
                    <p className="text-sm text-muted-foreground">Lock after failed attempts</p>
                  </div>
                  <Select defaultValue="5">
                    <SelectTrigger className="w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3">3</SelectItem>
                      <SelectItem value="5">5</SelectItem>
                      <SelectItem value="10">10</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Password Complexity</p>
                    <p className="text-sm text-muted-foreground">Strong password requirements</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          {/* User Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search users by name, email, or department..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={roleFilter} onValueChange={setRoleFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by Role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="provider">Healthcare Provider</SelectItem>
                    <SelectItem value="staff">Administrative Staff</SelectItem>
                    <SelectItem value="admin">Administrator</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Users Table */}
          <Card>
            <CardHeader>
              <CardTitle>User Security Management ({filteredUsers.length})</CardTitle>
              <CardDescription>Manage user accounts, authentication, and access</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User & Role</TableHead>
                    <TableHead>Authentication</TableHead>
                    <TableHead>Account Status</TableHead>
                    <TableHead>Last Activity</TableHead>
                    <TableHead>Security Info</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {user.role}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{user.department}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            {user.mfaEnabled ? (
                              <Lock className="h-4 w-4 text-green-500" />
                            ) : (
                              <XCircle className="h-4 w-4 text-red-500" />
                            )}
                            <span className="text-sm">
                              {user.mfaEnabled ? `MFA (${user.mfaMethod?.replace('_', ' ')})` : 'No MFA'}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Password: {new Date(user.lastPasswordChange).toLocaleDateString('en-NG')}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <Badge className={statusColors[user.status as keyof typeof statusColors]}>
                            {user.status}
                          </Badge>
                          {user.failedLogins > 0 && (
                            <p className="text-xs text-yellow-600 mt-1">
                              {user.failedLogins} failed attempts
                            </p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">
                            {new Date(user.lastLogin).toLocaleDateString('en-NG')}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(user.lastLogin).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}
                          </p>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                            <MapPin className="h-3 w-3" />
                            {user.location}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-xs font-mono">{user.ipAddress}</p>
                          <p className="text-xs text-muted-foreground">{user.deviceInfo}</p>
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
                            <DropdownMenuItem onClick={() => setSelectedUser(user)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleSetupMFA(user)}>
                              <Fingerprint className="h-4 w-4 mr-2" />
                              Setup MFA
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handlePasswordReset(user)}>
                              <Key className="h-4 w-4 mr-2" />
                              Reset Password
                            </DropdownMenuItem>
                            {user.accountLocked ? (
                              <DropdownMenuItem onClick={() => handleUnlockAccount(user)}>
                                <UserCheck className="h-4 w-4 mr-2" />
                                Unlock Account
                              </DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem onClick={() => handleLockAccount(user)}>
                                <UserX className="h-4 w-4 mr-2" />
                                Lock Account
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem>
                              <WifiOff className="h-4 w-4 mr-2" />
                              Revoke Sessions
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
          {/* Session Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Sessions</p>
                    <p className="text-xl font-bold">{activeSessions.length}</p>
                  </div>
                  <Activity className="h-6 w-6 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Duration</p>
                    <p className="text-xl font-bold">3h 25m</p>
                  </div>
                  <Clock className="h-6 w-6 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Mobile Sessions</p>
                    <p className="text-xl font-bold">
                      {activeSessions.filter(s => s.device.includes('iPhone') || s.device.includes('Android')).length}
                    </p>
                  </div>
                  <Smartphone className="h-6 w-6 text-purple-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Active Sessions Table */}
          <Card>
            <CardHeader>
              <CardTitle>Active User Sessions</CardTitle>
              <CardDescription>Monitor and manage current user sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User & Role</TableHead>
                    <TableHead>Session Details</TableHead>
                    <TableHead>Location & Device</TableHead>
                    <TableHead>Activity</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeSessions.map((session) => (
                    <TableRow key={session.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{session.userName}</p>
                          <Badge variant="outline" className="text-xs mt-1">
                            {session.role}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm font-mono">{session.id}</p>
                          <p className="text-xs text-muted-foreground">
                            Started: {new Date(session.loginTime).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}
                          </p>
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
                          <Badge className={statusColors[session.status as keyof typeof statusColors]}>
                            {session.status}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">
                            Last: {new Date(session.lastActivity).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}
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
                            <DropdownMenuItem onClick={() => setSelectedSession(session)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleRevokeSession(session)}>
                              <WifiOff className="h-4 w-4 mr-2" />
                              Revoke Session
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <RefreshCw className="h-4 w-4 mr-2" />
                              Force Re-auth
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

        <TabsContent value="roles" className="space-y-6">
          {/* Roles Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {roles.map((role) => (
              <Card key={role.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{role.name}</CardTitle>
                    <Badge variant="outline">{role.userCount} users</Badge>
                  </div>
                  <CardDescription>{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Permissions ({role.permissions.length})</p>
                    <div className="text-xs text-muted-foreground">
                      {role.permissions.slice(0, 3).map(perm => 
                        allPermissions.find(p => p.id === perm)?.name
                      ).join(', ')}
                      {role.permissions.length > 3 && ` +${role.permissions.length - 3} more`}
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Permission Matrix */}
          <Card>
            <CardHeader>
              <CardTitle>Permission Matrix</CardTitle>
              <CardDescription>Manage role-based permissions across the system</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="text-left p-2 border-b">Permission</th>
                      <th className="text-center p-2 border-b">Patient</th>
                      <th className="text-center p-2 border-b">Provider</th>
                      <th className="text-center p-2 border-b">Staff</th>
                      <th className="text-center p-2 border-b">Admin</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allPermissions.slice(0, 10).map((permission) => (
                      <tr key={permission.id} className="border-b">
                        <td className="p-2">
                          <div>
                            <p className="font-medium">{permission.name}</p>
                            <p className="text-xs text-muted-foreground">{permission.category}</p>
                          </div>
                        </td>
                        {roles.map((role) => (
                          <td key={role.id} className="p-2 text-center">
                            <input
                              type="checkbox"
                              defaultChecked={role.permissions.includes(permission.id)}
                              className="rounded"
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex justify-end mt-4">
                <Button>
                  <Settings className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* MFA Setup Dialog */}
      <Dialog open={showMFASetupDialog} onOpenChange={setShowMFASetupDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Setup Multi-Factor Authentication</DialogTitle>
            <DialogDescription>
              Configure MFA for {selectedUser?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>MFA Method</Label>
              <Select defaultValue="auth_app">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auth_app">Authenticator App</SelectItem>
                  <SelectItem value="sms">SMS OTP</SelectItem>
                  <SelectItem value="email">Email OTP</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* QR Code Display */}
            <div className="text-center space-y-2">
              <p className="text-sm font-medium">Scan this QR code with your authenticator app</p>
              <div className="flex justify-center">
                <div className="w-32 h-32 bg-muted rounded-lg flex items-center justify-center">
                  <QrCode className="h-16 w-16 text-muted-foreground" />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">Or enter this key manually:</p>
              <div className="flex items-center gap-2">
                <Input value="JBSWY3DPEHPK3PXP" readOnly className="font-mono text-xs" />
                <Button variant="outline" size="sm" onClick={copyBackupCodes}>
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>

            {/* Backup Codes */}
            <div className="space-y-2">
              <Label>Backup Recovery Codes</Label>
              <div className="bg-muted p-3 rounded text-xs font-mono space-y-1">
                {backupCodes.map((code, index) => (
                  <div key={index}>{code}</div>
                ))}
              </div>
              <Button variant="outline" size="sm" className="w-full" onClick={copyBackupCodes}>
                <Copy className="h-3 w-3 mr-2" />
                Copy Backup Codes
              </Button>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setShowMFASetupDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                toast.success(`MFA enabled for ${selectedUser?.name}`);
                setShowMFASetupDialog(false);
              }}>
                Complete Setup
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Password Reset Dialog */}
      <Dialog open={showPasswordResetDialog} onOpenChange={setShowPasswordResetDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Force Password Reset</DialogTitle>
            <DialogDescription>
              Send password reset instructions to {selectedUser?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>User Email</Label>
              <Input value={selectedUser?.email} readOnly />
            </div>
            
            <div className="space-y-2">
              <Label>Reset Method</Label>
              <Select defaultValue="email">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="email">Email Link</SelectItem>
                  <SelectItem value="sms">SMS Code</SelectItem>
                  <SelectItem value="temp_password">Temporary Password</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Reason (Optional)</Label>
              <Textarea placeholder="Enter reason for password reset..." />
            </div>
            
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="force-logout" defaultChecked />
              <label htmlFor="force-logout" className="text-sm">Revoke all existing sessions</label>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setShowPasswordResetDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleSendPasswordReset} disabled={isLoading}>
                {isLoading ? (
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Mail className="h-4 w-4 mr-2" />
                )}
                Send Reset
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}