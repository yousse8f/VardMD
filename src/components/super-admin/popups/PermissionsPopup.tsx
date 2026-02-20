import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Checkbox } from "../../ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { 
  Shield,
  Crown, 
  CreditCard, 
  Headphones,
  Building,
  Users,
  Eye,
  Edit,
  Trash,
  Settings,
  BarChart,
  FileText,
  Lock,
  Unlock,
  AlertCircle
} from "lucide-react";
import { toast } from "sonner";

interface PermissionsPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  adminId?: string;
  adminName?: string;
  adminRole?: string;
}

interface Permission {
  id: string;
  name: string;
  description: string;
  category: 'platform' | 'tenant' | 'billing' | 'support' | 'security';
  level: 'view' | 'edit' | 'admin';
  dangerous?: boolean;
}

export function PermissionsPopup({ open, onOpenChange, adminId, adminName, adminRole }: PermissionsPopupProps) {
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [originalPermissions, setOriginalPermissions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const permissions: Permission[] = [
    // Platform Permissions
    { 
      id: 'platform_overview', 
      name: 'Platform Overview', 
      description: 'View platform-wide analytics, metrics, and system status', 
      category: 'platform', 
      level: 'view' 
    },
    { 
      id: 'platform_settings', 
      name: 'Platform Settings', 
      description: 'Modify global platform configuration and settings', 
      category: 'platform', 
      level: 'admin',
      dangerous: true
    },
    { 
      id: 'feature_toggles', 
      name: 'Feature Toggles', 
      description: 'Enable/disable platform features globally', 
      category: 'platform', 
      level: 'admin',
      dangerous: true
    },
    { 
      id: 'platform_audit', 
      name: 'Platform Audit Logs', 
      description: 'View comprehensive audit logs and system events', 
      category: 'platform', 
      level: 'view' 
    },
    
    // Tenant Management Permissions
    { 
      id: 'tenant_view', 
      name: 'View Tenants', 
      description: 'View tenant information and basic details', 
      category: 'tenant', 
      level: 'view' 
    },
    { 
      id: 'tenant_create', 
      name: 'Create Tenants', 
      description: 'Add new healthcare organizations to the platform', 
      category: 'tenant', 
      level: 'edit' 
    },
    { 
      id: 'tenant_manage', 
      name: 'Manage Tenants', 
      description: 'Edit tenant information, settings, and configurations', 
      category: 'tenant', 
      level: 'edit' 
    },
    { 
      id: 'tenant_suspend', 
      name: 'Suspend/Activate Tenants', 
      description: 'Suspend or reactivate tenant accounts', 
      category: 'tenant', 
      level: 'admin',
      dangerous: true
    },
    { 
      id: 'tenant_delete', 
      name: 'Delete Tenants', 
      description: 'Permanently delete tenant accounts and data', 
      category: 'tenant', 
      level: 'admin',
      dangerous: true
    },
    { 
      id: 'tenant_impersonate', 
      name: 'Impersonate Users', 
      description: 'Log in as tenant users for support purposes', 
      category: 'tenant', 
      level: 'admin',
      dangerous: true
    },
    
    // Billing & Finance Permissions
    { 
      id: 'billing_overview', 
      name: 'Billing Overview', 
      description: 'View billing analytics, revenue, and financial metrics', 
      category: 'billing', 
      level: 'view' 
    },
    { 
      id: 'subscription_view', 
      name: 'View Subscriptions', 
      description: 'View subscription plans and tenant billing information', 
      category: 'billing', 
      level: 'view' 
    },
    { 
      id: 'subscription_manage', 
      name: 'Manage Subscriptions', 
      description: 'Modify subscription plans, pricing, and billing cycles', 
      category: 'billing', 
      level: 'edit' 
    },
    { 
      id: 'invoice_generate', 
      name: 'Generate Invoices', 
      description: 'Create and send invoices to tenants', 
      category: 'billing', 
      level: 'edit' 
    },
    { 
      id: 'payment_process', 
      name: 'Process Payments', 
      description: 'Handle payment processing, refunds, and adjustments', 
      category: 'billing', 
      level: 'admin' 
    },
    
    // Support Permissions
    { 
      id: 'support_tickets', 
      name: 'Support Tickets', 
      description: 'View and manage customer support requests', 
      category: 'support', 
      level: 'edit' 
    },
    { 
      id: 'user_assistance', 
      name: 'User Assistance', 
      description: 'Assist users with account issues and technical problems', 
      category: 'support', 
      level: 'edit' 
    },
    { 
      id: 'system_monitoring', 
      name: 'System Monitoring', 
      description: 'Monitor system health, performance, and uptime', 
      category: 'support', 
      level: 'view' 
    },
    
    // Security Permissions
    { 
      id: 'security_overview', 
      name: 'Security Dashboard', 
      description: 'View security metrics, alerts, and compliance status', 
      category: 'security', 
      level: 'view' 
    },
    { 
      id: 'security_manage', 
      name: 'Security Management', 
      description: 'Manage security policies and access controls', 
      category: 'security', 
      level: 'admin',
      dangerous: true
    },
    { 
      id: 'admin_create', 
      name: 'Create Admins', 
      description: 'Create new super admin accounts', 
      category: 'security', 
      level: 'admin',
      dangerous: true
    },
    { 
      id: 'admin_manage', 
      name: 'Manage Admins', 
      description: 'Edit admin roles, permissions, and account settings', 
      category: 'security', 
      level: 'admin',
      dangerous: true
    }
  ];

  // Mock current permissions based on role
  const getRolePermissions = (role: string) => {
    switch (role) {
      case 'super_admin':
        return permissions.map(p => p.id);
      case 'finance':
        return permissions.filter(p => 
          p.category === 'billing' || 
          (p.category === 'platform' && p.level === 'view') ||
          (p.category === 'tenant' && p.level === 'view')
        ).map(p => p.id);
      case 'support':
        return permissions.filter(p => 
          p.category === 'support' || 
          (p.category === 'tenant' && !p.dangerous) ||
          (p.category === 'platform' && p.level === 'view')
        ).map(p => p.id);
      default:
        return [];
    }
  };

  useEffect(() => {
    if (open && adminRole) {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        const rolePermissions = getRolePermissions(adminRole);
        setSelectedPermissions(rolePermissions);
        setOriginalPermissions(rolePermissions);
        setLoading(false);
      }, 500);
    }
  }, [open, adminRole]);

  const togglePermission = (permissionId: string) => {
    setSelectedPermissions(prev => 
      prev.includes(permissionId)
        ? prev.filter(id => id !== permissionId)
        : [...prev, permissionId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('Updating permissions for admin:', { adminId, permissions: selectedPermissions });
    
    const addedPermissions = selectedPermissions.filter(p => !originalPermissions.includes(p));
    const removedPermissions = originalPermissions.filter(p => !selectedPermissions.includes(p));
    
    if (addedPermissions.length > 0 || removedPermissions.length > 0) {
      toast.success("Permissions updated successfully!");
    } else {
      toast.info("No changes made to permissions");
    }
    
    onOpenChange(false);
  };

  const groupedPermissions = permissions.reduce((acc, permission) => {
    if (!acc[permission.category]) {
      acc[permission.category] = [];
    }
    acc[permission.category].push(permission);
    return acc;
  }, {} as Record<string, Permission[]>);

  const categoryIcons = {
    platform: BarChart,
    tenant: Building,
    billing: CreditCard,
    support: Headphones,
    security: Shield
  };

  const categoryNames = {
    platform: 'Platform Management',
    tenant: 'Tenant Management', 
    billing: 'Billing & Finance',
    support: 'Support & Assistance',
    security: 'Security & Admin'
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'view': return <Eye className="h-3 w-3" />;
      case 'edit': return <Edit className="h-3 w-3" />;
      case 'admin': return <Crown className="h-3 w-3" />;
      default: return <Eye className="h-3 w-3" />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'view': return 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400';
      case 'edit': return 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400';
      case 'admin': return 'bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-400';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  if (loading) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl bg-background">
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  const hasChanges = JSON.stringify(selectedPermissions.sort()) !== JSON.stringify(originalPermissions.sort());
  const dangerousPermissions = selectedPermissions.filter(id => 
    permissions.find(p => p.id === id)?.dangerous
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-background">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Manage Permissions - {adminName}
          </DialogTitle>
          <DialogDescription>
            Configure specific permissions for this super admin account
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Current Role Info */}
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Current Role: {adminRole}</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedPermissions.length} permissions assigned
                  </p>
                </div>
                <div className="flex gap-2">
                  <Badge variant={hasChanges ? 'default' : 'secondary'}>
                    {hasChanges ? 'Modified' : 'Original'}
                  </Badge>
                  {dangerousPermissions.length > 0 && (
                    <Badge variant="destructive">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {dangerousPermissions.length} High-Risk
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Permissions by Category */}
          <div className="space-y-6">
            {Object.entries(groupedPermissions).map(([category, perms]) => {
              const Icon = categoryIcons[category as keyof typeof categoryIcons];
              const categoryCount = perms.filter(p => selectedPermissions.includes(p.id)).length;
              
              return (
                <Card key={category}>
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icon className="h-5 w-5" />
                        {categoryNames[category as keyof typeof categoryNames]}
                      </div>
                      <Badge variant="outline">
                        {categoryCount}/{perms.length} selected
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {perms.map((permission) => (
                      <div key={permission.id} className="flex items-start space-x-3 p-3 rounded-lg border bg-card">
                        <Checkbox
                          id={permission.id}
                          checked={selectedPermissions.includes(permission.id)}
                          onCheckedChange={() => togglePermission(permission.id)}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <label 
                              htmlFor={permission.id} 
                              className="font-medium cursor-pointer"
                            >
                              {permission.name}
                            </label>
                            <Badge className={getLevelColor(permission.level)}>
                              {getLevelIcon(permission.level)}
                              <span className="ml-1 capitalize">{permission.level}</span>
                            </Badge>
                            {permission.dangerous && (
                              <Badge variant="destructive" className="text-xs">
                                <AlertCircle className="h-3 w-3 mr-1" />
                                High Risk
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {permission.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Dangerous Permissions Warning */}
          {dangerousPermissions.length > 0 && (
            <Card className="border-orange-200 bg-orange-50 dark:bg-orange-950/20">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-orange-900 dark:text-orange-100">High-Risk Permissions Warning</h4>
                    <p className="text-sm text-orange-800 dark:text-orange-200 mt-1">
                      This admin has {dangerousPermissions.length} high-risk permissions that can affect platform security 
                      and stability. These permissions should only be granted to trusted administrators.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Permission Summary */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">{permissions.filter(p => selectedPermissions.includes(p.id) && p.level === 'view').length}</div>
                  <div className="text-xs text-muted-foreground">View Permissions</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">{permissions.filter(p => selectedPermissions.includes(p.id) && p.level === 'edit').length}</div>
                  <div className="text-xs text-muted-foreground">Edit Permissions</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">{permissions.filter(p => selectedPermissions.includes(p.id) && p.level === 'admin').length}</div>
                  <div className="text-xs text-muted-foreground">Admin Permissions</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-orange-600">{dangerousPermissions.length}</div>
                  <div className="text-xs text-muted-foreground">High-Risk Permissions</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Form Actions */}
          <div className="flex justify-end space-x-4 pt-6 border-t">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!hasChanges}>
              {hasChanges ? 'Update Permissions' : 'No Changes'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}