import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { Checkbox } from "../../ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../../ui/dropdown-menu";
import { toast } from "sonner@2.0.3";
import { 
  ArrowLeft,
  Users,
  Shield,
  Search,
  Filter,
  MoreVertical,
  Eye,
  Edit,
  UserX,
  UserPlus,
  Download,
  Settings,
  Building,
  Activity,
  CheckCircle,
  AlertTriangle,
  Key,
  Save,
  Copy
} from "lucide-react";

interface RoleTemplateUsersProps {
  onBack: () => void;
  roleId?: string;
}

// Mock role template data
const roleTemplate = {
  id: 'doctor-role',
  name: 'Doctor',
  description: 'Medical practitioner with full clinical access',
  category: 'Clinical',
  userCount: 8200,
  permissions: [
    'patient_records',
    'prescriptions',
    'appointments',
    'lab_orders',
    'medical_notes',
    'discharge_summaries'
  ]
};

// Mock users with this role
const roleUsers = [
  {
    id: 'USR-D001',
    name: 'Dr. Adebayo Ogundimu',
    email: 'adebayo@luth.edu.ng',
    phone: '+234-803-1234567',
    tenant: 'Lagos University Teaching Hospital',
    tenantId: 'TNT-001',
    status: 'active',
    lastLogin: '2025-09-01 14:30:00',
    joinDate: '2024-01-15',
    customizations: false,
    department: 'Cardiology',
    licenseNumber: 'MD-NG-12345'
  },
  {
    id: 'USR-D002',
    name: 'Dr. Funmi Adeyemi',
    email: 'funmi@ekohospital.com',
    phone: '+234-805-9876543',
    tenant: 'Eko Hospital Plc',
    tenantId: 'TNT-002',
    status: 'active',
    lastLogin: '2025-09-01 13:45:00',
    joinDate: '2024-02-01',
    customizations: true,
    department: 'Pediatrics',
    licenseNumber: 'MD-NG-23456'
  },
  {
    id: 'USR-D003',
    name: 'Dr. Kemi Ogunjimi',
    email: 'kemi@themedicalcentre.ng',
    phone: '+234-807-5555444',
    tenant: 'The Medical Centre',
    tenantId: 'TNT-003',
    status: 'suspended',
    lastLogin: '2025-08-28 16:45:00',
    joinDate: '2024-03-15',
    customizations: false,
    department: 'Internal Medicine',
    licenseNumber: 'MD-NG-34567'
  },
  {
    id: 'USR-D004',
    name: 'Dr. Tunde Lawal',
    email: 'tunde@reddingtonhospital.com',
    phone: '+234-809-7777888',
    tenant: 'Reddington Hospital',
    tenantId: 'TNT-004',
    status: 'active',
    lastLogin: '2025-09-01 11:15:00',
    joinDate: '2023-11-10',
    customizations: true,
    department: 'Orthopedics',
    licenseNumber: 'MD-NG-45678'
  },
  {
    id: 'USR-D005',
    name: 'Dr. Yemi Adeola',
    email: 'yemi@firstcardiology.ng',
    phone: '+234-811-3333222',
    tenant: 'First Cardiology Consultants',
    tenantId: 'TNT-005',
    status: 'inactive',
    lastLogin: '2025-08-20 10:30:00',
    joinDate: '2024-05-10',
    customizations: false,
    department: 'Cardiology',
    licenseNumber: 'MD-NG-56789'
  },
  {
    id: 'USR-D006',
    name: 'Dr. Ibrahim Yakubu',
    email: 'ibrahim@havanaho spital.com',
    phone: '+234-813-6666777',
    tenant: 'Havana Specialist Hospital',
    tenantId: 'TNT-006',
    status: 'active',
    lastLogin: '2025-09-01 10:30:00',
    joinDate: '2024-06-20',
    customizations: false,
    department: 'Surgery',
    licenseNumber: 'MD-NG-67890'
  }
];

export function RoleTemplateUsers({ onBack, roleId }: RoleTemplateUsersProps) {
  const [activeTab, setActiveTab] = useState('users');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [tenantFilter, setTenantFilter] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [editingTemplate, setEditingTemplate] = useState(false);

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
    suspended: 'bg-red-100 text-red-800',
    pending: 'bg-yellow-100 text-yellow-800'
  };

  const filteredUsers = roleUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.tenant.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    const matchesTenant = tenantFilter === 'all' || user.tenantId === tenantFilter;
    
    return matchesSearch && matchesStatus && matchesTenant;
  });

  const uniqueTenants = Array.from(new Set(roleUsers.map(user => ({ id: user.tenantId, name: user.tenant }))));

  const handleUserSelect = (userId: string, checked: boolean) => {
    setSelectedUsers(prev => 
      checked 
        ? [...prev, userId]
        : prev.filter(id => id !== userId)
    );
  };

  const handleSelectAll = (checked: boolean) => {
    setSelectedUsers(checked ? filteredUsers.map(user => user.id) : []);
  };

  const handleBulkAction = (action: string) => {
    if (selectedUsers.length === 0) {
      toast.error("Please select users first");
      return;
    }

    switch (action) {
      case 'suspend':
        toast.success(`${selectedUsers.length} users suspended`);
        break;
      case 'activate':
        toast.success(`${selectedUsers.length} users activated`);
        break;
      case 'remove-role':
        toast.success(`Role removed from ${selectedUsers.length} users`);
        break;
      default:
        break;
    }
    setSelectedUsers([]);
  };

  const handleDuplicateTemplate = () => {
    toast.success("Role template duplicated successfully");
  };

  const handleExportUsers = () => {
    toast.success("User list exported successfully");
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'suspended':
        return <UserX className="h-4 w-4 text-red-500" />;
      case 'inactive':
        return <Activity className="h-4 w-4 text-gray-500" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Roles
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">Role Template: {roleTemplate.name}</h1>
            <p className="text-gray-600">Manage users and customize role template</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleExportUsers}>
            <Download className="h-4 w-4 mr-2" />
            Export Users
          </Button>
          <Button variant="outline" onClick={handleDuplicateTemplate}>
            <Copy className="h-4 w-4 mr-2" />
            Duplicate Template
          </Button>
          <Button onClick={() => setEditingTemplate(!editingTemplate)}>
            <Edit className="h-4 w-4 mr-2" />
            {editingTemplate ? 'Save Template' : 'Edit Template'}
          </Button>
        </div>
      </div>

      {/* Role Template Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Users</p>
                <p className="text-2xl font-semibold">{roleTemplate.userCount.toLocaleString()}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Users</p>
                <p className="text-2xl font-semibold text-green-600">
                  {roleUsers.filter(u => u.status === 'active').length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Permissions</p>
                <p className="text-2xl font-semibold">{roleTemplate.permissions.length}</p>
              </div>
              <Key className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Customizations</p>
                <p className="text-2xl font-semibold">
                  {roleUsers.filter(u => u.customizations).length}
                </p>
              </div>
              <Settings className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="users">Users with Role</TabsTrigger>
          <TabsTrigger value="template">Edit Template</TabsTrigger>
          <TabsTrigger value="analytics">Usage Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-6">
          {/* Filters and Bulk Actions */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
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
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="suspended">Suspended</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={tenantFilter} onValueChange={setTenantFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="All Tenants" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Tenants</SelectItem>
                      {uniqueTenants.map((tenant) => (
                        <SelectItem key={tenant.id} value={tenant.id}>
                          {tenant.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    More Filters
                  </Button>
                </div>
              </div>

              {selectedUsers.length > 0 && (
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <p className="text-sm text-gray-600">
                    {selectedUsers.length} user(s) selected
                  </p>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" onClick={() => handleBulkAction('activate')}>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Activate
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleBulkAction('suspend')}>
                      <UserX className="h-4 w-4 mr-2" />
                      Suspend
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleBulkAction('remove-role')}>
                      <Shield className="h-4 w-4 mr-2" />
                      Remove Role
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Users Table */}
          <Card>
            <CardHeader>
              <CardTitle>Users with {roleTemplate.name} Role ({filteredUsers.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">
                        <Checkbox
                          checked={selectedUsers.length === filteredUsers.length}
                          onCheckedChange={handleSelectAll}
                        />
                      </TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Tenant</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Login</TableHead>
                      <TableHead>Customizations</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id} className="hover:bg-gray-50">
                        <TableCell>
                          <Checkbox
                            checked={selectedUsers.includes(user.id)}
                            onCheckedChange={(checked) => handleUserSelect(user.id, checked as boolean)}
                          />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                              <span className="text-white text-sm font-medium">
                                {user.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium">{user.name}</p>
                              <p className="text-sm text-gray-600">{user.email}</p>
                              <p className="text-xs text-gray-500">License: {user.licenseNumber}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Building className="h-4 w-4 text-gray-400" />
                            <span>{user.tenant}</span>
                          </div>
                        </TableCell>
                        <TableCell>{user.department}</TableCell>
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
                          {user.customizations ? (
                            <Badge variant="outline" className="text-orange-600">
                              <Settings className="h-3 w-3 mr-1" />
                              Custom
                            </Badge>
                          ) : (
                            <Badge variant="outline">
                              Standard
                            </Badge>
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
                              <DropdownMenuItem>
                                <Eye className="h-4 w-4 mr-2" />
                                View Profile
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Permissions
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Activity className="h-4 w-4 mr-2" />
                                View Activity
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Shield className="h-4 w-4 mr-2" />
                                Remove Role
                              </DropdownMenuItem>
                              {user.status === 'active' ? (
                                <DropdownMenuItem className="text-red-600">
                                  <UserX className="h-4 w-4 mr-2" />
                                  Suspend User
                                </DropdownMenuItem>
                              ) : (
                                <DropdownMenuItem className="text-green-600">
                                  <CheckCircle className="h-4 w-4 mr-2" />
                                  Activate User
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

        <TabsContent value="template" className="space-y-6">
          {/* Template Editor */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Template Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Role Name</label>
                  <Input value={roleTemplate.name} disabled={!editingTemplate} />
                </div>
                <div>
                  <label className="text-sm font-medium">Description</label>
                  <Input value={roleTemplate.description} disabled={!editingTemplate} />
                </div>
                <div>
                  <label className="text-sm font-medium">Category</label>
                  <Select value={roleTemplate.category} disabled={!editingTemplate}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Clinical">Clinical</SelectItem>
                      <SelectItem value="Administrative">Administrative</SelectItem>
                      <SelectItem value="Support">Support</SelectItem>
                      <SelectItem value="Management">Management</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Template Usage</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Users:</span>
                  <span className="font-medium">{roleTemplate.userCount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Active Users:</span>
                  <span className="font-medium text-green-600">
                    {roleUsers.filter(u => u.status === 'active').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">With Customizations:</span>
                  <span className="font-medium text-orange-600">
                    {roleUsers.filter(u => u.customizations).length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Permissions:</span>
                  <span className="font-medium">{roleTemplate.permissions.length}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Permissions Editor */}
          <Card>
            <CardHeader>
              <CardTitle>Template Permissions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {roleTemplate.permissions.map((permission) => (
                  <div key={permission} className="flex items-center space-x-3 p-3 border rounded-lg">
                    <Checkbox 
                      checked={true} 
                      disabled={!editingTemplate}
                    />
                    <div>
                      <p className="font-medium">
                        {permission.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </p>
                      <p className="text-xs text-gray-600">Template permission</p>
                    </div>
                  </div>
                ))}
              </div>
              
              {editingTemplate && (
                <div className="mt-4 pt-4 border-t">
                  <Button>
                    <UserPlus className="h-4 w-4 mr-2" />
                    Add Permission
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {editingTemplate && (
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setEditingTemplate(false)}>
                Cancel
              </Button>
              <Button onClick={() => { setEditingTemplate(false); toast.success("Template updated successfully"); }}>
                <Save className="h-4 w-4 mr-2" />
                Save Template
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Analytics Dashboard */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>User Growth Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <p className="text-gray-500">User growth chart would be displayed here</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Usage by Tenant</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {uniqueTenants.slice(0, 5).map((tenant, index) => {
                    const userCount = roleUsers.filter(u => u.tenantId === tenant.id).length;
                    const percentage = (userCount / roleUsers.length) * 100;
                    
                    return (
                      <div key={tenant.id} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{tenant.name}</span>
                          <span>{userCount} users ({percentage.toFixed(1)}%)</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Permission Usage</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <p className="text-gray-500">Permission usage chart would be displayed here</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Activity Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Daily Active Users:</span>
                  <span className="font-medium">1,247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Weekly Active Users:</span>
                  <span className="font-medium">5,892</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Avg Session Duration:</span>
                  <span className="font-medium">4.2 hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Most Used Permission:</span>
                  <span className="font-medium">Patient Records</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}