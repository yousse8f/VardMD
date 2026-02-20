import { useState, useMemo, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Badge } from "../ui/badge";
import { ConsultationCard } from "./ConsultationCard";
import { ConsultationDetail } from "./ConsultationDetail";
import { ConsultationRoom } from "./ConsultationRoom";
import { Button } from "../ui/button";
import { BookingFlow } from "./BookingFlow";
import { FollowUpFlow } from "./booking-steps/FollowUpFlow";
import { RescheduleConsultation } from "./RescheduleConsultation";
import { Card, CardContent } from "../ui/card";
import { Textarea } from "../ui/textarea";
import {
  Plus,
  ArrowLeft,
  MessageSquare,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { ProviderChat } from "./ProviderChat";
import { useMyConsultations } from "../../hooks/api/useMyConsultations";
import {
  transformConsultationToUI,
  type UIConsultation,
} from "../../lib/api/consultations";
import { getOrCreateConsultationThread } from "../../lib/api/chat";
import { useAuth } from "../auth/AuthProvider";
import { apiRequest } from "../../lib/api/client";
import { toast } from "sonner";

type ViewMode =
  | "list"
  | "detail"
  | "room"
  | "booking"
  | "followup"
  | "reschedule"
  | "message";

interface MyConsultationsProps {
  initialConsultationId?: string | null;
}

export function MyConsultations({ initialConsultationId }: MyConsultationsProps) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("upcoming");
  const [selectedConsultation, setSelectedConsultation] =
    useState<UIConsultation | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>(initialConsultationId ? "detail" : "list");
  const [chatThreadId, setChatThreadId] = useState<string | undefined>(
    undefined
  );

  // Fetch consultations from API
  const { data, isLoading, isError, error, refetch } = useMyConsultations({
    tab: activeTab as any,
  });

  // Handle initial consultation ID if provided
  useEffect(() => {
    if (initialConsultationId && data?.docs) {
      const found = data.docs.find(d => d.id === initialConsultationId);
      if (found && (!selectedConsultation || selectedConsultation.id !== initialConsultationId)) {
        setSelectedConsultation(transformConsultationToUI(found));
        setViewMode("detail");
      }
    }
  }, [initialConsultationId, data]);

  // Transform and categorize consultations
  const { upcomingConsultations, pastConsultations, followupConsultations } =
    useMemo(() => {
      if (!data?.docs) {
        return {
          upcomingConsultations: [],
          pastConsultations: [],
          followupConsultations: [],
        };
      }

      // Transform all consultations to UI format
      const uiConsultations = data.docs.map(transformConsultationToUI);

      // Categorize consultations
      return {
        upcomingConsultations: uiConsultations.filter(
          (c) => c.category === "upcoming"
        ),
        pastConsultations: uiConsultations.filter((c) => c.category === "past"),
        followupConsultations: uiConsultations.filter(
          (c) => c.category === "followup-required"
        ),
      };
    }, [data]);

  const getTabConsultations = (tab: string) => {
    switch (tab) {
      case "upcoming":
        return upcomingConsultations;
      case "past":
        return pastConsultations;
      case "followup":
        return followupConsultations;
      default:
        return upcomingConsultations;
    }
  };

  const handleConsultationSelect = (consultation: any) => {
    setSelectedConsultation(consultation);
    if (consultation.status === "in-progress") {
      setViewMode("room");
    } else {
      setViewMode("detail");
    }
  };

  const handleBackToList = () => {
    setViewMode("list");
    setSelectedConsultation(null);
    setChatThreadId(undefined);
  };

  const handleJoinVideo = (consultation: any) => {
    setSelectedConsultation(consultation);
    setViewMode("room");
  };

  const handleReschedule = (consultation: any) => {
    console.log("Reschedule clicked:", consultation); // Debug
    setSelectedConsultation(consultation);
    setViewMode("reschedule");
  };

  const handleMessage = async (consultation: any) => {
    // if (!user?.id) return;

    try {
      console.log("Message clicked → consultation:", consultation);
      setSelectedConsultation(consultation);
      setViewMode("message");

      // Get or create the thread for this consultation
      const thread = await getOrCreateConsultationThread(
        user.id, // patientId
        consultation.provider.id, // providerId
        consultation.id // consultationId
      );

      setChatThreadId(thread.id);
      console.log("✅ Got thread for patient chat:", thread.id);
    } catch (error) {
      console.error("❌ Failed to get/create thread:", error);
      // Still show the chat interface, but without threadId it will show "Chat not available"
    }
  };

  const handleViewDetails = (consultation: any) => {
    setSelectedConsultation(consultation);
    setViewMode("detail");
  };

  const handleScheduleFollowUp = (consultation: any) => {
    setSelectedConsultation(consultation);
    setViewMode("followup");
  };

  const handleNewBooking = () => {
    setViewMode("booking");
  };

  const handleBookingComplete = (bookingData: any) => {
    // Handle booking completion - could update the consultations list
    console.log("Booking completed:", bookingData);
    setViewMode("list");
  };

  if (viewMode === "detail" && selectedConsultation) {
    return (
      <ConsultationDetail
        consultation={selectedConsultation}
        onBack={handleBackToList}
        onJoinVideo={handleJoinVideo}
        onReschedule={handleReschedule}
        onMessage={handleMessage}
      />
    );
  }

  if (viewMode === "room" && selectedConsultation) {
    return (
      <ConsultationRoom
        consultation={selectedConsultation}
        onExit={handleBackToList}
      />
    );
  }

  // MyConsultations.tsx (around line 293)
  if (viewMode === "booking") {
    return (
      <BookingFlow
        onBack={handleBackToList}
        onComplete={handleBookingComplete}
        onMessage={handleMessage} // <--- CORRECT IMPLEMENTATION
      />
    );
  }

  if (viewMode === "followup") {
    return (
      <FollowUpFlow
        onBack={handleBackToList}
        onComplete={handleBookingComplete}
      />
    );
  }

  if (viewMode === "reschedule" && selectedConsultation) {
    return (
      <RescheduleConsultation
        consultation={selectedConsultation}
        onBack={handleBackToList}
        onReschedule={async (consultationId: string, newDate: Date, newTime: string) => {
          try {
            const requestedTime = newDate.toISOString();
            console.log("Requested time being sent to API:", requestedTime);
            // Call the reschedule API endpoint
            await apiRequest(`/consultation/${consultationId}/request-reschedule`, {
              method: "POST",
              body: JSON.stringify({
                requestedTime: requestedTime,
              }),
            });
            // Show success message
            toast.success("Reschedule request submitted successfully", {
              description: "Your provider will be notified of the reschedule request.",
            });

            // Refresh consultations list after successful reschedule
            refetch();
          } catch (error: any) {
            console.error("Failed to reschedule consultation:", error);
            const errorMessage =
              error?.response?.data?.message ||
              error?.message ||
              "Failed to submit reschedule request. Please try again.";
            toast.error("Reschedule Request Failed", {
              description: errorMessage,
            });
            // Re-throw error so RescheduleConsultation component can handle it
            throw error;
          }
        }}
      />
    );
  }

  if (viewMode === "message" && selectedConsultation) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={handleBackToList}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1>Chat with {selectedConsultation.provider.name}</h1>
            <p className="text-muted-foreground">
              Real-time messaging with your healthcare provider
            </p>
          </div>
        </div>
        <ProviderChat
          onBack={handleBackToList}
          providerName={selectedConsultation.provider.name}
          providerAvatar={selectedConsultation.provider.profilePicture}
          providerUserId={selectedConsultation.provider.userId}
          threadId={chatThreadId}
        />
      </div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1>My Consultations</h1>
            <p className="text-muted-foreground">
              Manage your appointments and view consultation history
            </p>
          </div>
          <Button onClick={handleNewBooking}>
            <Plus className="w-4 h-4 mr-2" />
            Book Consultation
          </Button>
        </div>
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="w-8 h-8 mx-auto mb-4 animate-spin text-primary" />
            <p className="text-muted-foreground">
              Loading your consultations...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1>My Consultations</h1>
            <p className="text-muted-foreground">
              Manage your appointments and view consultation history
            </p>
          </div>
          <Button onClick={handleNewBooking}>
            <Plus className="w-4 h-4 mr-2" />
            Book Consultation
          </Button>
        </div>
        <Card>
          <CardContent className="p-12">
            <div className="text-center">
              <AlertCircle className="w-12 h-12 mx-auto mb-4 text-destructive" />
              <h3 className="text-lg font-semibold mb-2">
                Unable to Load Consultations
              </h3>
              <p className="text-muted-foreground mb-4">
                {error instanceof Error
                  ? error.message
                  : "An error occurred while fetching your consultations."}
              </p>
              <Button onClick={() => refetch()}>Try Again</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>My Consultations</h1>
          <p className="text-muted-foreground">
            Manage your appointments and view consultation history
          </p>
        </div>
        <Button onClick={handleNewBooking}>
          <Plus className="w-4 h-4 mr-2" />
          Book Consultation
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="upcoming" className="relative">
            Upcoming
            {upcomingConsultations.length > 0 && (
              <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 text-xs">
                {upcomingConsultations.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="past" className="relative">
            Past
            {pastConsultations.length > 0 && (
              <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 text-xs">
                {pastConsultations.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="followup" className="relative">
            Follow-up Required
            {followupConsultations.length > 0 && (
              <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 text-xs">
                {followupConsultations.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingConsultations.length === 0 ? (
            <div className="text-center py-12 px-4">
              <div className="max-w-md mx-auto">
                <h3 className="text-muted-foreground">
                  No upcoming consultations
                </h3>
                <p className="text-muted-foreground mt-2">
                  You don't have any upcoming consultations. Book one now to
                  connect with a doctor.
                </p>
                <Button className="mt-4" onClick={handleNewBooking}>
                  <Plus className="w-4 h-4 mr-2" />
                  Book Consultation
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingConsultations.map((consultation) => (
                <ConsultationCard
                  key={consultation.id}
                  consultation={consultation}
                  onSelect={() => handleConsultationSelect(consultation)}
                  onJoinVideo={() => handleJoinVideo(consultation)}
                  onReschedule={() => handleReschedule(consultation)}
                  onMessage={() => handleMessage(consultation)}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          {pastConsultations.length === 0 ? (
            <div className="text-center py-12 px-4">
              <div className="max-w-md mx-auto">
                <h3 className="text-muted-foreground">No past consultations</h3>
                <p className="text-muted-foreground mt-2">
                  Your consultation history will appear here once you complete
                  appointments.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {pastConsultations.map((consultation) => (
                <ConsultationCard
                  key={consultation.id}
                  consultation={consultation}
                  onSelect={() => handleConsultationSelect(consultation)}
                  onViewDetails={() => handleViewDetails(consultation)}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="followup" className="space-y-4">
          {followupConsultations.length === 0 ? (
            <div className="text-center py-12 px-4">
              <div className="max-w-md mx-auto">
                <h3 className="text-muted-foreground">
                  No follow-ups required
                </h3>
                <p className="text-muted-foreground mt-2">
                  When your doctor recommends follow-up appointments, they will
                  appear here.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {followupConsultations.map((consultation) => (
                <ConsultationCard
                  key={consultation.id}
                  consultation={consultation}
                  onSelect={() => handleConsultationSelect(consultation)}
                  onViewDetails={() => handleViewDetails(consultation)}
                  onScheduleFollowUp={() =>
                    handleScheduleFollowUp(consultation)
                  }
                  showFollowupBanner={true}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
