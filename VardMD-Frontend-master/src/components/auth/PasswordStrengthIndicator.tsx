import { Check, X } from "lucide-react";

interface PasswordStrengthIndicatorProps {
  password: string;
  confirmPassword: string;
}

export function PasswordStrengthIndicator({ password, confirmPassword }: PasswordStrengthIndicatorProps) {
  const requirements = [
    { label: "Minimum 8 characters", test: password.length >= 8 },
    { label: "At least 1 uppercase letter", test: /[A-Z]/.test(password) },
    { label: "At least 1 lowercase letter", test: /[a-z]/.test(password) },
    { label: "At least 1 number", test: /\d/.test(password) },
    { label: "At least 1 special character", test: /[!@#$%^&*(),.?":{}|<>]/.test(password) },
  ];

  const metRequirements = requirements.filter(req => req.test).length;
  const strength = metRequirements === 0 ? 'weak' : 
                   metRequirements < 3 ? 'weak' :
                   metRequirements < 5 ? 'medium' : 'strong';

  const strengthColor = strength === 'weak' ? 'bg-red-500' :
                       strength === 'medium' ? 'bg-yellow-500' : 'bg-green-500';

  const strengthText = strength === 'weak' ? 'Weak' :
                      strength === 'medium' ? 'Medium' : 'Strong';

  return (
    <div className="space-y-3">
      {/* Password Strength Bar */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Password strength</span>
          <span className={`font-medium ${strength === 'weak' ? 'text-red-600' : strength === 'medium' ? 'text-yellow-600' : 'text-green-600'}`}>
            {strengthText}
          </span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-300 ${strengthColor}`}
            style={{ width: `${(metRequirements / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* Requirements Checklist */}
      <div className="space-y-1">
        {requirements.map((req, index) => (
          <div key={index} className="flex items-center space-x-2 text-xs">
            {req.test ? (
              <Check className="h-3 w-3 text-green-600" />
            ) : (
              <X className="h-3 w-3 text-red-400" />
            )}
            <span className={`${req.test ? 'text-green-600' : 'text-muted-foreground'}`}>
              {req.label}
            </span>
          </div>
        ))}
        
        {/* Password Match Check */}
        {confirmPassword && (
          <div className="flex items-center space-x-2 text-xs">
            {password === confirmPassword && password.length > 0 ? (
              <Check className="h-3 w-3 text-green-600" />
            ) : (
              <X className="h-3 w-3 text-red-400" />
            )}
            <span className={`${password === confirmPassword && password.length > 0 ? 'text-green-600' : 'text-muted-foreground'}`}>
              Passwords match
            </span>
          </div>
        )}
      </div>
    </div>
  );
}