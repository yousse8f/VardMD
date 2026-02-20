import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Switch } from "../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Checkbox } from "../ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { 
  ArrowLeft, 
  Users, 
  UserCog, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  Shield,
  Key,
  Clock,
  AlertTriangle,
  CheckCircle,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Lock,
  Unlock
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface UserRoleManagementProps {
  onBack: () => void;
}

export function UserRoleManagement({ onBack }: UserRoleManagementProps) {
  const [activeTab, setActiveTab] = useState("users");
  const [hasChanges, setHasChanges] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [editingRole, setEditingRole] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Mock users data
  const [users, setUsers] = useState([
    {
      id: "USR001",
      employeeId: "EMP001",
      firstName: "Dr. Adaora",
      lastName: "Okafor",
      email: "adaora.okafor@lagomed.ng",
      phone: "+234-803-123-4567",
      role: "Doctor",
      department: "Internal Medicine",
      licenseNumber: "MED-12345",
      isActive: true,
      lastLogin: "2024-01-15 08:30",
      avatar: "/avatars/adaora.jpg",
      permissions: ["VIEW_PATIENTS", "PRESCRIBE_MEDICATION", "ORDER_LABS", "ADMIT_PATIENTS"]
    },
    {
      id: "USR002", 
      employeeId: "EMP002",
      firstName: "Nurse Fatima",
      lastName: "Abdullahi",
      email: "fatima.abdullahi@lagomed.ng",
      phone: "+234-805-234-5678",
      role: "Nurse",
      department: "Critical Care",
      licenseNumber: "NUR-67890",
      isActive: true,
      lastLogin: "2024-01-15 07:15",
      avatar: "/avatars/fatima.jpg",
      permissions: ["VIEW_PATIENTS", "RECORD_VITALS", "MEDICATION_ADMIN", "DISCHARGE_PLANNING"]
    },
    {
      id: "USR003",
      employeeId: "EMP003", 
      firstName: "Pharmacist Chuka",
      lastName: "Eze",
      email: "chuka.eze@lagomed.ng",
      phone: "+234-807-345-6789",
      role: "Pharmacist",
      department: "Pharmacy",
      licenseNumber: "PHM-24680",
      isActive: true,
      lastLogin: "2024-01-14 16:45",
      avatar: "/avatars/chuka.jpg",
      permissions: ["VIEW_PRESCRIPTIONS", "DISPENSE_MEDICATION", "INVENTORY_MANAGEMENT", "DRUG_INTERACTION_CHECK"]
    },
    {
      id: "USR004",
      employeeId: "EMP004",
      firstName: "Lab Tech Blessing",
      lastName: "Okonkwo", 
      email: "blessing.okonkwo@lagomed.ng",
      phone: "+234-809-456-7890",
      role: "Lab Technician",
      department: "Laboratory",
      licenseNumber: "LAB-13579",
      isActive: false,
      lastLogin: "2024-01-10 14:20",
      avatar: "/avatars/blessing.jpg",
      permissions: ["VIEW_LAB_ORDERS", "RECORD_RESULTS", "SPECIMEN_COLLECTION", "QUALITY_CONTROL"]
    },
    {
      id: "USR005",
      employeeId: "EMP005",
      firstName: "Admin Mohammed",
      lastName: "Usman",
      email: "mohammed.usman@lagomed.ng", 
      phone: "+234-811-567-8901",
      role: "EMR Admin",
      department: "Administration",
      licenseNumber: "",
      isActive: true,
      lastLogin: "2024-01-15 09:00",
      avatar: "/avatars/mohammed.jpg",
      permissions: ["SYSTEM_ADMIN", "USER_MANAGEMENT", "BILLING_MANAGEMENT", "REPORT_GENERATION", "HOSPITAL_OPS", "EMR_PORTAL_ACCESS"]
    }
  ]);

  // Mock roles data
  const [roles, setRoles] = useState([
    {
      id: "ROLE001",
      name: "Doctor",
      description: "Licensed medical practitioners",
      department: "Clinical",
      userCount: 45,
      isActive: true,
      permissions: [
        "VIEW_PATIENTS", "EDIT_PATIENTS", "PRESCRIBE_MEDICATION", "ORDER_LABS", 
        "ORDER_IMAGING", "ADMIT_PATIENTS", "DISCHARGE_PATIENTS", "SURGERY_SCHEDULING",
        "CLINICAL_NOTES", "CONSULTATION_MANAGEMENT"
      ],
      restrictions: {
        workingHours: "24/7",
        maxPatients: 50,
        approvalRequired: false
      }
    },
    {
      id: "ROLE002",
      name: "Nurse", 
      description: "Registered nursing staff",
      department: "Clinical",
      userCount: 128,
      isActive: true,
      permissions: [
        "VIEW_PATIENTS", "RECORD_VITALS", "MEDICATION_ADMIN", "PATIENT_CARE",
        "DISCHARGE_PLANNING", "PATIENT_EDUCATION", "WOUND_CARE", "IV_MANAGEMENT"
      ],
      restrictions: {
        workingHours: "Shift-based",
        maxPatients: 15,
        approvalRequired: true
      }
    },
    {
      id: "ROLE003",
      name: "Pharmacist",
      description: "Licensed pharmacy practitioners", 
      department: "Pharmacy",
      userCount: 12,
      isActive: true,
      permissions: [
        "VIEW_PRESCRIPTIONS", "DISPENSE_MEDICATION", "DRUG_INTERACTION_CHECK",
        "INVENTORY_MANAGEMENT", "PHARMACY_REPORTS", "PATIENT_COUNSELING"
      ],
      restrictions: {
        workingHours: "8AM-10PM",
        maxPatients: null,
        approvalRequired: false
      }
    },
    {
      id: "ROLE004", 
      name: "Lab Technician",
      description: "Laboratory testing staff",
      department: "Laboratory",
      userCount: 28,
      isActive: true,
      permissions: [
        "VIEW_LAB_ORDERS", "SPECIMEN_COLLECTION", "RECORD_RESULTS",
        "QUALITY_CONTROL", "LAB_REPORTS", "EQUIPMENT_MAINTENANCE"
      ],
      restrictions: {
        workingHours: "24/7",
        maxPatients: null,
        approvalRequired: true
      }
    },
    {
      id: "ROLE005",
      name: "EMR Admin",
      description: "EMR system administrators with full access to hospital operations",
      department: "Administration", 
      userCount: 8,
      isActive: true,
      permissions: [
        "SYSTEM_ADMIN", "USER_MANAGEMENT", "ROLE_MANAGEMENT", "BILLING_MANAGEMENT",
        "REPORT_GENERATION", "AUDIT_LOGS", "BACKUP_RESTORE", "SYSTEM_SETTINGS",
        "HOSPITAL_OPS", "WARD_MANAGEMENT", "ADMISSIONS_MANAGEMENT", "EMR_PORTAL_ACCESS"
      ],
      restrictions: {
        workingHours: "Business hours",
        maxPatients: null,
        approvalRequired: false
      }
    }
  ]);

  const allPermissions = [
    { id: "VIEW_PATIENTS", name: "View Patients", category: "Patient Management" },
    { id: "EDIT_PATIENTS", name: "Edit Patient Records", category: "Patient Management" },
    { id: "PRESCRIBE_MEDICATION", name: "Prescribe Medication", category: "Clinical" },
    { id: "ORDER_LABS", name: "Order Lab Tests", category: "Clinical" },
    { id: "ORDER_IMAGING", name: "Order Imaging", category: "Clinical" },
    { id: "ADMIT_PATIENTS", name: "Admit Patients", category: "Clinical" },
    { id: "DISCHARGE_PATIENTS", name: "Discharge Patients", category: "Clinical" },
    { id: "SURGERY_SCHEDULING", name: "Schedule Surgery", category: "Clinical" },
    { id: "CLINICAL_NOTES", name: "Clinical Documentation", category: "Clinical" },
    { id: "CONSULTATION_MANAGEMENT", name: "Manage Consultations", category: "Clinical" },
    { id: "RECORD_VITALS", name: "Record Vital Signs", category: "Nursing" },
    { id: "MEDICATION_ADMIN", name: "Administer Medication", category: "Nursing" },
    { id: "PATIENT_CARE", name: "Patient Care Activities", category: "Nursing" },
    { id: "DISCHARGE_PLANNING", name: "Discharge Planning", category: "Nursing" },
    { id: "PATIENT_EDUCATION", name: "Patient Education", category: "Nursing" },
    { id: "WOUND_CARE", name: "Wound Care Management", category: "Nursing" },
    { id: "IV_MANAGEMENT", name: "IV Management", category: "Nursing" },
    { id: "VIEW_PRESCRIPTIONS", name: "View Prescriptions", category: "Pharmacy" },
    { id: "DISPENSE_MEDICATION", name: "Dispense Medication", category: "Pharmacy" },
    { id: "DRUG_INTERACTION_CHECK", name: "Drug Interaction Checks", category: "Pharmacy" },
    { id: "INVENTORY_MANAGEMENT", name: "Inventory Management", category: "Pharmacy" },
    { id: "PHARMACY_REPORTS", name: "Pharmacy Reports", category: "Pharmacy" },
    { id: "PATIENT_COUNSELING", name: "Patient Counseling", category: "Pharmacy" },
    { id: "VIEW_LAB_ORDERS", name: "View Lab Orders", category: "Laboratory" },
    { id: "SPECIMEN_COLLECTION", name: "Specimen Collection", category: "Laboratory" },
    { id: "RECORD_RESULTS", name: "Record Lab Results", category: "Laboratory" },
    { id: "QUALITY_CONTROL", name: "Quality Control", category: "Laboratory" },
    { id: "LAB_REPORTS", name: "Laboratory Reports", category: "Laboratory" },
    { id: "EQUIPMENT_MAINTENANCE", name: "Equipment Maintenance", category: "Laboratory" },
    { id: "SYSTEM_ADMIN", name: "System Administration", category: "Administration" },
    { id: "USER_MANAGEMENT", name: "User Management", category: "Administration" },
    { id: "ROLE_MANAGEMENT", name: "Role Management", category: "Administration" },
    { id: "BILLING_MANAGEMENT", name: "Billing Management", category: "Administration" },
    { id: "REPORT_GENERATION", name: "Report Generation", category: "Administration" },
    { id: "AUDIT_LOGS", name: "View Audit Logs", category: "Administration" },
    { id: "BACKUP_RESTORE", name: "Backup & Restore", category: "Administration" },
    { id: "SYSTEM_SETTINGS", name: "System Settings", category: "Administration" }
  ];

  const filteredUsers = users.filter(user => 
    user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSaveUser = () => {
    toast.success("User saved successfully");
    setShowUserModal(false);
    setEditingUser(null);
    setHasChanges(true);
  };

  const handleSaveRole = () => {
    toast.success("Role saved successfully");
    setShowRoleModal(false);
    setEditingRole(null);
    setHasChanges(true);
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter(u => u.id !== userId));
    toast.success("User removed successfully");
    setHasChanges(true);
  };

  const handleDeleteRole = (roleId: string) => {
    setRoles(roles.filter(r => r.id !== roleId));
    toast.success("Role removed successfully");
    setHasChanges(true);
  };

  const handleToggleUserStatus = (userId: string) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, isActive: !user.isActive } : user
    ));
    const user = users.find(u => u.id === userId);
    toast.success(`User ${user?.isActive ? 'deactivated' : 'activated'} successfully`);
    setHasChanges(true);
  };

  const handleSaveAll = () => {
    toast.success("All user and role settings saved successfully");
    setHasChanges(false);
  };

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <div className="h-6 w-px bg-gray-300" />
              <div>
                <h3 className="font-medium">User & Role Management</h3>
                <p className="text-sm text-gray-500">Manage staff access, roles, and permissions for Lagos Medical Centre</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {hasChanges && (
                <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                  Unsaved Changes
                </Badge>
              )}
              <Button onClick={handleSaveAll} disabled={!hasChanges} className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Save All Changes
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{users.filter(u => u.isActive).length}</div>
                <div className="text-sm text-gray-500">Active Users</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Shield className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{roles.filter(r => r.isActive).length}</div>
                <div className="text-sm text-gray-500">Active Roles</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Clock className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{users.filter(u => u.lastLogin?.includes('2024-01-15')).length}</div>
                <div className="text-sm text-gray-500">Online Today</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{users.filter(u => !u.isActive).length}</div>
                <div className="text-sm text-gray-500">Inactive Users</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* User & Role Management Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="users" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Users
          </TabsTrigger>
          <TabsTrigger value="roles" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Roles
          </TabsTrigger>
          <TabsTrigger value="permissions" className="flex items-center gap-2">
            <Key className="h-4 w-4" />
            Permissions
          </TabsTrigger>
        </TabsList>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Staff Members</CardTitle>
                  <CardDescription>
                    Manage hospital staff accounts and access
                  </CardDescription>
                </div>
                <Button onClick={() => setShowUserModal(true)} className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add User
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {/* Search and Filter */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-40">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="doctor">Doctors</SelectItem>
                    <SelectItem value="nurse">Nurses</SelectItem>
                    <SelectItem value="pharmacist">Pharmacists</SelectItem>
                    <SelectItem value="lab">Lab Technicians</SelectItem>
                    <SelectItem value="admin">Administrators</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Employee ID</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>License</TableHead>
                    <TableHead>Last Login</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback>
                              {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{user.firstName} {user.lastName}</div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{user.employeeId}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{user.role}</Badge>
                      </TableCell>
                      <TableCell className="text-sm">{user.department}</TableCell>
                      <TableCell className="text-sm">
                        {user.licenseNumber || <span className="text-gray-400">N/A</span>}
                      </TableCell>
                      <TableCell className="text-sm">{user.lastLogin}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {user.isActive ? (
                            <Badge variant="default" className="bg-green-50 text-green-700">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Active
                            </Badge>
                          ) : (
                            <Badge variant="secondary" className="bg-red-50 text-red-700">
                              <AlertTriangle className="h-3 w-3 mr-1" />
                              Inactive
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              setEditingUser(user);
                              setShowUserModal(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleToggleUserStatus(user.id)}
                          >
                            {user.isActive ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Roles Tab */}
        <TabsContent value="roles" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>System Roles</CardTitle>
                  <CardDescription>
                    Define roles and their associated permissions
                  </CardDescription>
                </div>
                <Button onClick={() => setShowRoleModal(true)} className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Role
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Role</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Users</TableHead>
                    <TableHead>Permissions</TableHead>
                    <TableHead>Restrictions</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {roles.map((role) => (
                    <TableRow key={role.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{role.name}</div>
                          <div className="text-sm text-gray-500">{role.description}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{role.department}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="text-sm font-medium">{role.userCount}</div>
                          <div className="text-xs text-gray-500">users</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="text-sm font-medium">{role.permissions.length}</div>
                          <div className="text-xs text-gray-500">permissions</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">
                        <div className="space-y-1">
                          <div>Hours: {role.restrictions.workingHours}</div>
                          {role.restrictions.maxPatients && (
                            <div>Max patients: {role.restrictions.maxPatients}</div>
                          )}
                          {role.restrictions.approvalRequired && (
                            <div className="text-orange-600">Approval required</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        {role.isActive ? (
                          <Badge variant="default" className="bg-green-50 text-green-700">Active</Badge>
                        ) : (
                          <Badge variant="secondary">Inactive</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              setEditingRole(role);
                              setShowRoleModal(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDeleteRole(role.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Permissions Tab */}
        <TabsContent value="permissions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Permission Matrix</CardTitle>
              <CardDescription>View and manage permissions by category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {["Patient Management", "Clinical", "Nursing", "Pharmacy", "Laboratory", "Administration"].map(category => (
                  <div key={category}>
                    <h4 className="font-medium mb-3 text-lg">{category}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {allPermissions
                        .filter(permission => permission.category === category)
                        .map(permission => (
                          <div key={permission.id} className="p-3 border rounded-lg">
                            <div className="font-medium text-sm">{permission.name}</div>
                            <div className="text-xs text-gray-500 mt-1">
                              Used in {roles.filter(role => role.permissions.includes(permission.id)).length} roles
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add/Edit User Modal */}
      {showUserModal && (
        <Dialog open={showUserModal} onOpenChange={setShowUserModal}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingUser ? 'Edit User' : 'Add New User'}
              </DialogTitle>
              <DialogDescription>
                Configure user account details and access permissions
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>First Name</Label>
                  <Input placeholder="e.g., Adaora" defaultValue={editingUser?.firstName} />
                </div>
                <div>
                  <Label>Last Name</Label>
                  <Input placeholder="e.g., Okafor" defaultValue={editingUser?.lastName} />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Email</Label>
                  <Input type="email" placeholder="user@lagomed.ng" defaultValue={editingUser?.email} />
                </div>
                <div>
                  <Label>Phone</Label>
                  <Input placeholder="+234-XXX-XXX-XXXX" defaultValue={editingUser?.phone} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Employee ID</Label>
                  <Input placeholder="EMP001" defaultValue={editingUser?.employeeId} />
                </div>
                <div>
                  <Label>License Number</Label>
                  <Input placeholder="License number (if applicable)" defaultValue={editingUser?.licenseNumber} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Role</Label>
                  <Select defaultValue={editingUser?.role}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.filter(role => role.isActive).map(role => (
                        <SelectItem key={role.id} value={role.name}>
                          {role.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Department</Label>
                  <Select defaultValue={editingUser?.department}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Internal Medicine">Internal Medicine</SelectItem>
                      <SelectItem value="Surgery">Surgery</SelectItem>
                      <SelectItem value="Pediatrics">Pediatrics</SelectItem>
                      <SelectItem value="Obstetrics & Gynecology">Obstetrics & Gynecology</SelectItem>
                      <SelectItem value="Critical Care">Critical Care</SelectItem>
                      <SelectItem value="Pharmacy">Pharmacy</SelectItem>
                      <SelectItem value="Laboratory">Laboratory</SelectItem>
                      <SelectItem value="Radiology">Radiology</SelectItem>
                      <SelectItem value="Administration">Administration</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch id="user-active" defaultChecked={editingUser?.isActive} />
                <Label htmlFor="user-active">User account is active</Label>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowUserModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveUser}>
                  {editingUser ? 'Update' : 'Create'} User
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Add/Edit Role Modal */}
      {showRoleModal && (
        <Dialog open={showRoleModal} onOpenChange={setShowRoleModal}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingRole ? 'Edit Role' : 'Add New Role'}
              </DialogTitle>
              <DialogDescription>
                Define role properties and assign permissions
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Role Name</Label>
                  <Input placeholder="e.g., Radiologist" defaultValue={editingRole?.name} />
                </div>
                <div>
                  <Label>Department</Label>
                  <Select defaultValue={editingRole?.department}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Clinical">Clinical</SelectItem>
                      <SelectItem value="Nursing">Nursing</SelectItem>
                      <SelectItem value="Pharmacy">Pharmacy</SelectItem>
                      <SelectItem value="Laboratory">Laboratory</SelectItem>
                      <SelectItem value="Radiology">Radiology</SelectItem>
                      <SelectItem value="Administration">Administration</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Description</Label>
                <Input placeholder="Brief description of the role" defaultValue={editingRole?.description} />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Working Hours</Label>
                  <Select defaultValue={editingRole?.restrictions?.workingHours}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="24/7">24/7</SelectItem>
                      <SelectItem value="Business hours">Business hours (8AM-5PM)</SelectItem>
                      <SelectItem value="Extended hours">Extended hours (7AM-8PM)</SelectItem>
                      <SelectItem value="Shift-based">Shift-based</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Max Patients</Label>
                  <Input type="number" placeholder="e.g., 15" defaultValue={editingRole?.restrictions?.maxPatients || ""} />
                </div>
                <div className="flex items-center space-x-2 pt-6">
                  <Switch id="approval-required" defaultChecked={editingRole?.restrictions?.approvalRequired} />
                  <Label htmlFor="approval-required">Approval required</Label>
                </div>
              </div>

              <div>
                <Label className="text-base font-medium">Permissions</Label>
                <div className="mt-3 space-y-4">
                  {["Patient Management", "Clinical", "Nursing", "Pharmacy", "Laboratory", "Administration"].map(category => (
                    <div key={category}>
                      <h4 className="font-medium mb-2">{category}</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {allPermissions
                          .filter(permission => permission.category === category)
                          .map(permission => (
                            <div key={permission.id} className="flex items-center space-x-2">
                              <Checkbox 
                                id={permission.id}
                                defaultChecked={editingRole?.permissions?.includes(permission.id)}
                              />
                              <Label htmlFor={permission.id} className="text-sm">
                                {permission.name}
                              </Label>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch id="role-active" defaultChecked={editingRole?.isActive} />
                <Label htmlFor="role-active">Role is active</Label>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowRoleModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveRole}>
                  {editingRole ? 'Update' : 'Create'} Role
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}