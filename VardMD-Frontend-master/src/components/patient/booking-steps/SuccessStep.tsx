import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { BookingData } from "../BookingFlow";
import {
  CheckCircle,
  Calendar,
  Clock,
  Video,
  Phone,
  MapPin,
  MessageSquare,
  Download,
  Home,
  Smartphone,
} from "lucide-react";

interface SuccessStepProps {
  bookingData: any;
  onBackToHome: () => void;
  onMessage?: (consultation: any) => void; // optional
}

export function SuccessStep({
  bookingData,
  onBackToHome,
  onMessage,
}: SuccessStepProps) {
  const consultation = bookingData; // or however you're receiving it

   const handleMessageClick = () => {
  if (typeof onMessage !== "function") {
    console.warn("onMessage not provided, skipping");
    return;
  }
  onMessage(bookingData);
};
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const generateConfirmationNumber = () => {
    return "TM" + Math.random().toString(36).substr(2, 8).toUpperCase();
  };

  const confirmationNumber = generateConfirmationNumber();

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Success Animation */}
      <div className="text-center">
        <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="h-12 w-12 text-green-600" />
        </div>
        <h2 className="text-2xl font-semibold text-green-900 mb-2">
          You're all set! 🎉
        </h2>
        <p className="text-gray-600 text-lg">
          Your consultation is confirmed and ready to go
        </p>
      </div>

      {/* Booking Details */}
      <Card>
        <CardContent className="p-6">
          <div className="text-center mb-6">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full">
              <span className="font-medium">Confirmation #</span>
              <Badge variant="outline" className="bg-white">
                {confirmationNumber}
              </Badge>
            </div>
          </div>

          {bookingData.selectedProvider && (
            <div className="flex items-center space-x-4 mb-6 p-4 bg-gray-50 rounded-lg">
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
                <div className="flex items-center space-x-1 mt-1">
                  <span className="text-yellow-500">⭐</span>
                  <span className="text-sm">
                    {bookingData.selectedProvider.rating} rating
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <Calendar className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="font-medium text-sm">
                  {bookingData.selectedDate &&
                    formatDate(bookingData.selectedDate)}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <Clock className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">Time</p>
                <p className="font-medium text-sm">
                  {bookingData.selectedTime}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
              {getModeIcon()}
              <div>
                <p className="text-sm text-gray-600">Mode</p>
                <p className="font-medium text-sm">{getModeText()}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="flex items-center justify-center gap-4">
        

        <Button onClick={onBackToHome} className="flex items-center justify-center space-x-2">
          <Home className="h-4 w-4" />
          <span>Go to Dashboard</span>
        </Button>
      </div>

      {/* Preparation Tips */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4 flex items-center space-x-2">
            <Smartphone className="h-5 w-5" />
            <span>Get Ready for Your Consultation</span>
          </h3>

          <div className="space-y-3">
            {bookingData.consultationMode === "video" && (
              <>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <p className="text-sm text-gray-700">
                    Test your camera and microphone beforehand
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <p className="text-sm text-gray-700">
                    Ensure you have a stable internet connection
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <p className="text-sm text-gray-700">
                    Find a quiet, well-lit space for your consultation
                  </p>
                </div>
              </>
            )}

            {bookingData.consultationMode === "inperson" && (
              <>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <p className="text-sm text-gray-700">
                    Arrive 15 minutes early for check-in
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <p className="text-sm text-gray-700">
                    Bring a valid ID and insurance card
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <p className="text-sm text-gray-700">
                    Free parking is available on-site
                  </p>
                </div>
              </>
            )}

            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <p className="text-sm text-gray-700">
                Prepare a list of questions and current medications
              </p>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <p className="text-sm text-gray-700">
                Have your medical history and previous test results ready
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reminder */}
      <Card className="bg-yellow-50 border-yellow-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Clock className="h-5 w-5 text-yellow-600 mt-1" />
            <div>
              <h4 className="font-medium text-yellow-800">Reminder</h4>
              <p className="text-sm text-yellow-700 mt-1">
                You'll receive SMS and email reminders 24 hours and 1 hour
                before your appointment. You can reschedule or cancel up to 2
                hours before your consultation without any fees.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
