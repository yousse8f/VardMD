import { Button } from "../ui/button";
import { apiRequest } from "../../lib/api/client";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Separator } from "../ui/separator";
import { Alert, AlertDescription } from "../ui/alert";
import { toast } from "sonner";
import {
  ArrowLeft,
  Video,
  RefreshCw,
  X,
  MessageSquare,
  Download,
  Pill,
  FileText,
  Calendar,
  Clock,
  Star,
  MapPin,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
// Simple date formatting utility
const formatDate = (date: Date, formatStr: string) => {
  const options: Intl.DateTimeFormatOptions = {};

  if (formatStr.includes("EEEE")) {
    options.weekday = "long";
  }
  if (formatStr.includes("MMMM")) {
    options.month = "long";
  } else if (formatStr.includes("MMM")) {
    options.month = "short";
  }
  if (formatStr.includes("dd")) {
    options.day = "2-digit";
  }
  if (formatStr.includes("yyyy")) {
    options.year = "numeric";
  }
  if (formatStr.includes("h:mm a")) {
    options.hour = "numeric";
    options.minute = "2-digit";
    options.hour12 = true;
  }

  return new Intl.DateTimeFormat("en-US", options).format(date);
};

interface ConsultationDetailProps {
  consultation: any;
  onBack: () => void;
  onJoinVideo: (consultation: any) => void;
  onMessage?: () => void;
  onReschedule: (consultation: any) => void;  // ⭐ ADD THIS
}

export function ConsultationDetail({
  consultation,
  onMessage,
  onBack,
  onJoinVideo,
   onReschedule,
}: ConsultationDetailProps) {
  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
      case "scheduled":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "in-progress":
        return "bg-green-100 text-green-800 border-green-200";
      case "completed":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };
  const displayStatus =
  consultation.status === "confirmed"
    ? "scheduled"
    : consultation.status === "completed"
    ? "past"
    : consultation.status;
  const getStatusIcon = (status: string) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
      case "scheduled":
        return <CheckCircle2 className="w-4 h-4" />;
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "in-progress":
        return <Video className="w-4 h-4" />;
      case "completed":
        return <CheckCircle2 className="w-4 h-4" />;
      case "cancelled":
        return <X className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const cancelConsultation = async () => {
    try {
      const consultationId = consultation?.id; // ✅ Get ID from object
      console.log("Cancelling consultation with ID:", consultationId);

      if (!consultationId) {
        console.error("Consultation ID is missing");
        return;
      }

      const data = await apiRequest<any>(`/consultation/${consultationId}`, {
        method: "DELETE",
      });

      console.log("Consultation canceled:", data);

      // Show success message and navigate back
      toast.success("Consultation cancelled successfully");
      onBack();
    } catch (error: any) {
      console.error("Cancel error:", error);
      toast.error(
        error?.message || "Failed to cancel consultation. Please try again."
      );
    }
  };

  const isUpcoming =
    consultation.status === "confirmed" || consultation.status === "pending";
  const isInProgress = consultation.status === "in-progress";
  const isCompleted = consultation.status === "completed";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Consultations
        </Button>
      </div>

      {/* Provider Info Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            <Avatar className="h-16 w-16">
              <AvatarImage
                src={consultation.provider.photo}
                alt={consultation.provider.name}
              />
              <AvatarFallback>
                {consultation.provider.name
                  .split(" ")
                  .map((n: string) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h2>{consultation.provider.name}</h2>
                  <p className="text-muted-foreground">
                    {consultation.provider.specialty}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{consultation.provider.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{consultation.provider.location}</span>
                    </div>
                  </div>
                </div>

                <Badge
                    variant="outline"
                    className={`${getStatusColor(consultation.status)} flex items-center gap-1`}
                  >
                    {getStatusIcon(consultation.status)}
                    {displayStatus.charAt(0).toUpperCase() +
                      displayStatus.slice(1).replace("-", " ")}
                  </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Date</span>
                  </div>
                  <p>
                    {formatDate(
                      consultation.scheduledTime,
                      "EEEE, MMMM dd, yyyy"
                    )}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Time</span>
                  </div>
                  <p>{formatDate(consultation.scheduledTime, "h:mm a")}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <Badge variant="secondary">{consultation.type}</Badge>
                <span className="text-muted-foreground">
                  {formatCurrency(consultation.amount, consultation.currency)}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Follow-up Alert */}
      {consultation.followupRequired && (
        <Alert className="border-orange-200 bg-orange-50">
          <AlertCircle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            Follow-up appointment recommended for{" "}
            {formatDate(consultation.followupDate, "MMMM dd, yyyy")}.
            <Button variant="outline" size="sm" className="ml-2 h-8">
              Schedule Follow-up
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Actions */}
      <div className="flex items-center gap-3">
        {isInProgress && (
          <Button
            size="lg"
            className="bg-green-600 hover:bg-green-700"
            onClick={() => onJoinVideo(consultation)}
          >
            <Video className="w-4 h-4 mr-2" />
            Join Consultation
          </Button>
        )}

        {isUpcoming && (
          <>
            {/* <Button variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Reschedule
            </Button> */}
            <Button onClick={() => onReschedule(consultation)}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Reschedule
            </Button>

            {/* <Button variant="outline" onClick={onMessage} >
              <MessageSquare className="w-4 h-4 mr-2"/>
              Message Provider
            </Button> */}
            <Button
              variant="outline"
              onClick={() => onMessage && onMessage(consultation)} // ✅ FIX
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Message Provider
            </Button>

            <Button variant="outline" onClick={cancelConsultation}>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </>
        )}

        {isCompleted && (
          <>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Download Summary
            </Button>
            <Button variant="outline">
              <MessageSquare className="w-4 h-4 mr-2" />
              Message Provider
            </Button>
          </>
        )}
      </div>

      {/* Consultation Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Consultation Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4>Reason for Visit</h4>
            <p className="text-muted-foreground">
              {consultation.reasonForVisit}
            </p>
          </div>

          {consultation.encounterNotes && (
            <div>
              <h4>Provider Notes</h4>
              <p className="text-muted-foreground">
                {consultation.encounterNotes}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Prescriptions */}
      {consultation.prescriptions && consultation.prescriptions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Pill className="w-5 h-5" />
              Prescriptions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {consultation.prescriptions.map(
                (prescription: any, index: number) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div>
                      <h4>{prescription.name}</h4>
                      <p className="text-muted-foreground">
                        {prescription.instructions}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {prescription.refillable && (
                        <Badge variant="secondary">Refillable</Badge>
                      )}
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                )
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Lab Results */}
      {consultation.labResults && consultation.labResults.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Labs & Imaging
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {consultation.labResults.map((result: any, index: number) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div>
                    <h4>{result.name}</h4>
                    <p className="text-muted-foreground">
                      Ordered on {formatDate(result.date, "MMM dd, yyyy")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        result.status === "completed" ? "default" : "secondary"
                      }
                      className={
                        result.status === "completed"
                          ? "bg-green-100 text-green-800 border-green-200"
                          : ""
                      }
                    >
                      {result.status === "completed"
                        ? result.result
                        : "Pending"}
                    </Badge>
                    {result.status === "completed" && (
                      <Button variant="outline" size="sm">
                        View Report
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Billing */}
      <Card>
        <CardHeader>
          <CardTitle>Billing Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p>Consultation Fee</p>
              <h3>
                {formatCurrency(consultation.amount, consultation.currency)}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <Badge
                variant="default"
                className="bg-green-100 text-green-800 border-green-200"
              >
                Paid
              </Badge>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Receipt
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
