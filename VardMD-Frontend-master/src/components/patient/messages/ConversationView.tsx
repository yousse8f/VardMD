import { useState } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { 
  ArrowLeft,
  Send,
  Paperclip,
  Download,
  Phone,
  Video,
  Calendar,
  Pill,
  FlaskConical,
  User,
  Check,
  CheckCheck,
  Clock,
  Image,
  FileText
} from "lucide-react";

type MessageStatus = 'unread' | 'read' | 'archived';
type MessageType = 'general' | 'lab-result' | 'prescription' | 'billing' | 'appointment' | 'system';
type SenderType = 'provider' | 'nurse' | 'pharmacy' | 'lab' | 'admin' | 'system' | 'patient';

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
  linkedRecordId?: string;
}

interface ConversationMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: SenderType;
  message: string;
  timestamp: string;
  isFromPatient: boolean;
  attachments?: {
    id: string;
    name: string;
    type: 'image' | 'pdf' | 'document';
    size: string;
    url: string;
  }[];
  readStatus: 'sent' | 'delivered' | 'read';
}

interface ConversationViewProps {
  messages: Message[];
  onBack: () => void;
}

// Mock conversation data
const getConversationMessages = (threadId: string): ConversationMessage[] => {
  const conversations: { [key: string]: ConversationMessage[] } = {
    thread_001: [
      {
        id: "conv_001",
        senderId: "dr_001",
        senderName: "Dr. Adebayo Okafor",
        senderRole: "provider",
        message: "Hello Adebayo, I wanted to follow up on your recent blood pressure readings. The results from your last visit show good control.",
        timestamp: "Today 10:30 AM",
        isFromPatient: false,
        readStatus: "read"
      },
      {
        id: "conv_002",
        senderId: "patient_001",
        senderName: "Adebayo Ogundimu",
        senderRole: "patient",
        message: "Thank you Dr. Okafor. I've been taking my medication as prescribed. Should I continue with the same dosage?",
        timestamp: "Today 11:15 AM",
        isFromPatient: true,
        readStatus: "read"
      },
      {
        id: "conv_003",
        senderId: "dr_001",
        senderName: "Dr. Adebayo Okafor",
        senderRole: "provider",
        message: "Yes, continue with the current Lisinopril 10mg daily. Your blood pressure readings look good. Keep monitoring at home and send me your weekly readings.",
        timestamp: "Today 2:45 PM",
        isFromPatient: false,
        readStatus: "delivered"
      }
    ],
    thread_002: [
      {
        id: "conv_004",
        senderId: "lab_001",
        senderName: "Lagos Medical Laboratory",
        senderRole: "lab",
        message: "Your Complete Blood Count (CBC) results are now available. All values are within normal range.",
        timestamp: "Today 8:00 AM",
        isFromPatient: false,
        attachments: [
          {
            id: "att_001",
            name: "CBC_Results_Aug2025.pdf",
            type: "pdf",
            size: "245 KB",
            url: "#"
          }
        ],
        readStatus: "delivered"
      }
    ],
    thread_003: [
      {
        id: "conv_005",
        senderId: "pharmacy_001",
        senderName: "HealthPlus Pharmacy",
        senderRole: "pharmacy",
        message: "Your Lisinopril prescription is ready for pickup at our Victoria Island location. Please bring a valid ID.",
        timestamp: "Yesterday 4:30 PM",
        isFromPatient: false,
        readStatus: "read"
      },
      {
        id: "conv_006",
        senderId: "patient_001",
        senderName: "Adebayo Ogundimu",
        senderRole: "patient",
        message: "Thank you! What are your operating hours today?",
        timestamp: "Yesterday 5:15 PM",
        isFromPatient: true,
        readStatus: "read"
      },
      {
        id: "conv_007",
        senderId: "pharmacy_001",
        senderName: "HealthPlus Pharmacy",
        senderRole: "pharmacy",
        message: "We're open until 8:00 PM today. You can also call us at +234-1-234-5678 if you need directions.",
        timestamp: "Yesterday 5:20 PM",
        isFromPatient: false,
        readStatus: "read"
      }
    ]
  };
  
  return conversations[threadId] || [];
};

export function ConversationView({ messages, onBack }: ConversationViewProps) {
  const [newMessage, setNewMessage] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  
  const primaryMessage = messages[0];
  const conversationMessages = getConversationMessages(primaryMessage.threadId);
  
  const getSenderIcon = (role: SenderType) => {
    switch (role) {
      case 'provider':
        return <User className="h-4 w-4 text-primary" />;
      case 'nurse':
        return <User className="h-4 w-4 text-green-600" />;
      case 'pharmacy':
        return <Pill className="h-4 w-4 text-orange-600" />;
      case 'lab':
        return <FlaskConical className="h-4 w-4 text-blue-600" />;
      case 'patient':
        return <User className="h-4 w-4 text-purple-600" />;
      default:
        return <User className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getReadStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return <Check className="h-3 w-3 text-muted-foreground" />;
      case 'delivered':
        return <CheckCheck className="h-3 w-3 text-muted-foreground" />;
      case 'read':
        return <CheckCheck className="h-3 w-3 text-blue-600" />;
      default:
        return <Clock className="h-3 w-3 text-muted-foreground" />;
    }
  };

  const getAttachmentIcon = (type: string) => {
    switch (type) {
      case 'image':
        return <Image className="h-4 w-4" />;
      case 'pdf':
      case 'document':
        return <FileText className="h-4 w-4" />;
      default:
        return <Paperclip className="h-4 w-4" />;
    }
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Handle message sending logic here
      console.log("Sending message:", newMessage);
      setNewMessage("");
    }
  };

  const handleFileUpload = () => {
    setIsUploading(true);
    // Handle file upload logic here
    setTimeout(() => setIsUploading(false), 2000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-200px)]">
      {/* Header */}
      <div className="flex items-center gap-4 pb-4 border-b">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Messages
        </Button>
        
        <div className="flex-1">
          <div className="flex items-center gap-2">
            {getSenderIcon(primaryMessage.senderRole)}
            <h2>{primaryMessage.senderName}</h2>
            {primaryMessage.senderSpecialty && (
              <Badge variant="outline">{primaryMessage.senderSpecialty}</Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{primaryMessage.subject}</p>
        </div>
        
        <div className="flex gap-2">
          {primaryMessage.senderRole === 'provider' && (
            <>
              <Button variant="outline" size="sm" className="gap-2">
                <Phone className="h-4 w-4" />
                Call
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Video className="h-4 w-4" />
                Video Call
              </Button>
            </>
          )}
          <Button variant="outline" size="sm" className="gap-2">
            <Calendar className="h-4 w-4" />
            Schedule
          </Button>
        </div>
      </div>

      {/* Quick Actions for Special Message Types */}
      {primaryMessage.type !== 'general' && (
        <div className="py-4">
          <Card className="border-dashed">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {primaryMessage.type === 'lab-result' && <FlaskConical className="h-5 w-5 text-blue-600" />}
                  {primaryMessage.type === 'prescription' && <Pill className="h-5 w-5 text-orange-600" />}
                  <div>
                    <h4 className="font-medium">
                      {primaryMessage.type === 'lab-result' && 'Lab Results Available'}
                      {primaryMessage.type === 'prescription' && 'Prescription Update'}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {primaryMessage.type === 'lab-result' && 'View your test results in My Health'}
                      {primaryMessage.type === 'prescription' && 'Track your prescription status'}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  View in My Health
                  <ArrowLeft className="h-3 w-3 rotate-180" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 py-4">
        {conversationMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.isFromPatient ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[70%] ${msg.isFromPatient ? 'order-1' : 'order-2'}`}>
              <div
                className={`p-3 rounded-lg ${
                  msg.isFromPatient
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {!msg.isFromPatient && getSenderIcon(msg.senderRole)}
                  <span className="text-xs font-medium">
                    {msg.isFromPatient ? 'You' : msg.senderName}
                  </span>
                </div>
                
                <p className="text-sm leading-relaxed">{msg.message}</p>
                
                {/* Attachments */}
                {msg.attachments && msg.attachments.length > 0 && (
                  <div className="mt-2 space-y-2">
                    {msg.attachments.map((attachment) => (
                      <div
                        key={attachment.id}
                        className={`flex items-center gap-2 p-2 rounded border ${
                          msg.isFromPatient ? 'border-primary-foreground/20' : 'border-border'
                        }`}
                      >
                        {getAttachmentIcon(attachment.type)}
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium truncate">{attachment.name}</p>
                          <p className="text-xs opacity-70">{attachment.size}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className={`p-1 h-6 w-6 ${
                            msg.isFromPatient ? 'text-primary-foreground' : ''
                          }`}
                        >
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs opacity-70">{msg.timestamp}</span>
                  {msg.isFromPatient && (
                    <div className="flex items-center gap-1">
                      {getReadStatusIcon(msg.readStatus)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="border-t pt-4">
        <div className="flex gap-2">
          <div className="flex-1">
            <Textarea
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="min-h-[80px] resize-none"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleFileUpload}
              disabled={isUploading}
              className="p-2"
            >
              <Paperclip className="h-4 w-4" />
            </Button>
            <Button
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              className="p-2"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
          <span>Press Enter to send, Shift+Enter for new line</span>
          <span>Messages are encrypted and secure</span>
        </div>
      </div>
    </div>
  );
}