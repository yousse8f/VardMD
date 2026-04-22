import React, { useState } from 'react';
import { Mail, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Alert, AlertDescription } from '../ui/alert';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { LoadingSpinner } from '../LoadingSpinner';
import { useAuth } from './AuthProvider';
import { VardMDLogo } from '../VardMDLogo';

interface ForgotPasswordFormProps {
  onBackToSignIn: () => void;
}

export function ForgotPasswordForm({ onBackToSignIn }: ForgotPasswordFormProps) {
  const { requestPasswordReset, isLoading, error, clearError } = useAuth();
  
  const [email, setEmail] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (error) clearError();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      return;
    }

    try {
      await requestPasswordReset(email);
      setIsSuccess(true);
    } catch (error: any) {
      // Error handling is done in the auth provider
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
          <CardTitle>Check Your Email</CardTitle>
          <CardDescription>
            We've sent password reset instructions to{' '}
            <span className="font-medium">{email}</span>
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <div className="space-y-2">
                <p>
                  Check your email inbox and spam folder for the reset link.
                </p>
                <p className="text-sm">
                  The link will expire in 15 minutes.
                </p>
              </div>
            </AlertDescription>
          </Alert>

          <div className="bg-muted/50 p-4 rounded-lg space-y-2">
            <h4 className="font-medium">Next Steps:</h4>
            <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
              <li>Click the reset link in your email</li>
              <li>Create a new secure password</li>
              <li>Sign in with your new password</li>
            </ol>
          </div>
        </CardContent>

        <CardFooter className="flex-col gap-3">
          <Button
            onClick={onBackToSignIn}
            className="w-full"
            variant="outline"
          >
            Back to Sign In
          </Button>
          
          <Button
            onClick={() => {
              setIsSuccess(false);
              setEmail('');
            }}
            variant="ghost"
            className="w-full text-sm"
          >
            Try a different email address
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
          Reset Your Password
        </CardTitle>
        <CardDescription className="text-center">
          Enter your email address to receive reset instructions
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
            <Label htmlFor="email">
              Email Address
            </Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-4 w-4 text-muted-foreground" />
              </div>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={handleInputChange}
                className="pl-10"
                disabled={isLoading}
                required
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Use the email address you used to create your account
            </p>
          </div>

          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <div className="space-y-1">
                <p className="font-medium">Security Notice:</p>
                <ul className="text-sm space-y-1 list-disc list-inside">
                  <li>Reset instructions will be sent to your registered email</li>
                  <li>The reset link expires in 15 minutes</li>
                  <li>You can only request a reset every 5 minutes</li>
                </ul>
              </div>
            </AlertDescription>
          </Alert>
        </CardContent>

        <CardFooter className="flex-col gap-4">
          <Button
            type="submit"
            className="w-full"
            disabled={isLoading || !email.trim()}
          >
            {isLoading ? (
              <>
                <LoadingSpinner size="sm" className="mr-2" />
                Sending instructions...
              </>
            ) : (
              'Send Reset Link'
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

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Need help?{' '}
              <a 
                href="#" 
                className="text-primary hover:underline"
              >
                Contact Support
              </a>
            </p>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
}
