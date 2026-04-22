import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Separator } from "../ui/separator";
import { VardMDLogo } from "../VardMDLogo";
import { useAuth } from "./AuthProvider";
import { LoadingSpinner } from "../LoadingSpinner";
import { MFAVerification } from "./MFAVerification";
import { PatientSignupFlow } from "./signup-flows/PatientSignupFlow";
import { ForgotPasswordForm } from "./ForgotPasswordForm";
import { toast } from "react-toastify";
import { apiRequest } from "../../lib/api/client";

import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  Heart,
  Calendar,
  Shield,
} from "lucide-react";
import { profile } from "node:console";

interface PatientAuthProps {
  mode: "signin" | "signup" | "forgot-password";
  onModeChange: (mode: "signin" | "signup" | "forgot-password") => void;
  onBack: () => void;
}

export function PatientAuth({ mode, onModeChange, onBack }: PatientAuthProps) {
  const {
    signIn,
    signUp,
    requestPasswordReset,
    verifyMFA,
    clearMFA,
    error,
    requiresMFA,
    mfaUser,
  } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { checkAuthStatus } = useAuth();

  // Form state
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    dateOfBirth: "",
    gender: "" as "male" | "female" | "other" | "",
    acceptTerms: false,
    acceptPrivacy: false,
    emailOrPhone: "",
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

const handleSignIn = async () => {
  try {
    setIsLoading(true);

    if (!formData.emailOrPhone || !formData.password) {
      toast.error("Please enter email/phone and password");
      return;
    }

    const payload = {
      emailOrPhone: formData.emailOrPhone,
      password: formData.password,
      rememberMe: formData.rememberMe,  // ✅ FIXED
      role: "patient",
    };

    const raw = await apiRequest<any>("/auth/signin", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    console.log("🔹 Sign-in Response:", raw);

    const success =
      typeof raw.success === "boolean"
        ? raw.success
        : !!raw.user && !!raw.accessToken;

    if (!success) {
      const message =
        raw?.message ??
        raw?.error?.message ??
        "Unable to sign in. Please check your credentials.";

      toast.error(message);
      return;
    }

    // Extract user data
    const userRaw = raw.data?.user ?? raw.user ?? {};

    const profilePicture =
      userRaw?.profile?.avatarUrl ??
      userRaw?.avatarUrl ??
      userRaw?.profilePicture ??
      null;

    const currentUser = {
      id: userRaw.id,
      firstName: userRaw.firstName,
      lastName: userRaw.lastName,
      fullName: `${userRaw.firstName} ${userRaw.lastName}`,
      email: userRaw.email,
      phone: userRaw.phone,
      role: userRaw.role?.toLowerCase(),
      isActive: userRaw.isActive,
      isVerified: userRaw.isVerified,
      timezone: userRaw.timezone,
      language: userRaw.language ?? "en",
      createdAt: userRaw.createdAt,
      updatedAt: userRaw.updatedAt,
      profilePicture,
      ...userRaw,
    };

    // Extract tokens
    const accessToken = raw.data?.accessToken ?? raw.accessToken;
    const refreshToken = raw.data?.refreshToken ?? raw.refreshToken;

    const session = {
      accessToken,
      refreshToken: refreshToken ?? null,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      userId: currentUser.id,
      tenantId: userRaw.tenantId,
    };

    // ------------------------------------------------------
    // ✅ REMEMBER ME CORRECT BEHAVIOR
    // ------------------------------------------------------
    const storage = formData.rememberMe ? localStorage : sessionStorage;

    storage.setItem("currentUser", JSON.stringify(currentUser));
    storage.setItem("auth-user", JSON.stringify({
      id: currentUser.id,
      email: currentUser.email,
      phone: currentUser.phone,
      fullName: currentUser.fullName,
      role: currentUser.role,
      isActive: currentUser.isActive,
      isVerified: currentUser.isVerified,
      profilePicture: currentUser.profilePicture,
      tenantId: userRaw.tenantId,
    }));

    storage.setItem("auth-session", JSON.stringify(session));
    storage.setItem("accessToken", accessToken);
    if (refreshToken) storage.setItem("refreshToken", refreshToken);

    toast.success("Sign-in successful!");
    checkAuthStatus(); // update context

  } catch (error: any) {
    console.error("🚨 Sign-in error:", error);
    toast.error(error?.message ?? "Unexpected error. Try again.");
  } finally {
    setIsLoading(false);
  }
};

  const handleSignUp = async () => {
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      return;
    }

    await signUp({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
      rememberMe: formData.rememberMe,
      role: "patient",
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender || undefined,
    });
  };

  const renderSignIn = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="emailOrPhone">Email or Phone Number</Label>
          <div className="relative">
            <Input
              id="emailOrPhone"
              type="text"
              placeholder="Enter your email or phone number"
              value={formData.emailOrPhone}
              onChange={(e) =>
                handleInputChange("emailOrPhone", e.target.value)
              }
              className="pl-10"
            />
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              className="pl-10 pr-10"
            />
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <input
                type="checkbox"
                id="remember"
                checked={formData.rememberMe}
                onChange={(e) => handleInputChange("rememberMe", e.target.checked)}
                className="rounded border-gray-300"
              />
            <Label htmlFor="remember" className="text-sm">
              Remember me
            </Label>
          </div>
          <button
            type="button"
            onClick={() => onModeChange("forgot-password")}
            className="text-sm text-primary hover:text-primary/80"
          >
            Forgot password?
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
          {error}
        </div>
      )}

      <Button
        onClick={handleSignIn}
        className="w-full flex justify-center items-center"
        size="lg"
        disabled={isLoading} // disable while loading
      >
        {isLoading ? (
          <>
            <LoadingSpinner className="mr-2 h-4 w-4" />
            Signing in...
          </>
        ) : (
          <>Sign In to Patient Portal</>
        )}
      </Button>

      <div className="text-center">
        <span className="text-sm text-gray-600">Don't have an account? </span>
        <button
          type="button"
          onClick={() => onModeChange("signup")}
          className="text-sm text-primary hover:text-primary/80 font-medium"
        >
          Sign up here
        </button>
      </div>
    </div>
  );

  const renderSignUp = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <div className="relative">
            <Input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={(e) => handleInputChange("fullName", e.target.value)}
              className="pl-10"
            />
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <div className="relative">
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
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
              onChange={(e) => handleInputChange("phone", e.target.value)}
              className="pl-10"
            />
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="dateOfBirth">Date of Birth</Label>
          <div className="relative">
            <Input
              id="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
              className="pl-10"
            />
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="gender">Gender</Label>
          <Select onValueChange={(value) => handleInputChange("gender", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              className="pl-10 pr-10"
            />
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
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
              onChange={(e) =>
                handleInputChange("confirmPassword", e.target.value)
              }
              className="pl-10 pr-10"
            />
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showConfirmPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-start space-x-2">
          <input
            type="checkbox"
            id="terms"
            checked={formData.acceptTerms}
            onChange={(e) => handleInputChange("acceptTerms", e.target.checked)}
            className="mt-1 rounded border-gray-300"
          />
          <Label htmlFor="terms" className="text-sm leading-5">
            I agree to the{" "}
            <a href="#" className="text-primary hover:text-primary/80">
              Terms of Service
            </a>{" "}
            and have read the{" "}
            <a href="#" className="text-primary hover:text-primary/80">
              Privacy Policy
            </a>
          </Label>
        </div>

        <div className="flex items-start space-x-2">
          <input
            type="checkbox"
            id="privacy"
            checked={formData.acceptPrivacy}
            onChange={(e) =>
              handleInputChange("acceptPrivacy", e.target.checked)
            }
            className="mt-1 rounded border-gray-300"
          />
          <Label htmlFor="privacy" className="text-sm leading-5">
            I consent to the collection and processing of my health data in
            accordance with Nigerian Data Protection Regulation (NDPR)
          </Label>
        </div>
      </div>

      {error && (
        <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
          {error}
        </div>
      )}

      <Button
        onClick={handleSignUp}
        className="w-full"
        size="lg"
        disabled={isLoading || !formData.acceptTerms || !formData.acceptPrivacy}
      >
        {isLoading ? <LoadingSpinner size="sm" /> : "Create Patient Account"}
      </Button>

      <div className="text-center">
        <span className="text-sm text-gray-600">Already have an account? </span>
        <button
          type="button"
          onClick={() => onModeChange("signin")}
          className="text-sm text-primary hover:text-primary/80 font-medium"
        >
          Sign in here
        </button>
      </div>
    </div>
  );

  const getTitle = () => {
    switch (mode) {
      case "signin":
        return "Patient Portal Sign In";
      case "signup":
        return "Create Patient Account";
      case "forgot-password":
        return "Reset Password";
      default:
        return "Patient Portal";
    }
  };

  const getDescription = () => {
    switch (mode) {
      case "signin":
        return "Access your health records, book consultations, and manage your care";
      case "signup":
        return "Join thousands of Nigerians managing their health with VardMD";
      case "forgot-password":
        return "We'll help you get back into your account";
      default:
        return "";
    }
  };

  const handleMFAVerification = async (verified: boolean) => {
    if (verified && mfaUser) {
      // MFA verification will be handled by the AuthProvider
    }
  };

  const handleMFACancel = () => {
    clearMFA();
  };

  // Show 4-step signup flow when in signup mode
  if (mode === "signup") {
    return (
      <PatientSignupFlow
        onBack={onBack}
        onSuccess={() => {
          // After successful signup, could redirect to dashboard or show success message
          console.log("Patient signup completed successfully");
        }}
      />
    );
  }

  // Show MFA verification if required
  if (requiresMFA && mfaUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
        <MFAVerification
          mode={mode}
          userEmail={mfaUser.email || ""}
          userPhone={mfaUser.phone?.number}
          userName={mfaUser.fullName || ""}
          onVerificationComplete={handleMFAVerification}
          onCancel={handleMFACancel}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-4">
              <VardMDLogo className="h-12" />
            </div>
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Heart className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary">
                Patient Portal
              </span>
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              {getTitle()}
            </CardTitle>
            <CardDescription className="text-gray-600">
              {getDescription()}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="mb-6">
              <Button
                variant="ghost"
                onClick={onBack}
                className="w-full justify-start p-0 h-auto text-sm text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to portal selection
              </Button>
            </div>

            {mode === "signin" && renderSignIn()}
            {mode === "signup" && renderSignUp()}
            {mode === "forgot-password" && (
              <ForgotPasswordForm onBackToSignIn={() => onModeChange("signin")} />
            )}

            <Separator className="my-6" />

            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
                <Shield className="h-3 w-3" />
                <span>
                  Your health data is protected by Nigerian Data Protection
                  Regulation (NDPR)
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
