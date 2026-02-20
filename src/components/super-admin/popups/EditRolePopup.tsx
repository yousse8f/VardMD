import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Card, CardContent } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { 
  Edit,
  Crown, 
  CreditCard, 
  Headphones,
  Mail,
  Phone,
  Calendar,
  Shield
} from "lucide-react";
import { toast } from "sonner";

interface EditRolePopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  adminId?: string;
}

interface SuperAdmin {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  role: 'super_admin' | 'finance' | 'support';
  lastLogin: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export function EditRolePopup({ open, onOpenChange, adminId }: EditRolePopupProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    role: '',
    status: 'active'
  });

  const [loading, setLoading] = useState(false);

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

  // Mock data - in real app, this would fetch from API
  const mockAdminData: Record<string, SuperAdmin> = {
    'sa_001': {
      id: 'sa_001',
      firstName: 'Platform',
      lastName: 'Owner',
      email: 'owner@vardmd.com',
      phoneNumber: '+234 800 VARDMD',
      role: 'super_admin',
      lastLogin: '2024-01-28T09:00:00Z',
      status: 'active',
      createdAt: '2024-01-01T00:00:00Z'
    },
    'sa_002': {
      id: 'sa_002',
      firstName: 'Finance',
      lastName: 'Manager',
      email: 'finance@vardmd.com',
      phoneNumber: '+234 800 FINANCE',
      role: 'finance',
      lastLogin: '2024-01-27T16:30:00Z',
      status: 'active',
      createdAt: '2024-01-05T00:00:00Z'
    },
    'sa_003': {
      id: 'sa_003',
      firstName: 'Support',
      lastName: 'Lead',
      email: 'support@vardmd.com',
      phoneNumber: '+234 800 SUPPORT',
      role: 'support',
      lastLogin: '2024-01-28T08:15:00Z',
      status: 'active',
      createdAt: '2024-01-10T00:00:00Z'
    }
  };

  useEffect(() => {
    if (open && adminId) {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        const adminData = mockAdminData[adminId];
        if (adminData) {
          setFormData({
            firstName: adminData.firstName,
            lastName: adminData.lastName,
            email: adminData.email,
            phoneNumber: adminData.phoneNumber,
            role: adminData.role,
            status: adminData.status
          });
        }
        setLoading(false);
      }, 500);
    }
  }, [open, adminId]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.role) {
      toast.error("Please fill in all required fields");
      return;
    }

    console.log('Updating admin:', { adminId, ...formData });
    
    toast.success("Super admin updated successfully!");
    onOpenChange(false);
  };

  const getCurrentAdmin = () => {
    if (!adminId) return null;
    return mockAdminData[adminId];
  };

  const currentAdmin = getCurrentAdmin();

  if (loading) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-2xl bg-background">
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-background">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Edit className="h-5 w-5 text-primary" />
            Edit Super Admin
          </DialogTitle>
          <DialogDescription>
            Update super admin information and role assignment
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Current Info Display */}
          {currentAdmin && (
            <Card className="bg-muted/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Current Information</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm text-muted-foreground">Last login:</span>
                      <span className="text-sm">{new Date(currentAdmin.lastLogin).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Account created:</span>
                      <span className="text-sm">{new Date(currentAdmin.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <Badge variant={currentAdmin.status === 'active' ? 'default' : 'secondary'}>
                    {currentAdmin.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Personal Information */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Personal Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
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
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phoneNumber">Phone Number</Label>
                  <Input
                    id="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Role and Status */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Role & Status
              </h3>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Current Role *</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {roles.map((role) => {
                      const Icon = role.icon;
                      return (
                        <div
                          key={role.id}
                          className={`border rounded-lg p-3 cursor-pointer transition-all ${
                            formData.role === role.id
                              ? 'border-primary bg-primary/5'
                              : 'border-border hover:border-primary/50'
                          }`}
                          onClick={() => handleInputChange('role', role.id)}
                        >
                          <Badge className={`${role.color} mb-2`}>
                            <Icon className="h-3 w-3 mr-1" />
                            {role.name}
                          </Badge>
                          <p className="text-xs text-muted-foreground">{role.description}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Account Status</Label>
                  <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Warning for Role Changes */}
          {currentAdmin && formData.role !== currentAdmin.role && (
            <Card className="border-orange-200 bg-orange-50 dark:bg-orange-950/20">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <Shield className="h-5 w-5 text-orange-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-orange-900 dark:text-orange-100">Role Change Warning</h4>
                    <p className="text-sm text-orange-800 dark:text-orange-200 mt-1">
                      Changing the role will automatically update the user's permissions. 
                      This action will take effect immediately upon saving.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Form Actions */}
          <div className="flex justify-end space-x-4 pt-6 border-t">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Update Admin
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}