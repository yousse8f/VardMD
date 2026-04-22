import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Card, CardContent } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { 
  UserPlus, 
  Crown, 
  CreditCard, 
  Headphones,
  Shield,
  Eye,
  Key,
  Mail,
  Phone
} from "lucide-react";
import { toast } from "sonner";

interface AddSuperAdminPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Permission {
  id: string;
  name: string;
  description: string;
  category: 'platform' | 'tenant' | 'billing' | 'support';
}

export function AddSuperAdminPopup({ open, onOpenChange }: AddSuperAdminPopupProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    role: '',
    password: '',
    confirmPassword: ''
  });

  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [generatePassword, setGeneratePassword] = useState(true);

  const roles = [
    { 
      id: 'super_admin', 
      name: 'Platform Owner', 
      icon: Crown, 
      color: 'bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-400',
      description: 'Full platform access with all permissions'
    },
    { 
      id: 'finance', 
      name: 'Finance Manager', 
      icon: CreditCard, 
      color: 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400',
      description: 'Billing, subscriptions, and financial operations'
    },
    { 
      id: 'support', 
      name: 'Support Manager', 
      icon: Headphones, 
      color: 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400',
      description: 'Customer support and tenant assistance'
    }
  ];

  const permissions: Permission[] = [
    // Platform Permissions
    { id: 'platform_overview', name: 'Platform Overview', description: 'View platform-wide analytics and metrics', category: 'platform' },
    { id: 'platform_settings', name: 'Platform Settings', description: 'Modify global platform settings', category: 'platform' },
    { id: 'feature_toggles', name: 'Feature Toggles', description: 'Enable/disable platform features', category: 'platform' },
    { id: 'platform_audit', name: 'Platform Audit', description: 'View comprehensive audit logs', category: 'platform' },
    
    // Tenant Permissions
    { id: 'tenant_create', name: 'Create Tenants', description: 'Add new healthcare organizations', category: 'tenant' },
    { id: 'tenant_manage', name: 'Manage Tenants', description: 'Edit tenant information and settings', category: 'tenant' },
    { id: 'tenant_suspend', name: 'Suspend Tenants', description: 'Suspend or reactivate tenant accounts', category: 'tenant' },
    { id: 'tenant_impersonate', name: 'Impersonate Users', description: 'Log in as tenant users for support', category: 'tenant' },
    
    // Billing Permissions
    { id: 'billing_overview', name: 'Billing Overview', description: 'View billing analytics and revenue', category: 'billing' },
    { id: 'subscription_manage', name: 'Manage Subscriptions', description: 'Modify subscription plans and pricing', category: 'billing' },
    { id: 'invoice_generate', name: 'Generate Invoices', description: 'Create and send invoices to tenants', category: 'billing' },
    { id: 'payment_process', name: 'Process Payments', description: 'Handle payment processing and refunds', category: 'billing' },
    
    // Support Permissions
    { id: 'support_tickets', name: 'Support Tickets', description: 'View and manage support requests', category: 'support' },
    { id: 'user_assistance', name: 'User Assistance', description: 'Assist users with account issues', category: 'support' },
    { id: 'system_monitoring', name: 'System Monitoring', description: 'Monitor system health and performance', category: 'support' }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRoleChange = (roleId: string) => {
    handleInputChange('role', roleId);
    
    // Auto-select permissions based on role
    if (roleId === 'super_admin') {
      setSelectedPermissions(permissions.map(p => p.id));
    } else if (roleId === 'finance') {
      setSelectedPermissions(permissions.filter(p => 
        p.category === 'billing' || p.category === 'platform'
      ).map(p => p.id));
    } else if (roleId === 'support') {
      setSelectedPermissions(permissions.filter(p => 
        p.category === 'support' || p.category === 'tenant'
      ).map(p => p.id));
    }
  };

  const togglePermission = (permissionId: string) => {
    setSelectedPermissions(prev => 
      prev.includes(permissionId)
        ? prev.filter(id => id !== permissionId)
        : [...prev, permissionId]
    );
  };

  const generateRandomPassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.role) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!generatePassword && formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    // Generate password if needed
    const finalPassword = generatePassword ? generateRandomPassword() : formData.password;

    // Create super admin object
    const adminData = {
      ...formData,
      password: finalPassword,
      permissions: selectedPermissions,
      createdAt: new Date().toISOString(),
      status: 'active'
    };

    console.log('Creating super admin:', adminData);
    
    if (generatePassword) {
      toast.success(`Super admin created! Password: ${finalPassword}`, {
        duration: 10000,
        description: "Please save this password and share it securely with the new admin."
      });
    } else {
      toast.success("Super admin created successfully!");
    }
    
    onOpenChange(false);
    
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      role: '',
      password: '',
      confirmPassword: ''
    });
    setSelectedPermissions([]);
    setGeneratePassword(true);
  };

  const groupedPermissions = permissions.reduce((acc, permission) => {
    if (!acc[permission.category]) {
      acc[permission.category] = [];
    }
    acc[permission.category].push(permission);
    return acc;
  }, {} as Record<string, Permission[]>);

  const categoryIcons = {
    platform: Shield,
    tenant: Crown,
    billing: CreditCard,
    support: Headphones
  };

  const categoryNames = {
    platform: 'Platform Management',
    tenant: 'Tenant Management', 
    billing: 'Billing & Finance',
    support: 'Support & Assistance'
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-background">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-primary" />
            Add New Super Admin
          </DialogTitle>
          <DialogDescription>
            Create a new super admin account with specific roles and permissions
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <UserPlus className="h-4 w-4" />
                Personal Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    placeholder="John"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    placeholder="Doe"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="john.doe@vardmd.com"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phoneNumber">Phone Number</Label>
                  <Input
                    id="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                    placeholder="+234 xxx xxx xxxx"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Role Selection */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold">Role Assignment *</h3>
              <p className="text-sm text-muted-foreground">Select the admin role and associated permissions</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {roles.map((role) => {
                  const Icon = role.icon;
                  return (
                    <div
                      key={role.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${
                        formData.role === role.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                      onClick={() => handleRoleChange(role.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Badge className={role.color}>
                          <Icon className="h-3 w-3 mr-1" />
                          {role.name}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{role.description}</p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Password Settings */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Key className="h-4 w-4" />
                Password Settings
              </h3>
              
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="generatePassword"
                  checked={generatePassword}
                  onCheckedChange={setGeneratePassword}
                />
                <Label htmlFor="generatePassword">Generate secure password automatically</Label>
              </div>
              
              {!generatePassword && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">Password *</Label>
                    <Input
                      id="password"
                      type="password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      placeholder="Enter secure password"
                      required={!generatePassword}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password *</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      placeholder="Confirm password"
                      required={!generatePassword}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Permissions */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold">Specific Permissions</h3>
              <p className="text-sm text-muted-foreground">
                Permissions are auto-selected based on role, but you can customize them
              </p>
              
              <div className="space-y-6">
                {Object.entries(groupedPermissions).map(([category, perms]) => {
                  const Icon = categoryIcons[category as keyof typeof categoryIcons];
                  return (
                    <div key={category} className="space-y-3">
                      <h4 className="font-medium flex items-center gap-2">
                        <Icon className="h-4 w-4" />
                        {categoryNames[category as keyof typeof categoryNames]}
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {perms.map((permission) => (
                          <div key={permission.id} className="flex items-start space-x-3">
                            <Checkbox
                              id={permission.id}
                              checked={selectedPermissions.includes(permission.id)}
                              onCheckedChange={() => togglePermission(permission.id)}
                            />
                            <div className="flex-1">
                              <Label 
                                htmlFor={permission.id} 
                                className="text-sm font-medium cursor-pointer"
                              >
                                {permission.name}
                              </Label>
                              <p className="text-xs text-muted-foreground">
                                {permission.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Form Actions */}
          <div className="flex justify-end space-x-4 pt-6 border-t">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Create Super Admin
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}