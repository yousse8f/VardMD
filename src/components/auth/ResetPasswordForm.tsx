import React, { useState, useEffect } from 'react';
import { Lock, Eye, EyeOff, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Alert, AlertDescription } from '../ui/alert';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { LoadingSpinner } from '../LoadingSpinner';
import { useAuth } from './AuthProvider';
import { VardMDLogo } from '../VardMDLogo';
import { PasswordStrengthIndicator } from './PasswordStrengthIndicator';
import { toast } from 'react-toastify';

interface ResetPasswordFormProps {
  onBackToSignIn: () => void;
}

export function ResetPasswordForm({ onBackToSignIn }: ResetPasswordFormProps) {
  const { resetPassword, isLoading, error, clearError } = useAuth();
  
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tokenParam = urlParams.get('token');
    if (tokenParam) {
      setToken(tokenParam);
    }
  }, []);

  // Password strength validation (same as signup)
  const isPasswordValid = () => {
    if (!password || password.length < 8) return false;
    if (!/[A-Z]/.test(password)) return false; // At least 1 uppercase
    if (!/[a-z]/.test(password)) return false; // At least 1 lowercase
    if (!/\d/.test(password)) return false; // At least 1 number
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return false; // At least 1 special char
    return true;
  };

  const isFormValid = () => {
    return password && confirmPassword && 
           password === confirmPassword && 
           isPasswordValid();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!token) {
      return;
    }

    if (!isFormValid()) {
      return;
    }

    try {
      await resetPassword({
        token,
        password,
        confirmPassword
      });
      setIsSuccess(true);
      toast.success("Password reset successfully! Redirecting to sign in...");
      
      // Redirect to login page after showing success message (2 second delay)
      setTimeout(() => {
        onBackToSignIn();
      }, 2000);
    } catch (error) {
      // Error handled in AuthProvider
    }
  };

  if (isSuccess) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <VardMDLogo className="h-12" />
          </div>
          <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
          </div>
          <CardTitle>Password Reset Successful</CardTitle>
          <CardDescription>
            Your password has been reset successfully. You can now sign in with your new password.
          </CardDescription>
        </CardHeader>

        <CardFooter>
          <Button
            onClick={onBackToSignIn}
            className="w-full"
          >
            Back to Sign In
          </Button>
        </CardFooter>
      </Card>
    );
  }

  if (!token) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <VardMDLogo className="h-12" />
          </div>
          <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto">
            <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
          </div>
          <CardTitle>Invalid or Missing Token</CardTitle>
          <CardDescription>
            The password reset link is invalid or has expired. Please request a new link.
          </CardDescription>
        </CardHeader>

        <CardFooter>
          <Button
            onClick={onBackToSignIn}
            className="w-full"
            variant="outline"
          >
            Back to Sign In
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="space-y-4 text-center">
        <div className="flex justify-center">
          <VardMDLogo className="h-14" />
        </div>
        <CardTitle className="text-center">
          Set New Password
        </CardTitle>
        <CardDescription className="text-center">
          Create a new secure password for your account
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
            <Label htmlFor="password">New Password</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-muted-foreground" />
              </div>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) clearError();
                }}
                className="pl-10 pr-10"
                disabled={isLoading}
                required
                minLength={8}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm New Password</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-muted-foreground" />
              </div>
              <Input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (error) clearError();
                }}
                className="pl-10"
                disabled={isLoading}
                required
              />
            </div>
          </div>

          {password && (
            <PasswordStrengthIndicator
              password={password}
              confirmPassword={confirmPassword}
            />
          )}
        </CardContent>

        <CardFooter className="flex-col gap-4">
          <Button
            type="submit"
            className="w-full"
            disabled={isLoading || !isFormValid()}
          >
            {isLoading ? (
              <>
                <LoadingSpinner size="sm" className="mr-2" />
                Resetting password...
              </>
            ) : (
              'Reset Password'
            )}
          </Button>

          <Button
            type="button"
            variant="ghost"
            onClick={onBackToSignIn}
            className="w-full"
            disabled={isLoading}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Sign In
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

