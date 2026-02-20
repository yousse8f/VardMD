import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Switch } from "../../ui/switch";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { Checkbox } from "../../ui/checkbox";
import { toast } from "sonner@2.0.3";
import { 
  UserPlus, 
  Shield, 
  ArrowLeft,
  Save,
  Mail,
  Phone,
  User,
  Key,
  AlertCircle,
  CheckCircle,
  Eye,
  EyeOff
} from "lucide-react";

interface AddSuperAdminProps {
  onBack: () => void;
  onSave?: (adminData: any) => void;
}

export function AddSuperAdmin({ onBack, onSave }: AddSuperAdminProps) {
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    jobTitle: "",
    department: "",
    
    // Account Configuration
    username: "",
    temporaryPassword: "",
    requirePasswordChange: true,
    enableMFA: true,
    
    // Role & Permissions
    role: "",
    accessLevel: "",
    permissions: [] as string[],
    
    // Account Settings
    accountActive: true,
    emailNotifications: true,
    smsNotifications: false,
    
    // Additional Information
    notes: "",
    reportingManager: "",
    startDate: new Date().toISOString().split('T')[0]
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const superAdminRoles = [
    {
      id: 'super-admin-owner',
      name: 'Super Admin Owner',
      description: 'Full platform control with all administrative privileges',
      level: 'owner',
      permissions: ['all']
    },
    {
      id: 'platform-admin',
      name: 'Platform Administrator',
      description: 'Platform management with tenant oversight capabilities',
      level: 'admin',
      permissions: ['tenant_management', 'user_management', 'billing_oversight', 'compliance_management']
    },
    {
      id: 'compliance-officer',
      name: 'Compliance Officer',
      description: 'Compliance monitoring and audit management',
      level: 'officer',
      permissions: ['audit_logs', 'compliance_management', 'security_oversight', 'incident_management']
    },
    {
      id: 'support-lead',
      name: 'Support Lead',
      description: 'Customer support and technical assistance',
      level: 'support',
      permissions: ['tenant_support', 'user_support', 'technical_issues', 'support_tickets']
    },
    {
      id: 'security-admin',
      name: 'Security Administrator',
      description: 'Security management and threat response',
      level: 'security',
      permissions: ['security_management', 'access_control', 'threat_monitoring', 'incident_response']
    },
    {
      id: 'billing-admin',
      name: 'Billing Administrator',
      description: 'Financial operations and subscription management',
      level: 'billing',
      permissions: ['billing_management', 'subscription_management', 'financial_reports', 'payment_processing']
    }
  ];

  const allPermissions = [
    { category: 'Platform Management', permissions: [
      { id: 'tenant_management', name: 'Tenant Management', description: 'Create, modify, and manage tenant accounts' },
      { id: 'platform_settings', name: 'Platform Settings', description: 'Configure platform-wide settings' },
      { id: 'global_dashboard', name: 'Global Dashboard', description: 'Access to platform overview and analytics' }
    ]},
    { category: 'User Management', permissions: [
      { id: 'user_management', name: 'User Management', description: 'Manage platform users and their access' },
      { id: 'role_management', name: 'Role Management', description: 'Create and modify user roles' },
      { id: 'access_control', name: 'Access Control', description: 'Manage user permissions and restrictions' }
    ]},
    { category: 'Compliance & Security', permissions: [
      { id: 'compliance_management', name: 'Compliance Management', description: 'Manage regulatory compliance' },
      { id: 'audit_logs', name: 'Audit Logs', description: 'Access and review audit trails' },
      { id: 'security_management', name: 'Security Management', description: 'Security configuration and monitoring' },
      { id: 'incident_management', name: 'Incident Management', description: 'Handle security incidents and breaches' }
    ]},
    { category: 'Financial Operations', permissions: [
      { id: 'billing_management', name: 'Billing Management', description: 'Manage tenant billing and invoicing' },
      { id: 'subscription_management', name: 'Subscription Management', description: 'Handle subscription plans and changes' },
      { id: 'financial_reports', name: 'Financial Reports', description: 'Access financial analytics and reports' }
    ]},
    { category: 'Support Operations', permissions: [
      { id: 'tenant_support', name: 'Tenant Support', description: 'Provide support to tenant administrators' },
      { id: 'user_support', name: 'User Support', description: 'Assist users with technical issues' },
      { id: 'support_tickets', name: 'Support Tickets', description: 'Manage support ticket system' }
    ]}
  ];

  const departments = [
    'Administration',
    'Information Technology',
    'Compliance & Legal',
    'Customer Support',
    'Security',
    'Finance & Billing',
    'Product Management',
    'Quality Assurance'
  ];

  const generateUsername = (firstName: string, lastName: string) => {
    return `${firstName.toLowerCase()}.${lastName.toLowerCase()}`.replace(/[^a-z.]/g, '');
  };

  const generatePassword = () => {
    const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%&*';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNameChange = (field: 'firstName' | 'lastName', value: string) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };
      if (updated.firstName && updated.lastName && !prev.username) {
        updated.username = generateUsername(updated.firstName, updated.lastName);
      }
      return updated;
    });
  };

  const handleRoleChange = (roleId: string) => {
    const selectedRole = superAdminRoles.find(r => r.id === roleId);
    if (selectedRole) {
      setFormData(prev => ({
        ...prev,
        role: roleId,
        accessLevel: selectedRole.level,
        permissions: selectedRole.permissions.includes('all') ? 
          allPermissions.flatMap(cat => cat.permissions.map(p => p.id)) : 
          selectedRole.permissions
      }));
    }
  };

  const handlePermissionToggle = (permissionId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      permissions: checked 
        ? [...prev.permissions, permissionId]
        : prev.permissions.filter(p => p !== permissionId)
    }));
  };

  const validateForm = () => {
    const required = ['firstName', 'lastName', 'email', 'role'];
    return required.every(field => formData[field as keyof typeof formData]);
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const adminData = {
        ...formData,
        id: `USR-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
        fullName: `${formData.firstName} ${formData.lastName}`,
        tenant: 'Platform',
        status: formData.accountActive ? 'active' : 'inactive',
        createdAt: new Date().toISOString(),
        lastLogin: null
      };

      if (onSave) {
        onSave(adminData);
      }

      toast.success("Super Admin account created successfully!");
      onBack();
    } catch (error) {
      toast.error("Failed to create admin account. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const selectedRole = superAdminRoles.find(r => r.id === formData.role);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to User Management
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">Add Super Admin</h1>
            <p className="text-gray-600">Create a new super administrator account</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>Personal Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleNameChange('firstName', e.target.value)}
                    placeholder="Adebayo"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleNameChange('lastName', e.target.value)}
                    placeholder="Ogundimu"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="admin@company.com"
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="+234-801-234-5678"
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="jobTitle">Job Title</Label>
                  <Input
                    id="jobTitle"
                    value={formData.jobTitle}
                    onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                    placeholder="Platform Administrator"
                  />
                </div>
                <div>
                  <Label htmlFor="department">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="reportingManager">Reporting Manager</Label>
                <Select value={formData.reportingManager} onValueChange={(value) => handleInputChange('reportingManager', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select reporting manager" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ceo">Chief Executive Officer</SelectItem>
                    <SelectItem value="cto">Chief Technology Officer</SelectItem>
                    <SelectItem value="ciso">Chief Information Security Officer</SelectItem>
                    <SelectItem value="head-admin">Head of Administration</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Account Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Key className="h-5 w-5" />
                <span>Account Configuration</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    placeholder="adebayo.ogundimu"
                  />
                  <p className="text-xs text-gray-500 mt-1">Auto-generated from name, can be modified</p>
                </div>
                <div>
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => handleInputChange('startDate', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="temporaryPassword">Temporary Password</Label>
                <div className="relative">
                  <Input
                    id="temporaryPassword"
                    type={showPassword ? "text" : "password"}
                    value={formData.temporaryPassword}
                    onChange={(e) => handleInputChange('temporaryPassword', e.target.value)}
                    placeholder="Leave empty to auto-generate"
                    className="pr-20"
                  />
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleInputChange('temporaryPassword', generatePassword())}
                    >
                      Generate
                    </Button>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Require Password Change on First Login</Label>
                    <p className="text-sm text-gray-600">User must change password when first logging in</p>
                  </div>
                  <Switch
                    checked={formData.requirePasswordChange}
                    onCheckedChange={(checked) => handleInputChange('requirePasswordChange', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Enable Multi-Factor Authentication</Label>
                    <p className="text-sm text-gray-600">Require MFA for enhanced security</p>
                  </div>
                  <Switch
                    checked={formData.enableMFA}
                    onCheckedChange={(checked) => handleInputChange('enableMFA', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Account Active</Label>
                    <p className="text-sm text-gray-600">User can log in and access the platform</p>
                  </div>
                  <Switch
                    checked={formData.accountActive}
                    onCheckedChange={(checked) => handleInputChange('accountActive', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Role & Permissions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Role & Permissions</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Super Admin Role *</Label>
                <div className="space-y-3 mt-2">
                  {superAdminRoles.map((role) => (
                    <Card 
                      key={role.id} 
                      className={`cursor-pointer transition-colors ${formData.role === role.id ? 'border-primary bg-blue-50' : 'border-gray-200'}`}
                      onClick={() => handleRoleChange(role.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <div className={`w-4 h-4 rounded-full border-2 mt-1 ${formData.role === role.id ? 'bg-primary border-primary' : 'border-gray-300'}`} />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className="font-medium">{role.name}</p>
                              <Badge variant="outline">{role.level}</Badge>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{role.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {selectedRole && (
                <div>
                  <Separator />
                  <div className="mt-4">
                    <Label>Permissions</Label>
                    <p className="text-sm text-gray-600 mb-4">
                      Customize permissions for this role (modifies default role permissions)
                    </p>
                    
                    <div className="space-y-6">
                      {allPermissions.map((category) => (
                        <div key={category.category}>
                          <h4 className="font-medium mb-3">{category.category}</h4>
                          <div className="space-y-2">
                            {category.permissions.map((permission) => (
                              <div key={permission.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                                <Checkbox
                                  id={permission.id}
                                  checked={formData.permissions.includes(permission.id)}
                                  onCheckedChange={(checked) => handlePermissionToggle(permission.id, checked as boolean)}
                                />
                                <div className="flex-1">
                                  <Label htmlFor={permission.id} className="cursor-pointer">
                                    {permission.name}
                                  </Label>
                                  <p className="text-sm text-gray-600">{permission.description}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Additional Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-gray-600">Receive platform notifications via email</p>
                  </div>
                  <Switch
                    checked={formData.emailNotifications}
                    onCheckedChange={(checked) => handleInputChange('emailNotifications', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>SMS Notifications</Label>
                    <p className="text-sm text-gray-600">Receive critical alerts via SMS</p>
                  </div>
                  <Switch
                    checked={formData.smsNotifications}
                    onCheckedChange={(checked) => handleInputChange('smsNotifications', checked)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  placeholder="Any additional notes about this admin account..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Account Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Account Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Full Name:</span>
                  <span className="text-sm font-medium">
                    {formData.firstName || formData.lastName ? `${formData.firstName} ${formData.lastName}` : 'Not set'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Email:</span>
                  <span className="text-sm">{formData.email || 'Not set'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Username:</span>
                  <span className="text-sm">{formData.username || 'Auto-generated'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Role:</span>
                  <span className="text-sm">{selectedRole?.name || 'Not selected'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Department:</span>
                  <span className="text-sm">{formData.department || 'Not set'}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Security Features */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-4 w-4" />
                <span>Security Features</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Password Required:</span>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">MFA Enabled:</span>
                {formData.enableMFA ? (
                  <CheckCircle className="h-4 w-4 text-green-500" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-yellow-500" />
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Account Active:</span>
                {formData.accountActive ? (
                  <CheckCircle className="h-4 w-4 text-green-500" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-red-500" />
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Permissions:</span>
                <Badge variant="outline">
                  {formData.permissions.length} assigned
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-2">
            <Button 
              onClick={handleSubmit} 
              disabled={!validateForm() || isLoading}
              className="w-full"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Creating Account...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Create Super Admin
                </>
              )}
            </Button>
            <Button variant="outline" onClick={onBack} className="w-full">
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}