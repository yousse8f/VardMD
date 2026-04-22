import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Alert, AlertDescription } from "../ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import {
  AlertTriangle,
  Bell,
  BellRing,
  Clock,
  User,
  X,
  Eye,
  CheckCircle2,
  Volume2,
  VolumeX
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { EmergencyPatientData } from "./EmergencyIntakeModal";
import { TriageData } from "./EmergencyTriageScreen";
import { format } from "date-fns";

interface EmergencyNotification {
  id: string;
  emergencyCase: {
    emergency: EmergencyPatientData;
    triage: TriageData;
  };
  timestamp: string;
  read: boolean;
  acknowledged: boolean;
}

interface EmergencyNotificationSystemProps {
  notifications: EmergencyNotification[];
  onNotificationClick: (notification: EmergencyNotification) => void;
  onDismiss: (notificationId: string) => void;
  onAcknowledge: (notificationId: string) => void;
}

export function EmergencyNotificationSystem({
  notifications,
  onNotificationClick,
  onDismiss,
  onAcknowledge
}: EmergencyNotificationSystemProps) {
  const [showPanel, setShowPanel] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedNotification, setSelectedNotification] = useState<EmergencyNotification | null>(null);

  const unreadCount = notifications.filter(n => !n.read).length;
  const criticalCount = notifications.filter(
    n => !n.acknowledged && n.emergencyCase.triage.severity === 'Critical'
  ).length;

  // Play sound for critical notifications
  useEffect(() => {
    if (criticalCount > 0 && soundEnabled) {
      // In a real app, this would play an actual sound
      console.log('🔔 CRITICAL EMERGENCY ALERT');
    }
  }, [criticalCount, soundEnabled]);

  // Auto-show panel when critical cases arrive
  useEffect(() => {
    if (criticalCount > 0) {
      setShowPanel(true);
    }
  }, [criticalCount]);

  const handleNotificationClick = (notification: EmergencyNotification) => {
    setSelectedNotification(notification);
    onNotificationClick(notification);
  };

  const handleAcknowledge = (notificationId: string) => {
    onAcknowledge(notificationId);
    toast.success("Emergency acknowledged", {
      description: "You have accepted responsibility for this case",
      duration: 2000
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30';
      case 'Urgent': return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30';
      case 'Stable': return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30';
      default: return 'text-gray-600';
    }
  };

  const getTimeElapsed = (timestamp: string) => {
    const now = new Date();
    const notifTime = new Date(timestamp);
    const diff = Math.floor((now.getTime() - notifTime.getTime()) / 1000 / 60);
    if (diff < 1) return 'Just now';
    if (diff < 60) return `${diff} min${diff !== 1 ? 's' : ''} ago`;
    const hours = Math.floor(diff / 60);
    return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
  };

  return (
    <>
      {/* Notification Bell Icon */}
      <div className="relative">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setShowPanel(!showPanel)}
          className={criticalCount > 0 ? 'animate-pulse' : ''}
        >
          {criticalCount > 0 ? (
            <BellRing className="h-5 w-5 text-red-600 dark:text-red-400" />
          ) : (
            <Bell className="h-5 w-5" />
          )}
        </Button>
        
        {unreadCount > 0 && (
          <Badge 
            className={`absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs ${
              criticalCount > 0 
                ? 'bg-red-600 animate-pulse' 
                : 'bg-primary'
            }`}
          >
            {unreadCount}
          </Badge>
        )}
      </div>

      {/* Critical Alert Banner - Always visible when there are critical cases */}
      {criticalCount > 0 && (
        <Alert className="border-2 border-red-500 dark:border-red-600 bg-red-50 dark:bg-red-950/30 animate-pulse">
          <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
          <AlertDescription className="flex items-center justify-between">
            <div>
              <span className="font-medium text-red-700 dark:text-red-300">
                {criticalCount} CRITICAL EMERGENCY CASE{criticalCount !== 1 ? 'S' : ''} AWAITING ATTENTION
              </span>
              <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                Immediate doctor response required
              </p>
            </div>
            <Button
              onClick={() => setShowPanel(true)}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <Eye className="h-4 w-4 mr-2" />
              View Cases
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Notification Panel */}
      <Dialog open={showPanel} onOpenChange={setShowPanel}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
                Emergency Notifications
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSoundEnabled(!soundEnabled)}
              >
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4" />
                ) : (
                  <VolumeX className="h-4 w-4" />
                )}
              </Button>
            </DialogTitle>
            <DialogDescription>
              {unreadCount > 0 
                ? `${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`
                : 'All notifications read'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-4">
            {notifications.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Bell className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No emergency notifications</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    notification.emergencyCase.triage.severity === 'Critical'
                      ? 'border-2 border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/20'
                      : notification.emergencyCase.triage.severity === 'Urgent'
                      ? 'border-2 border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20'
                      : 'border border-border'
                  } ${!notification.read ? 'ring-2 ring-primary/50' : ''}`}
                  onClick={() => handleNotificationClick(notification)}
                >
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        {notification.emergencyCase.emergency.photo ? (
                          <img
                            src={notification.emergencyCase.emergency.photo}
                            alt={notification.emergencyCase.emergency.name}
                            className="h-12 w-12 rounded-full object-cover"
                          />
                        ) : (
                          <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                            <User className="h-6 w-6 text-muted-foreground" />
                          </div>
                        )}

                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge className={getSeverityColor(notification.emergencyCase.triage.severity)}>
                              {notification.emergencyCase.triage.severity === 'Critical' && '🟥'}
                              {notification.emergencyCase.triage.severity === 'Urgent' && '🟨'}
                              {notification.emergencyCase.triage.severity === 'Stable' && '🟩'}
                              {' '}{notification.emergencyCase.triage.severity}
                            </Badge>
                            {!notification.read && (
                              <Badge variant="secondary" className="text-xs">
                                New
                              </Badge>
                            )}
                          </div>

                          <h4 className="font-medium">
                            {notification.emergencyCase.emergency.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {notification.emergencyCase.emergency.tempId}
                          </p>

                          <div className="mt-2 text-sm space-y-1">
                            <p>
                              <span className="text-muted-foreground">Incident:</span>{' '}
                              {notification.emergencyCase.emergency.incidentType}
                            </p>
                            <p>
                              <span className="text-muted-foreground">Arrival:</span>{' '}
                              {notification.emergencyCase.emergency.arrivalMode}
                            </p>
                            <p>
                              <span className="text-muted-foreground">Triaged by:</span>{' '}
                              {notification.emergencyCase.triage.nurseName}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {getTimeElapsed(notification.timestamp)}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 ml-4">
                        {!notification.acknowledged && (
                          <Button
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAcknowledge(notification.id);
                            }}
                            className="bg-primary hover:bg-primary-hover"
                          >
                            <CheckCircle2 className="h-4 w-4 mr-2" />
                            Acknowledge
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDismiss(notification.id);
                          }}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Detailed Notification Dialog */}
      {selectedNotification && (
        <Dialog open={!!selectedNotification} onOpenChange={() => setSelectedNotification(null)}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
                Emergency Case Details
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="flex items-start gap-4">
                {selectedNotification.emergencyCase.emergency.photo ? (
                  <img
                    src={selectedNotification.emergencyCase.emergency.photo}
                    alt={selectedNotification.emergencyCase.emergency.name}
                    className="h-20 w-20 rounded-full object-cover"
                  />
                ) : (
                  <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
                    <User className="h-10 w-10 text-muted-foreground" />
                  </div>
                )}

                <div className="flex-1">
                  <Badge className={getSeverityColor(selectedNotification.emergencyCase.triage.severity)}>
                    {selectedNotification.emergencyCase.triage.severity}
                  </Badge>
                  <h3 className="font-medium text-lg mt-2">
                    {selectedNotification.emergencyCase.emergency.name}
                  </h3>
                  <p className="text-muted-foreground">
                    {selectedNotification.emergencyCase.emergency.tempId}
                  </p>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Patient Information</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Age</p>
                    <p className="font-medium">~{selectedNotification.emergencyCase.emergency.estimatedAge} years</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Sex</p>
                    <p className="font-medium">{selectedNotification.emergencyCase.emergency.sex}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Incident Type</p>
                    <p className="font-medium">{selectedNotification.emergencyCase.emergency.incidentType}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Arrival Mode</p>
                    <p className="font-medium">{selectedNotification.emergencyCase.emergency.arrivalMode}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground">Arrival Time</p>
                    <p className="font-medium">
                      {format(new Date(selectedNotification.emergencyCase.emergency.arrivalTime), 'PPp')}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Vital Signs</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-3 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">BP</p>
                    <p className="font-medium">{selectedNotification.emergencyCase.triage.vitals.bloodPressure}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">HR</p>
                    <p className="font-medium">{selectedNotification.emergencyCase.triage.vitals.heartRate} bpm</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Temp</p>
                    <p className="font-medium">{selectedNotification.emergencyCase.triage.vitals.temperature}°C</p>
                  </div>
                  {selectedNotification.emergencyCase.triage.vitals.spo2 && (
                    <div>
                      <p className="text-muted-foreground">SpO₂</p>
                      <p className="font-medium">{selectedNotification.emergencyCase.triage.vitals.spo2}%</p>
                    </div>
                  )}
                  {selectedNotification.emergencyCase.triage.glasgowComaScale && (
                    <div>
                      <p className="text-muted-foreground">GCS</p>
                      <p className="font-medium">{selectedNotification.emergencyCase.triage.glasgowComaScale}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {selectedNotification.emergencyCase.triage.traumaNotes && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Triage Notes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{selectedNotification.emergencyCase.triage.traumaNotes}</p>
                  </CardContent>
                </Card>
              )}

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setSelectedNotification(null)}
                  className="flex-1"
                >
                  Close
                </Button>
                <Button
                  onClick={() => {
                    onNotificationClick(selectedNotification);
                    setSelectedNotification(null);
                  }}
                  className="flex-1 bg-primary hover:bg-primary-hover"
                >
                  Start Consultation
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
