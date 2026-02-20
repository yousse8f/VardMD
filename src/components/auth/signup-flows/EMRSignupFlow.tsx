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
  Bed,
  Upload,
  Activity,
  CheckCircle,
  X,
  DollarSign,
  FileText
} from "lucide-react";

interface EMRSignupFlowProps {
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

  // Step 3: Facility Information
  facilityName: string;
  facilityType: 'teaching-hospital' | 'general-hospital' | 'specialty-clinic' | 'health-center' | 'private-practice' | '';
  country: string;
  state: string;
  city: string;
  domainName: string;
  licenseNumber: string;
  issuingAuthority: string;
  facilityLogo?: File;
  accreditationDoc?: File;
  departments: string[];
  bedCount: string;
  patientVolumePerMonth: string;
  preferredModules: string[];

  // Step 4: Subscription & Consent
  selectedPlan: 'emr-basic' | 'emr-standard' | 'emr-enterprise' | '';
  billingCycle: 'monthly' | 'yearly' | '';
  paymentMethod: 'paystack' | 'flutterwave' | 'stripe' | 'bank-transfer' | '';
  confirmInformation: boolean;
  agreeTerms: boolean;
  confirmAuthority: boolean;
}

const DEPARTMENTS = [
  'Surgery', 'Pediatrics', 'Gynecology', 'Emergency', 'Radiology', 
  'Pharmacy', 'Cardiology', 'Neurology', 'Orthopedics', 'Oncology',
  'ICU', 'Laboratory', 'Anesthesiology', 'Psychiatry', 'Dermatology'
];

const EMR_MODULES = [
  'Telemedicine',
  'Billing & Finance',
  'Pharmacy Management',
  'Labs & Imaging',
  'Nursing Ops',
  'Caregiver Management',
  'EMR Core'
];

const EMR_PLANS = [
  {
    id: 'emr-basic',
    name: 'EMR Basic',
    price: { monthly: '₦100,000', yearly: '₦1,000,000' },
    description: 'Perfect for small practices',
    features: ['Up to 50 patients/month', 'Basic EMR', '2 departments', 'Email support']
  },
  {
    id: 'emr-standard',
    name: 'EMR Standard',
    price: { monthly: '₦250,000', yearly: '₦2,500,000' },
    description: 'Great for mid-size hospitals',
    features: ['Up to 500 patients/month', 'Full EMR Suite', '10 departments', 'Phone & chat support']
  },
  {
    id: 'emr-enterprise',
    name: 'EMR Enterprise',
    price: { monthly: '₦500,000', yearly: '₦5,000,000' },
    description: 'For large multi-department facilities',
    features: ['Unlimited patients', 'Complete EMR Platform', 'Unlimited departments', 'Dedicated support']
  }
];

export function EMRSignupFlow({ onBack, onSuccess }: EMRSignupFlowProps) {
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
    facilityName: '',
    facilityType: '',
    country: 'Nigeria',
    state: '',
    city: '',
    domainName: '',
    licenseNumber: '',
    issuingAuthority: '',
    departments: ['EMR Core'],
    bedCount: '',
    patientVolumePerMonth: '',
    preferredModules: ['EMR Core'],
    selectedPlan: '',
    billingCycle: '',
    paymentMethod: '',
    confirmInformation: false,
    agreeTerms: false,
    confirmAuthority: false,
  });

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (field: 'facilityLogo' | 'accreditationDoc', event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleInputChange(field, file);
    }
  };

  const handleDepartmentToggle = (department: string) => {
    const currentDepartments = formData.departments;
    if (department === 'EMR Core') return; // EMR Core is mandatory
    
    const updatedDepartments = currentDepartments.includes(department)
      ? currentDepartments.filter(d => d !== department)
      : [...currentDepartments, department];
    handleInputChange('departments', updatedDepartments);
  };

  const handleModuleToggle = (module: string) => {
    const currentModules = formData.preferredModules;
    if (module === 'EMR Core') return; // EMR Core is mandatory
    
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
        return !!(formData.facilityName && formData.facilityType && 
                  formData.state && formData.city);
      case 4:
        return !!(formData.selectedPlan && formData.billingCycle && 
                  formData.paymentMethod && formData.confirmInformation && 
                  formData.agreeTerms && formData.confirmAuthority);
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
        role: 'emr',
        additionalData: {
          facilityName: formData.facilityName,
          facilityType: formData.facilityType,
          country: formData.country,
          state: formData.state,
          city: formData.city,
          domainName: formData.domainName,
          licenseNumber: formData.licenseNumber,
          issuingAuthority: formData.issuingAuthority,
          departments: formData.departments,
          bedCount: formData.bedCount,
          patientVolumePerMonth: formData.patientVolumePerMonth,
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
          <Label htmlFor="fullName">Full Name (Admin/Owner)</Label>
          <div className="relative">
            <Input
              id="fullName"
              type="text"
              placeholder="Dr. Kemi Adebayo"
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
              placeholder="admin@teachinghospital.com"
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
          Next: Facility Information
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="facilityName">Facility Name</Label>
        <div className="relative">
          <Input
            id="facilityName"
            type="text"
            placeholder="Lagos University Teaching Hospital"
            value={formData.facilityName}
            onChange={(e) => handleInputChange('facilityName', e.target.value)}
            className="pl-10"
          />
          <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="facilityType">Facility Type</Label>
        <Select onValueChange={(value) => handleInputChange('facilityType', value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select facility type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="teaching-hospital">Teaching Hospital</SelectItem>
            <SelectItem value="general-hospital">General Hospital</SelectItem>
            <SelectItem value="specialty-clinic">Specialty Clinic</SelectItem>
            <SelectItem value="health-center">Primary Health Center</SelectItem>
            <SelectItem value="private-practice">Private Practice</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="state">State/Region</Label>
          <Select onValueChange={(value) => handleInputChange('state', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select state" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lagos">Lagos</SelectItem>
              <SelectItem value="abuja">FCT - Abuja</SelectItem>
              <SelectItem value="kano">Kano</SelectItem>
              <SelectItem value="rivers">Rivers</SelectItem>
              <SelectItem value="ogun">Ogun</SelectItem>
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
        <Label htmlFor="domainName">Domain</Label>
        <div className="relative">
          <Input
            id="domainName"
            type="text"
            placeholder="luth"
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

      <div className="space-y-4">
        <h4 className="font-medium">Accreditation & Compliance</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="licenseNumber">License Number</Label>
            <Input
              id="licenseNumber"
              type="text"
              placeholder="HOS/LUTH/2024/001"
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="facilityLogo">Upload Facility Logo (Optional)</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              <div className="text-center">
                <Upload className="mx-auto h-6 w-6 text-gray-400 mb-2" />
                <Input
                  id="facilityLogo"
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload('facilityLogo', e)}
                  className="text-sm"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="accreditationDoc">Upload Accreditation Document</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              <div className="text-center">
                <FileText className="mx-auto h-6 w-6 text-gray-400 mb-2" />
                <Input
                  id="accreditationDoc"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileUpload('accreditationDoc', e)}
                  className="text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-medium">Operational Setup</h4>
        
        <div className="space-y-2">
          <Label>Departments</Label>
          <div className="flex flex-wrap gap-2">
            {DEPARTMENTS.map((department) => (
              <Badge
                key={department}
                variant={formData.departments.includes(department) ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => handleDepartmentToggle(department)}
              >
                {department}
                {formData.departments.includes(department) && department !== 'EMR Core' && (
                  <X className="ml-1 h-3 w-3" />
                )}
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="bedCount">Bed Count (for inpatient management)</Label>
            <div className="relative">
              <Input
                id="bedCount"
                type="number"
                placeholder="150"
                value={formData.bedCount}
                onChange={(e) => handleInputChange('bedCount', e.target.value)}
                className="pl-10"
              />
              <Bed className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="patientVolumePerMonth">Estimated Patient Volume per Month</Label>
            <div className="relative">
              <Input
                id="patientVolumePerMonth"
                type="number"
                placeholder="2000"
                value={formData.patientVolumePerMonth}
                onChange={(e) => handleInputChange('patientVolumePerMonth', e.target.value)}
                className="pl-10"
              />
              <Activity className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Preferred Modules</Label>
          <div className="flex flex-wrap gap-2">
            {EMR_MODULES.map((module) => (
              <Badge
                key={module}
                variant={formData.preferredModules.includes(module) ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => handleModuleToggle(module)}
              >
                {module}
                {formData.preferredModules.includes(module) && module !== 'EMR Core' && (
                  <X className="ml-1 h-3 w-3" />
                )}
              </Badge>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">EMR Core is mandatory and included in all plans</p>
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
        <h4 className="font-medium">Choose EMR Plan</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
          {EMR_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                formData.selectedPlan === plan.id 
                  ? 'border-primary bg-primary/5' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleInputChange('selectedPlan', plan.id)}
            >
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <h5 className="font-medium">{plan.name}</h5>
                  <p className="text-sm text-gray-600">{plan.description}</p>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {plan.features.map((feature, index) => (
                      <li key={index}>• {feature}</li>
                    ))}
                  </ul>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Monthly: {plan.price.monthly}</p>
                  <p className="text-sm text-gray-600">Yearly: {plan.price.yearly}</p>
                </div>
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
            { value: 'paystack', label: 'Paystack / Flutterwave (for Africa)', icon: DollarSign },
            { value: 'stripe', label: 'Stripe (for international)', icon: DollarSign },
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
            id="confirmInformation"
            checked={formData.confirmInformation}
            onCheckedChange={(checked) => handleInputChange('confirmInformation', checked)}
          />
          <Label htmlFor="confirmInformation" className="text-sm leading-5">
            Confirm facility information is correct
          </Label>
        </div>

        <div className="flex items-start space-x-3">
          <Checkbox 
            id="agreeTerms"
            checked={formData.agreeTerms}
            onCheckedChange={(checked) => handleInputChange('agreeTerms', checked)}
          />
          <Label htmlFor="agreeTerms" className="text-sm leading-5">
            Agree to Terms of Service & HIPAA/GDPR/NDPR compliance
          </Label>
        </div>

        <div className="flex items-start space-x-3">
          <Checkbox 
            id="confirmAuthority"
            checked={formData.confirmAuthority}
            onCheckedChange={(checked) => handleInputChange('confirmAuthority', checked)}
          />
          <Label htmlFor="confirmAuthority" className="text-sm leading-5">
            Confirm authority to act on behalf of the organization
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
          Welcome {formData.facilityName}!
        </h3>
        <p className="text-muted-foreground">
          Your EMR facility has been successfully registered.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <Button onClick={onSuccess} className="w-full">
          Add Departments & Units
        </Button>
        <Button variant="outline" onClick={onSuccess} className="w-full">
          Invite Staff
        </Button>
        <Button variant="ghost" onClick={onSuccess} className="w-full">
          Configure Billing Rules
        </Button>
      </div>
    </div>
  );

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return 'Account Setup';
      case 2: return 'Verify Contact';
      case 3: return 'Facility Information';
      case 4: return 'Subscription & Consent';
      case 5: return 'Welcome!';
      default: return 'EMR Signup';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-4">
              <VardMDLogo className="h-12" />
            </div>
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Activity className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary">EMR Portal</span>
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