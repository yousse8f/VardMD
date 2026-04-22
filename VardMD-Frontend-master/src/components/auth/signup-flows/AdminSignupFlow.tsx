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
  Building2,
  Globe,
  Users,
  Upload,
  Shield,
  CheckCircle,
  X,
  DollarSign
} from "lucide-react";

interface AdminSignupFlowProps {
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

  // Step 2: Verification
  isVerified: boolean;

  // Step 3: Organization Information
  organizationName: string;
  organizationType: 'hospital' | 'clinic' | 'pharmacy' | 'lab' | 'imaging' | 'telemedicine' | '';
  domainName: string;
  country: string;
  city: string;
  numberOfStaff: string;
  licenseNumber: string;
  issuingAuthority: string;
  accreditationCert?: File;
  preferredModules: string[];

  // Step 4: Subscription & Consent
  selectedPlan: 'telemed-basic' | 'telemed-pro' | 'emr-basic' | 'emr-enterprise' | '';
  billingCycle: 'monthly' | 'yearly' | '';
  paymentMethod: 'paystack' | 'card' | 'bank-transfer' | '';
  confirmDetails: boolean;
  agreeTerms: boolean;
}

const AVAILABLE_MODULES = [
  'Telemedicine',
  'EMR / Hospital Ops',
  'Billing',
  'Pharmacy',
  'Labs & Imaging'
];

const SUBSCRIPTION_PLANS = [
  {
    id: 'telemed-basic',
    name: 'Telemed Basic',
    price: { monthly: '₦25,000', yearly: '₦250,000' },
    features: ['Basic Telemedicine', 'Up to 10 providers', 'Basic reporting']
  },
  {
    id: 'telemed-pro',
    name: 'Telemed Pro',
    price: { monthly: '₦50,000', yearly: '₦500,000' },
    features: ['Advanced Telemedicine', 'Unlimited providers', 'Advanced analytics']
  },
  {
    id: 'emr-basic',
    name: 'EMR Basic',
    price: { monthly: '₦75,000', yearly: '₦750,000' },
    features: ['Full EMR System', 'Patient management', 'Basic billing']
  },
  {
    id: 'emr-enterprise',
    name: 'EMR Enterprise',
    price: { monthly: '₦150,000', yearly: '₦1,500,000' },
    features: ['Enterprise EMR', 'Multi-location', 'Advanced compliance']
  }
];

export function AdminSignupFlow({ onBack, onSuccess }: AdminSignupFlowProps) {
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
    isVerified: false,
    organizationName: '',
    organizationType: '',
    domainName: '',
    country: 'Nigeria',
    city: '',
    numberOfStaff: '',
    licenseNumber: '',
    issuingAuthority: '',
    preferredModules: [],
    selectedPlan: '',
    billingCycle: '',
    paymentMethod: '',
    confirmDetails: false,
    agreeTerms: false,
  });

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleInputChange('accreditationCert', file);
    }
  };

  const handleModuleToggle = (module: string) => {
    const currentModules = formData.preferredModules;
    const updatedModules = currentModules.includes(module)
      ? currentModules.filter(m => m !== module)
      : [...currentModules, module];
    handleInputChange('preferredModules', updatedModules);
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(formData.fullName && formData.email && formData.phone && 
                  formData.password && formData.confirmPassword && 
                  formData.password === formData.confirmPassword &&
                  formData.password.length >= 8);
      case 2:
        return formData.isVerified;
      case 3:
        return !!(formData.organizationName && formData.organizationType && 
                  formData.city && formData.numberOfStaff);
      case 4:
        return !!(formData.selectedPlan && formData.billingCycle && 
                  formData.paymentMethod && formData.confirmDetails && formData.agreeTerms);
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
        role: 'admin',
        additionalData: {
          organizationName: formData.organizationName,
          organizationType: formData.organizationType,
          domainName: formData.domainName,
          country: formData.country,
          city: formData.city,
          numberOfStaff: formData.numberOfStaff,
          licenseNumber: formData.licenseNumber,
          issuingAuthority: formData.issuingAuthority,
          preferredModules: formData.preferredModules,
          selectedPlan: formData.selectedPlan,
          billingCycle: formData.billingCycle,
          paymentMethod: formData.paymentMethod,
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
              placeholder="Dr. Emeka Okafor"
              value={formData.fullName}
              onChange={(e) => handleInputChange('fullName', e.target.value)}
              className="pl-10"
            />
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Work Email Address</Label>
          <div className="relative">
            <Input
              id="email"
              type="email"
              placeholder="admin@generalhospital.com"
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
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a strong password"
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

        {formData.password && (
          <PasswordStrengthIndicator 
            password={formData.password} 
            confirmPassword={formData.confirmPassword} 
          />
        )}
      </div>

      <Button 
        onClick={handleNext}
        className="w-full" 
        size="lg"
        disabled={!validateStep(1)}
      >
        Next: Verify Contact
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <OTPVerification
        email={formData.email}
        phone={formData.phone}
        onVerify={handleVerifyOTP}
        onResend={handleResendOTP}
        isLoading={isLoading}
      />

      {formData.isVerified && (
        <Button 
          onClick={handleNext}
          className="w-full" 
          size="lg"
        >
          Next: Organization Information
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="organizationName">Organization / Facility Name</Label>
        <div className="relative">
          <Input
            id="organizationName"
            type="text"
            placeholder="Lagos General Hospital"
            value={formData.organizationName}
            onChange={(e) => handleInputChange('organizationName', e.target.value)}
            className="pl-10"
          />
          <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="organizationType">Organization Type</Label>
        <Select onValueChange={(value) => handleInputChange('organizationType', value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select organization type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="hospital">Hospital</SelectItem>
            <SelectItem value="clinic">Clinic</SelectItem>
            <SelectItem value="pharmacy">Pharmacy</SelectItem>
            <SelectItem value="lab">Laboratory</SelectItem>
            <SelectItem value="imaging">Imaging Center</SelectItem>
            <SelectItem value="telemedicine">Telemedicine-only</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="domainName">Domain Name</Label>
        <div className="relative">
          <Input
            id="domainName"
            type="text"
            placeholder="generalh"
            value={formData.domainName}
            onChange={(e) => handleInputChange('domainName', e.target.value)}
            className="pl-10 pr-32"
          />
          <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">
            .vardmd.com
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="country">Country</Label>
          <Select onValueChange={(value) => handleInputChange('country', value)} defaultValue="Nigeria">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Nigeria">Nigeria</SelectItem>
              <SelectItem value="Ghana">Ghana</SelectItem>
              <SelectItem value="Kenya">Kenya</SelectItem>
              <SelectItem value="South Africa">South Africa</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            type="text"
            placeholder="Lagos"
            value={formData.city}
            onChange={(e) => handleInputChange('city', e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="numberOfStaff">Number of Staff</Label>
        <div className="relative">
          <Select onValueChange={(value) => handleInputChange('numberOfStaff', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select staff size" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1-10">1-10 staff</SelectItem>
              <SelectItem value="11-50">11-50 staff</SelectItem>
              <SelectItem value="51-100">51-100 staff</SelectItem>
              <SelectItem value="101-500">101-500 staff</SelectItem>
              <SelectItem value="500+">500+ staff</SelectItem>
            </SelectContent>
          </Select>
          <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-medium">Licensing & Accreditation (Optional)</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="licenseNumber">License Number</Label>
            <Input
              id="licenseNumber"
              type="text"
              placeholder="HOS/REG/2024/001"
              value={formData.licenseNumber}
              onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="issuingAuthority">Issuing Authority</Label>
            <Input
              id="issuingAuthority"
              type="text"
              placeholder="Federal Ministry of Health"
              value={formData.issuingAuthority}
              onChange={(e) => handleInputChange('issuingAuthority', e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="accreditationCert">Upload Accreditation Certificate</Label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
            <div className="text-center">
              <Upload className="mx-auto h-6 w-6 text-gray-400 mb-2" />
              <Input
                id="accreditationCert"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileUpload}
                className="text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Preferred Modules</Label>
        <div className="flex flex-wrap gap-2">
          {AVAILABLE_MODULES.map((module) => (
            <Badge
              key={module}
              variant={formData.preferredModules.includes(module) ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => handleModuleToggle(module)}
            >
              {module}
              {formData.preferredModules.includes(module) && (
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
        Next: Subscription & Consent
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h4 className="font-medium">Select a Plan</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                formData.selectedPlan === plan.id 
                  ? 'border-primary bg-primary/5' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleInputChange('selectedPlan', plan.id)}
            >
              <div className="space-y-2">
                <h5 className="font-medium">{plan.name}</h5>
                <div className="space-y-1">
                  <p className="text-sm text-gray-600">
                    Monthly: {plan.price.monthly}
                  </p>
                  <p className="text-sm text-gray-600">
                    Yearly: {plan.price.yearly}
                  </p>
                </div>
                <ul className="text-xs text-gray-600 space-y-1">
                  {plan.features.map((feature, index) => (
                    <li key={index}>• {feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Billing Cycle</Label>
        <div className="grid grid-cols-2 gap-4">
          {[
            { value: 'monthly', label: 'Monthly' },
            { value: 'yearly', label: 'Yearly (Save 17%)' }
          ].map((option) => (
            <div
              key={option.value}
              className={`border rounded-lg p-3 cursor-pointer text-center ${
                formData.billingCycle === option.value 
                  ? 'border-primary bg-primary/5' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleInputChange('billingCycle', option.value)}
            >
              {option.label}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Payment Method</Label>
        <div className="grid grid-cols-1 gap-3">
          {[
            { value: 'paystack', label: 'Paystack (Card/Bank Transfer)', icon: DollarSign },
            { value: 'card', label: 'Credit/Debit Card', icon: DollarSign },
            { value: 'bank-transfer', label: 'Bank Transfer', icon: DollarSign }
          ].map((method) => (
            <div
              key={method.value}
              className={`border rounded-lg p-3 cursor-pointer flex items-center space-x-3 ${
                formData.paymentMethod === method.value 
                  ? 'border-primary bg-primary/5' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleInputChange('paymentMethod', method.value)}
            >
              <method.icon className="h-5 w-5 text-gray-400" />
              <span>{method.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-start space-x-3">
          <Checkbox 
            id="confirmDetails"
            checked={formData.confirmDetails}
            onCheckedChange={(checked) => handleInputChange('confirmDetails', checked)}
          />
          <Label htmlFor="confirmDetails" className="text-sm leading-5">
            I confirm the organization details provided are accurate
          </Label>
        </div>

        <div className="flex items-start space-x-3">
          <Checkbox 
            id="agreeTerms"
            checked={formData.agreeTerms}
            onCheckedChange={(checked) => handleInputChange('agreeTerms', checked)}
          />
          <Label htmlFor="agreeTerms" className="text-sm leading-5">
            I agree to the <a href="#" className="text-primary hover:text-primary/80 underline">Platform's Terms of Service & Data Privacy Policy</a>
          </Label>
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
          Welcome {formData.organizationName}!
        </h3>
        <p className="text-muted-foreground">
          Your organization has been successfully registered.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <Button onClick={onSuccess} className="w-full">
          Add Staff Accounts
        </Button>
        <Button variant="outline" onClick={onSuccess} className="w-full">
          Configure Modules
        </Button>
        <Button variant="ghost" onClick={onSuccess} className="w-full">
          Start First Consultation
        </Button>
      </div>
    </div>
  );

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return 'Account Setup';
      case 2: return 'Verify Contact';
      case 3: return 'Organization Information';
      case 4: return 'Subscription & Consent';
      case 5: return 'Welcome!';
      default: return 'Admin Signup';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-4">
              <VardMDLogo className="h-12" />
            </div>
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Shield className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary">Admin Portal</span>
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
                        ? 'bg-primary text-white' 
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