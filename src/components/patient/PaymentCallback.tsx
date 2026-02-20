import { useEffect, useState, useRef } from "react";
import { apiRequest } from "../../lib/api/client";
import { toast } from "react-toastify";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { LoadingSpinner } from "../../LoadingSpinner";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

interface PaymentCallbackProps {
  onComplete: (consultationId?: string) => void;
}

export function PaymentCallback({ onComplete }: PaymentCallbackProps) {
  const [status, setStatus] = useState<"verifying" | "success" | "error">("verifying");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [consultationId, setConsultationId] = useState<string>("");
  const hasVerifiedRef = useRef(false);

  useEffect(() => {
    // Prevent multiple verification calls
    if (hasVerifiedRef.current) {
      return;
    }

    const verifyPayment = async () => {
      hasVerifiedRef.current = true;
      // Get params from URL manually since we don't have react-router-dom
      const searchParams = new URLSearchParams(window.location.search);
      const reference = searchParams.get("reference");
      
      // Try to get consultationId from URL path /consultations/:id/payment/callback
      const pathParts = window.location.pathname.split('/');
      const consultationsIdx = pathParts.indexOf('consultations');
      const consultationIdFromPath = consultationsIdx !== -1 ? pathParts[consultationsIdx + 1] : null;

      if (!reference) {
        setStatus("error");
        setErrorMessage("Payment reference not found in URL");
        return;
      }

      try {
        // Verify payment with backend
        const response = await apiRequest<any>("/consultation/payment/verify", {
          method: "POST",
          body: JSON.stringify({ reference }),
        });

        console.log("Payment verification response:", response);

        if (response?.consultation) {
          const finalConsultationId = response.consultation.id || consultationIdFromPath;
          setConsultationId(finalConsultationId);
          setStatus("success");
          
          // Only show toast if we haven't already shown it
          toast.success("Payment verified successfully!", {
            position: "top-right",
            autoClose: 3000,
          });

          // Redirect to consultation details after 3 seconds
          setTimeout(() => {
            onComplete(finalConsultationId);
          }, 3000);
        } else {
          throw new Error("Invalid response from server");
        }
      } catch (error: any) {
        console.error("Payment verification error:", error);
        setStatus("error");
        setErrorMessage(
          error.message || 
          error.details?.message || 
          "Failed to verify payment. Please contact support if payment was deducted."
        );
        
        toast.error("Payment verification failed", {
          position: "top-right",
          autoClose: 5000,
        });
      }
    };

    verifyPayment();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array - only run once on mount

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Payment Verification</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {status === "verifying" && (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <Loader2 className="h-12 w-12 text-primary animate-spin" />
              </div>
              <p className="text-muted-foreground">Verifying your payment...</p>
              <p className="text-sm text-muted-foreground">Please wait, this may take a few seconds.</p>
            </div>
          )}

          {status === "success" && (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="rounded-full bg-green-100 dark:bg-green-900/30 p-3">
                  <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-green-600 dark:text-green-400 mb-2">
                  Payment Successful!
                </h3>
                <p className="text-muted-foreground mb-4">
                  Your payment has been verified and your consultation is confirmed.
                </p>
                <p className="text-sm text-muted-foreground">
                  Redirecting to consultation details...
                </p>
              </div>
              {consultationId && (
                <Button
                  onClick={() => onComplete(consultationId)}
                  className="w-full"
                >
                  View Consultation
                </Button>
              )}
            </div>
          )}

          {status === "error" && (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="rounded-full bg-red-100 dark:bg-red-900/30 p-3">
                  <XCircle className="h-12 w-12 text-red-600 dark:text-red-400" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-red-600 dark:text-red-400 mb-2">
                  Payment Verification Failed
                </h3>
                <p className="text-muted-foreground mb-4">{errorMessage}</p>
                <p className="text-sm text-muted-foreground">
                  If payment was deducted from your account, please contact support with your payment reference.
                </p>
              </div>
              <div className="space-y-2">
                <Button
                  onClick={() => {
                    window.location.reload();
                  }}
                  variant="outline"
                  className="w-full"
                >
                  Retry Verification
                </Button>
                <Button
                  onClick={() => onComplete()}
                  className="w-full"
                >
                  Go to Consultations
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

