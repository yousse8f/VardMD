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
import { ProviderSignupFlow } from "./signup-flows/ProviderSignupFlow";
import { ForgotPasswordForm } from "./ForgotPasswordForm";
import { 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowLeft,
  Stethoscope,
  Shield,
  GraduationCap,
  MapPin
} from "lucide-react";

interface ProviderAuthProps {
  mode: 'signin' | 'signup' | 'forgot-password';
  onModeChange: (mode: 'signin' | 'signup' | 'forgot-password') => void;
  onBack: () => void;
}

export function ProviderAuth({ mode, onModeChange, onBack }: ProviderAuthProps) {
  const { signIn, signUp, requestPasswordReset, verifyMFA, clearMFA, isLoading, error, requiresMFA, mfaUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true); // default true

  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    specialty: '',
    licenseNumber: '',
    yearsOfExperience: '',
    qualifications: [] as string[],
    consultationFee: '',
    accessLevel: 'provider' as 'provider' | 'provider-admin',
    acceptTerms: false,
    acceptPrivacy: false,
    emailOrPhone: ''
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

 const handleSignIn = async () => {
  if (!formData.emailOrPhone || !formData.password) return;

  const { user, session } = await signIn({
    emailOrPhone: formData.emailOrPhone,
    password: formData.password,
    rememberMe, // pass rememberMe
    role: formData.accessLevel
  });

  // Store user & session based on rememberMe
  const storage = rememberMe ? localStorage : sessionStorage;

  storage.setItem('auth-user', JSON.stringify(user));
  if (session?.accessToken) {
    storage.setItem('auth-session', JSON.stringify(session));
    storage.setItem('accessToken', session.accessToken);
    if (session.refreshToken) storage.setItem('refreshToken', session.refreshToken);
  }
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
      role: formData.accessLevel, // Use selected access level
      specialty: formData.specialty,
      licenseNumber: formData.licenseNumber,
    });
  };

  const specialties = [
    'General Practice',
    'Internal Medicine',
    'Pediatrics',
    'Obstetrics & Gynecology',
    'Surgery',
    'Cardiology',
    'Dermatology',
    'Neurology',
    'Psychiatry',
    'Radiology',
    'Anesthesiology',
    'Emergency Medicine',
    'Family Medicine',
    'Orthopedics',
    'Ophthalmology',
    'ENT (Otolaryngology)',
    'Urology',
    'Endocrinology',
    'Gastroenterology',
    'Nephrology',
    'Pulmonology',
    'Rheumatology',
    'Oncology',
    'Pathology',
    'Other'
  ];

  const renderSignIn = () => (
    <div className="space-y-6">
      <div className="space-y-4">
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
              <SelectItem value="provider">
                <div className="flex items-center space-x-2">
                  <Stethoscope className="h-4 w-4" />
                  <span>Provider Portal</span>
                </div>
              </SelectItem>
              <SelectItem value="provider-admin">
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4" />
                  <span>Provider Admin Portal</span>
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
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded border-gray-300"
            />
            <Label htmlFor="remember" className="text-sm">Remember me</Label>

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
        {isLoading ? <LoadingSpinner size="sm" /> : 'Sign In to Provider Portal'}
      </Button>

      <div className="text-center">
        <span className="text-sm text-gray-600">Don't have an account? </span>
        <button
          type="button"
          onClick={() => onModeChange('signup')}
          className="text-sm text-primary hover:text-primary/80 font-medium"
        >
          Join as a Provider
        </button>
      </div>
    </div>
  );

  const renderSignUp = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            <Label htmlFor="specialty">Medical Specialty</Label>
            <Select onValueChange={(value) => handleInputChange('specialty', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select your specialty" />
              </SelectTrigger>
              <SelectContent>
                {specialties.map((specialty) => (
                  <SelectItem key={specialty} value={specialty}>
                    {specialty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="licenseNumber">MDCN License Number</Label>
            <div className="relative">
              <Input
                id="licenseNumber"
                type="text"
                placeholder="MDCN/LIC/12345"
                value={formData.licenseNumber}
                onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
                className="pl-10"
              />
              <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
            <p className="text-xs text-gray-500">Medical and Dental Council of Nigeria license</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="consultationFee">Consultation Fee (₦)</Label>
            <Input
              id="consultationFee"
              type="number"
              placeholder="15000"
              value={formData.consultationFee}
              onChange={(e) => handleInputChange('consultationFee', e.target.value)}
            />
            <p className="text-xs text-gray-500">Fee for 30-minute consultation</p>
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
            I agree to the <a href="#" className="text-primary hover:text-primary/80">Terms of Service</a> and <a href="#" className="text-primary hover:text-primary/80">Provider Agreement</a>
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
            I understand my obligations under the Nigerian Data Protection Regulation (NDPR) and medical ethics standards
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
        {isLoading ? <LoadingSpinner size="sm" /> : 'Create Provider Account'}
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
        return 'Provider Portal Sign In';
      case 'signup':
        return 'Join as a Healthcare Provider';
      case 'forgot-password':
        return 'Reset Password';
      default:
        return 'Provider Portal';
    }
  };

  const getDescription = () => {
    switch (mode) {
      case 'signin':
        return 'Access your patient worklist, conduct consultations, and manage your practice';
      case 'signup':
        return 'Join Nigeria\'s leading telemedicine platform for healthcare providers';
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
      <ProviderSignupFlow 
        onBack={onBack}
        onSuccess={() => {
          console.log('Provider signup completed successfully');
        }}
      />
    );
  }

  // Show MFA verification if required
  if (requiresMFA && mfaUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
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
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-4">
              <VardMDLogo className="h-12" />
            </div>
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Stethoscope className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary">Healthcare Provider Portal</span>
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
                <span>Licensed healthcare providers verified by MDCN</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}