import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { Textarea } from "../ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Alert, AlertDescription } from "../ui/alert";
import { ScrollArea } from "../ui/scroll-area";
import {
  Bell,
  AlertTriangle,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  FileText,
  User,
  Calendar,
  TrendingUp,
  Volume2,
  VolumeX
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import type { FlagType } from "./AIResultFlaggingSystem";

export interface CriticalAlert {
  id: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  testType: "lab" | "imaging";
  testName: string;
  resultValue: string;
  unit: string;
  referenceRange: string;
  flag: FlagType;
  flagSource: "ai" | "human" | "both";
  flagReason: string;
  aiConfidence?: number;
  orderedBy: string;
  orderedById: string;
  labTechnician?: string;
  severity: "critical" | "high" | "moderate";
  status: "pending" | "viewed" | "acknowledged" | "escalated";
  createdAt: string;
  viewedAt?: string;
  viewedBy?: string;
  acknowledgedAt?: string;
  acknowledgedBy?: string;
  acknowledgmentNote?: string;
  notificationsSent: {
    email?: boolean;
    sms?: boolean;
    push?: boolean;
    dashboard?: boolean;
  };
}

interface CriticalAlertNotificationProps {
  userRole: "doctor" | "nurse" | "admin";
  userId: string;
  userName: string;
}

// Mock critical alerts
const mockCriticalAlerts: CriticalAlert[] = [
  {
    id: "CRIT-001",
    patientId: "PT-2024-0234",
    patientName: "Adaeze Nwosu",
    patientMrn: "MRN-234567",
    testType: "lab",
    testName: "Potassium",
    resultValue: "6.8",
    unit: "mmol/L",
    referenceRange: "3.5-5.1",
    flag: "critical",
    flagSource: "both",
    flagReason: "Value 6.8 is critically high (> 6.0 mmol/L). Severe hyperkalemia - risk of cardiac arrhythmia.",
    aiConfidence: 95,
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
    testType: "lab",
    testName: "Troponin",
    resultValue: "0.6",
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
    status: "viewed",
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    viewedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    viewedBy: "Dr. Ngozi Eze",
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
    testType: "lab",
    testName: "Glucose",
    resultValue: "42",
    unit: "mg/dL",
    referenceRange: "70-140",
    flag: "critical",
    flagSource: "both",
    flagReason: "Value 42 is critically low (< 50 mg/dL). Severe hypoglycemia - immediate intervention required.",
    aiConfidence: 96,
    orderedBy: "Dr. Chukwudi Okafor",
    orderedById: "DOC-001",
    labTechnician: "Ibrahim Musa",
    severity: "critical",
    status: "acknowledged",
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    viewedAt: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
    viewedBy: "Dr. Chukwudi Okafor",
    acknowledgedAt: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    acknowledgedBy: "Dr. Chukwudi Okafor",
    acknowledgmentNote: "Patient given oral glucose. Repeat test in 15 minutes. Started IV dextrose.",
    notificationsSent: {
      email: true,
      sms: true,
      push: true,
      dashboard: true
    }
  }
];

export function CriticalAlertNotificationSystem({ userRole, userId, userName }: CriticalAlertNotificationProps) {
  const [alerts, setAlerts] = useState<CriticalAlert[]>(mockCriticalAlerts);
  const [selectedAlert, setSelectedAlert] = useState<CriticalAlert | null>(null);
  const [acknowledgmentNote, setAcknowledgmentNote] = useState("");
  const [showAcknowledgeDialog, setShowAcknowledgeDialog] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [hasPlayedSound, setHasPlayedSound] = useState(false);

  const pendingAlerts = alerts.filter(a => a.status === "pending");
  const viewedAlerts = alerts.filter(a => a.status === "viewed");
  const acknowledgedAlerts = alerts.filter(a => a.status === "acknowledged");

  useEffect(() => {
    // Play sound for new critical alerts
    if (soundEnabled && pendingAlerts.length > 0 && !hasPlayedSound) {
      playUrgentAlertSound();
      setHasPlayedSound(true);
      
      // Show persistent toast
      toast.error(`🚨 ${pendingAlerts.length} CRITICAL RESULT${pendingAlerts.length > 1 ? 'S' : ''}`, {
        description: "Immediate review required",
        duration: 10000,
      });
    }
  }, [pendingAlerts.length, soundEnabled, hasPlayedSound]);

  const handleViewAlert = (alert: CriticalAlert) => {
    setSelectedAlert(alert);
    if (alert.status === "pending") {
      // Update status to viewed
      setAlerts(prev => prev.map(a => 
        a.id === alert.id 
          ? { ...a, status: "viewed", viewedAt: new Date().toISOString(), viewedBy: userName }
          : a
      ));
      toast.info("Critical result viewed", {
        description: "Alert status updated to 'Viewed'"
      });
    }
  };

  const handleAcknowledge = (alert: CriticalAlert) => {
    setSelectedAlert(alert);
    setShowAcknowledgeDialog(true);
  };

  const submitAcknowledgment = () => {
    if (!selectedAlert || !acknowledgmentNote.trim()) {
      toast.error("Please add a note before acknowledging");
      return;
    }

    setAlerts(prev => prev.map(a => 
      a.id === selectedAlert.id 
        ? {
            ...a,
            status: "acknowledged",
            acknowledgedAt: new Date().toISOString(),
            acknowledgedBy: userName,
            acknowledgmentNote
          }
        : a
    ));

    toast.success("Critical result acknowledged", {
      description: `Alert for ${selectedAlert.patientName} has been acknowledged`
    });

    setShowAcknowledgeDialog(false);
    setAcknowledgmentNote("");
    setSelectedAlert(null);
  };

  const getStatusBadge = (status: string) => {
    const configs = {
      pending: { color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200", label: "🔴 Pending", icon: Bell },
      viewed: { color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200", label: "👁️ Viewed", icon: Eye },
      acknowledged: { color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200", label: "✅ Acknowledged", icon: CheckCircle },
      escalated: { color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200", label: "⬆️ Escalated", icon: TrendingUp }
    };
    const config = configs[status as keyof typeof configs] || configs.pending;
    const Icon = config.icon;
    return (
      <Badge className={config.color}>
        <Icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const getFlagBadge = (flag: FlagType) => {
    if (flag === "critical") {
      return <Badge className="bg-red-600 text-white animate-pulse">🚨 CRITICAL</Badge>;
    }
    return null;
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffMinutes < 1) return "Just now";
    if (diffMinutes < 60) return `${diffMinutes} min ago`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)} hours ago`;
    
    return date.toLocaleDateString('en-NG', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const AlertCard = ({ alert }: { alert: CriticalAlert }) => {
    const isUnacknowledged = alert.status !== "acknowledged";
    const timeElapsed = Math.floor((new Date().getTime() - new Date(alert.createdAt).getTime()) / (1000 * 60));
    const isOverdue = timeElapsed > 30 && isUnacknowledged;

    return (
      <Card 
        className={`mb-3 cursor-pointer transition-all hover:shadow-lg ${
          isUnacknowledged ? 'border-2 border-red-500 dark:border-red-600 shadow-red-500/20' : ''
        } ${isOverdue ? 'animate-pulse' : ''}`}
        onClick={() => handleViewAlert(alert)}
      >
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                {getFlagBadge(alert.flag)}
                {getStatusBadge(alert.status)}
                {isOverdue && (
                  <Badge variant="destructive" className="animate-bounce">
                    <Clock className="h-3 w-3 mr-1" />
                    OVERDUE ({timeElapsed} min)
                  </Badge>
                )}
              </div>
              <h4 className="font-semibold">{alert.patientName}</h4>
              <p className="text-sm text-muted-foreground">MRN: {alert.patientMrn}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">{formatTimestamp(alert.createdAt)}</p>
            </div>
          </div>

          <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mb-3">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="font-semibold text-red-900 dark:text-red-200">{alert.testName}</p>
                <p className="text-sm text-muted-foreground">{alert.testType === "lab" ? "Laboratory Test" : "Imaging Study"}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">{alert.resultValue} {alert.unit}</p>
                <p className="text-xs text-green-600 dark:text-green-400">Normal: {alert.referenceRange}</p>
              </div>
            </div>
            <Alert className="border-red-300 dark:border-red-700 bg-white dark:bg-gray-950">
              <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
              <AlertDescription className="text-sm">
                <strong>Reason:</strong> {alert.flagReason}
              </AlertDescription>
            </Alert>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <User className="h-4 w-4" />
              <span>Ordered by: {alert.orderedBy}</span>
            </div>
            {alert.aiConfidence && (
              <Badge variant="outline" className="text-xs">
                <TrendingUp className="h-3 w-3 mr-1" />
                AI: {alert.aiConfidence}%
              </Badge>
            )}
          </div>

          {alert.status !== "acknowledged" && (
            <div className="flex gap-2 mt-3">
              <Button
                size="sm"
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation();
                  handleViewAlert(alert);
                }}
                className="flex-1"
              >
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
              <Button
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleAcknowledge(alert);
                }}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Acknowledge
              </Button>
            </div>
          )}

          {alert.status === "acknowledged" && alert.acknowledgmentNote && (
            <div className="mt-3 p-2 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded">
              <p className="text-xs font-semibold text-green-900 dark:text-green-200">Acknowledgment Note:</p>
              <p className="text-sm text-green-800 dark:text-green-300">{alert.acknowledgmentNote}</p>
              <p className="text-xs text-muted-foreground mt-1">
                By {alert.acknowledgedBy} • {formatTimestamp(alert.acknowledgedAt!)}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header with Sound Toggle */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Bell className={`h-6 w-6 ${pendingAlerts.length > 0 ? 'text-red-600 animate-pulse' : ''}`} />
            Critical Results Alert System
          </h2>
          <p className="text-sm text-muted-foreground">
            Real-time monitoring and acknowledgment of critical lab/imaging results
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={soundEnabled ? "border-green-500" : "border-gray-300"}
        >
          {soundEnabled ? (
            <>
              <Volume2 className="h-4 w-4 mr-2" />
              Sound ON
            </>
          ) : (
            <>
              <VolumeX className="h-4 w-4 mr-2" />
              Sound OFF
            </>
          )}
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-2 border-red-500 dark:border-red-600">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Bell className="h-4 w-4 text-red-600" />
              Pending Acknowledgment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">{pendingAlerts.length}</p>
            <p className="text-xs text-muted-foreground">Requires immediate action</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-orange-500 dark:border-orange-600">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Eye className="h-4 w-4 text-orange-600" />
              Viewed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-orange-600">{viewedAlerts.length}</p>
            <p className="text-xs text-muted-foreground">Awaiting acknowledgment</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-500 dark:border-green-600">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              Acknowledged
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">{acknowledgedAlerts.length}</p>
            <p className="text-xs text-muted-foreground">Action completed</p>
          </CardContent>
        </Card>
      </div>

      {/* Alert Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Alerts */}
        <div>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Bell className="h-5 w-5 text-red-600" />
            Pending ({pendingAlerts.length})
          </h3>
          <ScrollArea className="h-[600px] pr-4">
            {pendingAlerts.length === 0 ? (
              <Card className="p-6 text-center">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-3" />
                <p className="text-muted-foreground">No pending critical alerts</p>
              </Card>
            ) : (
              pendingAlerts.map(alert => <AlertCard key={alert.id} alert={alert} />)
            )}
          </ScrollArea>
        </div>

        {/* Viewed Alerts */}
        <div>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Eye className="h-5 w-5 text-orange-600" />
            Viewed ({viewedAlerts.length})
          </h3>
          <ScrollArea className="h-[600px] pr-4">
            {viewedAlerts.length === 0 ? (
              <Card className="p-6 text-center">
                <Eye className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-muted-foreground">No viewed alerts</p>
              </Card>
            ) : (
              viewedAlerts.map(alert => <AlertCard key={alert.id} alert={alert} />)
            )}
          </ScrollArea>
        </div>
      </div>

      {/* Acknowledged Alerts Section */}
      <div>
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <CheckCircle className="h-5 w-5 text-green-600" />
          Recently Acknowledged ({acknowledgedAlerts.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {acknowledgedAlerts.map(alert => <AlertCard key={alert.id} alert={alert} />)}
        </div>
      </div>

      {/* Acknowledgment Dialog */}
      <Dialog open={showAcknowledgeDialog} onOpenChange={setShowAcknowledgeDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Acknowledge Critical Result
            </DialogTitle>
            <DialogDescription>
              Document your review and actions taken for this critical result
            </DialogDescription>
          </DialogHeader>

          {selectedAlert && (
            <div className="space-y-4">
              <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold">{selectedAlert.patientName}</p>
                    <p className="text-sm text-muted-foreground">MRN: {selectedAlert.patientMrn}</p>
                  </div>
                  <Badge className="bg-red-600 text-white">🚨 CRITICAL</Badge>
                </div>
                <Separator className="my-3" />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Test</p>
                    <p className="font-semibold">{selectedAlert.testName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Result</p>
                    <p className="text-xl font-bold text-red-600">
                      {selectedAlert.resultValue} {selectedAlert.unit}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Normal Range</p>
                    <p className="text-green-600">{selectedAlert.referenceRange}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Ordered By</p>
                    <p>{selectedAlert.orderedBy}</p>
                  </div>
                </div>
                <Alert className="mt-3 border-red-300 dark:border-red-700">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-sm">
                    {selectedAlert.flagReason}
                  </AlertDescription>
                </Alert>
              </div>

              <div className="space-y-2">
                <Label htmlFor="acknowledgment-note">
                  Acknowledgment Note (Required) *
                </Label>
                <Textarea
                  id="acknowledgment-note"
                  value={acknowledgmentNote}
                  onChange={(e) => setAcknowledgmentNote(e.target.value)}
                  placeholder="Document your actions: What interventions were taken? What is the patient's current status? Next steps planned?"
                  rows={5}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  This note will be permanently recorded in the audit trail and patient medical record.
                </p>
              </div>

              <Alert className="border-blue-200 dark:border-blue-800">
                <FileText className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-sm">
                  <strong>Compliance Note:</strong> Nigerian healthcare regulations require physician 
                  acknowledgment of all critical results within 30 minutes. This acknowledgment will be 
                  logged with timestamp for audit purposes.
                </AlertDescription>
              </Alert>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowAcknowledgeDialog(false);
                setAcknowledgmentNote("");
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={submitAcknowledgment}
              disabled={!acknowledgmentNote.trim()}
              className="bg-green-600 hover:bg-green-700"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Confirm Acknowledgment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function playUrgentAlertSound() {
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
    console.error('Failed to play urgent alert sound:', error);
  }
}

export default CriticalAlertNotificationSystem;
