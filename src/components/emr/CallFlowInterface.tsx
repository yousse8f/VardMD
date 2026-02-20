import { useState, useEffect } from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  Phone,
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  User,
  Clock,
  MessageSquare
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { getPatientImage } from "../../utils/patientImages";

interface CallFlowInterfaceProps {
  patientName: string;
  patientId: string;
  patientPhone: string;
  onEndCall: () => void;
}

export function CallFlowInterface({
  patientName,
  patientId,
  patientPhone,
  onEndCall
}: CallFlowInterfaceProps) {
  const [callStatus, setCallStatus] = useState<'connecting' | 'ringing' | 'active' | 'ended'>('connecting');
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    // Simulate call connection
    const connectTimer = setTimeout(() => {
      setCallStatus('ringing');
      toast.info(`Calling ${patientName}...`);
    }, 1000);

    const answerTimer = setTimeout(() => {
      setCallStatus('active');
      toast.success('Call connected');
    }, 3000);

    return () => {
      clearTimeout(connectTimer);
      clearTimeout(answerTimer);
    };
  }, [patientName]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (callStatus === 'active') {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [callStatus]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    setCallStatus('ended');
    toast.success(`Call ended. Duration: ${formatDuration(callDuration)}`);
    setTimeout(() => {
      onEndCall();
    }, 1500);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    toast.info(isMuted ? 'Microphone unmuted' : 'Microphone muted');
  };

  const toggleSpeaker = () => {
    setIsSpeakerOn(!isSpeakerOn);
    toast.info(isSpeakerOn ? 'Speaker off' : 'Speaker on');
  };

  const getStatusText = () => {
    switch (callStatus) {
      case 'connecting':
        return 'Connecting...';
      case 'ringing':
        return 'Ringing...';
      case 'active':
        return formatDuration(callDuration);
      case 'ended':
        return 'Call Ended';
      default:
        return '';
    }
  };

  const getStatusColor = () => {
    switch (callStatus) {
      case 'connecting':
        return 'bg-yellow-500';
      case 'ringing':
        return 'bg-blue-500 animate-pulse';
      case 'active':
        return 'bg-green-500';
      case 'ended':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="p-8">
          <div className="text-center space-y-6">
            {/* Patient Avatar */}
            <div className="relative inline-block">
              <img
                src={getPatientImage(patientName)}
                alt={patientName}
                className="h-32 w-32 rounded-full object-cover mx-auto border-4 border-primary/20"
              />
              {callStatus === 'active' && (
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                  <Badge className={getStatusColor()}>
                    <Clock className="h-3 w-3 mr-1" />
                    {getStatusText()}
                  </Badge>
                </div>
              )}
            </div>

            {/* Patient Info */}
            <div>
              <h3 className="text-2xl font-semibold mb-1">{patientName}</h3>
              <p className="text-muted-foreground">{patientId}</p>
              <p className="text-sm text-muted-foreground mt-1">{patientPhone}</p>
            </div>

            {/* Status */}
            {callStatus !== 'active' && (
              <div>
                <Badge className={getStatusColor()}>
                  {getStatusText()}
                </Badge>
              </div>
            )}

            {/* Call Controls */}
            <div className="flex items-center justify-center gap-4 pt-4">
              {callStatus === 'active' && (
                <>
                  <Button
                    variant={isMuted ? 'default' : 'outline'}
                    size="lg"
                    className="h-14 w-14 rounded-full"
                    onClick={toggleMute}
                  >
                    {isMuted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
                  </Button>

                  <Button
                    variant={isSpeakerOn ? 'default' : 'outline'}
                    size="lg"
                    className="h-14 w-14 rounded-full"
                    onClick={toggleSpeaker}
                  >
                    {isSpeakerOn ? <Volume2 className="h-6 w-6" /> : <VolumeX className="h-6 w-6" />}
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    className="h-14 w-14 rounded-full"
                    onClick={() => toast.info('Opening messages...')}
                  >
                    <MessageSquare className="h-6 w-6" />
                  </Button>
                </>
              )}

              <Button
                variant="destructive"
                size="lg"
                className="h-16 w-16 rounded-full"
                onClick={handleEndCall}
              >
                <PhoneOff className="h-6 w-6" />
              </Button>
            </div>

            {/* Additional Info */}
            {callStatus === 'active' && (
              <div className="pt-4 border-t">
                <p className="text-xs text-muted-foreground">
                  This call is being recorded for quality and training purposes
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
