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
import { MFAVerification } from "./MFAVerification";
import { EMRSignupFlow } from "./signup-flows/EMRSignupFlow";
import { ForgotPasswordForm } from "./ForgotPasswordForm";
import { 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowLeft,
  FileText,
  Shield,
  Building,
  Key,
  Clock
} from "lucide-react";

interface EMRAuthProps {
  mode: 'signin' | 'signup' | 'forgot-password';
  onModeChange: (mode: 'signin' | 'signup' | 'forgot-password') => void;
  onBack: () => void;
}

export function EMRAuth({ mode, onModeChange, onBack }: EMRAuthProps) {
  const { signIn, signUp, requestPasswordReset, verifyMFA, clearMFA, isLoading, error, requiresMFA, mfaUser } = useAuth();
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
    staffId: '',
    tenantId: '',
    hospitalName: '',
    shiftSchedule: '',
    permissions: [] as string[],
    inviteCode: '',
    accessLevel: 'emr' as 'emr' | 'emr-admin',
    acceptTerms: false,
    acceptPrivacy: false,
    emailOrPhone: ''
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSignIn = async () => {
    if (!formData.emailOrPhone || !formData.password || !formData.tenantId) {
      return;
    }

    await signIn({
      emailOrPhone: formData.emailOrPhone,
      password: formData.password,
      rememberMe: true,
      tenantId: formData.tenantId,
      role: formData.accessLevel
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
      role: formData.accessLevel,
      department: formData.department,
      position: formData.position,
      tenantId: formData.tenantId,
    });
  };

  const departments = [
    'Emergency Department',
    'Intensive Care Unit (ICU)',
    'Medical Ward A',
    'Medical Ward B',
    'Surgical Ward A',
    'Surgical Ward B',
    'Pediatrics',
    'Obstetrics & Gynecology',
    'Cardiology',
    'Orthopedics',
    'Neurology',
    'Psychiatry',
    'Radiology',
    'Laboratory',
    'Pharmacy',
    'Nursing Administration',
    'Medical Records',
    'Patient Registration',
    'Discharge Planning',
    'Quality Control',
    'Infection Control',
    'Other'
  ];

  const positions = [
    'Attending Physician',
    'Resident Doctor',
    'Head Nurse',
    'Registered Nurse',
    'Nurse Practitioner',
    'Clinical Officer',
    'Medical Officer',
    'Ward Manager',
    'Charge Nurse',
    'Staff Nurse',
    'Healthcare Assistant',
    'Medical Records Officer',
    'Registration Clerk',
    'Laboratory Technician',
    'Pharmacist',
    'Physiotherapist',
    'Social Worker',
    'Other'
  ];

  const shiftOptions = [
    'Day Shift (7:00 AM - 7:00 PM)',
    'Night Shift (7:00 PM - 7:00 AM)',
    'Morning Shift (6:00 AM - 2:00 PM)',
    'Afternoon Shift (2:00 PM - 10:00 PM)',
    'Rotating Shifts',
    'On-call Coverage',
    'Regular Business Hours'
  ];

  const renderSignIn = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="tenantId">Hospital/Organization ID</Label>
          <div className="relative">
            <Input
              id="tenantId"
              type="text"
              placeholder="Enter your hospital/organization ID"
              value={formData.tenantId}
              onChange={(e) => handleInputChange('tenantId', e.target.value)}
              className="pl-10"
            />
            <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
          <p className="text-xs text-gray-500">Contact your EMR administrator if you don't have this</p>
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

        <div className="space-y-2">
          <Label htmlFor="accessLevel">Access Level</Label>
          <Select 
            value={formData.accessLevel} 
            onValueChange={(value) => handleInputChange('accessLevel', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select access level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="emr">
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>EMR Portal</span>
                </div>
              </SelectItem>
              <SelectItem value="emr-admin">
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4" />
                  <span>EMR Admin Portal</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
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
        {isLoading ? <LoadingSpinner size="sm" /> : 'Sign In to EMR Portal'}
      </Button>

      <div className="text-center">
        <span className="text-sm text-gray-600">Need an account? </span>
        <button
          type="button"
          onClick={() => onModeChange('signup')}
          className="text-sm text-primary hover:text-primary/80 font-medium"
        >
          Request EMR Access
        </button>
      </div>
    </div>
  );

  const renderSignUp = () => (
    <div className="space-y-6">
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
        <h4 className="font-medium text-green-900 mb-2">EMR Access Request</h4>
        <p className="text-sm text-green-700">
          EMR access requires approval from your hospital's EMR administrator. 
          You'll need an invite code and valid staff credentials to complete registration.
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="inviteCode">EMR Invite Code</Label>
            <div className="relative">
              <Input
                id="inviteCode"
                type="text"
                placeholder="Enter EMR invite code"
                value={formData.inviteCode}
                onChange={(e) => handleInputChange('inviteCode', e.target.value)}
                className="pl-10"
              />
              <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
            <p className="text-xs text-gray-500">Provided by your EMR administrator</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="hospitalName">Hospital/Institution Name</Label>
            <div className="relative">
              <Input
                id="hospitalName"
                type="text"
                placeholder="Lagos University Teaching Hospital"
                value={formData.hospitalName}
                onChange={(e) => handleInputChange('hospitalName', e.target.value)}
                className="pl-10"
              />
              <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="staffId">Staff ID</Label>
            <div className="relative">
              <Input
                id="staffId"
                type="text"
                placeholder="LUTH/2024/001234"
                value={formData.staffId}
                onChange={(e) => handleInputChange('staffId', e.target.value)}
                className="pl-10"
              />
              <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <div className="relative">
              <Input
                id="fullName"
                type="text"
                placeholder="Dr. Adebayo Okafor"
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
                placeholder="doctor@hospital.com"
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
            <Label htmlFor="department">Department/Ward</Label>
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
            <Label htmlFor="position">Position/Role</Label>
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
            <Label htmlFor="shiftSchedule">Primary Shift Schedule</Label>
            <Select onValueChange={(value) => handleInputChange('shiftSchedule', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select your shift" />
              </SelectTrigger>
              <SelectContent>
                {shiftOptions.map((shift) => (
                  <SelectItem key={shift} value={shift}>
                    {shift}
                  </SelectItem>
                ))}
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
            I agree to the <a href="#" className="text-primary hover:text-primary/80">Terms of Service</a> and <a href="#" className="text-primary hover:text-primary/80">EMR User Agreement</a>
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
            I understand my responsibilities for patient confidentiality, medical record security, and NDPR compliance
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
        {isLoading ? <LoadingSpinner size="sm" /> : 'Submit EMR Access Request'}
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
        return 'EMR Portal Sign In';
      case 'signup':
        return 'Request EMR Access';
      case 'forgot-password':
        return 'Reset Password';
      default:
        return 'EMR Portal';
    }
  };

  const getDescription = () => {
    switch (mode) {
      case 'signin':
        return 'Access patient records, clinical workflows, and hospital management systems';
      case 'signup':
        return 'Request access to your hospital\'s Electronic Medical Records system';
      case 'forgot-password':
        return 'We\'ll help you get back into your account';
      default:
        return '';
    }
  };

  const handleMFAVerification = async (verified: boolean) => {
    if (verified && mfaUser) {
      // MFA verification will be handled by the AuthProvider
    }
  };

  const handleMFACancel = () => {
    clearMFA();
  };

  // Show 4-step signup flow when in signup mode
  if (mode === 'signup') {
    return (
      <EMRSignupFlow 
        onBack={onBack}
        onSuccess={() => {
          console.log('EMR signup completed successfully');
        }}
      />
    );
  }

  // Show MFA verification if required
  if (requiresMFA && mfaUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50 flex items-center justify-center p-4">
        <MFAVerification
          mode={mode}
          userEmail={mfaUser.email || ''}
          userPhone={mfaUser.phone?.number}
          userName={mfaUser.fullName || ''}
          onVerificationComplete={handleMFAVerification}
          onCancel={handleMFACancel}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-4">
              <VardMDLogo className="h-12" />
            </div>
            <div className="flex items-center justify-center space-x-2 mb-3">
              <FileText className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary">Electronic Medical Records Portal</span>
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
                <span>HIPAA-compliant EMR system with end-to-end encryption and audit logging</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}