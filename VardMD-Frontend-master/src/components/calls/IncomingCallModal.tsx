import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Phone, PhoneOff, Video } from 'lucide-react';
import { CallType } from '../../types/calls';
import socketService from '../../services/socketService';

interface IncomingCallModalProps {
  open: boolean;
  callerName: string;
  callerRole?: string;
  callerImage?: string;
  callType: CallType;
  onAccept: () => void;
  onReject: () => void;
  autoRejectTimeout?: number; // in seconds
}

export function IncomingCallModal({
  open,
  callerName,
  callerRole = 'User',
  callerImage,
  callType,
  onAccept,
  onReject,
  autoRejectTimeout = 60,
}: IncomingCallModalProps) {
  const [timeRemaining, setTimeRemaining] = useState(autoRejectTimeout);
  const [callCancelled, setCallCancelled] = useState(false);

  // Reset timer and cancelled state when modal opens
  useEffect(() => {
    if (open) {
      setTimeRemaining(autoRejectTimeout);
      setCallCancelled(false);
    }
  }, [open, autoRejectTimeout]);

  // Listen for call cancellation
  useEffect(() => {
    if (!open) return;

    const handleCallCancelled = (data: { from: string; threadId: string }) => {
      console.log('📞 Call was cancelled by caller:', data);
      setCallCancelled(true);
      
      // Auto-close modal after 2 seconds
      setTimeout(() => {
        onReject();
      }, 2000);
    };

    socketService.on('callCancelled', handleCallCancelled);

    return () => {
      socketService.off('callCancelled', handleCallCancelled);
    };
  }, [open, onReject]);

  // Countdown timer
  useEffect(() => {
    if (!open) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onReject(); // Auto-reject when time runs out
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [open, onReject]);

  const getInitials = (name: string): string => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && !callCancelled && onReject()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">
            {callCancelled 
              ? '📵 Call Cancelled' 
              : callType === 'video' 
              ? '📹 Incoming Video Call' 
              : '📞 Incoming Call'}
          </DialogTitle>
          <DialogDescription className="text-center">
            {callCancelled 
              ? `${callerName} cancelled the call`
              : `${callerName} is calling you`}
          </DialogDescription>
        </DialogHeader>

        {callCancelled ? (
          <div className="flex flex-col items-center gap-6 py-6">
            <div className="text-center text-muted-foreground">
              <p>The call was cancelled by the caller.</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6 py-6">
          {/* Caller Avatar with Pulsing Animation */}
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
            <Avatar className="h-32 w-32 border-4 border-primary/20 relative">
              <AvatarImage src={callerImage} alt={callerName} />
              <AvatarFallback className="text-3xl bg-primary/10 text-primary">
                {getInitials(callerName)}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Caller Info */}
          <div className="text-center space-y-1">
            <h3 className="text-xl font-semibold">{callerName}</h3>
            <p className="text-muted-foreground">{callerRole}</p>
            {timeRemaining > 0 && (
              <p className="text-sm text-muted-foreground mt-2">
                Auto-reject in {timeRemaining}s
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-8">
            {/* Reject Button */}
            <div className="flex flex-col items-center gap-2">
              <Button
                variant="destructive"
                size="lg"
                className="w-16 h-16 rounded-full"
                onClick={onReject}
              >
                <PhoneOff className="h-6 w-6" />
              </Button>
              <span className="text-sm text-muted-foreground">Decline</span>
            </div>

            {/* Accept Button */}
            <div className="flex flex-col items-center gap-2">
              <Button
                variant="default"
                size="lg"
                className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 animate-pulse"
                onClick={onAccept}
              >
                {callType === 'video' ? (
                  <Video className="h-6 w-6" />
                ) : (
                  <Phone className="h-6 w-6" />
                )}
              </Button>
              <span className="text-sm text-muted-foreground">Accept</span>
            </div>
          </div>
        </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

