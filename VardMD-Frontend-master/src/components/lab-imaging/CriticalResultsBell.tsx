/**
 * CriticalResultsBell.tsx
 * 
 * A compact notification bell component that can be added to any dashboard header
 * to show pending critical lab/imaging results. Clicking opens a popover with
 * quick view of critical alerts.
 * 
 * Usage:
 * <CriticalResultsBell userId="DOC-001" userName="Dr. Chukwudi Okafor" />
 */

import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import { 
  Bell, 
  AlertTriangle, 
  Clock, 
  User,
  ExternalLink,
  Volume2,
  VolumeX
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import type { CriticalAlert } from "../../types";

interface CriticalResultsBellProps {
  userId: string;
  userName: string;
  onAlertClick?: (alertId: string) => void;
}

// Mock critical alerts - in production, this would come from API
const mockCriticalAlerts: CriticalAlert[] = [
  {
    id: "CRIT-001",
    patientId: "PT-2024-0234",
    patientName: "Adaeze Nwosu",
    patientMrn: "MRN-234567",
    patientAge: 45,
    patientGender: "female",
    testType: "lab",
    testName: "Potassium",
    resultValue: 6.8,
    unit: "mmol/L",
    referenceRange: "3.5-5.1",
    flag: "critical",
    flagSource: "both",
    flagReason: "Value 6.8 is critically high (> 6.0 mmol/L). Severe hyperkalemia - risk of cardiac arrhythmia.",
    aiConfidence: 96,
    orderedBy: "Dr. Chukwudi Okafor",
    orderedById: "DOC-001",
    labTechnician: "Ibrahim Musa",
    severity: "critical",
    status: "pending",
    createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    notificationsSent: {
      email: true,
      sms: true,
      push: true,
      dashboard: true
    }
  },
  {
    id: "CRIT-002",
    patientId: "PT-2024-0456",
    patientName: "Oluwaseun Adebayo",
    patientMrn: "MRN-456789",
    patientAge: 62,
    patientGender: "male",
    testType: "lab",
    testName: "Troponin",
    resultValue: 0.6,
    unit: "ng/mL",
    referenceRange: "0-0.04",
    flag: "critical",
    flagSource: "ai",
    flagReason: "Value 0.6 is critically high (> 0.4 ng/mL). Elevated troponin indicates acute myocardial infarction.",
    aiConfidence: 98,
    orderedBy: "Dr. Ngozi Eze",
    orderedById: "DOC-002",
    labTechnician: "Fatima Bello",
    severity: "critical",
    status: "pending",
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    notificationsSent: {
      email: true,
      sms: true,
      push: true,
      dashboard: true
    }
  },
  {
    id: "CRIT-003",
    patientId: "PT-2024-0789",
    patientName: "Musa Abdullahi",
    patientMrn: "MRN-789012",
    patientAge: 28,
    patientGender: "male",
    testType: "lab",
    testName: "Glucose",
    resultValue: 42,
    unit: "mg/dL",
    referenceRange: "70-140",
    flag: "critical",
    flagSource: "both",
    flagReason: "Value 42 is critically low (< 50 mg/dL). Severe hypoglycemia - immediate intervention required.",
    aiConfidence: 97,
    orderedBy: "Dr. Chukwudi Okafor",
    orderedById: "DOC-001",
    labTechnician: "Ibrahim Musa",
    severity: "critical",
    status: "pending",
    createdAt: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    notificationsSent: {
      email: true,
      sms: true,
      push: true,
      dashboard: true
    }
  }
];

export function CriticalResultsBell({ userId, userName, onAlertClick }: CriticalResultsBellProps) {
  const [alerts, setAlerts] = useState<CriticalAlert[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [hasPlayedSound, setHasPlayedSound] = useState(false);

  // In production, this would fetch from API
  useEffect(() => {
    // Filter alerts relevant to this user
    const userAlerts = mockCriticalAlerts.filter(
      alert => alert.orderedById === userId && alert.status === "pending"
    );
    setAlerts(userAlerts);

    // Play sound for new alerts
    if (soundEnabled && userAlerts.length > 0 && !hasPlayedSound) {
      playAlertSound();
      setHasPlayedSound(true);
      
      toast.error(`🚨 ${userAlerts.length} CRITICAL RESULT${userAlerts.length > 1 ? 'S' : ''}`, {
        description: "Immediate review required",
        duration: 10000,
      });
    }
  }, [userId, soundEnabled, hasPlayedSound]);

  const formatTimeAgo = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffMinutes < 1) return "Just now";
    if (diffMinutes < 60) return `${diffMinutes} min ago`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)} hours ago`;
    return date.toLocaleDateString('en-NG');
  };

  const handleAlertClick = (alertId: string) => {
    setIsOpen(false);
    if (onAlertClick) {
      onAlertClick(alertId);
    } else {
      // Default behavior - show toast
      toast.info("Opening critical result details...");
    }
  };

  const handleMarkAsViewed = (alertId: string) => {
    // In production, this would call API to mark as viewed
    setAlerts(prev => prev.filter(a => a.id !== alertId));
    toast.success("Alert marked as viewed");
  };

  const pendingCount = alerts.length;
  const hasOverdueAlerts = alerts.some(
    alert => Date.now() - new Date(alert.createdAt).getTime() > 30 * 60 * 1000
  );

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon" 
          className={`relative ${pendingCount > 0 ? 'hover:bg-red-50 dark:hover:bg-red-950/20' : ''}`}
          aria-label={`Critical results notifications: ${pendingCount} pending`}
        >
          <Bell 
            className={`h-5 w-5 ${
              pendingCount > 0 
                ? 'text-red-600 dark:text-red-400 animate-pulse' 
                : 'text-muted-foreground'
            }`} 
          />
          {pendingCount > 0 && (
            <>
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                <Badge 
                  variant="destructive" 
                  className="relative flex h-5 w-5 items-center justify-center rounded-full p-0 text-[10px]"
                >
                  {pendingCount}
                </Badge>
              </span>
            </>
          )}
        </Button>
      </PopoverTrigger>
      
      <PopoverContent 
        className="w-96 p-0" 
        align="end"
        sideOffset={8}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div>
            <h3 className="font-semibold flex items-center gap-2">
              <Bell className={`h-4 w-4 ${pendingCount > 0 ? 'text-red-600 dark:text-red-400' : ''}`} />
              Critical Results
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {pendingCount === 0 
                ? "No pending critical alerts" 
                : `${pendingCount} alert${pendingCount > 1 ? 's' : ''} require${pendingCount === 1 ? 's' : ''} attention`}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="h-8 w-8 p-0"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-green-600 dark:text-green-400" />
            ) : (
              <VolumeX className="h-4 w-4 text-gray-400" />
            )}
          </Button>
        </div>

        {/* Alerts List */}
        {pendingCount === 0 ? (
          <div className="p-8 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
              <Bell className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-sm font-medium">All Clear!</p>
            <p className="text-xs text-muted-foreground mt-1">
              No critical results pending acknowledgment
            </p>
          </div>
        ) : (
          <>
            {hasOverdueAlerts && (
              <div className="p-3 bg-red-50 dark:bg-red-950/20 border-b border-red-200 dark:border-red-800">
                <div className="flex items-center gap-2 text-sm">
                  <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400 animate-bounce" />
                  <span className="font-semibold text-red-900 dark:text-red-200">
                    Overdue alerts - {'>'}30 minutes
                  </span>
                </div>
              </div>
            )}
            
            <ScrollArea className="max-h-[400px]">
              <div className="divide-y">
                {alerts.map((alert) => {
                  const timeElapsed = Math.floor((Date.now() - new Date(alert.createdAt).getTime()) / (1000 * 60));
                  const isOverdue = timeElapsed > 30;

                  return (
                    <div 
                      key={alert.id} 
                      className={`p-3 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors ${
                        isOverdue ? 'bg-red-50/50 dark:bg-red-950/10' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge 
                              variant="destructive" 
                              className="text-[10px] px-1.5 py-0 h-5 animate-pulse"
                            >
                              🚨 CRITICAL
                            </Badge>
                            {isOverdue && (
                              <Badge 
                                variant="destructive" 
                                className="text-[10px] px-1.5 py-0 h-5 bg-red-700 dark:bg-red-800"
                              >
                                <Clock className="h-3 w-3 mr-0.5" />
                                OVERDUE
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm font-semibold">{alert.patientName}</p>
                          <p className="text-xs text-muted-foreground">MRN: {alert.patientMrn}</p>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {formatTimeAgo(alert.createdAt)}
                        </span>
                      </div>

                      <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-2 mb-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs font-semibold text-red-900 dark:text-red-200">
                              {alert.testName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {alert.testType === "lab" ? "Laboratory Test" : "Imaging Study"}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-red-600 dark:text-red-400">
                              {alert.resultValue} {alert.unit}
                            </p>
                            <p className="text-[10px] text-green-600 dark:text-green-400">
                              Normal: {alert.referenceRange}
                            </p>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                        {alert.flagReason}
                      </p>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-7 text-xs flex-1"
                          onClick={() => handleAlertClick(alert.id)}
                        >
                          <ExternalLink className="h-3 w-3 mr-1" />
                          View & Acknowledge
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs"
                          onClick={() => handleMarkAsViewed(alert.id)}
                        >
                          Dismiss
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </>
        )}

        {/* Footer */}
        {pendingCount > 0 && (
          <>
            <Separator />
            <div className="p-3 bg-gray-50 dark:bg-gray-900/50">
              <Button
                variant="link"
                size="sm"
                className="w-full text-xs h-auto p-0 text-primary"
                onClick={() => {
                  setIsOpen(false);
                  // Navigate to full critical results page
                  toast.info("Opening full critical results dashboard...");
                }}
              >
                View All Critical Results →
              </Button>
            </div>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}

function playAlertSound() {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    const playBeep = (frequency: number, startTime: number, duration: number) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.3, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

      oscillator.start(startTime);
      oscillator.stop(startTime + duration);
    };

    const now = audioContext.currentTime;
    playBeep(1000, now, 0.15);
    playBeep(1200, now + 0.2, 0.15);
    playBeep(1400, now + 0.4, 0.2);
  } catch (error) {
    console.error('Failed to play alert sound:', error);
  }
}

export default CriticalResultsBell;
