import { Navigation } from "lucide-react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { VardMDLogo } from "../../VardMDLogo";
import { PasswordStrengthIndicator } from "../PasswordStrengthIndicator";
import { OTPVerification } from "../OTPVerification";
import { LoadingSpinner } from "../../LoadingSpinner";
import { useAuth } from "../AuthProvider";
import { toast } from "react-toastify";
import { apiRequest } from "../../../lib/api/client";

import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
  Camera,
  Heart,
  Shield,
  CheckCircle,
} from "lucide-react";

interface PatientSignupFlowProps {
  onBack: () => void;
  onSuccess?: () => void;
}

interface FormData {
  // Step 1: Account Setup
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;

  // Step 2: Verification (handled by OTP component)
  isVerified: boolean;

  // Step 3: Personal Information
  dateOfBirth: string;
  gender: "male" | "female" | "other" | "";
  city: string;
  state: string;
  country: string;
  profilePicture?: File;
  allergies: string;
  conditions: string;
  bloodGroup: string;

  // Step 4: Consent & Preferences
  agreeTerms: boolean;
  agreeDataStorage: boolean;
  preferredLanguage: string;
  communicationPreference: "sms" | "email" | "in-app" | "";
}

export function PatientSignupFlow({
  onBack,
  onSuccess,
}: PatientSignupFlowProps) {
  const { error } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { checkAuthStatus } = useAuth();

  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    isVerified: false,
    dateOfBirth: "",
    gender: "",
    city: "",
    state: "",
    country: "Nigeria",
    allergies: "",
    conditions: "",
    bloodGroup: "",
    agreeTerms: false,
    agreeDataStorage: false,
    preferredLanguage: "English",
    communicationPreference: "",
    profilePicture: undefined,
  });

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Show preview
    const preview = URL.createObjectURL(file);
    handleInputChange("profilePicture", preview);

    try {
      const uploadData = new FormData();
      uploadData.append("file", file);
      uploadData.append("upload_preset", "First-cloudinery");

      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dfpivaum0/image/upload",
        {
          method: "POST",
          body: uploadData,
        }
      );

      const result = await res.json();

      if (result.secure_url) {
        handleInputChange("profilePicture", result.secure_url);

        // 🔥 Save immediately
        localStorage.setItem("uploadedProfilePicture", result.secure_url);
      }
    } catch (err) {
      console.error("Upload Error:", err);
    }
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(
          formData.firstName &&
          formData.lastName &&
          formData.email &&
          formData.phone &&
          formData.password &&
          formData.confirmPassword &&
          formData.password === formData.confirmPassword &&
          formData.password.length >= 8
        );
      case 2:
        return formData.isVerified;
      case 3:
        return !!(
          formData.dateOfBirth &&
          formData.gender &&
          formData.city &&
          formData.state &&
          formData.bloodGroup
        );
      case 4:
        return (
          formData.agreeTerms &&
          formData.agreeDataStorage &&
          formData.communicationPreference
        );
      default:
        return false;
    }
  };
  const handleSubmit = async () => {
    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
    };

    console.log("Step 1 Data:", payload);

    try {
      setOtpLoading(true);

      const data = await apiRequest<any>("/auth/signup", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      console.log("API Response:", data);

      toast.success("OTP sent Successfully!", {
        position: "top-right",
        autoClose: 3000,
      });

      if (data.user) {
        handleNext(); // move to next step
      }
    } catch (error: any) {
      console.error("Error during OTP sending:", error);

      // Try multiple possible locations for the backend response
      const res =
        error?.response?.data || // Axios usually puts it here
        error?.response || // fallback
        error; // last fallback

      let finalMessage = "Unknown error";

      // If validation failed, get the detailed field error
      if (res?.message === "Validation failed" && res?.details?.data?.length) {
        finalMessage = res.details.data[0].message;
      }
      // Other backend errors
      else if (res?.message) {
        finalMessage = res.message;
      }

      toast.error(finalMessage, {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setOtpLoading(false);
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      // 👉 Log data for the current step
      if (currentStep === 1) {
        console.log("Step 1 Data:", {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
        });
      }

      if (currentStep === 2) {
        console.log("Step 2 Data:", {
          isVerified: formData.isVerified,
        });
      }

      if (currentStep === 3) {
        console.log("Step 3 Data:", {
          dateOfBirth: formData.dateOfBirth,
          gender: formData.gender,
          city: formData.city,
          state: formData.state,
        });
      }

      if (currentStep === 4) {
        console.log("Step 4 Data:", {
          agreeTerms: formData.agreeTerms,
          agreeDataStorage: formData.agreeDataStorage,
          communicationPreference: formData.communicationPreference,
        });
      }

      // 👉 Move to next step
      setCurrentStep((prev) => prev + 1);
    } else {
      console.log("❌ Validation failed for step", currentStep);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    } else {
      onBack();
    }
  };

  const handleVerifyOTP = async (otp: string): Promise<boolean> => {
    try {
      setOtpLoading(true);

      const verifyData = await apiRequest<any>("/auth/verify-email", {
        method: "POST",
        body: JSON.stringify({ otp, email: formData.email }),
      });

      console.log("RAW OTP verifyData:", verifyData);

      // Use top-level keys, not verifyData.data
      const accessToken = verifyData?.accessToken;
      const refreshToken = verifyData?.refreshToken;
      const user = verifyData?.user;

      if (!accessToken || !user) {
        toast.error(verifyData?.message || "Invalid OTP. Please try again.");
        return false;
      }

      localStorage.setItem("accessToken", accessToken);
      if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("currentUser", JSON.stringify(user));

      handleInputChange("isVerified", true);
      toast.success("OTP Verified Successfully!");
      handleNext();

      return true;
    } catch (error) {
      console.error("OTP verification failed:", error);

      const errMsg =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong";

      toast.error(`OTP verification failed: ${errMsg}`);
      return false;
    } finally {
      setOtpLoading(false);
    }
  };

  const handleResendOTP = async (): Promise<void> => {
    try {
      setOtpLoading(true);

      // 🔹 Step 1: Send request to resend OTP
      const data = await apiRequest<any>("/auth/resend-email", {
        method: "POST",
        body: JSON.stringify({ email: formData.email }),
      });
      console.log("📩 Resend OTP Response:", data);

      // 🔹 Step 2: Handle resend result
      if (!response.ok || !data.success) {
        toast.error(data.message || "Failed to resend OTP. Please try again.", {
          position: "top-right",
          autoClose: 3000,
        });
        return;
      }

      // 🔹 Step 3: Success feedback
      toast.success("Resend OTP Successfully", {
        position: "top-right",
        autoClose: 3000,
      });
    } catch (error) {
      console.error("❌ Error resending OTP:", error);
      toast.error("Something went wrong while resending the OTP.", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setOtpLoading(false);
    }
  };

  const handleCompleteSignup = async () => {
    try {
      setIsLoading(true);

      // Prepare signup data
      const signupData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        city: formData.city,
        state: formData.state,
        country: formData.country,
        allergies: formData.allergies,
        conditions: formData.conditions,
        bloodGroup: formData.bloodGroup,
        preferredLanguage: formData.preferredLanguage,
        communicationPreference: formData.communicationPreference,
        profilePicture:
          localStorage.getItem("uploadedProfilePicture") ||
          formData.profilePicture ||
          "https://cdn.example.com/profile/default.jpg",
      };

      console.log("📦 Sending profile update with:", signupData);

      const token = localStorage.getItem("accessToken");
      if (!token) {
        toast.error("No access token found. Please log in again.");
        return;
      }

      const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
      const userId = user?.id;
      if (!userId) {
        toast.error("No user ID found. Sign up again.");
        return;
      }

      // PATCH request with headers
      const data = await apiRequest<any>(`/auth/update/me/${userId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(signupData),
      });

      console.log("🔍 API response:", data);

      if (data && data.id) {
        toast.success(data.message || "Profile updated successfully!");
        localStorage.setItem("currentUser", JSON.stringify(data));

        checkAuthStatus();
        
        // Redirect to dashboard after showing toast (2 second delay to let user see the message)
        setTimeout(() => {
          // Call onSuccess callback if provided
          if (onSuccess) {
            onSuccess();
          }
          
          // Reload the page to trigger App.tsx's auth check and redirect to dashboard
          // This ensures the user is properly redirected to their dashboard
          window.location.href = "/";
        }, 2000);
      } else {
        console.error("❌ Profile update failed:", data);
        toast.error(data.message || "Profile update failed.");
      }
    } catch (error: any) {
      console.error("❌ Error updating profile:", error);
      toast.error(
        error.message || "Something went wrong while updating your profile."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex space-x-4">
          {/* First Name */}
          <div className="flex-1 space-y-2">
            <Label htmlFor="firstName">First Name</Label>
            <div className="relative">
              <Input
                id="firstName"
                type="text"
                placeholder="Enter your first name"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                className="pl-10"
              />
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          {/* Last Name */}
          <div className="flex-1 space-y-2">
            <Label htmlFor="lastName">Last Name</Label>
            <div className="relative">
              <Input
                id="lastName"
                type="text"
                placeholder="Enter your last name"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                className="pl-10"
              />
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <div className="relative">
            <Input
              id="email"
              type="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className="pl-10"
            />
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>

          {/* The wrapper uses FLEX and items-center for stable icon positioning */}
          <div className="relative flex items-center">
            <Input
              id="phone"
              type="tel"
              placeholder="Enter your phone number (e.g., +234...)"
              value={formData.phone}
              // 1. Instant Filtering (Blocks non-digits during typing)
              onKeyDown={(e) => {
                // Allow navigation, deletion, and control keys (Backspace, Tab, Arrows, Ctrl/Cmd)
                if (
                  [
                    "Backspace",
                    "Tab",
                    "Enter",
                    "Escape",
                    "Delete",
                    "ArrowLeft",
                    "ArrowRight",
                    "+",
                  ].includes(e.key) ||
                  e.ctrlKey ||
                  e.metaKey
                ) {
                  return;
                }
                // If the key is NOT a digit, prevent the default action (typing the character)
                if (!e.key.match(/^[0-9]$/)) {
                  e.preventDefault();
                }
              }}
              // 2. Data Filtering and Autopopulation (Handles pasted text and final state value)
              onChange={(e) => {
                const rawValue = e.target.value;

                // Filter: Keep only digits [0-9] and the optional plus sign [+]
                const cleanedValue = rawValue.replace(/[^0-9+]/g, "");

                let finalValue = cleanedValue;

                // Autopopulate Logic: Prepend '+' if the string has content AND does NOT start with '+'
                if (finalValue.length > 0 && !finalValue.startsWith("+")) {
                  finalValue = "+" + finalValue;
                }

                // Update State
                // Allows typing below the minimum length, the validation error handles the warning.
                handleInputChange("phone", finalValue);
              }}
              // Keeps left padding (pl-10) for the icon and flex-grow to take up space
              className="pl-10 flex-grow"
            />

            {/* 3. Stable Phone Icon Position (Absolute within Flex container) */}
            <Phone className="absolute left-3 h-4 w-4 text-gray-400" />
          </div>

          {/* 4. Minimum Length Validation Error */}
          {/* Check for length > 1 (meaning it contains more than just the default '+')
              AND length < 8 (meaning it has less than 7 digits after the '+') */}
          {formData.phone.length > 1 && formData.phone.length < 8 && (
            <p className="text-sm text-red-500 mt-1">
              Phone number must contain at least 7 digits after the plus sign.
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a strong password"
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

        {formData.password && (
          <PasswordStrengthIndicator
            password={formData.password}
            confirmPassword={formData.confirmPassword}
          />
        )}
      </div>

      {/* <Button
         onClick={() => { handleSubmit(); handleNext(); }}
        className="w-full"
        size="lg"
        disabled={!validateStep(1)}
      >
        Next: Verify Contact
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button> */}

      <Button
        onClick={handleSubmit}
        className="w-full flex justify-center items-center"
        size="lg"
        disabled={otpLoading} // disable while loading
      >
        {otpLoading ? (
          <>
            <LoadingSpinner className="mr-2 h-4 w-4" />
            Sending OTP...
          </>
        ) : (
          <>
            Next: Verify Contact
            <ArrowRight className="ml-2 h-4 w-4" />
          </>
        )}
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
        <Button onClick={handleNext} className="w-full" size="lg">
          Next: Personal Information
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="dateOfBirth">
            Date of Birth <span className="text-red-500">*</span>
          </Label>
          <div className="relative">
            <Input
              id="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
              className={`pl-10 ${!formData.dateOfBirth ? "border-red-300" : ""}`}
            />
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
          {!formData.dateOfBirth && (
            <p className="text-sm text-red-500 mt-1">Date of birth is required</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="gender">
            Gender <span className="text-red-500">*</span>
          </Label>
          <Select
            value={formData.gender}
            onValueChange={(value) => handleInputChange("gender", value)}
          >
            <SelectTrigger className={!formData.gender ? "border-red-300" : ""}>
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
          {!formData.gender && (
            <p className="text-sm text-red-500 mt-1">Gender is required</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">
            City <span className="text-red-500">*</span>
          </Label>
          <div className="relative">
            <Input
              id="city"
              type="text"
              placeholder="Enter your city"
              value={formData.city}
              onChange={(e) => handleInputChange("city", e.target.value)}
              className={`pl-10 ${!formData.city ? "border-red-300" : ""}`}
            />
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
          {!formData.city && (
            <p className="text-sm text-red-500 mt-1">City is required</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="state">
            State <span className="text-red-500">*</span>
          </Label>
          <Select
            value={formData.state}
            onValueChange={(value) => handleInputChange("state", value)}
          >
            <SelectTrigger className={!formData.state ? "border-red-300" : ""}>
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
          {!formData.state && (
            <p className="text-sm text-red-500 mt-1">State is required</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="profilePicture">Profile Picture (Optional)</Label>
        <div className="flex items-center space-x-3">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center border-2 border-dashed border-gray-300 overflow-hidden">
            {formData.profilePicture ? (
              <img
                src={formData.profilePicture}
                className="w-full h-full object-cover rounded-full"
                onError={(e) => {
                  console.warn("Broken preview ignored");
                }}
              />
            ) : (
              <Camera className="h-6 w-6 text-gray-400" />
            )}
          </div>

          <div className="flex-1">
            <Input
              id="profilePicture"
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="text-sm"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-medium text-sm">Optional Health Information</h4>

        <div className="space-y-2">
          <Label htmlFor="allergies">Known Allergies</Label>
          <Input
            id="allergies"
            type="text"
            placeholder="e.g., Penicillin, Peanuts"
            value={formData.allergies}
            onChange={(e) => handleInputChange("allergies", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="conditions">Medical Conditions</Label>
          <Input
            id="conditions"
            type="text"
            placeholder="e.g., Diabetes, Hypertension"
            value={formData.conditions}
            onChange={(e) => handleInputChange("conditions", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bloodGroup">
            Blood Group <span className="text-red-500">*</span>
          </Label>
          <Select
            value={formData.bloodGroup}
            onValueChange={(value) => handleInputChange("bloodGroup", value)}
          >
            <SelectTrigger className={!formData.bloodGroup ? "border-red-300" : ""}>
              <SelectValue placeholder="Select blood group" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="A+">A+</SelectItem>
              <SelectItem value="A-">A-</SelectItem>
              <SelectItem value="B+">B+</SelectItem>
              <SelectItem value="B-">B-</SelectItem>
              <SelectItem value="AB+">AB+</SelectItem>
              <SelectItem value="AB-">AB-</SelectItem>
              <SelectItem value="O+">O+</SelectItem>
              <SelectItem value="O-">O-</SelectItem>
            </SelectContent>
          </Select>
          {!formData.bloodGroup && (
            <p className="text-sm text-red-500 mt-1">Blood group is required</p>
          )}
        </div>
      </div>

      <Button
        onClick={handleNext}
        className="w-full"
        size="lg"
        disabled={!validateStep(3)}
      >
        Next: Consent & Preferences
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-start space-x-3">
          <Checkbox
            id="agreeTerms"
            checked={formData.agreeTerms}
            onCheckedChange={(checked) =>
              handleInputChange("agreeTerms", checked)
            }
          />
          <Label htmlFor="agreeTerms" className="text-sm leading-5">
            I agree to the{" "}
            <a
              href="#"
              className="text-primary hover:text-primary/80 underline"
            >
              Terms & Privacy Policy
            </a>
          </Label>
        </div>

        <div className="flex items-start space-x-3">
          <Checkbox
            id="agreeDataStorage"
            checked={formData.agreeDataStorage}
            onCheckedChange={(checked) =>
              handleInputChange("agreeDataStorage", checked)
            }
          />
          <Label htmlFor="agreeDataStorage" className="text-sm leading-5">
            I consent to secure storage of my medical data in accordance with
            Nigerian Data Protection Regulation (NDPR)
          </Label>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-medium">Preferences</h4>

        <div className="space-y-2">
          <Label htmlFor="preferredLanguage">Preferred Language</Label>
          <Select
            onValueChange={(value) =>
              handleInputChange("preferredLanguage", value)
            }
            defaultValue="English"
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="English">English</SelectItem>
              <SelectItem value="Hausa">Hausa</SelectItem>
              <SelectItem value="Yoruba">Yoruba</SelectItem>
              <SelectItem value="Igbo">Igbo</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Communication Preference</Label>
          <div className="grid grid-cols-1 gap-3">
            {[
              { value: "sms", label: "SMS" },
              { value: "email", label: "Email" },
              { value: "both", label: "Both SMS and Email" },
            ].map((option) => (
              <div key={option.value} className="flex items-center space-x-3">
                <Checkbox
                  id={option.value}
                  checked={formData.communicationPreference === option.value}
                  onCheckedChange={(checked) =>
                    checked &&
                    handleInputChange("communicationPreference", option.value)
                  }
                />
                <Label htmlFor={option.value} className="text-sm">
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
          {error}
        </div>
      )}
      <Button
        onClick={handleNext}
        className="w-full"
        size="lg"
        disabled={!validateStep(4)}
      >
        Next: Consent & Preferences
        <ArrowRight className="ml-2 h-4 w-4" />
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
          Welcome, {formData.firstName || ""}!
        </h3>
        <p className="text-muted-foreground">
          Your patient account has been created successfully.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <Button
          onClick={handleCompleteSignup}
          className="w-full flex justify-center items-center"
          size="lg"
          disabled={!validateStep(4) || isLoading} // disable while loading or invalid
        >
          {isLoading ? (
            <>
              <LoadingSpinner className="mr-2 h-4 w-4" />
              Completing Signup...
            </>
          ) : (
            <>
              Complete Signup
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return "Account Setup";
      case 2:
        return "Verify Contact";
      case 3:
        return "Personal Information";
      case 4:
        return "Consent & Preferences";
      case 5:
        return "Welcome!";
      default:
        return "Patient Signup";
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
              <Heart className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary">
                Patient Portal
              </span>
            </div>
            <CardTitle className="text-2xl font-bold">
              {getStepTitle()}
            </CardTitle>

            {/* Progress indicator */}
            {currentStep <= 5 && (
              <div className="flex items-center justify-center space-x-2 mt-4">
                {[1, 2, 3, 4, 5].map((step) => (
                  <div
                    key={step}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= currentStep
                        ? "bg-primary text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {step}
                  </div>
                ))}
              </div>
            )}
          </CardHeader>

          <CardContent className="pt-0">
            {currentStep > 1 && currentStep <= 5 && (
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

            {currentStep === 1 && (
              <div className="mt-6 text-center">
                <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
                  <Shield className="h-3 w-3" />
                  <span>
                    Your health data is protected by Nigerian Data Protection
                    Regulation (NDPR)
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
