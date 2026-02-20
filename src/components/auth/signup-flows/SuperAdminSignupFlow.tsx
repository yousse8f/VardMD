import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Badge } from "../../ui/badge";
import { VardMDLogo } from "../../VardMDLogo";
import { PasswordStrengthIndicator } from "../PasswordStrengthIndicator";
import { OTPVerification } from "../OTPVerification";
import { LoadingSpinner } from "../../LoadingSpinner";
import { useAuth } from "../AuthProvider";
import { 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowLeft,
  ArrowRight,
  Upload,
  Camera,
  Shield,
  CheckCircle,
  X,
  Settings,
  Crown,
  FileText,
  Smartphone,
  Globe
} from "lucide-react";

interface SuperAdminSignupFlowProps {
  onBack: () => void;
  onSuccess?: () => void;
}

interface FormData {
  // Step 1: Account Setup
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  enableMFA: boolean;

  // Step 2: Identity Verification
  isVerified: boolean;
  governmentId?: File;
  authorizationLetter?: File;
  selfieVerification?: File;

  // Step 3: Platform Role & Scope Setup
  roleScope: 'global' | 'regional' | 'compliance' | '';
  region: string;
  permissions: string[];

  // Step 4: Security & Consent
  twoFactorEnabled: boolean;
  backupCodes: string[];
  recoveryEmail: string;
  agreeGovernance: boolean;
  agreePrivacy: boolean;
  confirmAuthority: boolean;
}

const ROLE_SCOPES = [
  {
    id: 'global',
    name: 'Global Super Admin',
    description: 'Full control over all tenants worldwide'
  },
  {
    id: 'regional',
    name: 'Regional Super Admin',
    description: 'Scoped to continent/region/country'
  },
  {
    id: 'compliance',
    name: 'Compliance Super Admin',
    description: 'Scoped to audit & compliance oversight only'
  }
];

const PERMISSIONS = [
  'Tenant Management',
  'Billing & Subscription Oversight',
  'Compliance & Governance',
  'Security & Identity',
  'Platform Settings'
];

const REGIONS = [
  'Global',
  'Africa',
  'Nigeria',
  'West Africa',
  'East Africa',
  'Southern Africa'
];

export function SuperAdminSignupFlow({ onBack, onSuccess }: SuperAdminSignupFlowProps) {
  const { signUp, isLoading, error } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    enableMFA: true,
    isVerified: false,
    roleScope: '',
    region: 'Global',
    permissions: ['Tenant Management'],
    twoFactorEnabled: false,
    backupCodes: [],
    recoveryEmail: '',
    agreeGovernance: false,
    agreePrivacy: false,
    confirmAuthority: false,
  });

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (field: 'governmentId' | 'authorizationLetter' | 'selfieVerification', event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleInputChange(field, file);
    }
  };

  const handlePermissionToggle = (permission: string) => {
    const currentPermissions = formData.permissions;
    const updatedPermissions = currentPermissions.includes(permission)
      ? currentPermissions.filter(p => p !== permission)
      : [...currentPermissions, permission];
    handleInputChange('permissions', updatedPermissions);
  };

  const generateBackupCodes = () => {
    const codes = Array.from({ length: 8 }, () => 
      Math.random().toString(36).substring(2, 8).toUpperCase()
    );
    handleInputChange('backupCodes', codes);
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(formData.fullName && formData.email && formData.phone && 
                  formData.password && formData.confirmPassword && 
                  formData.password === formData.confirmPassword &&
                  formData.password.length >= 12); // Super Admin requires 12+ chars
      case 2:
        return formData.isVerified;
      case 3:
        return !!(formData.roleScope && formData.permissions.length > 0);
      case 4:
        return !!(formData.twoFactorEnabled && formData.recoveryEmail && 
                  formData.agreeGovernance && formData.agreePrivacy && formData.confirmAuthority);
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    } else {
      onBack();
    }
  };

  const handleVerifyOTP = async (otp: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (otp === '123456') {
      handleInputChange('isVerified', true);
      return true;
    }
    return false;
  };

  const handleResendOTP = async (): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500));
  };

  const handleCompleteSignup = async () => {
    try {
      await signUp({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        role: 'super-admin',
        additionalData: {
          enableMFA: formData.enableMFA,
          roleScope: formData.roleScope,
          region: formData.region,
          permissions: formData.permissions,
          twoFactorEnabled: formData.twoFactorEnabled,
          recoveryEmail: formData.recoveryEmail,
        }
      });
      
      setCurrentStep(5);
    } catch (error) {
      console.error('Signup failed:', error);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <div className="relative">
            <Input
              id="fullName"
              type="text"
              placeholder="Adebola Olatunde"
              value={formData.fullName}
              onChange={(e) => handleInputChange('fullName', e.target.value)}
              className="pl-10"
            />
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Official Email Address</Label>
          <div className="relative">
            <Input
              id="email"
              type="email"
              placeholder="admin@vardmd.com"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="pl-10"
            />
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
          <p className="text-xs text-muted-foreground">
            Must be from an authorized domain (@vardmd.com, @company.com)
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Work Phone Number</Label>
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
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a strong password (min 12 characters)"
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
          <p className="text-xs text-muted-foreground">
            Super Admin passwords require minimum 12 characters with complexity requirements
          </p>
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

        {formData.password && (
          <PasswordStrengthIndicator 
            password={formData.password} 
            confirmPassword={formData.confirmPassword} 
          />
        )}

        <div className="flex items-center space-x-3">
          <Checkbox 
            id="enableMFA"
            checked={formData.enableMFA}
            onCheckedChange={(checked) => handleInputChange('enableMFA', checked)}
          />
          <Label htmlFor="enableMFA" className="text-sm">
            Enable Multi-Factor Authentication (MFA) at signup (Recommended)
          </Label>
        </div>
      </div>

      <Button 
        onClick={handleNext}
        className="w-full" 
        size="lg"
        disabled={!validateStep(1)}
      >
        Next: Identity Verification
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h4 className="font-medium">Admin Identity Proofing</h4>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="governmentId">Upload Government-issued ID</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              <div className="text-center">
                <Upload className="mx-auto h-6 w-6 text-gray-400 mb-2" />
                <Input
                  id="governmentId"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => handleFileUpload('governmentId', e)}
                  className="text-sm"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Passport, Driver's License, or National ID
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="authorizationLetter">Upload Corporate Authorization Letter</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              <div className="text-center">
                <FileText className="mx-auto h-6 w-6 text-gray-400 mb-2" />
                <Input
                  id="authorizationLetter"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileUpload('authorizationLetter', e)}
                  className="text-sm"
                />
                <p className="text-xs text-gray-500 mt-1">
                  For organization-level Super Admins
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="selfieVerification">Selfie Verification (Optional)</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              <div className="text-center">
                <Camera className="mx-auto h-6 w-6 text-gray-400 mb-2" />
                <Input
                  id="selfieVerification"
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload('selfieVerification', e)}
                  className="text-sm"
                />
                <p className="text-xs text-gray-500 mt-1">
                  For KYC compliance
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <OTPVerification
        email={formData.email}
        phone={formData.phone}
        onVerify={handleVerifyOTP}
        onResend={handleResendOTP}
        isLoading={isLoading}
      />

      {formData.isVerified && (
        <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-md">
          <p className="text-sm text-yellow-800">
            <strong>Admin Approval Required:</strong> Your application will be reviewed by our root super admin team.
          </p>
        </div>
      )}

      {formData.isVerified && (
        <Button 
          onClick={handleNext}
          className="w-full" 
          size="lg"
        >
          Next: Platform Role & Scope
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h4 className="font-medium">Choose Role Scope</h4>
        
        <div className="grid grid-cols-1 gap-4">
          {ROLE_SCOPES.map((scope) => (
            <div
              key={scope.id}
              className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                formData.roleScope === scope.id 
                  ? 'border-primary bg-primary/5' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleInputChange('roleScope', scope.id)}
            >
              <div className="space-y-2">
                <h5 className="font-medium">{scope.name}</h5>
                <p className="text-sm text-gray-600">{scope.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {formData.roleScope === 'regional' && (
        <div className="space-y-2">
          <Label htmlFor="region">Select Region</Label>
          <div className="relative">
            <Select onValueChange={(value) => handleInputChange('region', value)} defaultValue="Global">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {REGIONS.map((region) => (
                  <SelectItem key={region} value={region}>{region}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>
      )}

      <div className="space-y-2">
        <Label>Select Permissions</Label>
        <div className="flex flex-wrap gap-2">
          {PERMISSIONS.map((permission) => (
            <Badge
              key={permission}
              variant={formData.permissions.includes(permission) ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => handlePermissionToggle(permission)}
            >
              {permission}
              {formData.permissions.includes(permission) && (
                <X className="ml-1 h-3 w-3" />
              )}
            </Badge>
          ))}
        </div>
      </div>

      <Button 
        onClick={handleNext}
        className="w-full" 
        size="lg"
        disabled={!validateStep(3)}
      >
        Next: Security & Consent
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h4 className="font-medium">Security Setup</h4>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <Checkbox 
              id="twoFactorEnabled"
              checked={formData.twoFactorEnabled}
              onCheckedChange={(checked) => handleInputChange('twoFactorEnabled', checked)}
            />
            <Label htmlFor="twoFactorEnabled" className="text-sm">
              Set up 2FA App (Google Authenticator, Authy, etc.)
            </Label>
          </div>

          {formData.twoFactorEnabled && (
            <div className="ml-6 space-y-3">
              {!formData.backupCodes.length ? (
                <Button variant="outline" onClick={generateBackupCodes}>
                  Generate Security Backup Codes
                </Button>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Your Backup Codes (Download only once):</p>
                  <div className="grid grid-cols-2 gap-2 text-sm font-mono bg-gray-50 p-3 rounded">
                    {formData.backupCodes.map((code, index) => (
                      <div key={index}>{code}</div>
                    ))}
                  </div>
                  <p className="text-xs text-red-600">
                    Save these codes securely. You won't be able to see them again.
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="recoveryEmail">Recovery Email</Label>
            <div className="relative">
              <Input
                id="recoveryEmail"
                type="email"
                placeholder="recovery@example.com"
                value={formData.recoveryEmail}
                onChange={(e) => handleInputChange('recoveryEmail', e.target.value)}
                className="pl-10"
              />
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-medium">Compliance Acknowledgements</h4>
        
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <Checkbox 
              id="agreeGovernance"
              checked={formData.agreeGovernance}
              onCheckedChange={(checked) => handleInputChange('agreeGovernance', checked)}
            />
            <Label htmlFor="agreeGovernance" className="text-sm leading-5">
              Agree to Platform Governance Rules
            </Label>
          </div>

          <div className="flex items-start space-x-3">
            <Checkbox 
              id="agreePrivacy"
              checked={formData.agreePrivacy}
              onCheckedChange={(checked) => handleInputChange('agreePrivacy', checked)}
            />
            <Label htmlFor="agreePrivacy" className="text-sm leading-5">
              Accept Global Privacy & Security Frameworks (HIPAA, GDPR, NDPR)
            </Label>
          </div>

          <div className="flex items-start space-x-3">
            <Checkbox 
              id="confirmAuthority"
              checked={formData.confirmAuthority}
              onCheckedChange={(checked) => handleInputChange('confirmAuthority', checked)}
            />
            <Label htmlFor="confirmAuthority" className="text-sm leading-5">
              Confirm authority to oversee tenant data
            </Label>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
          {error}
        </div>
      )}

      <Button 
        onClick={handleCompleteSignup}
        className="w-full" 
        size="lg"
        disabled={!validateStep(4) || isLoading}
      >
        {isLoading ? <LoadingSpinner size="sm" /> : 'Complete Signup'}
      </Button>
    </div>
  );

  const renderStep5 = () => (
    <div className="text-center space-y-6">
      <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
        <CheckCircle className="h-10 w-10 text-green-600" />
      </div>
      
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-green-600">
          Welcome, Super Admin {formData.fullName.split(' ')[0]}!
        </h3>
        <p className="text-muted-foreground">
          Your global console is ready.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <Button onClick={onSuccess} className="w-full">
          Review Pending Tenant Applications
        </Button>
        <Button variant="outline" onClick={onSuccess} className="w-full">
          Configure Subscription Plans & Pricing
        </Button>
        <Button variant="ghost" onClick={onSuccess} className="w-full">
          Set up Compliance Monitoring Rules
        </Button>
      </div>
    </div>
  );

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return 'Account Setup';
      case 2: return 'Identity Verification';
      case 3: return 'Platform Role & Scope Setup';
      case 4: return 'Security & Consent';
      case 5: return 'Welcome!';
      default: return 'Super Admin Signup';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-4">
              <VardMDLogo className="h-12" />
            </div>
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Crown className="h-5 w-5 text-purple-600" />
              <span className="text-sm font-medium text-purple-600">Super Admin Portal</span>
            </div>
            <CardTitle className="text-2xl font-bold">
              {getStepTitle()}
            </CardTitle>
            
            {currentStep <= 4 && (
              <div className="flex items-center justify-center space-x-2 mt-4">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= currentStep 
                        ? 'bg-purple-600 text-white' 
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {step}
                  </div>
                ))}
              </div>
            )}
          </CardHeader>
          
          <CardContent className="pt-0">
            {currentStep > 1 && currentStep < 5 && (
              <div className="mb-6">
                <Button
                  variant="ghost"
                  onClick={handleBack}
                  className="w-full justify-start p-0 h-auto text-sm text-gray-600 hover:text-gray-900"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </div>
            )}

            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {currentStep === 4 && renderStep4()}
            {currentStep === 5 && renderStep5()}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}