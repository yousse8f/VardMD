import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Switch } from "../../ui/switch";
import { Textarea } from "../../ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { toast } from "sonner@2.0.3";
import { 
  ArrowLeft,
  Key,
  RefreshCw,
  Send,
  Copy,
  Eye,
  EyeOff,
  User,
  Mail,
  Phone,
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  Building,
  Search
} from "lucide-react";

interface ResetPasswordProps {
  onBack: () => void;
  userId?: string;
}

// Mock user data
const users = [
  {
    id: 'USR-001',
    name: 'Dr. Adebayo Ogundimu',
    email: 'adebayo@luth.edu.ng',
    phone: '+234-803-1234567',
    role: 'Super Admin Owner',
    tenant: 'Platform',
    status: 'active',
    lastLogin: '2025-09-01 14:30:00',
    lastPasswordChange: '2024-12-15',
    mfaEnabled: true,
    loginAttempts: 0,
    accountLocked: false,
    passwordExpiry: '2025-12-15'
  },
  {
    id: 'USR-002', 
    name: 'Dr. Funmi Adeyemi',
    email: 'funmi@ekohospital.com',
    phone: '+234-805-9876543',
    role: 'Tenant Admin',
    tenant: 'Eko Hospital Plc',
    status: 'active',
    lastLogin: '2025-09-01 13:45:00',
    lastPasswordChange: '2025-06-10',
    mfaEnabled: true,
    loginAttempts: 0,
    accountLocked: false,
    passwordExpiry: '2025-12-10'
  },
  {
    id: 'USR-003',
    name: 'Dr. Kemi Ogunjimi',
    email: 'kemi@themedicalcentre.ng',
    phone: '+234-807-5555444',
    role: 'Doctor',
    tenant: 'The Medical Centre',
    status: 'locked',
    lastLogin: '2025-08-28 16:45:00',
    lastPasswordChange: '2025-02-20',
    mfaEnabled: false,
    loginAttempts: 5,
    accountLocked: true,
    passwordExpiry: '2025-08-20'
  }
];

export function ResetPassword({ onBack, userId }: ResetPasswordProps) {
  const [selectedUser, setSelectedUser] = useState(userId ? users.find(u => u.id === userId) || users[0] : users[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [resetMethod, setResetMethod] = useState('generate');
  const [customPassword, setCustomPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [resetOptions, setResetOptions] = useState({
    requirePasswordChange: true,
    unlockAccount: false,
    resetMFA: false,
    sendNotification: true,
    expireOtherSessions: true
  });
  const [resetReason, setResetReason] = useState('');
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const resetMethods = [
    { value: 'generate', label: 'Auto-generate secure password', description: 'System generates a random secure password' },
    { value: 'custom', label: 'Set custom password', description: 'Manually specify a password for the user' },
    { value: 'temporary', label: 'Temporary password', description: 'Generate a temporary password that expires in 24 hours' }
  ];

  const resetReasons = [
    'User forgot password',
    'Security breach suspected',
    'Account locked due to failed attempts',
    'User reported compromised account',
    'Routine security maintenance',
    'Administrative request',
    'Other (specify in notes)'
  ];

  const generatePassword = () => {
    const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%&*';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  const handleUserSelect = (user: any) => {
    setSelectedUser(user);
    setResetOptions(prev => ({
      ...prev,
      unlockAccount: user.accountLocked
    }));
  };

  const handleResetPassword = () => {
    setShowConfirmDialog(true);
  };

  const confirmReset = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      let password = '';
      if (resetMethod === 'generate' || resetMethod === 'temporary') {
        password = generatePassword();
        setGeneratedPassword(password);
      } else {
        password = customPassword;
      }

      // Simulate password reset
      toast.success("Password reset successfully");
      setShowConfirmDialog(false);
      
      // Show generated password if applicable
      if (resetMethod !== 'custom') {
        toast.info(`Generated password: ${password}`, {
          duration: 10000,
          action: {
            label: "Copy",
            onClick: () => navigator.clipboard.writeText(password)
          }
        });
      }

    } catch (error) {
      toast.error("Failed to reset password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.tenant.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'locked': return 'bg-red-100 text-red-800';
      case 'suspended': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPasswordStrength = (password: string) => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    if (score < 3) return { strength: 'Weak', color: 'text-red-600' };
    if (score < 4) return { strength: 'Medium', color: 'text-yellow-600' };
    return { strength: 'Strong', color: 'text-green-600' };
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Users
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">Reset User Password</h1>
            <p className="text-gray-600">Reset password for user accounts</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* User Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>Select User</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Search Users</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search by name, email, or tenant..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="max-h-60 overflow-y-auto space-y-2">
                {filteredUsers.map((user) => (
                  <div
                    key={user.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedUser?.id === user.id ? 'border-primary bg-blue-50' : 'border-gray-200 hover:bg-gray-50'
                    }`}
                    onClick={() => handleUserSelect(user)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-gray-600">{user.email}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="outline">{user.role}</Badge>
                          <Badge className={getStatusColor(user.status)}>
                            {user.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">{user.tenant}</p>
                        {user.accountLocked && (
                          <div className="flex items-center space-x-1 text-red-600 mt-1">
                            <AlertTriangle className="h-3 w-3" />
                            <span className="text-xs">Locked</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Password Reset Method */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Key className="h-5 w-5" />
                <span>Reset Method</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {resetMethods.map((method) => (
                  <div
                    key={method.value}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      resetMethod === method.value ? 'border-primary bg-blue-50' : 'border-gray-200'
                    }`}
                    onClick={() => setResetMethod(method.value)}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-4 h-4 rounded-full border-2 mt-1 ${
                        resetMethod === method.value ? 'bg-primary border-primary' : 'border-gray-300'
                      }`} />
                      <div>
                        <p className="font-medium">{method.label}</p>
                        <p className="text-sm text-gray-600">{method.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {resetMethod === 'custom' && (
                <div className="mt-4">
                  <Label htmlFor="customPassword">Custom Password</Label>
                  <div className="relative">
                    <Input
                      id="customPassword"
                      type={showPassword ? "text" : "password"}
                      value={customPassword}
                      onChange={(e) => setCustomPassword(e.target.value)}
                      placeholder="Enter password..."
                      className="pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                  {customPassword && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Password Strength:</span>
                        <span className={getPasswordStrength(customPassword).color}>
                          {getPasswordStrength(customPassword).strength}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Reset Options */}
          <Card>
            <CardHeader>
              <CardTitle>Reset Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Require password change on next login</Label>
                    <p className="text-sm text-gray-600">User must set a new password when logging in</p>
                  </div>
                  <Switch
                    checked={resetOptions.requirePasswordChange}
                    onCheckedChange={(checked) => setResetOptions(prev => ({ ...prev, requirePasswordChange: checked }))}
                  />
                </div>

                {selectedUser?.accountLocked && (
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Unlock account</Label>
                      <p className="text-sm text-gray-600">Remove account lock due to failed login attempts</p>
                    </div>
                    <Switch
                      checked={resetOptions.unlockAccount}
                      onCheckedChange={(checked) => setResetOptions(prev => ({ ...prev, unlockAccount: checked }))}
                    />
                  </div>
                )}

                {selectedUser?.mfaEnabled && (
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Reset MFA settings</Label>
                      <p className="text-sm text-gray-600">User will need to set up MFA again</p>
                    </div>
                    <Switch
                      checked={resetOptions.resetMFA}
                      onCheckedChange={(checked) => setResetOptions(prev => ({ ...prev, resetMFA: checked }))}
                    />
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Send notification to user</Label>
                    <p className="text-sm text-gray-600">Email user with password reset confirmation</p>
                  </div>
                  <Switch
                    checked={resetOptions.sendNotification}
                    onCheckedChange={(checked) => setResetOptions(prev => ({ ...prev, sendNotification: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Expire other active sessions</Label>
                    <p className="text-sm text-gray-600">Force logout from all other devices</p>
                  </div>
                  <Switch
                    checked={resetOptions.expireOtherSessions}
                    onCheckedChange={(checked) => setResetOptions(prev => ({ ...prev, expireOtherSessions: checked }))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reset Reason */}
          <Card>
            <CardHeader>
              <CardTitle>Reset Reason</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Reason for Password Reset</Label>
                <Select value={resetReason} onValueChange={setResetReason}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select reason..." />
                  </SelectTrigger>
                  <SelectContent>
                    {resetReasons.map((reason) => (
                      <SelectItem key={reason} value={reason}>
                        {reason}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Additional Notes</Label>
                <Textarea
                  placeholder="Optional: Add any additional context or notes..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Selected User Details */}
          {selectedUser && (
            <Card>
              <CardHeader>
                <CardTitle>User Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">
                      {selectedUser.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium">{selectedUser.name}</p>
                    <Badge className={getStatusColor(selectedUser.status)}>
                      {selectedUser.status}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{selectedUser.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{selectedUser.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Building className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{selectedUser.tenant}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Shield className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{selectedUser.role}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Security Information */}
          {selectedUser && (
            <Card>
              <CardHeader>
                <CardTitle>Security Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">MFA Enabled:</span>
                  {selectedUser.mfaEnabled ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Account Status:</span>
                  <Badge className={getStatusColor(selectedUser.status)}>
                    {selectedUser.status}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Failed Attempts:</span>
                  <span className={`text-sm ${selectedUser.loginAttempts > 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {selectedUser.loginAttempts}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Last Login:</span>
                  <span className="text-sm text-gray-600">
                    {new Date(selectedUser.lastLogin).toLocaleDateString()}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Password Age:</span>
                  <span className="text-sm text-gray-600">
                    {Math.floor((new Date().getTime() - new Date(selectedUser.lastPasswordChange).getTime()) / (1000 * 60 * 60 * 24))} days
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Action Button */}
          <div className="space-y-2">
            <Button 
              onClick={handleResetPassword} 
              disabled={!selectedUser || (resetMethod === 'custom' && !customPassword)}
              className="w-full"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset Password
            </Button>
            
            {resetMethod !== 'custom' && (
              <Button 
                variant="outline" 
                onClick={() => setCustomPassword(generatePassword())}
                className="w-full"
              >
                <Key className="h-4 w-4 mr-2" />
                Preview Generated Password
              </Button>
            )}
          </div>

          {/* Warnings */}
          {selectedUser && (
            <Card className="border-yellow-200 bg-yellow-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-yellow-800">
                  <AlertTriangle className="h-4 w-4" />
                  <span>Important</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-yellow-700">
                  <p>• Password reset will be logged in audit trail</p>
                  <p>• User will receive email notification (if enabled)</p>
                  {resetOptions.expireOtherSessions && <p>• All active sessions will be terminated</p>}
                  {resetOptions.resetMFA && <p>• MFA settings will be cleared</p>}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Password Reset</DialogTitle>
            <DialogDescription>
              Are you sure you want to reset the password for {selectedUser?.name}?
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <h4 className="font-medium">Reset Summary:</h4>
              <ul className="text-sm space-y-1">
                <li>• Method: {resetMethods.find(m => m.value === resetMethod)?.label}</li>
                <li>• User: {selectedUser?.name} ({selectedUser?.email})</li>
                {resetOptions.requirePasswordChange && <li>• Require password change on next login</li>}
                {resetOptions.unlockAccount && <li>• Unlock account</li>}
                {resetOptions.resetMFA && <li>• Reset MFA settings</li>}
                {resetOptions.sendNotification && <li>• Send email notification</li>}
                {resetOptions.expireOtherSessions && <li>• Expire other active sessions</li>}
              </ul>
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
                Cancel
              </Button>
              <Button onClick={confirmReset} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Resetting...
                  </>
                ) : (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Confirm Reset
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}