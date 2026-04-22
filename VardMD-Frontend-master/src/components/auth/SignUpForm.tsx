import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Phone, Lock, User, Building2, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { Alert, AlertDescription } from '../ui/alert';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { LoadingSpinner } from '../LoadingSpinner';
import { useAuth } from './AuthProvider';
import { SignUpData, UserRole } from '../../types/auth';

interface SignUpFormProps {
  onToggleMode: () => void;
}

const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT (Abuja)', 'Gombe',
  'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos',
  'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto',
  'Taraba', 'Yobe', 'Zamfara'
];

const USER_ROLES: { value: UserRole; label: string; description: string }[] = [
  { value: 'patient', label: 'Patient', description: 'Book appointments and manage your health' },
  { value: 'provider', label: 'Healthcare Provider', description: 'Doctors, specialists, and consultants' },
  { value: 'lab-imaging', label: 'Lab/Imaging Technician', description: 'Laboratory and radiology professionals' },
  { value: 'pharmacy', label: 'Pharmacist', description: 'Pharmacy and medication management' },
  { value: 'admin', label: 'Administrator', description: 'Hospital/clinic administration' },
  { value: 'emr', label: 'EMR User', description: 'Electronic medical records staff' },
];

const MEDICAL_SPECIALTIES = [
  'General Practice', 'Internal Medicine', 'Cardiology', 'Dermatology', 'Neurology',
  'Orthopedics', 'Pediatrics', 'Gynecology', 'Psychiatry', 'Ophthalmology',
  'ENT (Otolaryngology)', 'Radiology', 'Pathology', 'Anesthesiology', 'Surgery',
  'Emergency Medicine', 'Family Medicine', 'Oncology', 'Endocrinology', 'Gastroenterology'
];

const DEPARTMENTS = [
  'Emergency', 'ICU', 'Ward', 'Outpatient', 'Pharmacy', 'Laboratory', 'Radiology',
  'Administration', 'Nursing', 'Physiotherapy', 'Dental', 'Obstetrics & Gynecology'
];

export function SignUpForm({ onToggleMode }: SignUpFormProps) {
  const { signUp, isLoading, error, clearError } = useAuth();
  
  const [formData, setFormData] = useState<SignUpData>({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'patient',
    referralCode: '',
    tenantId: '',
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [step, setStep] = useState(1);

  const handleInputChange = (field: keyof SignUpData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) clearError();
  };

  const formatPhoneNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.startsWith('234')) {
      return '+234' + cleaned.slice(3);
    } else if (cleaned.startsWith('0')) {
      return cleaned;
    }
    return value;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    handleInputChange('phone', formatted);
  };

  const validateStep1 = () => {
    return (
      formData.fullName.trim() &&
      formData.email.trim() &&
      formData.phone.trim() &&
      formData.role &&
      agreedToTerms
    );
  };

  const validateStep2 = () => {
    return (
      formData.password.length >= 8 &&
      formData.password === formData.confirmPassword
    );
  };

  const getPasswordStrength = (password: string) => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;
    return score;
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['bg-destructive', 'bg-orange-500', 'bg-yellow-500', 'bg-blue-500', 'bg-green-500'];

  const handleNextStep = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handlePrevStep = () => {
    if (step === 2) {
      setStep(1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep2()) {
      return;
    }

    await signUp(formData);
  };

  const renderStep1 = () => (
    <>
      <div className="space-y-2">
        <Label htmlFor="fullName">
          Full Name <span className="text-destructive">*</span>
        </Label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <User className="h-4 w-4 text-muted-foreground" />
          </div>
          <Input
            id="fullName"
            type="text"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={(e) => handleInputChange('fullName', e.target.value)}
            className="pl-10"
            disabled={isLoading}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">
          Email Address <span className="text-destructive">*</span>
        </Label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Mail className="h-4 w-4 text-muted-foreground" />
          </div>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="pl-10"
            disabled={isLoading}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">
          Phone Number <span className="text-destructive">*</span>
        </Label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Phone className="h-4 w-4 text-muted-foreground" />
          </div>
          <Input
            id="phone"
            type="tel"
            placeholder="0801 234 5678 or +234 801 234 5678"
            value={formData.phone}
            onChange={handlePhoneChange}
            className="pl-10"
            disabled={isLoading}
            required
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Nigerian phone number (MTN, Glo, Airtel, 9mobile)
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="role">
          Account Type <span className="text-destructive">*</span>
        </Label>
        <Select
          value={formData.role}
          onValueChange={(value: UserRole) => handleInputChange('role', value)}
          disabled={isLoading}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select your role" />
          </SelectTrigger>
          <SelectContent>
            {USER_ROLES.map((role) => (
              <SelectItem key={role.value} value={role.value}>
                <div>
                  <div className="font-medium">{role.label}</div>
                  <div className="text-xs text-muted-foreground">{role.description}</div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Role-specific fields */}
      {formData.role === 'provider' && (
        <div className="space-y-2">
          <Label htmlFor="specialty">Medical Specialty</Label>
          <Select
            value={formData.specialty || ''}
            onValueChange={(value) => handleInputChange('specialty', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select your specialty" />
            </SelectTrigger>
            <SelectContent>
              {MEDICAL_SPECIALTIES.map((specialty) => (
                <SelectItem key={specialty} value={specialty}>
                  {specialty}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {formData.role === 'provider' && (
        <div className="space-y-2">
          <Label htmlFor="licenseNumber">Medical License Number</Label>
          <Input
            id="licenseNumber"
            type="text"
            placeholder="Enter your medical license number"
            value={formData.licenseNumber || ''}
            onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
          />
        </div>
      )}

      {(formData.role === 'emr' || formData.role === 'admin' || formData.role === 'lab-imaging' || formData.role === 'pharmacy') && (
        <div className="space-y-2">
          <Label htmlFor="department">Department</Label>
          <Select
            value={formData.department || ''}
            onValueChange={(value) => handleInputChange('department', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select your department" />
            </SelectTrigger>
            <SelectContent>
              {DEPARTMENTS.map((dept) => (
                <SelectItem key={dept} value={dept}>
                  {dept}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {formData.role !== 'patient' && (
        <div className="space-y-2">
          <Label htmlFor="tenantId">
            Organization ID <span className="text-destructive">*</span>
          </Label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </div>
            <Input
              id="tenantId"
              type="text"
              placeholder="Enter your hospital/clinic ID"
              value={formData.tenantId || ''}
              onChange={(e) => handleInputChange('tenantId', e.target.value)}
              className="pl-10"
              disabled={isLoading}
              required
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Contact your administrator for the organization ID
          </p>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="referralCode">Referral Code (Optional)</Label>
        <Input
          id="referralCode"
          type="text"
          placeholder="Enter referral code if you have one"
          value={formData.referralCode}
          onChange={(e) => handleInputChange('referralCode', e.target.value)}
          disabled={isLoading}
        />
      </div>

      <div className="flex items-start space-x-2">
        <Checkbox
          id="terms"
          checked={agreedToTerms}
          onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
          disabled={isLoading}
        />
        <div className="grid gap-1.5 leading-none">
          <Label
            htmlFor="terms"
            className="text-sm font-normal cursor-pointer"
          >
            I agree to the{' '}
            <a href="#" className="text-primary hover:underline">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-primary hover:underline">
              Privacy Policy
            </a>
          </Label>
          <p className="text-xs text-muted-foreground">
            You agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </>
  );

  const renderStep2 = () => (
    <>
      <div className="space-y-2">
        <Label htmlFor="password">
          Password <span className="text-destructive">*</span>
        </Label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Lock className="h-4 w-4 text-muted-foreground" />
          </div>
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Create a strong password"
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            className="pl-10 pr-10"
            disabled={isLoading}
            required
          />
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
            onClick={() => setShowPassword(!showPassword)}
            disabled={isLoading}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Eye className="h-4 w-4 text-muted-foreground" />
            )}
          </button>
        </div>
        
        {formData.password && (
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="flex-1 bg-muted rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    strengthColors[Math.max(0, passwordStrength - 1)]
                  }`}
                  style={{ width: `${(passwordStrength / 5) * 100}%` }}
                />
              </div>
              <span className="text-xs font-medium">
                {strengthLabels[Math.max(0, passwordStrength - 1)]}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className={`flex items-center gap-1 ${
                formData.password.length >= 8 ? 'text-green-600' : 'text-muted-foreground'
              }`}>
                <CheckCircle className="h-3 w-3" />
                8+ characters
              </div>
              <div className={`flex items-center gap-1 ${
                /[A-Z]/.test(formData.password) ? 'text-green-600' : 'text-muted-foreground'
              }`}>
                <CheckCircle className="h-3 w-3" />
                Uppercase letter
              </div>
              <div className={`flex items-center gap-1 ${
                /[a-z]/.test(formData.password) ? 'text-green-600' : 'text-muted-foreground'
              }`}>
                <CheckCircle className="h-3 w-3" />
                Lowercase letter
              </div>
              <div className={`flex items-center gap-1 ${
                /\d/.test(formData.password) ? 'text-green-600' : 'text-muted-foreground'
              }`}>
                <CheckCircle className="h-3 w-3" />
                Number
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">
          Confirm Password <span className="text-destructive">*</span>
        </Label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Lock className="h-4 w-4 text-muted-foreground" />
          </div>
          <Input
            id="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
            className="pl-10 pr-10"
            disabled={isLoading}
            required
          />
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            disabled={isLoading}
          >
            {showConfirmPassword ? (
              <EyeOff className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Eye className="h-4 w-4 text-muted-foreground" />
            )}
          </button>
        </div>
        
        {formData.confirmPassword && formData.password !== formData.confirmPassword && (
          <p className="text-xs text-destructive">
            Passwords do not match
          </p>
        )}
      </div>

      {/* Summary */}
      <div className="bg-muted/50 p-4 rounded-lg space-y-2">
        <h4 className="font-medium">Account Summary</h4>
        <div className="space-y-1 text-sm text-muted-foreground">
          <p><span className="font-medium">Name:</span> {formData.fullName}</p>
          <p><span className="font-medium">Email:</span> {formData.email}</p>
          <p><span className="font-medium">Phone:</span> {formData.phone}</p>
          <p><span className="font-medium">Role:</span> {USER_ROLES.find(r => r.value === formData.role)?.label}</p>
          {formData.tenantId && (
            <p><span className="font-medium">Organization:</span> {formData.tenantId}</p>
          )}
        </div>
      </div>
    </>
  );

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="space-y-4">
        <div className="flex justify-center">
          <img 
            src={"https://res.cloudinary.com/dmolfx909/image/upload/v1761729659/eceee34fdab698873d92f579c53c3998755eedf3_vhwkwv.avif"} 
            alt="VardMD" 
            className="h-14 w-auto"
          />
        </div>
        <CardTitle className="text-center">
          Join VardMD
        </CardTitle>
        <CardDescription className="text-center">
          Step {step} of 2: {step === 1 ? 'Account Information' : 'Password & Security'}
        </CardDescription>
        
        {/* Progress indicator */}
        <div className="flex space-x-2 mt-4">
          <div className={`flex-1 h-2 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-muted'}`} />
          <div className={`flex-1 h-2 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
        </div>
      </CardHeader>

      <form onSubmit={step === 2 ? handleSubmit : undefined}>
        <CardContent className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {step === 1 ? renderStep1() : renderStep2()}
        </CardContent>

        <CardFooter className="flex-col gap-4">
          {step === 1 ? (
            <Button
              type="button"
              onClick={handleNextStep}
              className="w-full"
              disabled={!validateStep1() || isLoading}
            >
              Continue to Password
            </Button>
          ) : (
            <div className="w-full space-y-3">
              <Button
                type="submit"
                className="w-full"
                disabled={!validateStep2() || isLoading}
              >
                {isLoading ? (
                  <>
                    <LoadingSpinner size="sm" className="mr-2" />
                    Creating account...
                  </>
                ) : (
                  'Create Account'
                )}
              </Button>
              
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevStep}
                className="w-full"
                disabled={isLoading}
              >
                Back to Account Info
              </Button>
            </div>
          )}

          <div className="text-center w-full">
            <p className="text-sm text-muted-foreground">
              Already have an account?{' '}
              <button
                type="button"
                onClick={onToggleMode}
                className="text-primary hover:underline font-medium"
                disabled={isLoading}
              >
                Sign in
              </button>
            </p>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
}