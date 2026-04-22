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
  Building2, 
  Mail, 
  Phone, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowLeft,
  ArrowRight,
  MapPin,
  FileText,
  Upload,
  Clock,
  Microscope,
  X,
  CheckCircle
} from "lucide-react";

interface LabImagingSignupFlowProps {
  onBack: () => void;
  onSuccess?: () => void;
}

interface FormData {
  // Step 1: Account Setup
  facilityName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;

  // Step 2: Verification
  isVerified: boolean;

  // Step 3: Facility Information
  facilityType: 'laboratory' | 'imaging' | 'both' | '';
  registrationNumber: string;
  accreditingAuthority: string;
  yearsOfOperation: string;
  city: string;
  state: string;
  country: string;
  operatingHours: string;
  businessLicense?: File;
  accreditationCert?: File;
  servicesOffered: string[];

  // Step 4: Compliance & Consent
  confirmInformation: boolean;
  agreeTerms: boolean;
  agreeAudits: boolean;
}

const LAB_SERVICES = [
  'Blood Tests', 'Microbiology', 'Pathology', 'Biochemistry', 'Genetic Testing',
  'Hematology', 'Immunology', 'Toxicology', 'Molecular Diagnostics'
];

const IMAGING_SERVICES = [
  'X-Ray', 'MRI', 'CT Scan', 'Ultrasound', 'Mammography', 'PET Scan',
  'Nuclear Medicine', 'Fluoroscopy', 'Bone Densitometry'
];

export function LabImagingSignupFlow({ onBack, onSuccess }: LabImagingSignupFlowProps) {
  const { signUp, isLoading, error } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    facilityName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    isVerified: false,
    facilityType: '',
    registrationNumber: '',
    accreditingAuthority: '',
    yearsOfOperation: '',
    city: '',
    state: '',
    country: 'Nigeria',
    operatingHours: '',
    servicesOffered: [],
    confirmInformation: false,
    agreeTerms: false,
    agreeAudits: false,
  });

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (field: 'businessLicense' | 'accreditationCert', event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleInputChange(field, file);
    }
  };

  const handleServiceToggle = (service: string) => {
    const currentServices = formData.servicesOffered;
    const updatedServices = currentServices.includes(service)
      ? currentServices.filter(s => s !== service)
      : [...currentServices, service];
    handleInputChange('servicesOffered', updatedServices);
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(formData.facilityName && formData.email && formData.phone && 
                  formData.password && formData.confirmPassword && 
                  formData.password === formData.confirmPassword &&
                  formData.password.length >= 8);
      case 2:
        return formData.isVerified;
      case 3:
        return !!(formData.facilityType && formData.registrationNumber && 
                  formData.accreditingAuthority && formData.city && formData.state);
      case 4:
        return formData.confirmInformation && formData.agreeTerms && formData.agreeAudits;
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
        facilityName: formData.facilityName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        role: 'lab-imaging',
        additionalData: {
          facilityType: formData.facilityType,
          registrationNumber: formData.registrationNumber,
          accreditingAuthority: formData.accreditingAuthority,
          yearsOfOperation: formData.yearsOfOperation,
          city: formData.city,
          state: formData.state,
          country: formData.country,
          operatingHours: formData.operatingHours,
          servicesOffered: formData.servicesOffered,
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
          <Label htmlFor="facilityName">Facility / Business Name</Label>
          <div className="relative">
            <Input
              id="facilityName"
              type="text"
              placeholder="Lagos Diagnostic Centre"
              value={formData.facilityName}
              onChange={(e) => handleInputChange('facilityName', e.target.value)}
              className="pl-10"
            />
            <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Official Contact Email</Label>
          <div className="relative">
            <Input
              id="email"
              type="email"
              placeholder="info@lagosdiagnostic.com"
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
        <Label htmlFor="facilityType">Facility Type</Label>
        <Select onValueChange={(value) => handleInputChange('facilityType', value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select facility type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="laboratory">Laboratory</SelectItem>
            <SelectItem value="imaging">Imaging Center</SelectItem>
            <SelectItem value="both">Both (Laboratory & Imaging)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="registrationNumber">Registration/License Number</Label>
          <Input
            id="registrationNumber"
            type="text"
            placeholder="REG/LAB/2024/001"
            value={formData.registrationNumber}
            onChange={(e) => handleInputChange('registrationNumber', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="accreditingAuthority">Accrediting Authority</Label>
          <Input
            id="accreditingAuthority"
            type="text"
            placeholder="Medical Lab Council of Nigeria"
            value={formData.accreditingAuthority}
            onChange={(e) => handleInputChange('accreditingAuthority', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="yearsOfOperation">Years of Operation</Label>
          <Input
            id="yearsOfOperation"
            type="number"
            placeholder="5"
            value={formData.yearsOfOperation}
            onChange={(e) => handleInputChange('yearsOfOperation', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="operatingHours">Operating Hours</Label>
          <div className="relative">
            <Input
              id="operatingHours"
              type="text"
              placeholder="Mon-Sat, 8AM-6PM"
              value={formData.operatingHours}
              onChange={(e) => handleInputChange('operatingHours', e.target.value)}
              className="pl-10"
            />
            <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <div className="relative">
            <Input
              id="city"
              type="text"
              placeholder="Lagos"
              value={formData.city}
              onChange={(e) => handleInputChange('city', e.target.value)}
              className="pl-10"
            />
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="state">State</Label>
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
              <SelectItem value="kaduna">Kaduna</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-medium">Upload Documents</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="businessLicense">Business License</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              <div className="text-center">
                <Upload className="mx-auto h-6 w-6 text-gray-400 mb-2" />
                <Input
                  id="businessLicense"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileUpload('businessLicense', e)}
                  className="text-sm"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="accreditationCert">Accreditation Certificate</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              <div className="text-center">
                <Upload className="mx-auto h-6 w-6 text-gray-400 mb-2" />
                <Input
                  id="accreditationCert"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileUpload('accreditationCert', e)}
                  className="text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Offered */}
      <div className="space-y-4">
        <h4 className="font-medium">Services Offered</h4>
        
        {(formData.facilityType === 'laboratory' || formData.facilityType === 'both') && (
          <div className="space-y-2">
            <Label>Laboratory Services</Label>
            <div className="flex flex-wrap gap-2">
              {LAB_SERVICES.map((service) => (
                <Badge
                  key={service}
                  variant={formData.servicesOffered.includes(service) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => handleServiceToggle(service)}
                >
                  {service}
                  {formData.servicesOffered.includes(service) && (
                    <X className="ml-1 h-3 w-3" />
                  )}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {(formData.facilityType === 'imaging' || formData.facilityType === 'both') && (
          <div className="space-y-2">
            <Label>Imaging Services</Label>
            <div className="flex flex-wrap gap-2">
              {IMAGING_SERVICES.map((service) => (
                <Badge
                  key={service}
                  variant={formData.servicesOffered.includes(service) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => handleServiceToggle(service)}
                >
                  {service}
                  {formData.servicesOffered.includes(service) && (
                    <X className="ml-1 h-3 w-3" />
                  )}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>

      <Button 
        onClick={handleNext}
        className="w-full" 
        size="lg"
        disabled={!validateStep(3)}
      >
        Next: Compliance & Consent
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-start space-x-3">
          <Checkbox 
            id="confirmInformation"
            checked={formData.confirmInformation}
            onCheckedChange={(checked) => handleInputChange('confirmInformation', checked)}
          />
          <Label htmlFor="confirmInformation" className="text-sm leading-5">
            I confirm all submitted information is valid and up-to-date
          </Label>
        </div>

        <div className="flex items-start space-x-3">
          <Checkbox 
            id="agreeTerms"
            checked={formData.agreeTerms}
            onCheckedChange={(checked) => handleInputChange('agreeTerms', checked)}
          />
          <Label htmlFor="agreeTerms" className="text-sm leading-5">
            I agree to the <a href="#" className="text-primary hover:text-primary/80 underline">Platform's Terms of Service & Privacy Policy</a>
          </Label>
        </div>

        <div className="flex items-start space-x-3">
          <Checkbox 
            id="agreeAudits"
            checked={formData.agreeAudits}
            onCheckedChange={(checked) => handleInputChange('agreeAudits', checked)}
          />
          <Label htmlFor="agreeAudits" className="text-sm leading-5">
            I consent to periodic compliance audits by platform administrators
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
          Your {formData.facilityType === 'both' ? 'laboratory & imaging' : formData.facilityType} facility has been registered successfully.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <Button onClick={onSuccess} className="w-full">
          Upload Additional Certificates
        </Button>
        <Button variant="outline" onClick={onSuccess} className="w-full">
          Add Staff Accounts
        </Button>
        <Button variant="ghost" onClick={onSuccess} className="w-full">
          Enable Test Ordering
        </Button>
      </div>
    </div>
  );

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return 'Account Setup';
      case 2: return 'Verify Contact';
      case 3: return 'Facility Information';
      case 4: return 'Compliance & Consent';
      case 5: return 'Welcome!';
      default: return 'Lab & Imaging Signup';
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
              <Microscope className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary">Lab & Imaging Portal</span>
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