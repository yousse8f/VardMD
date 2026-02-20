import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { apiRequest } from "../../../lib/api/client";
import { Checkbox } from "../../ui/checkbox";
import { Separator } from "../../ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { LoadingSpinner } from "../../LoadingSpinner";
import { BookingData } from "../BookingFlow";
import { toast } from "react-toastify";
import {
  Calendar,
  Clock,
  Video,
  Phone,
  MapPin,
  CreditCard,
  Shield,
  CheckCircle,
} from "lucide-react";

interface ConfirmationStepProps {
  bookingData: BookingData;
  onNext: () => void;
}

export function ConfirmationStep({
  bookingData,
  onNext,
}: ConfirmationStepProps) {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [consentGiven, setConsentGiven] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const getModeIcon = () => {
    switch (bookingData.consultationMode) {
      case "video":
        return <Video className="h-4 w-4" />;
      case "audio":
        return <Phone className="h-4 w-4" />;
      case "inperson":
        return <MapPin className="h-4 w-4" />;
      default:
        return <Video className="h-4 w-4" />;
    }
  };

  const getModeText = () => {
    switch (bookingData.consultationMode) {
      case "video":
        return "Video Call";
      case "audio":
        return "Audio Call";
      case "inperson":
        return "In-Person Visit";
      default:
        return "Video Call";
    }
  };

  const getConsultationTypeText = () => {
    switch (bookingData.consultationType) {
      case "general":
        return "General Consultation";
      case "specialist":
        return "Specialist Consultation";
      case "followup":
        return "Follow-up Visit";
      case "emergency":
        return "Emergency/Urgent Care";
      default:
        return "Consultation";
    }
  };

  const submitConsultation = async () => {
    // 1️⃣ Ensure a provider has been selected
    if (!bookingData.selectedProvider?.id) {
      toast.error(
        "Please select a provider before confirming your consultation.",
        {
          position: "top-right",
          autoClose: 5000,
        }
      );
      return;
    }

    // 2️⃣ Get token from localStorage or auth-session (for a nicer error if not logged in)
    // Check localStorage first, then sessionStorage
let token =
  localStorage.getItem("accessToken") ||
  sessionStorage.getItem("accessToken");

// Optional: also check auth-session in localStorage or sessionStorage
if (!token) {
  const authSession =
    localStorage.getItem("auth-session") ||
    sessionStorage.getItem("auth-session");

  if (authSession) {
    const sessionObj = JSON.parse(authSession);
    token = sessionObj.accessToken;
  }
}

// If still no token, show login error
if (!token) {
  toast.error("Please log in again to complete your booking.", {
    position: "top-right",
    autoClose: 5000,
  });
  console.error("No token found!");
  return;
}


    // 3️⃣ Build scheduled time from selected date & time (optional)
    let scheduledAt: string | undefined;
    if (bookingData.selectedDate && bookingData.selectedTime) {
      try {
        setIsLoading(true);
        
        // Parse the ISO date string to get a Date object
        const dateObj = new Date(bookingData.selectedDate);
        
        // Parse the time string (e.g., "03:26 PM") to extract hours and minutes
        const timeMatch = bookingData.selectedTime.match(/(\d+):(\d+)\s*(AM|PM)/i);
        if (timeMatch) {
          let hours = parseInt(timeMatch[1], 10);
          const minutes = parseInt(timeMatch[2], 10);
          const ampm = timeMatch[3].toUpperCase();
          
          // Convert to 24-hour format
          if (ampm === 'PM' && hours !== 12) {
            hours += 12;
          } else if (ampm === 'AM' && hours === 12) {
            hours = 0;
          }
          
          // Set the hours and minutes on the date object
          dateObj.setHours(hours, minutes, 0, 0);
          
          // Convert to ISO string for the API
          scheduledAt = dateObj.toISOString();
        } else {
          // Fallback: try to parse as HH:mm format if AM/PM format doesn't match
          const timeParts = bookingData.selectedTime.split(':');
          if (timeParts.length === 2) {
            const hours = parseInt(timeParts[0], 10);
            const minutes = parseInt(timeParts[1], 10);
            dateObj.setHours(hours, minutes, 0, 0);
            scheduledAt = dateObj.toISOString();
          }
        }
      } catch (error) {
        console.error('Error parsing date/time:', error);
        // Fallback: leave scheduledAt undefined if parsing fails
      }
    }

    // 4️⃣ Prepare payload for backend
    const payload: any = {
      providerId: bookingData.selectedProvider.id,
      reason: getConsultationTypeText(),
      status: "PENDING",
      providerType: bookingData.providerType || "doctors",
      consultationType: bookingData.doctorNurseConsultationType || "general",
      amount: totalFee, // Include total fee
      currency: "NGN",
    };

    // Only send startedAt if we successfully built a schedule time
    if (scheduledAt) {
      payload.startedAt = scheduledAt;
    }

    // Include consultation mode if selected
    if (bookingData.consultationMode) {
      payload.consultationMode = bookingData.consultationMode;
    }

    try {
      // 5️⃣ Call API - backend will derive member from the authenticated user
      const consultationResponse = await apiRequest<any>("/consultation", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      console.log("Consultation created - full response:", consultationResponse);

      // Extract consultation ID - apiRequest extracts 'data' from ApiResponse
      // So response structure is: { consultation: {...}, chatThread: {...} }
      const consultationId = 
        consultationResponse?.consultation?.id ||
        (consultationResponse?.data && consultationResponse.data?.consultation?.id) ||
        consultationResponse?.id;

      console.log("Extracted consultation ID:", consultationId);

      // 6️⃣ Initialize Paystack payment if payment method is card
      if (paymentMethod === "card" && totalFee > 0) {
        try {
          if (!consultationId) {
            console.error("Consultation ID not found. Response structure:", JSON.stringify(consultationResponse, null, 2));
            throw new Error("Consultation ID not found in response. Please check the console for details.");
          }

          const paymentResponse = await apiRequest<any>(
            `/consultation/${consultationId}/payment/initialize`,
            {
              method: "POST",
              body: JSON.stringify({
                consultationId: consultationId,
              }),
            }
          );

          console.log("Payment initialization response:", paymentResponse);

          // apiRequest extracts 'data' from ApiResponse
          const authorizationUrl = 
            paymentResponse?.authorization_url ||
            paymentResponse?.data?.authorization_url;

          // Check if payment is already completed (Paystack disabled)
          const paymentCompleted = 
            paymentResponse?.payment_completed ||
            paymentResponse?.data?.payment_completed;

          if (paymentCompleted) {
            // Payment already completed (Paystack disabled), proceed to next step
            toast.success("Payment completed successfully!", {
              position: "top-right",
              autoClose: 3000,
            });
            onNext();
          } else if (authorizationUrl) {
            // Redirect to Paystack payment page
            window.location.href = authorizationUrl;
          } else {
            console.error("Payment response structure:", JSON.stringify(paymentResponse, null, 2));
            throw new Error("Payment initialization failed - authorization URL not found");
          }
        } catch (paymentError: any) {
          console.error("Payment initialization error:", paymentError);
          toast.error(
            paymentError.message || "Failed to initialize payment. Please try again.",
            {
              position: "top-right",
              autoClose: 5000,
            }
          );
        }
      } else {
        // For insurance or if no payment needed, proceed normally
        toast.success("Consultation created successfully!", {
          position: "top-right",
          autoClose: 3000,
        });
        onNext();
      }
    } catch (error: any) {
      console.error("Error submitting consultation:", error);
      toast.error(
        error.message || "❌ Something went wrong. Please try again.",
        {
          position: "top-right",
          autoClose: 5000,
        }
      );
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Calculate fees
  const consultationFee = bookingData.selectedProvider?.fee || 0;
  const platformFee = 500; // Fixed platform fee in Naira
  const totalFee = consultationFee + platformFee;

  const canProceed = consentGiven && paymentMethod;

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold mb-2">
          Confirm Your Consultation
        </h2>
        <p className="text-gray-600">
          Review your booking details and complete payment
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Booking Summary */}
        <div className="lg:col-span-2 space-y-6">
          {/* Provider Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Provider Details</CardTitle>
            </CardHeader>
            <CardContent>
              {bookingData.selectedProvider && (
                <div className="flex items-start space-x-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={bookingData.selectedProvider.image} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {bookingData.selectedProvider.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-lg">
                      {bookingData.selectedProvider.name}
                    </h3>
                    <p className="text-primary font-medium">
                      {bookingData.selectedProvider.specialty}
                    </p>
                    <p className="text-sm text-gray-600">
                      {bookingData.selectedProvider.experience} years experience
                    </p>
                    <div className="flex items-center space-x-1 mt-2">
                      <span className="text-yellow-500">⭐</span>
                      <span className="font-medium">
                        {bookingData.selectedProvider.rating}
                      </span>
                      <span className="text-sm text-gray-600">
                        (247 reviews)
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Appointment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Appointment Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-50 rounded-full p-2">
                    <Calendar className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Date</p>
                    <p className="font-medium">
                      {bookingData.selectedDate &&
                        formatDate(bookingData.selectedDate)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="bg-green-50 rounded-full p-2">
                    <Clock className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Time</p>
                    <p className="font-medium">{bookingData.selectedTime}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="bg-purple-50 rounded-full p-2">
                    {getModeIcon()}
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Mode</p>
                    <p className="font-medium">{getModeText()}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="bg-orange-50 rounded-full p-2">
                    <Shield className="h-4 w-4 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Type</p>
                    <p className="font-medium">{getConsultationTypeText()}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Method */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Payment Method</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div
                  className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                    paymentMethod === "card"
                      ? "border-primary bg-primary/5"
                      : "border-gray-200"
                  }`}
                  onClick={() => setPaymentMethod("card")}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${
                        paymentMethod === "card"
                          ? "border-primary bg-primary"
                          : "border-gray-300"
                      }`}
                    >
                      {paymentMethod === "card" && (
                        <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                      )}
                    </div>
                    <CreditCard className="h-5 w-5 text-gray-600" />
                    <span className="font-medium">Credit/Debit Card</span>
                  </div>
                  {paymentMethod === "card" && (
                    <div className="mt-3 ml-7">
                      <p className="text-sm text-gray-600">
                        **** **** **** 4242
                      </p>
                      <p className="text-xs text-gray-500">Expires 12/25</p>
                    </div>
                  )}
                </div>

                <div
                  className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                    paymentMethod === "insurance"
                      ? "border-primary bg-primary/5"
                      : "border-gray-200"
                  }`}
                  onClick={() => setPaymentMethod("insurance")}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${
                        paymentMethod === "insurance"
                          ? "border-primary bg-primary"
                          : "border-gray-300"
                      }`}
                    >
                      {paymentMethod === "insurance" && (
                        <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                      )}
                    </div>
                    <Shield className="h-5 w-5 text-gray-600" />
                    <span className="font-medium">Insurance</span>
                  </div>
                  {paymentMethod === "insurance" && (
                    <div className="mt-3 ml-7">
                      <p className="text-sm text-gray-600">
                        NHIS - National Health Insurance
                      </p>
                      <p className="text-xs text-gray-500">Copay: ₦5,000</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Consent */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Consent & Agreement</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="consent"
                  checked={consentGiven}
                  onCheckedChange={(checked) =>
                    setConsentGiven(checked as boolean)
                  }
                />
                <label
                  htmlFor="consent"
                  className="text-sm text-gray-700 cursor-pointer"
                >
                  I consent to share my health record with this provider and
                  agree to the{" "}
                  <a href="#" className="text-primary hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-primary hover:underline">
                    Privacy Policy
                  </a>
                  . I understand that this consultation will be conducted via
                  telemedicine and may have limitations compared to in-person
                  visits.
                </label>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payment Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle className="text-lg">Payment Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Consultation Fee</span>
                  <span>₦{consultationFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Platform Fee</span>
                  <span>₦{platformFee.toLocaleString()}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>₦{totalFee.toLocaleString()}</span>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-green-700 font-medium">
                    Secure Payment Processing
                  </span>
                </div>
                <p className="text-xs text-green-600 mt-1">
                  256-bit SSL encryption protects your payment information
                </p>
              </div>

              <Button
                onClick={submitConsultation}
                className="w-full flex justify-center items-center"
                size="lg"
                disabled={!canProceed || isLoading} // disable when not allowed or loading
              >
                {isLoading ? (
                  <>
                    <LoadingSpinner className="mr-2 h-4 w-4" />
                    Processing Payment...
                  </>
                ) : (
                  <>
                    Confirm & Pay ₦{totalFee.toLocaleString()}
                  </>
                )}
              </Button>

              <p className="text-xs text-gray-500 text-center">
                You will be charged after the consultation is completed.
                Cancellations up to 2 hours before are free.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
