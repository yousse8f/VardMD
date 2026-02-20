import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { 
  Phone, 
  PhoneOff, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX,
  Video,
  VideoOff
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface CallInterfaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  partnerName: string;
  partnerType: string;
  partnerPhone: string;
}

export function CallInterfaceModal({ 
  isOpen, 
  onClose, 
  partnerName, 
  partnerType,
  partnerPhone 
}: CallInterfaceModalProps) {
  const [callStatus, setCallStatus] = useState<'connecting' | 'connected' | 'ended'>('connecting');
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setCallStatus('connecting');
      setCallDuration(0);
      return;
    }

    // Simulate connecting
    const connectTimer = setTimeout(() => {
      setCallStatus('connected');
      toast.success('Call connected');
    }, 2000);

    return () => clearTimeout(connectTimer);
  }, [isOpen]);

  useEffect(() => {
    if (callStatus !== 'connected') return;

    const interval = setInterval(() => {
      setCallDuration(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [callStatus]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    setCallStatus('ended');
    toast.success('Call ended');
    setTimeout(() => {
      onClose();
    }, 1000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {callStatus === 'connecting' && 'Connecting...'}
            {callStatus === 'connected' && 'Call in Progress'}
            {callStatus === 'ended' && 'Call Ended'}
          </DialogTitle>
          <DialogDescription>
            {callStatus === 'connecting' && 'Establishing connection...'}
            {callStatus === 'connected' && 'You are now connected'}
            {callStatus === 'ended' && 'Thank you for calling'}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center py-8 space-y-6">
          {/* Partner Avatar */}
          <div className="relative">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="text-2xl bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300">
                {partnerName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            {callStatus === 'connecting' && (
              <div className="absolute inset-0 rounded-full border-4 border-blue-500 animate-pulse" />
            )}
          </div>

          {/* Partner Info */}
          <div className="text-center">
            <h3 className="text-xl font-semibold">{partnerName}</h3>
            <p className="text-sm text-muted-foreground">{partnerType}</p>
            <p className="text-xs text-muted-foreground mt-1">{partnerPhone}</p>
          </div>

          {/* Call Status */}
          <div className="text-center">
            {callStatus === 'connecting' && (
              <p className="text-muted-foreground">Calling...</p>
            )}
            {callStatus === 'connected' && (
              <p className="text-green-600 font-semibold text-lg">
                {formatDuration(callDuration)}
              </p>
            )}
            {callStatus === 'ended' && (
              <p className="text-muted-foreground">Call ended</p>
            )}
          </div>

          {/* Call Controls */}
          {callStatus === 'connected' && (
            <div className="flex gap-4">
              <Button
                variant={isMuted ? "destructive" : "outline"}
                size="icon"
                className="h-14 w-14 rounded-full"
                onClick={() => {
                  setIsMuted(!isMuted);
                  toast.success(isMuted ? 'Microphone on' : 'Microphone muted');
                }}
              >
                {isMuted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
              </Button>

              <Button
                variant={isSpeakerOn ? "outline" : "secondary"}
                size="icon"
                className="h-14 w-14 rounded-full"
                onClick={() => {
                  setIsSpeakerOn(!isSpeakerOn);
                  toast.success(isSpeakerOn ? 'Speaker off' : 'Speaker on');
                }}
              >
                {isSpeakerOn ? <Volume2 className="h-6 w-6" /> : <VolumeX className="h-6 w-6" />}
              </Button>
            </div>
          )}

          {/* End Call Button */}
          {callStatus !== 'ended' && (
            <Button
              variant="destructive"
              size="lg"
              className="w-full rounded-full"
              onClick={handleEndCall}
            >
              <PhoneOff className="h-5 w-5 mr-2" />
              End Call
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
