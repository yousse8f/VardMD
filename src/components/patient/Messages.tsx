import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  MessageSquare,
  Search,
  Plus,
  Clock,
  CheckCircle,
  ArrowLeft,
  Paperclip,
  Phone,
  Video,
  User,
  FlaskConical,
  Pill,
  CreditCard,
  Settings,
  Bell
} from "lucide-react";
import { ConversationView } from "./messages/ConversationView";
import { NewMessageComposer } from "./messages/NewMessageComposer";
import { MessageNotifications, mockNotifications } from "./messages/MessageNotifications";
import { MessageArchive } from "./messages/MessageArchive";
import PartnerChats from "./messages/PartnerChats";
import { ProviderChat } from "./ProviderChat";
import { MyConsultationsList } from "./MyConsultationsList";


type MessageStatus = 'unread' | 'read' | 'archived';
type MessageType = 'general' | 'lab-result' | 'prescription' | 'billing' | 'appointment' | 'system';
type SenderType = 'provider' | 'nurse' | 'pharmacy' | 'lab' | 'admin' | 'system';

interface Message {
  id: string;
  threadId: string;
  senderId: string;
  senderName: string;
  senderRole: SenderType;
  senderSpecialty?: string;
  receiverId: string;
  subject: string;
  body: string;
  preview: string;
  type: MessageType;
  status: MessageStatus;
  hasAttachments: boolean;
  timestamp: string;
  isUrgent?: boolean;
  linkedRecordId?: string; // For lab results, prescriptions, etc.
}

const mockMessages: Message[] = [
 
];

export function Messages() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [showNewMessage, setShowNewMessage] = useState(false);
  const [showArchive, setShowArchive] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showPartnerChats, setShowPartnerChats] = useState(false);
  const [showProviderChat, setShowProviderChat] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [notifications, setNotifications] = useState(mockNotifications);
const [allCount, setAllCount] = useState(0);
  const filteredMessages = mockMessages.filter(message => {
    const matchesSearch = message.senderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.preview.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = activeFilter === "all" || 
                         (activeFilter === "providers" && message.senderRole === "provider") ||
                         (activeFilter === "pharmacy" && message.senderRole === "pharmacy") ||
                         (activeFilter === "lab" && message.senderRole === "lab") ||
                         (activeFilter === "admin" && message.senderRole === "admin");
    
    return matchesSearch && matchesFilter;
  });

  const unreadCount = mockMessages.filter(msg => msg.status === 'unread').length;

  const getSenderIcon = (role: SenderType, type?: MessageType) => {
    switch (role) {
      case 'provider':
        return <User className="h-5 w-5 text-primary" />;
      case 'nurse':
        return <User className="h-5 w-5 text-green-600" />;
      case 'pharmacy':
        return <Pill className="h-5 w-5 text-orange-600" />;
      case 'lab':
        return <FlaskConical className="h-5 w-5 text-blue-600" />;
      case 'admin':
        return <Settings className="h-5 w-5 text-purple-600" />;
      default:
        return <MessageSquare className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getMessageTypeColor = (type: MessageType) => {
    switch (type) {
      case 'lab-result': return 'bg-blue-100 text-blue-800';
      case 'prescription': return 'bg-orange-100 text-orange-800';
      case 'billing': return 'bg-purple-100 text-purple-800';
      case 'appointment': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMessageTypeLabel = (type: MessageType) => {
    switch (type) {
      case 'lab-result': return 'Lab Result';
      case 'prescription': return 'Prescription';
      case 'billing': return 'Billing';
      case 'appointment': return 'Appointment';
      default: return 'Message';
    }
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, isRead: true } : n)
    );
  };

  const handleDismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleNotificationAction = (notification: any) => {
    // Handle notification action (e.g., navigate to specific page)
    console.log("Notification action:", notification);
  };

  if (showProviderChat) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setShowProviderChat(false)} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Messages
          </Button>
        </div>
        <ProviderChat 
          onBack={() => setShowProviderChat(false)}
          // threadId will be available when patient has active consultation
          // For now, we'll leave it undefined until consultation system is connected
        />
      </div>
    );
  }

  if (showPartnerChats) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setShowPartnerChats(false)} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Messages
          </Button>
        </div>
        <PartnerChats />
      </div>
    );
  }

  if (showArchive) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setShowArchive(false)} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Messages
          </Button>
        </div>
        <MessageArchive />
      </div>
    );
  }

  if (showNotifications) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setShowNotifications(false)} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Messages
          </Button>
        </div>
        <MessageNotifications 
          notifications={notifications}
          onMarkAsRead={handleMarkAsRead}
          onDismiss={handleDismissNotification}
          onAction={handleNotificationAction}
        />
      </div>
    );
  }

  if (showNewMessage) {
    return (
      <NewMessageComposer 
        onBack={() => setShowNewMessage(false)}
        onSent={() => {
          setShowNewMessage(false);
          // Handle message sent
        }}
      />
    );
  }

  if (selectedConversation) {
    const conversation = mockMessages.filter(msg => msg.threadId === selectedConversation);
    return (
      <ConversationView 
        messages={conversation}
        onBack={() => setSelectedConversation(null)}
      />
    );
  }
  function getAllTabCount(messages: Message[], consultations: any[]) {
  return messages.length + consultations.length;
}


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <MessageSquare className="h-6 w-6" />
            Messages
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-2">
                {unreadCount} new
              </Badge>
            )}
          </h1>
          <p className="text-muted-foreground">Secure communication with your care team</p>
        </div>
        
        <div className="flex gap-2">
          <Button 
            variant="outline"
            onClick={() => setShowPartnerChats(true)} 
            className="gap-2"
          >
            <MessageSquare className="h-4 w-4" />
            Partner Chats
          </Button>
          <Button 
            variant="outline"
            onClick={() => setShowNotifications(true)} 
            className="gap-2"
          >
            <Bell className="h-4 w-4" />
            Notifications
            {notifications.filter(n => !n.isRead).length > 0 && (
              <Badge variant="destructive" className="ml-1">
                {notifications.filter(n => !n.isRead).length}
              </Badge>
            )}
          </Button>
          <Button 
            variant="outline"
            onClick={() => setShowArchive(true)} 
            className="gap-2"
          >
            Archive
          </Button>
          <Button onClick={() => setShowNewMessage(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            New Message
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search conversations by provider, pharmacy, lab, or subject..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Message Tabs */}
     <Tabs value={activeFilter} onValueChange={setActiveFilter} className="space-y-4">
  <TabsList className="grid w-full grid-cols-6">
    <TabsTrigger value="all">All ({allCount})</TabsTrigger>
    <TabsTrigger value="providers">Providers</TabsTrigger>
    <TabsTrigger value="pharmacy">Pharmacy</TabsTrigger>
    <TabsTrigger value="lab">Lab/Imaging</TabsTrigger>
    <TabsTrigger value="admin">Admin</TabsTrigger>
  </TabsList>

{/* All Messages + Consultations */}
<TabsContent value="all" className="space-y-6">
  <MyConsultationsList onCountChange={setAllCount} />
</TabsContent>


  {/* Providers Tab */}
  <TabsContent value="providers" className="space-y-4">
    <MyConsultationsList />
  </TabsContent>

  {/* Pharmacy Tab */}
  <TabsContent value="pharmacy" className="space-y-4">
    {/* Render Pharmacy messages if needed */}
  </TabsContent>

  {/* Lab/Imaging Tab */}
  <TabsContent value="lab" className="space-y-4">
    {/* Render Lab messages if needed */}
  </TabsContent>

  {/* Admin Tab */}
  <TabsContent value="admin" className="space-y-4">
    {/* Render Admin messages if needed */}
  </TabsContent>
</Tabs>

    </div>
  );
}