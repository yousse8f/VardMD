import { useState, useEffect, useRef } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Check, RotateCcw } from "lucide-react";

interface OTPVerificationProps {
  email?: string;
  phone?: string;
  onVerify: (otp: string) => Promise<boolean>;
  onResend: () => Promise<void>;
  isLoading?: boolean;
}

export function OTPVerification({ email, phone, onVerify, onResend, isLoading }: OTPVerificationProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState(60);
  const [isVerified, setIsVerified] = useState(false);
  const [verificationError, setVerificationError] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const isVerifyingRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Auto-verify when all 6 digits are filled
  useEffect(() => {
    const otpString = otp.join('');
    if (otpString.length === 6 && /^\d{6}$/.test(otpString) && !isVerified && !isLoading && !isVerifyingRef.current) {
      isVerifyingRef.current = true;
      handleVerifyOTP(otpString).finally(() => {
        isVerifyingRef.current = false;
      });
    }
  }, [otp, isVerified, isLoading]);

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-advance to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    // Note: Auto-verification is handled by useEffect when all 6 digits are filled
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData("text").trim();
    
    // Extract only digits from pasted text
    const digitsOnly = pastedText.replace(/\D/g, '').slice(0, 6);
    
    // Check if we have valid digits
    if (digitsOnly.length > 0 && /^\d+$/.test(digitsOnly)) {
      const newOtp = ['', '', '', '', '', ''];
      digitsOnly.split('').forEach((char, i) => {
        if (i < 6) newOtp[i] = char;
      });
      setOtp(newOtp);
      
      // Focus the last filled input or the last input if all 6 are filled
      const focusIndex = Math.min(digitsOnly.length - 1, 5);
      setTimeout(() => {
        inputRefs.current[focusIndex]?.focus();
      }, 0);

      // Note: Auto-verification will be triggered by useEffect when state updates
    }
  };

  const handleVerifyOTP = async (otpValue: string) => {
    setVerificationError('');
    try {
      const success = await onVerify(otpValue);
      if (success) {
        setIsVerified(true);
      } else {
        setVerificationError('Invalid OTP. Please try again.');
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    } catch (error) {
      setVerificationError('Verification failed. Please try again.');
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
  };

  const handleResendOTP = async () => {
    setCountdown(60);
    setVerificationError('');
    await onResend();
  };

  if (isVerified) {
    return (
      <div className="text-center space-y-4">
        <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
          <Check className="h-8 w-8 text-green-600" />
        </div>
        <div>
          <h3 className="font-medium text-green-600">Verification Successful!</h3>
          <p className="text-sm text-muted-foreground">Your contact has been verified.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h3 className="font-medium">Verify Your Contact</h3>
        <p className="text-sm text-muted-foreground">
          We've sent a 6-digit verification code to:
        </p>
        <p className="font-medium text-primary">
          {email || phone}
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex justify-center space-x-2">
          {otp.map((digit, index) => (
            <Input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleInputChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className="w-12 h-12 text-center font-medium text-lg"
              disabled={isLoading}
            />
          ))}
        </div>

        {verificationError && (
          <div className="text-center text-sm text-red-600">
            {verificationError}
          </div>
        )}

        <div className="text-center">
          {countdown > 0 ? (
            <p className="text-sm text-muted-foreground">
              Resend code in {countdown} seconds
            </p>
          ) : (
            <Button
              variant="ghost"
              onClick={handleResendOTP}
              disabled={isLoading}
              className="text-primary hover:text-primary/80"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Resend OTP
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}