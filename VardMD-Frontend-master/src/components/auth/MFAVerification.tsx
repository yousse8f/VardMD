import React, { useState, useEffect } from 'react';
import { Shield, Phone, Mail, Smartphone, ArrowLeft, RefreshCw, CheckCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Alert, AlertDescription } from '../ui/alert';
import { LoadingSpinner } from '../LoadingSpinner';
import { useAuth } from './AuthProvider';
import { toast } from 'sonner@2.0.3';
interface MFAVerificationProps {
  mode: 'signin' | 'signup';
  userEmail: string;
  userPhone?: string;
  userName: string;
  onVerificationComplete: (verified: boolean) => void;
  onCancel: () => void;
  onResendCode?: () => void;
}

interface MFAMethod {
  id: string;
  type: 'sms' | 'email' | 'auth_app';
  name: string;
  description: string;
  enabled: boolean;
  primary?: boolean;
  value?: string;
}

export function MFAVerification({ 
  mode, 
  userEmail, 
  userPhone, 
  userName,
  onVerificationComplete, 
  onCancel, 
  onResendCode 
}: MFAVerificationProps) {
  const { verifyMFA, isLoading: authLoading, error: authError, mfaMethod } = useAuth();
  const [verificationCode, setVerificationCode] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<string>(mfaMethod || '');
  const [isResending, setIsResending] = useState(false);
  const [step, setStep] = useState<'method-selection' | 'code-entry'>('method-selection');
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes countdown
  const [error, setError] = useState<string | null>(null);

  // Available MFA methods based on user data
  const [availableMethods] = useState<MFAMethod[]>([
    {
      id: 'sms',
      type: 'sms',
      name: 'SMS Verification',
      description: 'Receive a code via SMS',
      enabled: !!userPhone,
      primary: true,
      value: userPhone
    },
    {
      id: 'email',
      type: 'email', 
      name: 'Email Verification',
      description: 'Receive a code via email',
      enabled: true,
      value: userEmail
    },
    {
      id: 'auth_app',
      type: 'auth_app',
      name: 'Authenticator App',
      description: 'Use your authenticator app',
      enabled: mode === 'signin', // Only available for existing users
    }
  ]);

  // Auto-select primary method and proceed to code entry for new signups
  useEffect(() => {
    if (mode === 'signup') {
      const primaryMethod = availableMethods.find(m => m.enabled && m.primary) || 
                           availableMethods.find(m => m.enabled);
      if (primaryMethod) {
        setSelectedMethod(primaryMethod.id);
        setStep('code-entry');
        sendVerificationCode(primaryMethod.id);
      }
    }
  }, [mode]);

  // Countdown timer
  useEffect(() => {
    if (step === 'code-entry' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, step]);

  const sendVerificationCode = async (methodId: string) => {
    const method = availableMethods.find(m => m.id === methodId);
    if (!method) return;

    setError(null);

    try {
      // Simulate API call to send verification code
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Reset timer
      setTimeLeft(300);
      
      toast.success(
        `Verification code sent via ${method.type === 'sms' ? 'SMS' : method.type === 'email' ? 'email' : 'authenticator app'}`
      );
    } catch (error) {
      setError('Failed to send verification code. Please try again.');
      toast.error('Failed to send verification code');
    }
  };

  const handleMethodSelect = async (methodId: string) => {
    setSelectedMethod(methodId);
    setStep('code-entry');
    await sendVerificationCode(methodId);
  };

  const handleResendCode = async () => {
    setIsResending(true);
    try {
      await sendVerificationCode(selectedMethod);
      onResendCode?.();
    } finally {
      setIsResending(false);
    }
  };

  const handleVerifyCode = async () => {
    if (verificationCode.length !== 6) {
      setError('Please enter a 6-digit verification code');
      return;
    }

    setError(null);

    try {
      await verifyMFA({
        code: verificationCode,
        method: selectedMethod as 'sms' | 'email' | 'auth_app'
      });
      
      // If we get here, MFA was successful
      onVerificationComplete(true);
    } catch (error) {
      setError('Invalid verification code. Please try again.');
    }
  };

  const handleCodeInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setVerificationCode(value);
    if (error) setError(null);
  };

  const getMethodIcon = (type: string) => {
    switch (type) {
      case 'sms':
        return <Phone className="h-5 w-5 text-blue-500" />;
      case 'email':
        return <Mail className="h-5 w-5 text-green-500" />;
      case 'auth_app':
        return <Smartphone className="h-5 w-5 text-purple-500" />;
      default:
        return <Shield className="h-5 w-5 text-gray-500" />;
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const selectedMethodData = availableMethods.find(m => m.id === selectedMethod);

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
        <div className="flex items-center justify-center gap-2">
          <Shield className="h-6 w-6 text-primary" />
          <CardTitle>
            Multi-Factor Authentication
          </CardTitle>
        </div>
        <CardDescription>
          {mode === 'signup' 
            ? 'Complete your account setup with MFA verification'
            : 'Please verify your identity to continue'
          }
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {(error || authError) && (
          <Alert variant="destructive">
            <AlertDescription>{error || authError}</AlertDescription>
          </Alert>
        )}

        {step === 'method-selection' && (
          <div className="space-y-4">
            <div className="text-center space-y-2">
              <h3 className="font-medium">Choose Verification Method</h3>
              <p className="text-sm text-muted-foreground">
                Select how you'd like to receive your verification code
              </p>
            </div>

            <div className="space-y-3">
              {availableMethods
                .filter(method => method.enabled)
                .map((method) => (
                <button
                  key={method.id}
                  onClick={() => handleMethodSelect(method.id)}
                  disabled={authLoading}
                  className="w-full p-4 border rounded-lg hover:border-primary hover:bg-muted/50 transition-all duration-200 text-left disabled:opacity-50"
                >
                  <div className="flex items-center gap-3">
                    {getMethodIcon(method.type)}
                    <div className="flex-1">
                      <div className="font-medium">{method.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {method.description}
                      </div>
                      {method.value && (
                        <div className="text-xs text-muted-foreground mt-1">
                          {method.type === 'sms' ? `SMS to ${method.value}` : 
                           method.type === 'email' ? `Email to ${method.value}` : ''}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'code-entry' && (
          <div className="space-y-4">
            {selectedMethodData && (
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center gap-2">
                  {getMethodIcon(selectedMethodData.type)}
                  <h3 className="font-medium">{selectedMethodData.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  {selectedMethodData.type === 'sms' && `Code sent to ${selectedMethodData.value}`}
                  {selectedMethodData.type === 'email' && `Code sent to ${selectedMethodData.value}`}
                  {selectedMethodData.type === 'auth_app' && 'Enter the code from your authenticator app'}
                </p>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="verification-code">Verification Code</Label>
              <Input
                id="verification-code"
                type="text"
                inputMode="numeric"
                placeholder="000000"
                value={verificationCode}
                onChange={handleCodeInputChange}
                className="text-center text-lg font-mono"
                maxLength={6}
                disabled={authLoading}
                autoFocus
              />
              <p className="text-xs text-muted-foreground text-center">
                Enter the 6-digit code you received
              </p>
            </div>

            <div className="space-y-3">
              <Button
                onClick={handleVerifyCode}
                disabled={authLoading || verificationCode.length !== 6}
                className="w-full"
              >
                {authLoading ? (
                  <>
                    <LoadingSpinner size="sm" className="mr-2" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Verify Code
                  </>
                )}
              </Button>

              {/* Resend code section */}
              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">
                  Code expires in: <span className="font-mono font-medium">{formatTime(timeLeft)}</span>
                </p>
                
                {timeLeft < 60 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleResendCode}
                    disabled={isResending || timeLeft > 0}
                  >
                    {isResending ? (
                      <>
                        <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="h-3 w-3 mr-1" />
                        Resend Code
                      </>
                    )}
                  </Button>
                )}
              </div>

              {mode === 'signin' && (
                <Button
                  variant="outline"
                  onClick={() => setStep('method-selection')}
                  disabled={authLoading}
                  className="w-full"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Choose Different Method
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Cancel/Back button */}
        <div className="pt-4 border-t">
          <Button
            variant="ghost"
            onClick={onCancel}
            disabled={authLoading}
            className="w-full"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {mode === 'signup' ? 'Back to Registration' : 'Back to Sign In'}
          </Button>
        </div>

        {/* Security notice */}
        <div className="bg-muted/50 p-3 rounded-lg">
          <div className="flex items-start gap-2">
            <Shield className="h-4 w-4 text-muted-foreground mt-0.5" />
            <div className="text-xs text-muted-foreground">
              <p className="font-medium mb-1">Security Notice</p>
              <p>
                MFA helps protect your healthcare data by requiring additional verification. 
                This is required for NDPR compliance.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}