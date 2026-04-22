import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Phone, Lock, AlertCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { Alert, AlertDescription } from '../ui/alert';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { LoadingSpinner } from '../LoadingSpinner';
import { useAuth } from './AuthProvider';
import { SignInData } from '../../types/auth';

interface SignInFormProps {
  onToggleMode: () => void;
  onForgotPassword: () => void;
}

export function SignInForm({ onToggleMode, onForgotPassword }: SignInFormProps) {
  const { signIn, isLoading, error, clearError } = useAuth();
  
  const [formData, setFormData] = useState<SignInData>({
    emailOrPhone: '',
    password: '',
    rememberMe: false,
    tenantId: '',
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [inputType, setInputType] = useState<'email' | 'phone'>('email');

  const handleInputChange = (field: keyof SignInData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) clearError();
  };

  const detectInputType = (value: string) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^(\+234|0)[789]\d{9}$/;
    
    if (emailPattern.test(value)) {
      setInputType('email');
    } else if (phonePattern.test(value.replace(/\s/g, ''))) {
      setInputType('phone');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.emailOrPhone.trim() || !formData.password.trim()) {
      return;
    }

    await signIn(formData);
  };

  const formatPhoneNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.startsWith('234')) {
      return '+234 ' + cleaned.slice(3).replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
    } else if (cleaned.startsWith('0')) {
      return cleaned.replace(/(\d{4})(\d{3})(\d{4})/, '$1 $2 $3');
    }
    return value;
  };

  const handleEmailOrPhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    
    // Format phone number if it looks like one
    if (!value.includes('@') && /^\+?[\d\s]+$/.test(value)) {
      value = formatPhoneNumber(value);
    }
    
    detectInputType(value);
    handleInputChange('emailOrPhone', value);
  };

  const getInputIcon = () => {
    return inputType === 'email' ? (
      <Mail className="h-4 w-4 text-muted-foreground" />
    ) : (
      <Phone className="h-4 w-4 text-muted-foreground" />
    );
  };

  const getPlaceholder = () => {
    return inputType === 'email' 
      ? 'Enter your email address'
      : 'Enter your phone number (e.g. 0801 234 5678)';
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="space-y-4 text-center">
        <div className="flex justify-center">
          <img 
            src={"https://res.cloudinary.com/dmolfx909/image/upload/v1761729659/eceee34fdab698873d92f579c53c3998755eedf3_vhwkwv.avif"} 
            alt="VardMD" 
            className="h-16 w-auto"
          />
        </div>
        <CardTitle className="text-center">
          Welcome to VardMD
        </CardTitle>
        <CardDescription className="text-center">
          Sign in to access your healthcare platform
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="emailOrPhone">
              Email Address or Phone Number
            </Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                {getInputIcon()}
              </div>
              <Input
                id="emailOrPhone"
                type="text"
                placeholder={getPlaceholder()}
                value={formData.emailOrPhone}
                onChange={handleEmailOrPhoneChange}
                className="pl-10"
                disabled={isLoading}
                required
              />
            </div>
            <p className="text-xs text-muted-foreground">
              You can use your email or Nigerian phone number (+234 or 0)
            </p>
          </div>

          {/* Show tenant ID field for specific roles */}
          {(inputType === 'email' && formData.emailOrPhone.includes('@hospital')) && (
            <div className="space-y-2">
              <Label htmlFor="tenantId">
                Hospital/Clinic ID <span className="text-destructive">*</span>
              </Label>
              <Input
                id="tenantId"
                type="text"
                placeholder="Enter your organization ID"
                value={formData.tenantId || ''}
                onChange={(e) => handleInputChange('tenantId', e.target.value)}
                disabled={isLoading}
                required
              />
              <p className="text-xs text-muted-foreground">
                Contact your administrator if you don't know your organization ID
              </p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-muted-foreground" />
              </div>
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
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
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="rememberMe"
                checked={formData.rememberMe}
                onCheckedChange={(checked) => 
                  handleInputChange('rememberMe', checked as boolean)
                }
                disabled={isLoading}
              />
              <Label 
                htmlFor="rememberMe" 
                className="text-sm font-normal cursor-pointer"
              >
                Remember me for 30 days
              </Label>
            </div>
            
            <button
              type="button"
              onClick={onForgotPassword}
              className="text-sm text-primary hover:underline"
              disabled={isLoading}
            >
              Forgot password?
            </button>
          </div>
        </CardContent>

        <CardFooter className="space-y-4">
          <Button
            type="submit"
            className="w-full"
            disabled={isLoading || !formData.emailOrPhone.trim() || !formData.password.trim()}
          >
            {isLoading ? (
              <>
                <LoadingSpinner size="sm" className="mr-2" />
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}