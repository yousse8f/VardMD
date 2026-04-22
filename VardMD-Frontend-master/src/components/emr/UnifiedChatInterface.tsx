import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import {
  MessageSquare,
  Send,
  Paperclip,
  Smile,
  Phone,
  Video,
  MoreVertical,
  X,
  Search,
  Users,
  Clock
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { getPatientImage } from "../../utils/patientImages";

interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'doctor' | 'nurse' | 'patient' | 'pharmacist' | 'lab-tech';
  message: string;
  timestamp: string;
  attachments?: string[];
  read: boolean;
}

interface ChatConversation {
  id: string;
  patientName: string;
  patientId: string;
  participants: {
    id: string;
    name: string;
    role: string;
    online: boolean;
  }[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

const mockConversations: ChatConversation[] = [
  {
    id: 'CHAT001',
    patientName: 'Adaeze Nwosu',
    patientId: 'PT-2024-0234',
    participants: [
      { id: 'DOC001', name: 'Dr. Olumide Adeyemi', role: 'Doctor', online: true },
      { id: 'NUR001', name: 'Nurse Blessing Eze', role: 'Nurse', online: true },
      { id: 'PAT001', name: 'Adaeze Nwosu', role: 'Patient', online: false },
      { id: 'PHAR001', name: 'Pharmacist Aisha Mohammed', role: 'Pharmacist', online: true }
    ],
    lastMessage: 'Patient requesting prescription refill',
    lastMessageTime: '2025-10-15T14:30:00',
    unreadCount: 2
  },
  {
    id: 'CHAT002',
    patientName: 'Ibrahim Yusuf',
    patientId: 'PT-2024-0123',
    participants: [
      { id: 'DOC001', name: 'Dr. Olumide Adeyemi', role: 'Doctor', online: true },
      { id: 'PAT002', name: 'Ibrahim Yusuf', role: 'Patient', online: true }
    ],
    lastMessage: 'Thank you doctor, feeling much better',
    lastMessageTime: '2025-10-15T13:15:00',
    unreadCount: 0
  }
];

const mockMessages: ChatMessage[] = [
  {
    id: 'MSG001',
    senderId: 'PAT001',
    senderName: 'Adaeze Nwosu',
    senderRole: 'patient',
    message: 'Good afternoon Doctor. I need to refill my blood pressure medication.',
    timestamp: '2025-10-15T14:20:00',
    read: true
  },
  {
    id: 'MSG002',
    senderId: 'DOC001',
    senderName: 'Dr. Olumide Adeyemi',
    senderRole: 'doctor',
    message: 'Good afternoon Adaeze. How have your blood pressure readings been lately?',
    timestamp: '2025-10-15T14:22:00',
    read: true
  },
  {
    id: 'MSG003',
    senderId: 'PAT001',
    senderName: 'Adaeze Nwosu',
    senderRole: 'patient',
    message: 'They have been stable. Averaging 130/85 in the mornings.',
    timestamp: '2025-10-15T14:24:00',
    read: true
  },
  {
    id: 'MSG004',
    senderId: 'NUR001',
    senderName: 'Nurse Blessing Eze',
    senderRole: 'nurse',
    message: 'I just checked her latest vitals from yesterday - 128/82, HR: 76, looking good.',
    timestamp: '2025-10-15T14:26:00',
    read: true
  },
  {
    id: 'MSG005',
    senderId: 'DOC001',
    senderName: 'Dr. Olumide Adeyemi',
    senderRole: 'doctor',
    message: 'Excellent. I will send the prescription to pharmacy now. @Pharmacist Aisha please prepare 30-day supply of Amlodipine 5mg.',
    timestamp: '2025-10-15T14:28:00',
    read: true
  },
  {
    id: 'MSG006',
    senderId: 'PHAR001',
    senderName: 'Pharmacist Aisha Mohammed',
    senderRole: 'pharmacist',
    message: 'Received. Prescription is ready for pickup at Pharmacy Counter 2.',
    timestamp: '2025-10-15T14:30:00',
    read: false
  }
];

interface UnifiedChatInterfaceProps {
  patientId?: string;
  onClose?: () => void;
}

export function UnifiedChatInterface({ patientId, onClose }: UnifiedChatInterfaceProps) {
  const [selectedConversation, setSelectedConversation] = useState<ChatConversation | null>(
    mockConversations[0]
  );
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const getRoleBadgeColor = (role: string) => {
    const colors = {
      doctor: 'bg-blue-500',
      nurse: 'bg-green-500',
      patient: 'bg-purple-500',
      pharmacist: 'bg-orange-500',
      'lab-tech': 'bg-cyan-500'
    };
    return colors[role as keyof typeof colors] || 'bg-gray-500';
  };

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedConversation) return;

    const newMessage: ChatMessage = {
      id: `MSG${Date.now()}`,
      senderId: 'DOC001',
      senderName: 'Dr. Olumide Adeyemi',
      senderRole: 'doctor',
      message: messageInput,
      timestamp: new Date().toISOString(),
      read: false
    };

    setMessages([...messages, newMessage]);
    setMessageInput('');
    toast.success('Message sent');
  };

  const filteredConversations = mockConversations.filter(conv =>
    conv.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.patientId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-[calc(100vh-120px)] bg-background rounded-lg border">
      {/* Conversations List */}
      <div className="w-80 border-r flex flex-col">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Messages
            </h3>
            {onClose && (
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {filteredConversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv)}
                className={`w-full p-3 rounded-lg text-left transition-colors ${
                  selectedConversation?.id === conv.id
                    ? 'bg-primary/10 border-l-2 border-primary'
                    : 'hover:bg-muted'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <img
                      src={getPatientImage(conv.patientName)}
                      alt={conv.patientName}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    {conv.unreadCount > 0 && (
                      <div className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full flex items-center justify-center">
                        <span className="text-xs text-white font-medium">{conv.unreadCount}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-sm truncate">{conv.patientName}</p>
                      <span className="text-xs text-muted-foreground">
                        {new Date(conv.lastMessageTime).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{conv.lastMessage}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {conv.participants.slice(0, 3).map(p => (
                        <Badge key={p.id} variant="outline" className="text-xs px-1 py-0">
                          {p.role}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedConversation ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={getPatientImage(selectedConversation.patientName)}
                    alt={selectedConversation.patientName}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{selectedConversation.patientName}</h4>
                    <p className="text-sm text-muted-foreground">{selectedConversation.patientId}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Video className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Participants */}
              <div className="flex items-center gap-2 mt-3">
                <Users className="h-4 w-4 text-muted-foreground" />
                <div className="flex items-center gap-2 flex-wrap">
                  {selectedConversation.participants.map(p => (
                    <div key={p.id} className="flex items-center gap-1">
                      <div className={`h-2 w-2 rounded-full ${p.online ? 'bg-green-500' : 'bg-gray-400'}`} />
                      <span className="text-xs text-muted-foreground">{p.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((msg) => {
                  const isOwnMessage = msg.senderId === 'DOC001';
                  
                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${isOwnMessage ? 'flex-row-reverse' : 'flex-row'}`}
                    >
                      <img
                        src={getPatientImage(msg.senderName)}
                        alt={msg.senderName}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                      <div className={`flex-1 max-w-md ${isOwnMessage ? 'items-end' : 'items-start'} flex flex-col`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">{msg.senderName}</span>
                          <Badge className={`${getRoleBadgeColor(msg.senderRole)} text-white text-xs`}>
                            {msg.senderRole}
                          </Badge>
                        </div>
                        <div
                          className={`rounded-lg p-3 ${
                            isOwnMessage
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted'
                          }`}
                        >
                          <p className="text-sm">{msg.message}</p>
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          <Clock className="h-3 w-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">
                            {new Date(msg.timestamp).toLocaleTimeString([], { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Input
                  placeholder="Type a message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  className="flex-1"
                />
                <Button variant="ghost" size="sm">
                  <Smile className="h-4 w-4" />
                </Button>
                <Button onClick={handleSendMessage} disabled={!messageInput.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageSquare className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">Select a conversation to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
