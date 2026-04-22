import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { 
  Bell,
  MessageSquare,
  FlaskConical,
  Pill,
  Calendar,
  X,
  Check
} from "lucide-react";

interface Notification {
  id: string;
  type: 'message' | 'lab-result' | 'prescription' | 'appointment' | 'billing';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  isUrgent: boolean;
  senderName: string;
  actionText?: string;
  actionLink?: string;
}

interface MessageNotificationsProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onDismiss: (id: string) => void;
  onAction: (notification: Notification) => void;
}

export function MessageNotifications({ 
  notifications, 
  onMarkAsRead, 
  onDismiss, 
  onAction 
}: MessageNotificationsProps) {
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'lab-result':
        return <FlaskConical className="h-4 w-4 text-blue-600" />;
      case 'prescription':
        return <Pill className="h-4 w-4 text-orange-600" />;
      case 'appointment':
        return <Calendar className="h-4 w-4 text-green-600" />;
      case 'message':
      default:
        return <MessageSquare className="h-4 w-4 text-primary" />;
    }
  };

  const getNotificationColor = (type: string, isUrgent: boolean) => {
    if (isUrgent) return 'border-l-red-500 bg-red-50';
    
    switch (type) {
      case 'lab-result':
        return 'border-l-blue-500 bg-blue-50';
      case 'prescription':
        return 'border-l-orange-500 bg-orange-50';
      case 'appointment':
        return 'border-l-green-500 bg-green-50';
      default:
        return 'border-l-primary bg-primary/5';
    }
  };

  if (notifications.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3>No new notifications</h3>
          <p className="text-muted-foreground">You're all caught up!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Message Notifications
          {unreadCount > 0 && (
            <Badge variant="destructive">{unreadCount}</Badge>
          )}
        </h3>
        {unreadCount > 0 && (
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => notifications.forEach(n => !n.isRead && onMarkAsRead(n.id))}
          >
            Mark all as read
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.map((notification) => (
          <Card 
            key={notification.id}
            className={`border-l-4 ${getNotificationColor(notification.type, notification.isUrgent)} ${
              !notification.isRead ? 'ring-1 ring-primary/20' : ''
            }`}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div className="mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={`font-medium ${!notification.isRead ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {notification.title}
                      </h4>
                      {notification.isUrgent && (
                        <Badge variant="destructive" className="text-xs">
                          Urgent
                        </Badge>
                      )}
                      {!notification.isRead && (
                        <div className="w-2 h-2 bg-primary rounded-full" />
                      )}
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">
                      From: {notification.senderName}
                    </p>
                    
                    <p className="text-sm leading-relaxed">
                      {notification.message}
                    </p>
                    
                    <div className="flex items-center gap-3 mt-3">
                      <span className="text-xs text-muted-foreground">
                        {notification.timestamp}
                      </span>
                      
                      {notification.actionText && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => onAction(notification)}
                          className="h-7 text-xs"
                        >
                          {notification.actionText}
                        </Button>
                      )}
                      
                      {!notification.isRead && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => onMarkAsRead(notification.id)}
                          className="h-7 text-xs"
                        >
                          <Check className="h-3 w-3 mr-1" />
                          Mark as read
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDismiss(notification.id)}
                  className="p-1 h-6 w-6"
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Mock notifications data for demo
export const mockNotifications: Notification[] = [
  {
    id: "notif_001",
    type: "lab-result",
    title: "Lab Results Available",
    message: "Your CBC test results are now available for review. All values are within normal range.",
    timestamp: "2 hours ago",
    isRead: false,
    isUrgent: false,
    senderName: "Lagos Medical Laboratory",
    actionText: "View Results",
    actionLink: "/health/labs/lab_001"
  },
  {
    id: "notif_002",
    type: "prescription",
    title: "Prescription Ready",
    message: "Your Lisinopril prescription is ready for pickup at HealthPlus Pharmacy, Victoria Island.",
    timestamp: "4 hours ago",
    isRead: false,
    isUrgent: true,
    senderName: "HealthPlus Pharmacy",
    actionText: "Track Prescription",
    actionLink: "/health/prescriptions/rx_001"
  },
  {
    id: "notif_003",
    type: "message",
    title: "New Message from Dr. Okafor",
    message: "I wanted to follow up on your recent blood pressure readings. Please check your messages.",
    timestamp: "6 hours ago",
    isRead: true,
    isUrgent: false,
    senderName: "Dr. Adebayo Okafor",
    actionText: "Read Message",
    actionLink: "/messages/thread_001"
  },
  {
    id: "notif_004",
    type: "appointment",
    title: "Appointment Reminder",
    message: "You have a follow-up appointment tomorrow at 2:30 PM with Dr. Fatima Ibrahim.",
    timestamp: "1 day ago",
    isRead: true,
    isUrgent: false,
    senderName: "Appointment System",
    actionText: "View Details",
    actionLink: "/consultations/cons_002"
  }
];