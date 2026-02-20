import { useState, useMemo, useEffect } from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Plus, Loader2, AlertCircle, ArrowLeft } from "lucide-react";
import { ConsultationCard } from "./ConsultationCard";
import { ProviderChat } from "./ProviderChat";
import { useMyConsultations } from "../../hooks/api/useMyConsultations";
import { transformConsultationToUI, type UIConsultation } from "../../lib/api/consultations";
import { getOrCreateConsultationThread } from "../../lib/api/chat";
import { useAuth } from "../auth/AuthProvider";

type ViewMode = "list" | "message";
interface Props {
  onCountChange?: (count: number) => void;
}

export function MyConsultationsList({ onCountChange }: Props)  {
  const { user } = useAuth();
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [selectedConsultation, setSelectedConsultation] = useState<UIConsultation | null>(null);
  const [chatThreadId, setChatThreadId] = useState<string | undefined>(undefined);

  const { data, isLoading, isError, error, refetch } = useMyConsultations({ tab: "all" });

  const allConsultations = useMemo(() => {
    if (!data?.docs) return [];
    return data.docs.map(transformConsultationToUI);
  }, [data]);

  const handleBackToList = () => {
    setViewMode("list");
    setSelectedConsultation(null);
    setChatThreadId(undefined);
  };
  useEffect(() => {
    onCountChange?.(allConsultations.length);
  }, [allConsultations]);

  const handleMessage = async (consultation: UIConsultation) => {
    try {
      setSelectedConsultation(consultation);
      setViewMode("message");

      const thread = await getOrCreateConsultationThread(
        user.id,
        consultation.provider.id,
        consultation.id
      );
      setChatThreadId(thread.id);
    } catch (err) {
      console.error("Failed to get/create thread:", err);
    }
  };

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
            <p className="text-muted-foreground">Real-time messaging with your healthcare provider</p>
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

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 text-destructive" />
          <h3 className="text-lg font-semibold mb-2">Unable to Load Consultations</h3>
          <p className="text-muted-foreground mb-4">
            {error instanceof Error ? error.message : "An error occurred while fetching your consultations."}
          </p>
          <Button onClick={() => refetch()}>Try Again</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {allConsultations.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-muted-foreground">No consultations available</h3>
            <p className="text-muted-foreground mt-2">Book a consultation to see it here.</p>
          </div>
        ) : (
          allConsultations.map((consultation) => (
            <ConsultationCard
              key={consultation.id}
              consultation={consultation}
              onMessage={() => handleMessage(consultation)} // ✅ Only message
               hideReschedule={true}
            />
          ))
        )}
      </div>
    </div>
  );
}
