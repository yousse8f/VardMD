import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { ScrollArea } from "./ui/scroll-area";
import { Bell, Clock, Calendar, FileText, AlertCircle, TestTube, Pill, Users } from "lucide-react";

interface Notification {
  id: string;
  type: 'reminder' | 'result' | 'followup' | 'message' | 'lab' | 'prescription' | 'patient';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

interface NotificationsBellProps {
  portalType?: 'patient' | 'provider' | 'lab' | 'pharmacy' | 'emr' | 'admin' | 'super-admin';
}

// Default notifications based on portal type
const getDefaultNotifications = (portalType: string): Notification[] => {
  switch (portalType) {
    case 'provider':
      return [
        {
          id: "1",
          type: "patient",
          title: "Patient Waiting",
          message: "Chioma Okeke is waiting for consultation - Scheduled for 2:00 PM",
          timestamp: new Date(Date.now() - 15 * 60 * 1000),
          read: false
        },
        {
          id: "2",
          type: "lab",
          title: "Lab Results Available",
          message: "Blood test results for Yusuf Hassan are ready for review",
          timestamp: new Date(Date.now() - 60 * 60 * 1000),
          read: false
        },
        {
          id: "3",
          type: "reminder",
          title: "Follow-up Required",
          message: "Grace Udo requires follow-up consultation in 3 days",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          read: true
        }
      ];
    case 'lab':
      return [
        {
          id: "1",
          type: "lab",
          title: "New Lab Order",
          message: "Complete Blood Count (CBC) ordered for Chioma Okeke",
          timestamp: new Date(Date.now() - 30 * 60 * 1000),
          read: false
        },
        {
          id: "2",
          type: "result",
          title: "Results Pending Review",
          message: "3 lab results awaiting validation and release",
          timestamp: new Date(Date.now() - 60 * 60 * 1000),
          read: false
        }
      ];
    case 'pharmacy':
      return [
        {
          id: "1",
          type: "prescription",
          title: "New Prescription",
          message: "Prescription for Amoxicillin - Patient: Yusuf Hassan",
          timestamp: new Date(Date.now() - 20 * 60 * 1000),
          read: false
        },
        {
          id: "2",
          type: "reminder",
          title: "Low Stock Alert",
          message: "Paracetamol 500mg running low - reorder recommended",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          read: false
        }
      ];
    case 'emr':
      return [
        {
          id: "1",
          type: "patient",
          title: "New Admission",
          message: "Chioma Okeke admitted to Medical Ward B - Bed 12",
          timestamp: new Date(Date.now() - 45 * 60 * 1000),
          read: false
        },
        {
          id: "2",
          type: "reminder",
          title: "Discharge Pending",
          message: "3 patients pending discharge paperwork completion",
          timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
          read: false
        }
      ];
    case 'admin':
    case 'super-admin':
      return [
        {
          id: "1",
          type: "message",
          title: "System Update",
          message: "New feature available: Enhanced reporting dashboard",
          timestamp: new Date(Date.now() - 60 * 60 * 1000),
          read: false
        },
        {
          id: "2",
          type: "reminder",
          title: "Subscription Expiring",
          message: "VardMD Pro subscription expires in 7 days",
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
          read: true
        }
      ];
    default: // patient
      return [
        {
          id: "1",
          type: "reminder",
          title: "Upcoming Consultation",
          message: "Your appointment with Dr. Adebayo Okafor is in 1 hour",
          timestamp: new Date(Date.now() - 60 * 60 * 1000),
          read: false
        },
        {
          id: "2", 
          type: "result",
          title: "Lab Results Available",
          message: "Your blood test results from Dr. Kemi Adebisi are now available",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          read: false
        }
      ];
  }
};

export function NotificationsBell({ portalType = 'patient' }: NotificationsBellProps) {
  const [notifications] = useState<Notification[]>(getDefaultNotifications(portalType));

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'reminder': return <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
      case 'result': return <FileText className="w-4 h-4 text-green-600 dark:text-green-400" />;
      case 'followup': return <Calendar className="w-4 h-4 text-orange-600 dark:text-orange-400" />;
      case 'message': return <AlertCircle className="w-4 h-4 text-purple-600 dark:text-purple-400" />;
      case 'lab': return <TestTube className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />;
      case 'prescription': return <Pill className="w-4 h-4 text-pink-600 dark:text-pink-400" />;
      case 'patient': return <Users className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
      if (diffInMinutes < 1) return "Just now";
      return `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 h-5 w-5 bg-destructive text-destructive-foreground rounded-full text-xs flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <Card className="border-0 shadow-none">
          <CardHeader className="pb-3 border-b">
            <CardTitle className="flex items-center justify-between">
              <span>Notifications</span>
              {unreadCount > 0 && (
                <Badge variant="secondary">{unreadCount} new</Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-80">
              <div className="space-y-0">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No new notifications</p>
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border-b hover:bg-accent/50 cursor-pointer transition-colors ${
                        !notification.read ? 'bg-primary/5 border-l-4 border-l-primary' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-1">
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1 gap-2">
                            <h4 className="font-medium truncate text-sm">{notification.title}</h4>
                            <span className="text-xs text-muted-foreground whitespace-nowrap">
                              {formatTimestamp(notification.timestamp)}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {notification.message}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
            {notifications.length > 0 && (
              <div className="p-3 border-t bg-muted/30">
                <Button variant="ghost" size="sm" className="w-full">
                  View All Notifications
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
}