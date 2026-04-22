import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Switch } from "../ui/switch";
import { Checkbox } from "../ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { toast } from "sonner";
import { 
  Users, 
  UserPlus, 
  Shield, 
  Key,
  Search, 
  Filter,
  MoreVertical,
  Activity,
  Clock,
  AlertTriangle,
  CheckCircle,
  UserX,
  Edit,
  Trash2,
  Eye,
  RefreshCw,
  Mail,
  Phone,
  Building,
  Download
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

// Mock user data with Nigerian context
const platformUsers = [
  {
    id: 'USR-001',
    name: 'Adebayo Ogundimu',
    email: 'adebayo@luth.edu.ng',
    phone: '+234-803-1234567',
    role: 'Super Admin Owner',
    tenant: 'Platform',
    status: 'active',
    lastLogin: '2025-09-01 14:30:00',
    createdAt: '2024-01-15',
    permissions: ['all']
  },
  {
    id: 'USR-002',
    name: 'Funmi Adeyemi',
    email: 'funmi@ekohospital.com',
    phone: '+234-805-9876543',
    role: 'Tenant Admin',
    tenant: 'Eko Hospital Plc',
    status: 'active',
    lastLogin: '2025-09-01 13:45:00',
    createdAt: '2024-02-01',
    permissions: ['tenant_management', 'user_management', 'billing']
  },
  {
    id: 'USR-003',
    name: 'Dr. Kemi Ogunjimi',
    email: 'kemi@themedicalcentre.ng',
    phone: '+234-807-5555444',
    role: 'Doctor',
    tenant: 'The Medical Centre',
    status: 'active',
    lastLogin: '2025-09-01 12:20:00',
    createdAt: '2024-03-15',
    permissions: ['patient_records', 'prescriptions', 'appointments']
  },
  {
    id: 'USR-004',
    name: 'Ibrahim Yakubu',
    email: 'ibrahim@havana.com',
    phone: '+234-809-7777888',
    role: 'Compliance Officer',
    tenant: 'Platform',
    status: 'active',
    lastLogin: '2025-09-01 11:15:00',
    createdAt: '2024-04-01',
    permissions: ['audit_logs', 'compliance', 'reports']
  },
  {
    id: 'USR-005',
    name: 'Nurse Mary Okafor',
    email: 'mary@firstcardiology.ng',
    phone: '+234-811-3333222',
    role: 'Nurse',
    tenant: 'First Cardiology',
    status: 'suspended',
    lastLogin: '2025-08-28 16:45:00',
    createdAt: '2024-05-10',
    permissions: ['patient_care', 'vitals', 'medications']
  },
  {
    id: 'USR-006',
    name: 'John Okwu',
    email: 'john@reddingtonhospital.com',
    phone: '+234-813-6666777',
    role: 'Billing Clerk',
    tenant: 'Reddington Hospital',
    status: 'active',
    lastLogin: '2025-09-01 10:30:00',
    createdAt: '2024-06-20',
    permissions: ['billing', 'invoices', 'payments']
  }
];

const roleTemplates = [
  {
    id: 'super-admin',
    name: 'Super Admin Owner',
    category: 'Platform',
    permissions: ['all'],
    description: 'Full platform control and oversight',
    userCount: 2
  },
  {
    id: 'compliance-officer',
    name: 'Compliance Officer',
    category: 'Platform',
    permissions: ['audit_logs', 'compliance', 'reports', 'incidents'],
    description: 'Compliance monitoring and audit management',
    userCount: 3
  },
  {
    id: 'support-lead',
    name: 'Support Lead',
    category: 'Platform',
    permissions: ['tenant_support', 'user_support', 'technical_issues'],
    description: 'Customer support and technical assistance',
    userCount: 5
  },
  {
    id: 'tenant-admin',
    name: 'Tenant Admin',
    category: 'Tenant',
    permissions: ['tenant_management', 'user_management', 'billing', 'settings'],
    description: 'Hospital/clinic administrative control',
    userCount: 260
  },
  {
    id: 'doctor',
    name: 'Doctor',
    category: 'Clinical',
    permissions: ['patient_records', 'prescriptions', 'appointments', 'lab_orders'],
    description: 'Medical practitioner with full clinical access',
    userCount: 8200
  },
  {
    id: 'nurse',
    name: 'Nurse',
    category: 'Clinical',
    permissions: ['patient_care', 'vitals', 'medications', 'care_plans'],
    description: 'Nursing staff with patient care responsibilities',
    userCount: 12400
  },
  {
    id: 'billing-clerk',
    name: 'Billing Clerk',
    category: 'Administrative',
    permissions: ['billing', 'invoices', 'payments', 'insurance'],
    description: 'Financial and billing operations',
    userCount: 1200
  },
  {
    id: 'lab-tech',
    name: 'Lab Technician',
    category: 'Clinical',
    permissions: ['lab_orders', 'test_results', 'equipment'],
    description: 'Laboratory operations and test management',
    userCount: 800
  }
];

const permissionCategories = {
  'Platform Management': ['all', 'tenant_management', 'global_settings', 'compliance'],
  'User Management': ['user_management', 'role_assignment', 'permissions'],
  'Clinical Operations': ['patient_records', 'prescriptions', 'appointments', 'lab_orders'],
  'Financial Operations': ['billing', 'invoices', 'payments', 'insurance'],
  'System Operations': ['audit_logs', 'reports', 'technical_support']
};

const statusColors = {
  active: 'bg-green-100 text-green-800',
  suspended: 'bg-red-100 text-red-800',
  pending: 'bg-yellow-100 text-yellow-800',
  inactive: 'bg-gray-100 text-gray-800'
};

const roleColors = {
  'Super Admin Owner': 'bg-purple-100 text-purple-800',
  'Tenant Admin': 'bg-blue-100 text-blue-800',
  'Doctor': 'bg-green-100 text-green-800',
  'Nurse': 'bg-teal-100 text-teal-800',
  'Billing Clerk': 'bg-orange-100 text-orange-800',
  'Compliance Officer': 'bg-red-100 text-red-800'
};

export function UserRoleOversight() {
  const [activeTab, setActiveTab] = useState('users');
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [selectedRole, setSelectedRole] = useState<any>(null);
  const [showAddSuperAdminDialog, setShowAddSuperAdminDialog] = useState(false);
  const [showEditRoleDialog, setShowEditRoleDialog] = useState(false);
  const [showPermissionsDialog, setShowPermissionsDialog] = useState(false);
  const [showSecurityAuditDialog, setShowSecurityAuditDialog] = useState(false);

  const filteredUsers = platformUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.tenant.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'suspended':
        return <UserX className="h-4 w-4 text-red-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'inactive':
        return <Activity className="h-4 w-4 text-gray-500" />;
      default:
        return <Users className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">User & Role Oversight</h1>
          <p className="text-gray-600">Platform-wide user and role-based access control</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={() => setShowSecurityAuditDialog(true)}>
            <Shield className="h-4 w-4 mr-2" />
            Security Audit
          </Button>
          <Button onClick={() => setShowAddSuperAdminDialog(true)}>
            <UserPlus className="h-4 w-4 mr-2" />
            Add Super Admin
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="roles">Role Templates</TabsTrigger>
          <TabsTrigger value="permissions">Permissions Matrix</TabsTrigger>
          <TabsTrigger value="security">Security Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-6">
          {/* User Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Platform Users</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24,865</div>
                <div className="text-xs text-muted-foreground">+1,240 this month</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Super Admins</CardTitle>
                <Shield className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">25</div>
                <div className="text-xs text-muted-foreground">Internal team</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8,459</div>
                <div className="text-xs text-muted-foreground">Currently online</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Suspended Users</CardTitle>
                <UserX className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">45</div>
                <div className="text-xs text-muted-foreground">Security issues</div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search users, emails, or tenants..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Select value={roleFilter} onValueChange={setRoleFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="All Roles" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Roles</SelectItem>
                      <SelectItem value="Super Admin Owner">Super Admin</SelectItem>
                      <SelectItem value="Tenant Admin">Tenant Admin</SelectItem>
                      <SelectItem value="Doctor">Doctor</SelectItem>
                      <SelectItem value="Nurse">Nurse</SelectItem>
                      <SelectItem value="Billing Clerk">Billing</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="suspended">Suspended</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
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

          {/* Users Table */}
          <Card>
            <CardHeader>
              <CardTitle>Platform Users ({filteredUsers.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Tenant</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Login</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id} className="hover:bg-gray-50">
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                              <span className="text-white text-sm font-medium">
                                {user.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium">{user.name}</p>
                              <div className="flex items-center space-x-2 text-sm text-gray-500">
                                <Mail className="h-3 w-3" />
                                <span>{user.email}</span>
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={roleColors[user.role as keyof typeof roleColors] || 'bg-gray-100 text-gray-800'}>
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Building className="h-4 w-4 text-gray-400" />
                            <span>{user.tenant}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(user.status)}
                            <Badge className={statusColors[user.status as keyof typeof statusColors]}>
                              {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <p>{new Date(user.lastLogin).toLocaleDateString()}</p>
                            <p className="text-gray-500">{new Date(user.lastLogin).toLocaleTimeString()}</p>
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
                                View Profile
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => {
                                setSelectedUser(user);
                                setShowEditRoleDialog(true);
                              }}>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Role
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <RefreshCw className="h-4 w-4 mr-2" />
                                Reset Password
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Activity className="h-4 w-4 mr-2" />
                                View Activity
                              </DropdownMenuItem>
                              {user.status === 'active' ? (
                                <DropdownMenuItem className="text-red-600">
                                  <UserX className="h-4 w-4 mr-2" />
                                  Suspend User
                                </DropdownMenuItem>
                              ) : (
                                <DropdownMenuItem className="text-green-600">
                                  <CheckCircle className="h-4 w-4 mr-2" />
                                  Reactivate User
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles" className="space-y-6">
          {/* Role Categories */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Platform Roles</p>
                    <p className="text-2xl font-semibold">10</p>
                  </div>
                  <Shield className="h-8 w-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Clinical Roles</p>
                    <p className="text-2xl font-semibold">15</p>
                  </div>
                  <Users className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Administrative</p>
                    <p className="text-2xl font-semibold">8</p>
                  </div>
                  <Building className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Custom Roles</p>
                    <p className="text-2xl font-semibold">12</p>
                  </div>
                  <Key className="h-8 w-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Role Templates */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roleTemplates.map((role) => (
              <Card key={role.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{role.name}</CardTitle>
                      <Badge variant="outline" className="mt-1">{role.category}</Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">{role.userCount} users</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600">{role.description}</p>
                  
                  <div>
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                      Key Permissions ({role.permissions.length})
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {role.permissions.slice(0, 3).map((permission) => (
                        <Badge key={permission} variant="secondary" className="text-xs">
                          {permission.replace('_', ' ')}
                        </Badge>
                      ))}
                      {role.permissions.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{role.permissions.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-2 pt-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => setSelectedRole(role)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="permissions" className="space-y-6">
          {/* Permissions Matrix */}
          <Card>
            <CardHeader>
              <CardTitle>Role Permissions Matrix</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                {Object.entries(permissionCategories).map(([category, permissions]) => (
                  <div key={category} className="mb-8">
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                      <Shield className="h-5 w-5 mr-2 text-blue-500" />
                      {category}
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="w-48">Permission</TableHead>
                            <TableHead>Super Admin</TableHead>
                            <TableHead>Tenant Admin</TableHead>
                            <TableHead>Doctor</TableHead>
                            <TableHead>Nurse</TableHead>
                            <TableHead>Billing</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {permissions.map((permission) => (
                            <TableRow key={permission}>
                              <TableCell className="font-medium">
                                {permission.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                              </TableCell>
                              <TableCell className="text-center">
                                <CheckCircle className="h-4 w-4 text-green-500 mx-auto" />
                              </TableCell>
                              <TableCell className="text-center">
                                {['tenant_management', 'user_management', 'billing'].includes(permission) ? (
                                  <CheckCircle className="h-4 w-4 text-green-500 mx-auto" />
                                ) : (
                                  <div className="w-4 h-4 mx-auto bg-gray-200 rounded-full" />
                                )}
                              </TableCell>
                              <TableCell className="text-center">
                                {['patient_records', 'prescriptions', 'appointments'].includes(permission) ? (
                                  <CheckCircle className="h-4 w-4 text-green-500 mx-auto" />
                                ) : (
                                  <div className="w-4 h-4 mx-auto bg-gray-200 rounded-full" />
                                )}
                              </TableCell>
                              <TableCell className="text-center">
                                {['patient_records', 'medications'].includes(permission) ? (
                                  <CheckCircle className="h-4 w-4 text-green-500 mx-auto" />
                                ) : (
                                  <div className="w-4 h-4 mx-auto bg-gray-200 rounded-full" />
                                )}
                              </TableCell>
                              <TableCell className="text-center">
                                {['billing', 'invoices', 'payments'].includes(permission) ? (
                                  <CheckCircle className="h-4 w-4 text-green-500 mx-auto" />
                                ) : (
                                  <div className="w-4 h-4 mx-auto bg-gray-200 rounded-full" />
                                )}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          {/* Security Settings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Authentication & Access</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Multi-Factor Authentication</p>
                    <p className="text-sm text-gray-600">Enforce MFA for all Super Admins</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">IP Whitelisting</p>
                    <p className="text-sm text-gray-600">Restrict access by IP address</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Session Monitoring</p>
                    <p className="text-sm text-gray-600">Track concurrent sessions</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Auto-logout</p>
                    <p className="text-sm text-gray-600">Auto logout after 30 minutes idle</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Password Policies</CardTitle>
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
                  <span className="text-sm">Require uppercase letters</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Require special characters</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Password expiry (90 days)</span>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Role Assignment Policies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Approval Required</p>
                    <p className="text-sm text-gray-600">Require approval for role changes</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Audit Role Changes</p>
                    <p className="text-sm text-gray-600">Log all role modifications</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Temporary Role Assignment</p>
                    <p className="text-sm text-gray-600">Allow time-limited roles</p>
                  </div>
                  <Switch />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Max Role per User</label>
                  <Select defaultValue="3">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 role</SelectItem>
                      <SelectItem value="2">2 roles</SelectItem>
                      <SelectItem value="3">3 roles</SelectItem>
                      <SelectItem value="5">5 roles</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security Monitoring</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Failed Login Alerts</p>
                    <p className="text-sm text-gray-600">Alert after 3 failed attempts</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Suspicious Activity Detection</p>
                    <p className="text-sm text-gray-600">AI-powered anomaly detection</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Privilege Escalation Alerts</p>
                    <p className="text-sm text-gray-600">Alert on role privilege changes</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Security Report Frequency</label>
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

      {/* User Details Modal */}
      <Dialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>User Profile: {selectedUser?.name}</span>
            </DialogTitle>
            <DialogDescription>
              View user profile information including contact details, assigned role, permissions, and account activity.
            </DialogDescription>
          </DialogHeader>
          
          {selectedUser && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Email</p>
                  <p className="text-lg">{selectedUser.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Phone</p>
                  <p className="text-lg">{selectedUser.phone}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Role</p>
                  <Badge className={roleColors[selectedUser.role as keyof typeof roleColors]}>
                    {selectedUser.role}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Status</p>
                  <Badge className={statusColors[selectedUser.status as keyof typeof statusColors]}>
                    {selectedUser.status}
                  </Badge>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Permissions</p>
                <div className="flex flex-wrap gap-2">
                  {selectedUser.permissions.map((permission: string) => (
                    <Badge key={permission} variant="outline">
                      {permission.replace('_', ' ')}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t">
                <Button variant="outline">
                  <Activity className="h-4 w-4 mr-2" />
                  View Activity Log
                </Button>
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
                <Button>
                  <Shield className="h-4 w-4 mr-2" />
                  Manage Permissions
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Role Details Modal */}
      <Dialog open={!!selectedRole} onOpenChange={() => setSelectedRole(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5" />
              <span>Role Template: {selectedRole?.name}</span>
            </DialogTitle>
            <DialogDescription>
              View role template details including permissions, user count, and available management actions.
            </DialogDescription>
          </DialogHeader>
          
          {selectedRole && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Category</p>
                  <Badge variant="outline">{selectedRole.category}</Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Users Assigned</p>
                  <p className="text-lg font-semibold">{selectedRole.userCount}</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-600">Description</p>
                <p className="mt-1 p-3 bg-gray-50 rounded-lg">{selectedRole.description}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Permissions ({selectedRole.permissions.length})</p>
                <div className="grid grid-cols-2 gap-2">
                  {selectedRole.permissions.map((permission: string) => (
                    <div key={permission} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{permission.replace('_', ' ')}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t">
                <Button variant="outline">
                  <Users className="h-4 w-4 mr-2" />
                  View Users
                </Button>
                <Button>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Template
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Super Admin Dialog */}
      <Dialog open={showAddSuperAdminDialog} onOpenChange={setShowAddSuperAdminDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Super Admin</DialogTitle>
            <DialogDescription>
              Create a new super admin user with platform-level access and permissions.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input id="firstName" placeholder="John" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input id="lastName" placeholder="Doe" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input id="email" type="email" placeholder="john.doe@vardmd.com" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" placeholder="+234 800 123 4567" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="role">Super Admin Role *</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select role..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="super-admin-owner">Super Admin Owner</SelectItem>
                  <SelectItem value="compliance-officer">Compliance Officer</SelectItem>
                  <SelectItem value="support-lead">Support Lead</SelectItem>
                  <SelectItem value="platform-admin">Platform Administrator</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Access Permissions</Label>
              <div className="space-y-3 p-4 border rounded-lg bg-gray-50">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Tenant Management</span>
                  <Checkbox defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">User Management</span>
                  <Checkbox defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Billing & Subscriptions</span>
                  <Checkbox defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Platform Settings</span>
                  <Checkbox defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Audit & Compliance</span>
                  <Checkbox defaultChecked />
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="outline" onClick={() => setShowAddSuperAdminDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                toast.success('Super admin user created successfully');
                setShowAddSuperAdminDialog(false);
              }}>
                Create Super Admin
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Role Dialog */}
      <Dialog open={showEditRoleDialog} onOpenChange={setShowEditRoleDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Edit User Role</DialogTitle>
            <DialogDescription>
              Modify role assignments and permissions for {selectedUser?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-6">
              {/* Current Role */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Current Role Assignment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{selectedUser.role}</p>
                      <p className="text-sm text-gray-600">Current assigned role</p>
                    </div>
                    <Badge className={roleColors[selectedUser.role as keyof typeof roleColors]}>
                      Active
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* New Role Selection */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Assign New Role</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Select New Role</Label>
                    <Select defaultValue={selectedUser.role}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Super Admin Owner">Super Admin Owner</SelectItem>
                        <SelectItem value="Tenant Admin">Tenant Admin</SelectItem>
                        <SelectItem value="Doctor">Doctor</SelectItem>
                        <SelectItem value="Nurse">Nurse</SelectItem>
                        <SelectItem value="Billing Clerk">Billing Clerk</SelectItem>
                        <SelectItem value="Compliance Officer">Compliance Officer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Effective Date</Label>
                    <Input type="date" defaultValue={new Date().toISOString().split('T')[0]} />
                  </div>

                  <div className="space-y-2">
                    <Label>Reason for Change</Label>
                    <Textarea placeholder="Enter reason for role change..." />
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowEditRoleDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={() => {
                  toast.success('User role updated successfully');
                  setShowEditRoleDialog(false);
                }}>
                  Update Role
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Security Audit Dialog */}
      <Dialog open={showSecurityAuditDialog} onOpenChange={setShowSecurityAuditDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Security Audit Report</DialogTitle>
            <DialogDescription>
              Comprehensive security analysis of platform users and access patterns.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            {/* Security Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Security Score</p>
                      <p className="text-2xl font-semibold text-green-600">94%</p>
                    </div>
                    <Shield className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Failed Logins</p>
                      <p className="text-2xl font-semibold text-yellow-600">23</p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Suspicious Activity</p>
                      <p className="text-2xl font-semibold text-red-600">3</p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">MFA Enabled</p>
                      <p className="text-2xl font-semibold text-green-600">89%</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Security Events */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Security Events</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                      <div>
                        <p className="font-medium">Multiple failed login attempts</p>
                        <p className="text-sm text-gray-600">User: admin@luth.edu.ng • 2 hours ago</p>
                      </div>
                    </div>
                    <Badge variant="destructive">High Risk</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Shield className="h-4 w-4 text-blue-500" />
                      <div>
                        <p className="font-medium">New device login detected</p>
                        <p className="text-sm text-gray-600">User: support@vardmd.com • 5 hours ago</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Medium Risk</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <div>
                        <p className="font-medium">MFA enabled successfully</p>
                        <p className="text-sm text-gray-600">User: ibrahim@havana.com • 1 day ago</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Info</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="outline" onClick={() => setShowSecurityAuditDialog(false)}>
                Close
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Download Report
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}