import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { Checkbox } from "../../ui/checkbox";
import { Switch } from "../../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { toast } from "sonner@2.0.3";
import { 
  ArrowLeft,
  Save,
  Shield,
  Users,
  Key,
  AlertTriangle,
  CheckCircle,
  Plus,
  Trash2,
  Edit
} from "lucide-react";

interface EditRoleProps {
  onBack: () => void;
  roleId?: string;
  onSave?: (roleData: any) => void;
}

export function EditRole({ onBack, roleId, onSave }: EditRoleProps) {
  // Mock role data based on roleId
  const [roleData, setRoleData] = useState({
    id: roleId || 'doctor-role',
    name: 'Doctor',
    description: 'Medical practitioner with full clinical access to patient records and treatment management',
    category: 'Clinical',
    isActive: true,
    isBuiltIn: true,
    userCount: 8200,
    permissions: [
      'patient_records',
      'prescriptions', 
      'appointments',
      'lab_orders',
      'medical_notes',
      'discharge_summaries'
    ],
    restrictions: [
      'cannot_delete_records',
      'audit_trail_required',
      'session_timeout_30min'
    ],
    resourceLimits: {
      maxPatientsPerDay: 50,
      maxConcurrentSessions: 3,
      dataExportLimit: '1000 records/month'
    }
  });

  const [originalData] = useState({ ...roleData });
  const [customPermissions, setCustomPermissions] = useState<string[]>([]);
  const [newPermission, setNewPermission] = useState('');

  const allPermissions = [
    { 
      category: 'Patient Management', 
      permissions: [
        { id: 'patient_records', name: 'View Patient Records', description: 'Access to patient medical records' },
        { id: 'edit_patient_records', name: 'Edit Patient Records', description: 'Modify patient information' },
        { id: 'create_patient_records', name: 'Create Patient Records', description: 'Add new patient records' },
        { id: 'delete_patient_records', name: 'Delete Patient Records', description: 'Remove patient records (restricted)' }
      ]
    },
    { 
      category: 'Clinical Operations', 
      permissions: [
        { id: 'prescriptions', name: 'Prescriptions', description: 'Write and manage prescriptions' },
        { id: 'lab_orders', name: 'Laboratory Orders', description: 'Order and review lab tests' },
        { id: 'imaging_orders', name: 'Imaging Orders', description: 'Order diagnostic imaging' },
        { id: 'medical_notes', name: 'Medical Notes', description: 'Create clinical documentation' },
        { id: 'discharge_summaries', name: 'Discharge Summaries', description: 'Create patient discharge documentation' }
      ]
    },
    { 
      category: 'Scheduling & Appointments', 
      permissions: [
        { id: 'appointments', name: 'Manage Appointments', description: 'Schedule and manage patient appointments' },
        { id: 'calendar_access', name: 'Calendar Access', description: 'View practice calendar' },
        { id: 'room_booking', name: 'Room Booking', description: 'Reserve consultation rooms' }
      ]
    },
    { 
      category: 'Administrative', 
      permissions: [
        { id: 'billing_view', name: 'View Billing', description: 'Access billing information' },
        { id: 'reports_clinical', name: 'Clinical Reports', description: 'Generate clinical reports' },
        { id: 'user_profile', name: 'Manage Profile', description: 'Update own profile information' }
      ]
    },
    { 
      category: 'System Access', 
      permissions: [
        { id: 'emr_access', name: 'EMR System Access', description: 'Access electronic medical records system' },
        { id: 'telemedicine', name: 'Telemedicine', description: 'Conduct virtual consultations' },
        { id: 'mobile_access', name: 'Mobile Access', description: 'Access system via mobile devices' }
      ]
    }
  ];

  const categories = ['Platform', 'Clinical', 'Administrative', 'Support', 'Custom'];

  const handleInputChange = (field: string, value: any) => {
    setRoleData(prev => ({ ...prev, [field]: value }));
  };

  const handlePermissionToggle = (permissionId: string, checked: boolean) => {
    setRoleData(prev => ({
      ...prev,
      permissions: checked 
        ? [...prev.permissions, permissionId]
        : prev.permissions.filter(p => p !== permissionId)
    }));
  };

  const handleAddCustomPermission = () => {
    if (newPermission.trim() && !customPermissions.includes(newPermission.trim())) {
      const permission = newPermission.trim().toLowerCase().replace(/\s+/g, '_');
      setCustomPermissions(prev => [...prev, permission]);
      setRoleData(prev => ({
        ...prev,
        permissions: [...prev.permissions, permission]
      }));
      setNewPermission('');
    }
  };

  const handleRemoveCustomPermission = (permission: string) => {
    setCustomPermissions(prev => prev.filter(p => p !== permission));
    setRoleData(prev => ({
      ...prev,
      permissions: prev.permissions.filter(p => p !== permission)
    }));
  };

  const handleSave = () => {
    if (onSave) {
      onSave(roleData);
    }
    toast.success("Role updated successfully");
  };

  const handleReset = () => {
    setRoleData({ ...originalData });
    setCustomPermissions([]);
    toast.info("Changes reset to original values");
  };

  const hasChanges = JSON.stringify(roleData) !== JSON.stringify(originalData);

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
            <h1 className="text-2xl font-semibold">Edit Role</h1>
            <p className="text-gray-600">Modify role permissions and settings</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleReset} disabled={!hasChanges}>
            Reset Changes
          </Button>
          <Button onClick={handleSave} disabled={!hasChanges}>
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Role Information */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Role Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="roleName">Role Name</Label>
                  <Input
                    id="roleName"
                    value={roleData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    disabled={roleData.isBuiltIn}
                    placeholder="e.g., Senior Doctor"
                  />
                  {roleData.isBuiltIn && (
                    <p className="text-xs text-gray-500 mt-1">Built-in role name cannot be changed</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select 
                    value={roleData.category} 
                    onValueChange={(value) => handleInputChange('category', value)}
                    disabled={roleData.isBuiltIn}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={roleData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe the role and its responsibilities..."
                  rows={3}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Role Status</Label>
                  <p className="text-sm text-gray-600">Active roles can be assigned to users</p>
                </div>
                <Switch
                  checked={roleData.isActive}
                  onCheckedChange={(checked) => handleInputChange('isActive', checked)}
                />
              </div>

              {roleData.isBuiltIn && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-4 w-4 text-blue-600" />
                    <p className="text-sm text-blue-900 font-medium">Built-in System Role</p>
                  </div>
                  <p className="text-xs text-blue-700 mt-1">
                    This is a system-defined role. Some properties cannot be modified to ensure system integrity.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Permissions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Key className="h-5 w-5" />
                <span>Role Permissions</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {allPermissions.map((category) => (
                <div key={category.category}>
                  <h4 className="font-medium mb-3 flex items-center space-x-2">
                    <span>{category.category}</span>
                    <Badge variant="outline">
                      {category.permissions.filter(p => roleData.permissions.includes(p.id)).length} / {category.permissions.length}
                    </Badge>
                  </h4>
                  <div className="space-y-2">
                    {category.permissions.map((permission) => (
                      <div key={permission.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                        <Checkbox
                          id={permission.id}
                          checked={roleData.permissions.includes(permission.id)}
                          onCheckedChange={(checked) => handlePermissionToggle(permission.id, checked as boolean)}
                        />
                        <div className="flex-1">
                          <Label htmlFor={permission.id} className="cursor-pointer font-medium">
                            {permission.name}
                          </Label>
                          <p className="text-sm text-gray-600">{permission.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Custom Permissions */}
              <div>
                <Separator />
                <h4 className="font-medium mb-3 mt-6">Custom Permissions</h4>
                <div className="space-y-3">
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Add custom permission..."
                      value={newPermission}
                      onChange={(e) => setNewPermission(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddCustomPermission()}
                    />
                    <Button onClick={handleAddCustomPermission} disabled={!newPermission.trim()}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add
                    </Button>
                  </div>
                  
                  {customPermissions.length > 0 && (
                    <div className="space-y-2">
                      {customPermissions.map((permission) => (
                        <div key={permission} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                          <span className="text-sm">{permission.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleRemoveCustomPermission(permission)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Security Restrictions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5" />
                <span>Security Restrictions</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Audit Trail Required</Label>
                    <p className="text-sm text-gray-600">All actions must be logged</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Prevent Record Deletion</Label>
                    <p className="text-sm text-gray-600">Cannot permanently delete patient records</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Require MFA</Label>
                    <p className="text-sm text-gray-600">Multi-factor authentication required</p>
                  </div>
                  <Switch />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label>IP Restriction</Label>
                    <p className="text-sm text-gray-600">Limit access to specific IP ranges</p>
                  </div>
                  <Switch />
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label>Session Settings</Label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm">Session Timeout</Label>
                    <Select defaultValue="30">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="120">2 hours</SelectItem>
                        <SelectItem value="480">8 hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-sm">Max Concurrent Sessions</Label>
                    <Select defaultValue="3">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 session</SelectItem>
                        <SelectItem value="2">2 sessions</SelectItem>
                        <SelectItem value="3">3 sessions</SelectItem>
                        <SelectItem value="5">5 sessions</SelectItem>
                        <SelectItem value="unlimited">Unlimited</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Role Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Role Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Role ID:</span>
                  <span className="text-sm font-medium">{roleData.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Category:</span>
                  <Badge variant="outline">{roleData.category}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Status:</span>
                  <Badge variant={roleData.isActive ? 'default' : 'secondary'}>
                    {roleData.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Users:</span>
                  <span className="text-sm font-medium">{roleData.userCount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Permissions:</span>
                  <span className="text-sm font-medium">{roleData.permissions.length}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Permission Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Permission Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {allPermissions.map((category) => {
                const assignedCount = category.permissions.filter(p => roleData.permissions.includes(p.id)).length;
                const totalCount = category.permissions.length;
                const percentage = (assignedCount / totalCount) * 100;
                
                return (
                  <div key={category.category} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{category.category}</span>
                      <span>{assignedCount}/{totalCount}</span>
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
            </CardContent>
          </Card>

          {/* Affected Users Warning */}
          {hasChanges && roleData.userCount > 0 && (
            <Card className="border-yellow-200 bg-yellow-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-yellow-800">
                  <AlertTriangle className="h-4 w-4" />
                  <span>Impact Warning</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-yellow-700">
                  Changes to this role will affect <strong>{roleData.userCount.toLocaleString()} users</strong>. 
                  Users with this role will immediately gain or lose permissions based on your changes.
                </p>
                <div className="mt-3">
                  <Button variant="outline" size="sm" className="w-full">
                    <Users className="h-4 w-4 mr-2" />
                    View Affected Users
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full">
                <Users className="h-4 w-4 mr-2" />
                View Users with Role
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                <Edit className="h-4 w-4 mr-2" />
                Duplicate Role
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                <CheckCircle className="h-4 w-4 mr-2" />
                Test Permissions
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}