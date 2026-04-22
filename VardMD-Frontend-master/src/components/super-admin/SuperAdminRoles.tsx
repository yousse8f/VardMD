import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { 
  Users, 
  Search, 
  Plus,
  Edit,
  Shield,
  Crown,
  CreditCard,
  Headphones
} from "lucide-react";
import { toast } from "sonner";
import { AddSuperAdminPopup } from "./popups/AddSuperAdminPopup";
import { EditRolePopup } from "./popups/EditRolePopup";
import { PermissionsPopup } from "./popups/PermissionsPopup";

interface SuperAdmin {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'finance' | 'support';
  lastLogin: string;
  permissions: string[];
}

const mockAdmins: SuperAdmin[] = [
  {
    id: 'sa_001',
    name: 'Platform Owner',
    email: 'owner@vardmd.com',
    role: 'super_admin',
    lastLogin: '2024-01-28T09:00:00Z',
    permissions: ['full_access']
  },
  {
    id: 'sa_002',  
    name: 'Finance Manager',
    email: 'finance@vardmd.com',
    role: 'finance',
    lastLogin: '2024-01-27T16:30:00Z',
    permissions: ['billing', 'subscriptions', 'payments']
  },
  {
    id: 'sa_003',
    name: 'Support Lead',
    email: 'support@vardmd.com', 
    role: 'support',
    lastLogin: '2024-01-28T08:15:00Z',
    permissions: ['view_tenants', 'impersonate', 'tickets']
  }
];

export function SuperAdminRoles() {
  const [admins, setAdmins] = useState<SuperAdmin[]>(mockAdmins);
  const [showAddAdmin, setShowAddAdmin] = useState(false);
  const [showEditRole, setShowEditRole] = useState(false);
  const [showPermissions, setShowPermissions] = useState(false);
  const [selectedAdminId, setSelectedAdminId] = useState<string>('');

  const handleEditRole = (adminId: string) => {
    setSelectedAdminId(adminId);
    setShowEditRole(true);
  };

  const handleManagePermissions = (adminId: string) => {
    setSelectedAdminId(adminId);
    setShowPermissions(true);
  };

  const getSelectedAdmin = () => {
    return admins.find(admin => admin.id === selectedAdminId);
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'super_admin': return <Crown className="h-4 w-4" />;
      case 'finance': return <CreditCard className="h-4 w-4" />;
      case 'support': return <Headphones className="h-4 w-4" />;
      default: return <Users className="h-4 w-4" />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'super_admin': return 'bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-400 border-purple-200 dark:border-purple-800';
      case 'finance': return 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800';
      case 'support': return 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 border-blue-200 dark:border-blue-800';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Roles & Permissions</h1>
          <p className="text-muted-foreground">Manage super admin team access and permissions</p>
        </div>
        <Button onClick={() => setShowAddAdmin(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Super Admin
        </Button>
      </div>

      {/* Role Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Platform Owners</CardTitle>
            <Crown className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {admins.filter(a => a.role === 'super_admin').length}
            </div>
            <div className="text-xs text-muted-foreground">Full platform access</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Finance Team</CardTitle>
            <CreditCard className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {admins.filter(a => a.role === 'finance').length}
            </div>
            <div className="text-xs text-muted-foreground">Billing & subscriptions</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Support Team</CardTitle>
            <Headphones className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {admins.filter(a => a.role === 'support').length}
            </div>
            <div className="text-xs text-muted-foreground">Customer support</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Super Admin Team</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {admins.map((admin) => (
            <div key={admin.id} className="flex items-center justify-between p-4 border rounded-lg bg-card">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <h3 className="font-semibold">{admin.name}</h3>
                  <Badge className={getRoleColor(admin.role)}>
                    <div className="flex items-center space-x-1">
                      {getRoleIcon(admin.role)}
                      <span className="capitalize">{admin.role.replace('_', ' ')}</span>
                    </div>
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{admin.email}</p>
                <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground/70">
                  <span>Last login: {new Date(admin.lastLogin).toLocaleString()}</span>
                  <span>Permissions: {admin.permissions.join(', ')}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" onClick={() => handleEditRole(admin.id)}>
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleManagePermissions(admin.id)}>
                  <Shield className="h-4 w-4 mr-1" />
                  Permissions
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Popups */}
      <AddSuperAdminPopup
        open={showAddAdmin}
        onOpenChange={setShowAddAdmin}
      />
      
      <EditRolePopup
        open={showEditRole}
        onOpenChange={setShowEditRole}
        adminId={selectedAdminId}
      />
      
      <PermissionsPopup
        open={showPermissions}
        onOpenChange={setShowPermissions}
        adminId={selectedAdminId}
        adminName={getSelectedAdmin()?.name}
        adminRole={getSelectedAdmin()?.role}
      />
    </div>
  );
}