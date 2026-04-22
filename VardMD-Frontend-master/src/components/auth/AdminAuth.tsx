import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Separator } from "../ui/separator";
import { VardMDLogo } from "../VardMDLogo";
import { useAuth } from "./AuthProvider";
import { LoadingSpinner } from "../LoadingSpinner";
import { AdminSignupFlow } from "./signup-flows/AdminSignupFlow";
import { ForgotPasswordForm } from "./ForgotPasswordForm";
import { 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowLeft,
  Settings,
  Shield,
  Building,
  Key
} from "lucide-react";

interface AdminAuthProps {
  mode: 'signin' | 'signup' | 'forgot-password';
  onModeChange: (mode: 'signin' | 'signup' | 'forgot-password') => void;
  onBack: () => void;
}

export function AdminAuth({ mode, onModeChange, onBack }: AdminAuthProps) {
  const { signIn, signUp, requestPasswordReset, isLoading, error } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    department: '',
    position: '',
    accessLevel: '' as 'full' | 'limited' | '',
    managedDepartments: [] as string[],
    tenantId: '',
    organizationName: '',
    inviteCode: '',
    acceptTerms: false,
    acceptPrivacy: false,
    emailOrPhone: ''
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSignIn = async () => {
    if (!formData.emailOrPhone || !formData.password) {
      return;
    }

    await signIn({
      emailOrPhone: formData.emailOrPhone,
      password: formData.password,
      rememberMe: true,
      tenantId: formData.tenantId,
      role: 'admin'
    });
  };

  const handleSignUp = async () => {
    if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword) {
      return;
    }

    await signUp({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
      role: 'admin',
      department: formData.department,
      position: formData.position,
      accessLevel: formData.accessLevel,
      managedDepartments: formData.managedDepartments,
      tenantId: formData.tenantId,
    });
  };

  const departments = [
    'Administration',
    'Human Resources',
    'Finance & Billing',
    'IT & Security',
    'Quality Assurance',
    'Compliance',
    'Operations',
    'Medical Affairs',
    'Patient Services',
    'Clinical Services',
    'Laboratory Services',
    'Pharmacy Services',
    'Nursing',
    'Radiology',
    'Emergency Services',
    'Other'
  ];

  const positions = [
    'Chief Executive Officer',
    'Chief Operating Officer',
    'Chief Financial Officer',
    'Chief Technology Officer',
    'Medical Director',
    'Administrator',
    'Department Head',
    'Manager',
    'Supervisor',
    'Coordinator',
    'Specialist',
    'Other'
  ];

  const renderSignIn = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="tenantId">Organization ID</Label>
          <div className="relative">
            <Input
              id="tenantId"
              type="text"
              placeholder="Enter your organization ID"
              value={formData.tenantId}
              onChange={(e) => handleInputChange('tenantId', e.target.value)}
              className="pl-10"
            />
            <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
          <p className="text-xs text-gray-500">Contact your IT administrator if you don't have this</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="emailOrPhone">Email or Phone Number</Label>
          <div className="relative">
            <Input
              id="emailOrPhone"
              type="text"
              placeholder="Enter your email or phone number"
              value={formData.emailOrPhone}
              onChange={(e) => handleInputChange('emailOrPhone', e.target.value)}
              className="pl-10"
            />
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              className="pl-10 pr-10"
            />
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="remember"
              className="rounded border-gray-300"
            />
            <Label htmlFor="remember" className="text-sm">Remember me</Label>
          </div>
          <button
            type="button"
            onClick={() => onModeChange('forgot-password')}
            className="text-sm text-primary hover:text-primary/80"
          >
            Forgot password?
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
          {error}
        </div>
      )}

      <Button 
        onClick={handleSignIn} 
        className="w-full" 
        size="lg"
        disabled={isLoading}
      >
        {isLoading ? <LoadingSpinner size="sm" /> : 'Sign In to Admin Portal'}
      </Button>

      <div className="text-center">
        <span className="text-sm text-gray-600">Need an account? </span>
        <button
          type="button"
          onClick={() => onModeChange('signup')}
          className="text-sm text-primary hover:text-primary/80 font-medium"
        >
          Request Admin Access
        </button>
      </div>
    </div>
  );

  const renderSignUp = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <h4 className="font-medium text-blue-900 mb-2">Admin Access Request</h4>
        <p className="text-sm text-blue-700">
          Admin accounts require approval from your organization's IT administrator. 
          You'll need an invite code to complete registration.
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="inviteCode">Invite Code</Label>
            <div className="relative">
              <Input
                id="inviteCode"
                type="text"
                placeholder="Enter invite code"
                value={formData.inviteCode}
                onChange={(e) => handleInputChange('inviteCode', e.target.value)}
                className="pl-10"
              />
              <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
            <p className="text-xs text-gray-500">Provided by your IT administrator</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="organizationName">Organization Name</Label>
            <div className="relative">
              <Input
                id="organizationName"
                type="text"
                placeholder="Lagos University Teaching Hospital"
                value={formData.organizationName}
                onChange={(e) => handleInputChange('organizationName', e.target.value)}
                className="pl-10"
              />
              <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <div className="relative">
              <Input
                id="fullName"
                type="text"
                placeholder="Adebayo Okafor"
                value={formData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                className="pl-10"
              />
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <div className="relative">
              <Input
                id="email"
                type="email"
                placeholder="admin@hospital.com"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="pl-10"
              />
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <div className="relative">
              <Input
                id="phone"
                type="tel"
                placeholder="+234 801 234 5678"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="pl-10"
              />
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="department">Department</Label>
            <Select onValueChange={(value) => handleInputChange('department', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select your department" />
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

          <div className="space-y-2">
            <Label htmlFor="position">Position/Title</Label>
            <Select onValueChange={(value) => handleInputChange('position', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select your position" />
              </SelectTrigger>
              <SelectContent>
                {positions.map((pos) => (
                  <SelectItem key={pos} value={pos}>
                    {pos}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="accessLevel">Access Level Requested</Label>
            <Select onValueChange={(value) => handleInputChange('accessLevel', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select access level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="limited">Limited Access</SelectItem>
                <SelectItem value="full">Full Administrative Access</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a secure password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className="pl-10 pr-10"
              />
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                className="pl-10 pr-10"
              />
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-start space-x-2">
          <input
            type="checkbox"
            id="terms"
            checked={formData.acceptTerms}
            onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
            className="mt-1 rounded border-gray-300"
          />
          <Label htmlFor="terms" className="text-sm leading-5">
            I agree to the <a href="#" className="text-primary hover:text-primary/80">Terms of Service</a> and <a href="#" className="text-primary hover:text-primary/80">Administrator Agreement</a>
          </Label>
        </div>

        <div className="flex items-start space-x-2">
          <input
            type="checkbox"
            id="privacy"
            checked={formData.acceptPrivacy}
            onChange={(e) => handleInputChange('acceptPrivacy', e.target.checked)}
            className="mt-1 rounded border-gray-300"
          />
          <Label htmlFor="privacy" className="text-sm leading-5">
            I understand my responsibilities for data security, access management, and NDPR compliance
          </Label>
        </div>
      </div>

      {error && (
        <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
          {error}
        </div>
      )}

      <Button 
        onClick={handleSignUp} 
        className="w-full" 
        size="lg"
        disabled={isLoading || !formData.acceptTerms || !formData.acceptPrivacy}
      >
        {isLoading ? <LoadingSpinner size="sm" /> : 'Submit Admin Access Request'}
      </Button>

      <div className="text-center">
        <span className="text-sm text-gray-600">Already have an account? </span>
        <button
          type="button"
          onClick={() => onModeChange('signin')}
          className="text-sm text-primary hover:text-primary/80 font-medium"
        >
          Sign in here
        </button>
      </div>
    </div>
  );

  const getTitle = () => {
    switch (mode) {
      case 'signin':
        return 'Admin Portal Sign In';
      case 'signup':
        return 'Request Admin Access';
      case 'forgot-password':
        return 'Reset Password';
      default:
        return 'Admin Portal';
    }
  };

  const getDescription = () => {
    switch (mode) {
      case 'signin':
        return 'Manage your organization\'s healthcare operations and administration';
      case 'signup':
        return 'Request administrative access for your healthcare organization';
      case 'forgot-password':
        return 'We\'ll help you get back into your account';
      default:
        return '';
    }
  };

  // Show 4-step signup flow when in signup mode
  if (mode === 'signup') {
    return (
      <AdminSignupFlow 
        onBack={onBack}
        onSuccess={() => {
          console.log('Admin signup completed successfully');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-4">
              <VardMDLogo className="h-12" />
            </div>
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Settings className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary">Administrative Portal</span>
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">{getTitle()}</CardTitle>
            <CardDescription className="text-gray-600">
              {getDescription()}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="mb-6">
              <Button
                variant="ghost"
                onClick={onBack}
                className="w-full justify-start p-0 h-auto text-sm text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to portal selection
              </Button>
            </div>

            {mode === 'signin' && renderSignIn()}
            {mode === 'signup' && renderSignUp()}
            {mode === 'forgot-password' && (
              <ForgotPasswordForm onBackToSignIn={() => onModeChange('signin')} />
            )}

            <Separator className="my-6" />
            
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
                <Shield className="h-3 w-3" />
                <span>Secure administrative access with role-based permissions and audit trails</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}