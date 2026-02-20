import React, { useState } from "react";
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
import { Textarea } from "../../ui/textarea";
import { VardMDLogo } from "../../VardMDLogo";
import { PasswordStrengthIndicator } from "../PasswordStrengthIndicator";
import { OTPVerification } from "../OTPVerification";
import { MFAVerification } from "../MFAVerification";
import { LoadingSpinner } from "../../LoadingSpinner";
import { useAuth } from "../AuthProvider";
import { toast } from "react-toastify";
import { apiRequest } from "../../../lib/api/client";
import {
  createProviderAvailability,
  AvailabilitySlot,
} from "../../../lib/api/provider-availability";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  MapPin,
  Camera,
  Stethoscope,
  FileText,
  Upload,
  CheckCircle,
  Calendar,
} from "lucide-react";

interface ProviderSignupFlowProps {
  onBack: () => void;
  onSuccess?: () => void;
}

type ProviderType =
  | "doctor"
  | "nurse"
  | "pharmacist"
  | "massage-acupuncture"
  | "caregiver"
  | "";

interface FormData {
  // Step 1: Account Setup
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;

  // Step 2: Verification
  isVerified: boolean;

  // Step 3: Professional Information
  providerType: ProviderType;
  specialty: string;
  licenseNumber: string;
  yearsOfExperience: string;
  pharmacyAffiliation: string;
  certification: string;
  areaOfExpertise: string;
  careType: string;
  trainingCertification: string;
  city: string;
  state: string;
  country: string;
  profilePicture?: File;
  licenseDocument?: File;

  // Step 4: Compliance & Consent
  confirmCredentials: boolean;
  agreeTerms: boolean;
  agreeBackgroundCheck: boolean;
}

export function ProviderSignupFlow({
  onBack,
  onSuccess,
}: ProviderSignupFlowProps) {
  const {
    signUp,
    isLoading: authLoading,
    error,
    requiresMFA,
    mfaUser,
    verifyMFA,
    clearMFA,
    checkAuthStatus,
  } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAvailabilitySubmitting, setIsAvailabilitySubmitting] =
    useState(false);
  const [slots, setSlots] = useState([
    { weekday: 1, startTime: "", endTime: "" }, // Monday default
  ]);

  const [availabilitySlots, setAvailabilitySlots] = useState<
    AvailabilitySlot[]
  >([
    {
      status: "ON",
      tz: "Africa/Lagos",
      weekday: 1,
      startTime: "09:00",
      endTime: "12:00",
      effectiveFrom: new Date().toISOString(),
    },
    {
      status: "OFF",
      tz: "Africa/Lagos",
      weekday: 3,
      startTime: "14:00",
      endTime: "18:00",
    },
  ]);

   const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    isVerified: false,
    providerType: "",
    specialty: "",
    licenseNumber: "",
    yearsOfExperience: "",
    pharmacyAffiliation: "",
    certification: "",
    areaOfExpertise: "",
    careType: "",
    trainingCertification: "",
    city: "",
    state: "",
    country: "Nigeria",
    profilePicture: undefined,   // ✅ IMPORTANT
    licenseDocument: undefined,  // ✅ IMPORTANT
    confirmCredentials: false,
    agreeTerms: false,
    agreeBackgroundCheck: false,
  });

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const renderStep5Availability = () => {
    const updateSlot = (index: number, changes: Partial<AvailabilitySlot>) => {
      setAvailabilitySlots((prev) =>
        prev.map((s, i) => (i === index ? { ...s, ...changes } : s))
      );
    };

    const addSlot = () => {
      setAvailabilitySlots((prev) => [
        ...prev,
        {
          status: "ON",
          tz: "Africa/Lagos",
          weekday: 1,
          startTime: "09:00",
          endTime: "12:00",
          effectiveFrom: new Date().toISOString(),
        },
      ]);
    };

    const removeSlot = (index: number) => {
      setAvailabilitySlots((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSubmitAvailability = async () => {
      try {
        setIsAvailabilitySubmitting(true);

        // Do not send providerId - backend will resolve or create careProvider for auth user
        const payload = { slots: availabilitySlots };

        console.log("🗓️ Creating provider availability with:", payload);
        const res = await createProviderAvailability(payload);
        console.log("✅ Availability created:", res);
        toast.success("Availability saved successfully!");

        // Ensure auth status is up-to-date, then go to welcome or dashboard
        await checkAuthStatus();
        setCurrentStep(6);

        // Optionally auto-navigate to Provider Dashboard
        // If onSuccess is provided, use it; else rely on App to route after auth state set
        if (onSuccess) {
          onSuccess();
        }
      } catch (error: any) {
        console.error("❌ Failed to save availability:", error);
        toast.error(error?.message || "Failed to save availability");
      } finally {
        setIsAvailabilitySubmitting(false);
      }
    };

    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Set Your Availability</h3>
          <p className="text-sm text-muted-foreground">
            Define when you’re available to see patients. You can change this
            later in Settings.
          </p>
        </div>

        <div className="space-y-4">
          {availabilitySlots.map((slot, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-7 gap-3 p-3 border rounded-md"
            >
              <Select
                value={slot.status}
                onValueChange={(v) => updateSlot(idx, { status: v as any })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ON">ON</SelectItem>
                  <SelectItem value="OFF">OFF</SelectItem>
                </SelectContent>
              </Select>
              <Input
                placeholder="Timezone"
                value={slot.tz}
                onChange={(e) => updateSlot(idx, { tz: e.target.value })}
              />
              <Select
                value={String(slot.weekday)} // convert number → string
                onValueChange={(value) =>
                  updateSlot(idx, { weekday: Number(value) })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Weekday" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="0">Sunday</SelectItem>
                  <SelectItem value="1">Monday</SelectItem>
                  <SelectItem value="2">Tuesday</SelectItem>
                  <SelectItem value="3">Wednesday</SelectItem>
                  <SelectItem value="4">Thursday</SelectItem>
                  <SelectItem value="5">Friday</SelectItem>
                  <SelectItem value="6">Saturday</SelectItem>
                </SelectContent>
              </Select>

              <Input
                type="time"
                value={slot.startTime ?? ""}
                onChange={(e) => updateSlot(idx, { startTime: e.target.value })}
              />
              <Input
                type="time"
                value={slot.endTime ?? ""}
                onChange={(e) => updateSlot(idx, { endTime: e.target.value })}
              />
              <Input
                type="datetime-local"
                value={
                  slot.effectiveFrom ? slot.effectiveFrom.slice(0, 16) : ""
                }
                onChange={(e) =>
                  updateSlot(idx, {
                    effectiveFrom: new Date(e.target.value).toISOString(),
                  })
                }
              />
              <Button variant="outline" onClick={() => removeSlot(idx)}>
                Remove
              </Button>
            </div>
          ))}

          <div className="flex gap-3">
            <Button variant="secondary" onClick={addSlot}>
              Add Slot
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                setAvailabilitySlots([
                  {
                    status: "ON",
                    tz: "Africa/Lagos",
                    weekday: 1,
                    startTime: "09:00",
                    endTime: "12:00",
                    effectiveFrom: new Date().toISOString(),
                  },
                  {
                    status: "OFF",
                    tz: "Africa/Lagos",
                    weekday: 3,
                    startTime: "14:00",
                    endTime: "18:00",
                  },
                ])
              }
            >
              Use Example Availability
            </Button>
            <Button
              onClick={handleSubmitAvailability}
              disabled={isAvailabilitySubmitting}
            >
              {isAvailabilitySubmitting ? (
                <>
                  <LoadingSpinner size="sm" className="mr-2" />
                  Saving...
                </>
              ) : (
                "Save Availability"
              )}
            </Button>
          </div>
        </div>
      </div>
    );
  };

const handleFileUpload = async (
  field: "profilePicture" | "licenseDocument",
  event: React.ChangeEvent<HTMLInputElement>
) => {
  const file = event.target.files?.[0];
  if (!file) return;

  // ---------- 1) PREVIEW ONLY FOR PROFILE PICTURE ----------
  if (field === "profilePicture") {
    const preview = URL.createObjectURL(file);
    handleInputChange(field, preview); // show preview immediately
  }

  try {
    // ---------- 2) UPLOAD TO CLOUDINARY ----------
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

    // ---------- 3) WHEN UPLOAD SUCCESS ----------
    if (result.secure_url) {
      // Save URL in formData
      handleInputChange(field, result.secure_url);

      // ---------- 4) UPDATE AUTH USER IN LOCAL STORAGE ----------
      const storedUser = localStorage.getItem("auth-user");
      if (storedUser) {
        const user = JSON.parse(storedUser);

        const updatedUser = {
          ...user,
          [field]: result.secure_url, // add profilePicture or licenseDocument
        };

        localStorage.setItem("auth-user", JSON.stringify(updatedUser));
      }

      // ---------- 5) OPTIONAL: save separate storage for profile preview ----------
      if (field === "profilePicture") {
        localStorage.setItem("uploadedProfilePicture", result.secure_url);
      }

      if (field === "licenseDocument") {
        localStorage.setItem("uploadedLicenseDocument", result.secure_url);
      }
    }
  } catch (err) {
    console.error("Upload Error:", err);
  }
};


  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(
          formData.fullName &&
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
          formData.providerType &&
          formData.city &&
          formData.state &&
          formData.licenseDocument
        );
      case 4:
        return (
          formData.confirmCredentials &&
          formData.agreeTerms &&
          formData.agreeBackgroundCheck
        );
      default:
        return false;
    }
  };

  // Send initial OTP when moving from step 1 to step 2
  const handleSendInitialOTP = async () => {
    try {
      setIsLoading(true);
      console.log(
        "📤 Sending initial signup request to create user and send OTP..."
      );

      // Split fullName into firstName and lastName
      const nameParts = formData.fullName.trim().split(/\s+/);
      const firstName = nameParts[0] || formData.fullName;
      const lastName = nameParts.slice(1).join(" ") || nameParts[0];

      const payload = {
        firstName,
        lastName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        role: "PROVIDER", // Backend expects uppercase
      };

      console.log("📦 Signup payload:", payload);

      const data = await apiRequest<any>("/auth/signup", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      console.log("✅ Signup response:", data);
      console.log("🔍 Has user?", !!data.user);
      console.log("🔍 Has data.user?", !!(data.data && data.data.user));

      // apiRequest unwraps the response, so we get either:
      // 1. { user: {...}, message: "..." } (unwrapped from { success: true, data: { user, message } })
      // 2. { success: true, data: { user } } (if unwrapping didn't happen)
      const isSuccess =
        data.user || (data.data && data.data.user) || data.success === true;

      if (isSuccess) {
        console.log("✅ Success! Moving to step 2");
        toast.success("OTP sent Successfully!");
        setCurrentStep(2); // Move to OTP verification step
      } else {
        console.log("❌ No user found in response");
        toast.error(data.message || "Signup failed. Please try again.");
      }
    } catch (error: any) {
  console.error("Error during OTP sending:", error);

  // Try multiple possible locations for the backend response
  const res =
    error?.response?.data ||   // Axios usually puts it here
    error?.response ||        // fallback
    error;                    // last fallback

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
}
 finally {
      setIsLoading(false);
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1);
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
      console.log("🔐 Verifying OTP:", otp);

      const verifyData = await apiRequest<any>("/auth/verify-email", {
        method: "POST",
        body: JSON.stringify({ otp, email: formData.email }),
      });

      console.log("✅ OTP Verification Response:", verifyData);

      // apiRequest unwraps the response - check for accessToken and user
      if (verifyData.accessToken && verifyData.user) {
        handleInputChange("isVerified", true);

        // Store tokens in localStorage
        localStorage.setItem("accessToken", verifyData.accessToken);
        if (verifyData.refreshToken) {
          localStorage.setItem("refreshToken", verifyData.refreshToken);
        }

        // Store user data in localStorage (IMPORTANT for handleCompleteSignup)
        const userData = {
          id: verifyData.user.id,
          email: verifyData.user.email,
          role: (verifyData.user.role || "provider").toString().toLowerCase(),
          fullName:
            verifyData.user.fullName ||
            `${verifyData.user.firstName || ""} ${
              verifyData.user.lastName || ""
            }`.trim(),
          ...verifyData.user,
        };
        localStorage.setItem("auth-user", JSON.stringify(userData));

        console.log("✅ Stored user data:", userData);

        // Do NOT sync auth context yet; stay in signup until availability saved

        // Create a lightweight auth-session for refresh flows
        const session = {
          accessToken: verifyData.accessToken,
          refreshToken: verifyData.refreshToken ?? null,
          userId: userData.id,
          tenantId: userData.tenantId ?? "default-tenant",
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        };
        localStorage.setItem("auth-session", JSON.stringify(session));

        toast.success("Email verified successfully!");
        setCurrentStep(3); // Move to next step (Professional Info)
        return true;
      } else {
        toast.error(verifyData.message || "Invalid OTP");
        return false;
      }
    } catch (error: any) {
      console.error("❌ OTP verification error:", error);
      toast.error(error?.message || "Verification failed");
      return false;
    }
  };

  const handleResendOTP = async (): Promise<void> => {
    try {
      console.log("📩 Resending OTP...");

      const data = await apiRequest<any>("/auth/resend-email", {
        method: "POST",
        body: JSON.stringify({ email: formData.email }),
      });

      console.log("✅ Resend OTP Response:", data);

      // apiRequest unwraps the response - check for message or success
      if (data.message || data.success !== false) {
        toast.success(
          data.message || "OTP sent successfully! Check your email."
        );
        console.log("📧 Check backend console for OTP code");
      } else {
        toast.error(data.message || "Failed to resend OTP");
      }
    } catch (error: any) {
      console.error("❌ Error resending OTP:", error);
      toast.error(error?.message || "Failed to resend OTP");
    }
  };

  const handleCompleteSignup = async () => {
    console.log("🎯 handleCompleteSignup called");
    console.log("📋 Form data:", formData);

    try {
      setIsLoading(true);

      // Split fullName into firstName and lastName
      const nameParts = formData.fullName.trim().split(/\s+/);
      const firstName = nameParts[0] || formData.fullName;
      const lastName = nameParts.slice(1).join(" ") || nameParts[0];

      // 🧩 Prepare profile update data
      // Handle yearsOfExperience: only include if it's a valid number (including 0)
      const yearsExpValue = formData.yearsOfExperience?.trim();
      const yearsOfExperience =
        yearsExpValue &&
        !isNaN(Number(yearsExpValue)) &&
        Number(yearsExpValue) >= 0
          ? Number(yearsExpValue)
          : null;

       const profileData = {
      firstName,
      lastName,
      providerType: formData.providerType,
      specialty: formData.specialty,
      licenseNumber: formData.licenseNumber,
      yearsOfExperience,
      city: formData.city,
      state: formData.state,
      country: formData.country,
      bio: formData.bio || "",
      qualifications: formData.qualifications || "",

      // 🔥 STORE FROM LOCALSTORAGE (NEVER lose them)
      profilePicture: localStorage.getItem("uploadedProfilePicture") || null,
      licenseDocument: localStorage.getItem("uploadedLicenseDocument") || null,
    };

      console.log("📦 Sending profile update with:", profileData);

      // 🧠 Get token from localStorage
      const token = localStorage.getItem("accessToken");
      if (!token) {
        toast.error("No access token found. Please log in again.");
        setIsLoading(false);
        return;
      }

      // 🧠 Get userId from localStorage
      const storedUser = localStorage.getItem("auth-user");
      let userId = null;

      if (storedUser) {
        try {
          const user = JSON.parse(storedUser);
          userId = user?.id;
        } catch (e) {
          console.error("Failed to parse stored user:", e);
        }
      }

      if (!userId) {
        toast.error("User ID not found. Please log in again.");
        setIsLoading(false);
        return;
      }

      console.log("🆔 Updating profile for user:", userId);

      // 🟢 Send PATCH request to update profile
      const data = await apiRequest<any>(`/auth/update/me/${userId}`, {
        method: "PATCH",
        body: JSON.stringify(profileData),
      });

      console.log("✅ Profile update response:", data);

      // ✅ Handle success
      if (data.user || data.success !== false) {
        toast.success("Profile completed successfully!");

        // Update stored user data
        if (data.user) {
          // Ensure role is normalized to 'provider'
          const updatedUser = {
            ...data.user,
            role: (data.user.role || "provider").toString().toLowerCase(),
          };
          localStorage.setItem("auth-user", JSON.stringify(updatedUser));
        }

        // Move to availability setup step (do not refresh auth yet to avoid redirect)
        setCurrentStep(5);
      } else {
        toast.error(data.message || "Failed to update profile");
      }
    } catch (error: any) {
      console.error("❌ Profile update failed:", error);
      toast.error(
        error?.message || "Failed to complete signup. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <div className="relative">
            <Input
              id="fullName"
              type="text"
              placeholder="Dr. Adebayo Ogundimu"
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
              placeholder="dr.ogundimu@example.com"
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

      <Button
        onClick={handleSendInitialOTP}
        className="w-full"
        size="lg"
        disabled={!validateStep(1) || isLoading}
      >
        {isLoading ? (
          <>
            <LoadingSpinner size="sm" className="mr-2" />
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
          Next: Professional Information
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="providerType">Provider Type</Label>
        <Select
          onValueChange={(value) => handleInputChange("providerType", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select provider type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="doctor">Doctor</SelectItem>
            <SelectItem value="nurse">Nurse</SelectItem>
            <SelectItem value="pharmacist">Pharmacist</SelectItem>
            <SelectItem value="massage-acupuncture">
              Medical Massage / Acupuncture
            </SelectItem>
            <SelectItem value="caregiver">Caregiver</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Dynamic Fields based on Provider Type */}
      {(formData.providerType === "doctor" ||
        formData.providerType === "nurse") && (
        <>
          <div className="space-y-2">
            <Label htmlFor="specialty">Specialty</Label>
            <Input
              id="specialty"
              type="text"
              placeholder="e.g., Cardiology, Pediatrics"
              value={formData.specialty}
              onChange={(e) => handleInputChange("specialty", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="licenseNumber">License Number</Label>
            <Input
              id="licenseNumber"
              type="text"
              placeholder="Medical license number"
              value={formData.licenseNumber}
              onChange={(e) =>
                handleInputChange("licenseNumber", e.target.value)
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="yearsOfExperience">Years of Experience</Label>
            <Input
              id="yearsOfExperience"
              type="number"
              placeholder="5"
              value={formData.yearsOfExperience}
              onChange={(e) =>
                handleInputChange("yearsOfExperience", e.target.value)
              }
            />
          </div>
        </>
      )}

      {formData.providerType === "pharmacist" && (
        <>
          <div className="space-y-2">
            <Label htmlFor="licenseNumber">License Number</Label>
            <Input
              id="licenseNumber"
              type="text"
              placeholder="Pharmacy license number"
              value={formData.licenseNumber}
              onChange={(e) =>
                handleInputChange("licenseNumber", e.target.value)
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="pharmacyAffiliation">Pharmacy Affiliation</Label>
            <Input
              id="pharmacyAffiliation"
              type="text"
              placeholder="Current pharmacy or hospital"
              value={formData.pharmacyAffiliation}
              onChange={(e) =>
                handleInputChange("pharmacyAffiliation", e.target.value)
              }
            />
          </div>
        </>
      )}

      {formData.providerType === "massage-acupuncture" && (
        <>
          <div className="space-y-2">
            <Label htmlFor="certification">Certification</Label>
            <Input
              id="certification"
              type="text"
              placeholder="Certification body and number"
              value={formData.certification}
              onChange={(e) =>
                handleInputChange("certification", e.target.value)
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="areaOfExpertise">Area of Expertise</Label>
            <Input
              id="areaOfExpertise"
              type="text"
              placeholder="e.g., Deep tissue massage, Acupuncture"
              value={formData.areaOfExpertise}
              onChange={(e) =>
                handleInputChange("areaOfExpertise", e.target.value)
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="yearsOfPractice">Years of Practice</Label>
            <Input
              id="yearsOfPractice"
              type="number"
              placeholder="3"
              value={formData.yearsOfExperience}
              onChange={(e) =>
                handleInputChange("yearsOfExperience", e.target.value)
              }
            />
          </div>
        </>
      )}

      {formData.providerType === "caregiver" && (
        <>
          <div className="space-y-2">
            <Label htmlFor="careType">Care Type</Label>
            <Select
              onValueChange={(value) => handleInputChange("careType", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select care type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="elderly">Elderly Care</SelectItem>
                <SelectItem value="pediatric">Pediatric Care</SelectItem>
                <SelectItem value="special-needs">
                  Special Needs Care
                </SelectItem>
                <SelectItem value="general">General Caregiving</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="trainingCertification">
              Training/Certification (Optional)
            </Label>
            <Input
              id="trainingCertification"
              type="text"
              placeholder="Relevant certifications or training"
              value={formData.trainingCertification}
              onChange={(e) =>
                handleInputChange("trainingCertification", e.target.value)
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="experienceYears">Experience Years</Label>
            <Input
              id="experienceYears"
              type="number"
              placeholder="2"
              value={formData.yearsOfExperience}
              onChange={(e) =>
                handleInputChange("yearsOfExperience", e.target.value)
              }
            />
          </div>
        </>
      )}

      {/* Common Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <div className="relative">
            <Input
              id="city"
              type="text"
              placeholder="Enter your city"
              value={formData.city}
              onChange={(e) => handleInputChange("city", e.target.value)}
              className="pl-10"
            />
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="state">State</Label>
          <Select onValueChange={(value) => handleInputChange("state", value)}>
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

      <div className="space-y-2">
            <Label htmlFor="profilePicture">Profile Picture (Optional)</Label>

        <div className="flex items-center space-x-3">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center border-2 border-dashed border-gray-300 overflow-hidden">
            {formData.profilePicture ? (
              <img
                src={formData.profilePicture}
                alt="Profile"
                className="w-full h-full object-cover rounded-full"
                onError={(e) => console.warn("Preview failed")}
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
              onChange={(e) => handleFileUpload("profilePicture", e)}
              className="text-sm"
            />
          </div>
        </div>
      </div>

      {/* LICENSE DOCUMENT */}
      {formData.providerType !== "caregiver" && (
        <div className="space-y-2">
          <Label htmlFor="licenseDocument">Upload License Document</Label>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
            <div className="text-center">
              <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />

              <Input
                id="licenseDocument"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => handleFileUpload("licenseDocument", e)}
                className="text-sm"
                required
              />

              <p className="text-xs text-gray-500 mt-1">
                PDF, JPG, or PNG (Max 5MB)
              </p>
            </div>
          </div>
        </div>
      )}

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
            id="confirmCredentials"
            checked={formData.confirmCredentials}
            onCheckedChange={(checked) =>
              handleInputChange("confirmCredentials", checked)
            }
          />
          <Label htmlFor="confirmCredentials" className="text-sm leading-5">
            I confirm all submitted credentials are valid and up-to-date
          </Label>
        </div>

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
              Terms of Service & Privacy Policy
            </a>
          </Label>
        </div>

        <div className="flex items-start space-x-3">
          <Checkbox
            id="agreeBackgroundCheck"
            checked={formData.agreeBackgroundCheck}
            onCheckedChange={(checked) =>
              handleInputChange("agreeBackgroundCheck", checked)
            }
          />
          <Label htmlFor="agreeBackgroundCheck" className="text-sm leading-5">
            I consent to background verification if required
          </Label>
        </div>
      </div>

      {error && (
        <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
          {error}
        </div>
      )}

      <Button
        onClick={() => {
          console.log("🔘 Complete Signup button clicked");
          console.log("✅ Checkboxes state:", {
            confirmCredentials: formData.confirmCredentials,
            agreeTerms: formData.agreeTerms,
            agreeBackgroundCheck: formData.agreeBackgroundCheck,
          });
          handleCompleteSignup();
        }}
        className="w-full"
        size="lg"
        disabled={!validateStep(4) || isLoading}
      >
        {isLoading ? <LoadingSpinner size="sm" /> : "Complete Signup"}
      </Button>
    </div>
  );

  const renderStep5 = () => {
    const getWelcomeMessage = () => {
      switch (formData.providerType) {
        case "doctor":
          return `Welcome, Dr. ${formData.fullName.split(" ").slice(-1)[0]}!`;
        case "nurse":
          return `Welcome, Nurse ${formData.fullName.split(" ")[0]}!`;
        case "caregiver":
          return `Welcome, Caregiver ${formData.fullName.split(" ")[0]}!`;
        default:
          return `Welcome, ${formData.fullName.split(" ")[0]}!`;
      }
    };

    return (
      <div className="text-center space-y-6">
        <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-green-600">
            {getWelcomeMessage()}
          </h3>
          <p className="text-muted-foreground">
            Your provider account has been created successfully.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <Button onClick={onSuccess} className="w-full">
            Upload Additional Documents
          </Button>
          <Button variant="outline" onClick={onSuccess} className="w-full">
            Set Availability
          </Button>
          <Button variant="ghost" onClick={onSuccess} className="w-full">
            Start Managing Patients
          </Button>
        </div>
      </div>
    );
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return "Account Setup";
      case 2:
        return "Verify Contact";
      case 3:
        return "Professional Information";
      case 4:
        return "Compliance & Consent";
      case 5:
        return "Set Availability";
      case 6:
        return "Welcome!";
      default:
        return "Provider Signup";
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
              <Stethoscope className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary">
                Provider Portal
              </span>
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

            {/* Show MFA Verification if required */}
            {requiresMFA && mfaUser ? (
              <MFAVerification
                mode="signup"
                userEmail={mfaUser.email || ""}
                userPhone={mfaUser.phone?.number}
                userName={mfaUser.fullName || ""}
                onVerificationComplete={(verified) => {
                  if (verified) {
                    setCurrentStep(5);
                  }
                }}
                onCancel={() => {
                  clearMFA();
                  setCurrentStep(1);
                }}
              />
            ) : (
              <>
                {currentStep === 1 && renderStep1()}
                {currentStep === 2 && renderStep2()}
                {currentStep === 3 && renderStep3()}
                {currentStep === 4 && renderStep4()}
                {currentStep === 5 && renderStep5Availability()}
                {currentStep === 6 && renderStep5()}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
