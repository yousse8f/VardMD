import { useState } from "react";
import { Card, CardContent } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { ScrollArea } from "../../ui/scroll-area";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import {
  MessageSquare,
  Send,
  Paperclip,
  Image as ImageIcon,
  Smile,
  MoreVertical,
  Users,
  Stethoscope,
  FlaskConical,
  Pill,
  Heart,
  Circle,
  CheckCheck,
  CheckCircle,
  Search,
  User,
  FileText
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { getPatientImage } from "../../../utils/patientImages";

interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'doctor' | 'nurse' | 'patient' | 'lab' | 'pharmacy';
  message: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
  attachment?: {
    type: 'image' | 'document' | 'lab-result' | 'prescription';
    url: string;
    name: string;
  };
}

interface ChatConversation {
  id: string;
  participantName: string;
  participantRole: 'doctor' | 'nurse' | 'patient' | 'lab' | 'pharmacy';
  participantId: string;
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  isOnline: boolean;
  avatar?: string;
}

const mockConversations: ChatConversation[] = [
  {
    id: 'CHAT001',
    participantName: 'Chidinma Eze',
    participantRole: 'patient',
    participantId: 'PT-2024-0234',
    lastMessage: 'Thank you doctor, I will take the medication as prescribed',
    lastMessageTime: new Date(2025, 9, 16, 14, 30),
    unreadCount: 0,
    isOnline: true
  },
  {
    id: 'CHAT002',
    participantName: 'Nurse Amaka Johnson',
    participantRole: 'nurse',
    participantId: 'NS-2024-0045',
    lastMessage: 'Patient vitals recorded. BP: 130/85, Temp: 36.8°C',
    lastMessageTime: new Date(2025, 9, 16, 13, 45),
    unreadCount: 2,
    isOnline: true
  },
  {
    id: 'CHAT003',
    participantName: 'VardMD Laboratory',
    participantRole: 'lab',
    participantId: 'LAB-2024-001',
    lastMessage: 'Lab results for Emeka Okonkwo are ready for review',
    lastMessageTime: new Date(2025, 9, 16, 12, 20),
    unreadCount: 1,
    isOnline: true
  },
  {
    id: 'CHAT004',
    participantName: 'MedPharm Pharmacy',
    participantRole: 'pharmacy',
    participantId: 'PHM-2024-003',
    lastMessage: 'Prescription dispensed for Fatima Abubakar',
    lastMessageTime: new Date(2025, 9, 16, 11, 15),
    unreadCount: 0,
    isOnline: false
  },
  {
    id: 'CHAT005',
    participantName: 'Dr. Chukwudi Mbah',
    participantRole: 'doctor',
    participantId: 'DR-2024-0012',
    lastMessage: 'Can you review the X-ray results for our mutual patient?',
    lastMessageTime: new Date(2025, 9, 16, 10, 30),
    unreadCount: 0,
    isOnline: false
  },
  {
    id: 'CHAT006',
    participantName: 'Emeka Okonkwo',
    participantRole: 'patient',
    participantId: 'PT-2024-0567',
    lastMessage: 'When will my lab results be available?',
    lastMessageTime: new Date(2025, 9, 15, 16, 45),
    unreadCount: 1,
    isOnline: false
  },
  {
    id: 'CHAT007',
    participantName: 'Nurse Bolaji Adewale',
    participantRole: 'nurse',
    participantId: 'NS-2024-0023',
    lastMessage: 'Patient in room 304 needs doctor review',
    lastMessageTime: new Date(2025, 9, 15, 15, 20),
    unreadCount: 0,
    isOnline: true
  },
  {
    id: 'CHAT008',
    participantName: 'HealthPlus Laboratory',
    participantRole: 'lab',
    participantId: 'LAB-2024-002',
    lastMessage: 'Urgent: Critical lab values for Adebayo Johnson',
    lastMessageTime: new Date(2025, 9, 15, 14, 10),
    unreadCount: 3,
    isOnline: true
  },
  {
    id: 'CHAT009',
    participantName: 'Blessing Okafor',
    participantRole: 'patient',
    participantId: 'PT-2024-0345',
    lastMessage: 'Good morning doctor, how are the test results?',
    lastMessageTime: new Date(2025, 9, 15, 9, 30),
    unreadCount: 0,
    isOnline: false
  },
  {
    id: 'CHAT010',
    participantName: 'PharmaCare Nigeria',
    participantRole: 'pharmacy',
    participantId: 'PHM-2024-001',
    lastMessage: 'Stock update: Lisinopril now available',
    lastMessageTime: new Date(2025, 9, 14, 17, 45),
    unreadCount: 0,
    isOnline: false
  }
];

const mockMessages: Record<string, ChatMessage[]> = {
  'CHAT001': [
    {
      id: 'MSG001',
      senderId: 'PT-2024-0234',
      senderName: 'Chidinma Eze',
      senderRole: 'patient',
      message: 'Good afternoon doctor. I wanted to discuss my recent blood pressure readings.',
      timestamp: new Date(2025, 9, 16, 14, 15),
      status: 'read'
    },
    {
      id: 'MSG002',
      senderId: 'DR-CURRENT',
      senderName: 'You',
      senderRole: 'doctor',
      message: 'Good afternoon Chidinma. Please share your recent readings with me.',
      timestamp: new Date(2025, 9, 16, 14, 17),
      status: 'read'
    },
    {
      id: 'MSG003',
      senderId: 'PT-2024-0234',
      senderName: 'Chidinma Eze',
      senderRole: 'patient',
      message: 'This morning it was 135/88. Yesterday it was 140/90.',
      timestamp: new Date(2025, 9, 16, 14, 20),
      status: 'read'
    },
    {
      id: 'MSG004',
      senderId: 'DR-CURRENT',
      senderName: 'You',
      senderRole: 'doctor',
      message: 'Thank you for monitoring. Your readings show slight elevation. Please continue your current medication and increase water intake. We\'ll review again in our upcoming video consultation.',
      timestamp: new Date(2025, 9, 16, 14, 25),
      status: 'read'
    },
    {
      id: 'MSG005',
      senderId: 'PT-2024-0234',
      senderName: 'Chidinma Eze',
      senderRole: 'patient',
      message: 'Thank you doctor, I will take the medication as prescribed',
      timestamp: new Date(2025, 9, 16, 14, 30),
      status: 'read'
    }
  ],
  'CHAT002': [
    {
      id: 'MSG006',
      senderId: 'NS-2024-0045',
      senderName: 'Nurse Amaka Johnson',
      senderRole: 'nurse',
      message: 'Good afternoon doctor. Patient Emeka Okonkwo has arrived for his appointment.',
      timestamp: new Date(2025, 9, 16, 13, 40),
      status: 'read'
    },
    {
      id: 'MSG007',
      senderId: 'NS-2024-0045',
      senderName: 'Nurse Amaka Johnson',
      senderRole: 'nurse',
      message: 'Patient vitals recorded. BP: 130/85, Temp: 36.8°C',
      timestamp: new Date(2025, 9, 16, 13, 45),
      status: 'delivered'
    }
  ],
  'CHAT003': [
    {
      id: 'MSG008',
      senderId: 'LAB-2024-001',
      senderName: 'VardMD Laboratory',
      senderRole: 'lab',
      message: 'Lab results for Emeka Okonkwo are ready for review',
      timestamp: new Date(2025, 9, 16, 12, 20),
      status: 'delivered',
      attachment: {
        type: 'lab-result',
        url: '/lab-results/emeka-okonkwo-cbc.pdf',
        name: 'Complete Blood Count - Emeka Okonkwo'
      }
    }
  ],
  'CHAT008': [
    {
      id: 'MSG009',
      senderId: 'LAB-2024-002',
      senderName: 'HealthPlus Laboratory',
      senderRole: 'lab',
      message: 'Urgent: Critical lab values for Adebayo Johnson',
      timestamp: new Date(2025, 9, 15, 14, 10),
      status: 'delivered'
    },
    {
      id: 'MSG010',
      senderId: 'LAB-2024-002',
      senderName: 'HealthPlus Laboratory',
      senderRole: 'lab',
      message: 'Creatinine: 3.2 mg/dL (High)',
      timestamp: new Date(2025, 9, 15, 14, 11),
      status: 'delivered'
    },
    {
      id: 'MSG011',
      senderId: 'LAB-2024-002',
      senderName: 'HealthPlus Laboratory',
      senderRole: 'lab',
      message: 'Please review immediately',
      timestamp: new Date(2025, 9, 15, 14, 12),
      status: 'delivered'
    }
  ]
};

export function InternalChat() {
  const [selectedConversation, setSelectedConversation] = useState<ChatConversation | null>(null);
  const [chatMessage, setChatMessage] = useState('');
  const [chatSearchQuery, setChatSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  const filterConversations = () => {
    let filtered = mockConversations;
    
    if (roleFilter !== 'all') {
      filtered = filtered.filter(conv => conv.participantRole === roleFilter);
    }
    
    if (chatSearchQuery) {
      filtered = filtered.filter(conv =>
        conv.participantName.toLowerCase().includes(chatSearchQuery.toLowerCase()) ||
        conv.lastMessage.toLowerCase().includes(chatSearchQuery.toLowerCase())
      );
    }
    
    return filtered;
  };

  const getRoleIcon = (role: string) => {
    const icons = {
      doctor: Stethoscope,
      nurse: Heart,
      patient: User,
      lab: FlaskConical,
      pharmacy: Pill
    };
    return icons[role as keyof typeof icons] || User;
  };

  const getRoleColor = (role: string) => {
    const colors = {
      doctor: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
      nurse: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
      patient: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
      lab: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
      pharmacy: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300'
    };
    return colors[role as keyof typeof colors] || colors.patient;
  };

  const handleSendChatMessage = () => {
    if (!chatMessage.trim() || !selectedConversation) return;
    
    toast.success('Message sent');
    setChatMessage('');
  };

  const totalUnread = mockConversations.reduce((sum, conv) => sum + conv.unreadCount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <MessageSquare className="h-6 w-6 text-primary" />
          Internal Chat
        </h2>
        <p className="text-muted-foreground mt-1">
          Communicate seamlessly with doctors, nurses, patients, labs, and pharmacy
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/50 dark:to-purple-900/30">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 dark:text-purple-400 font-medium">Patients</p>
                <p className="text-3xl font-bold text-purple-700 dark:text-purple-300 mt-1">
                  {mockConversations.filter(c => c.participantRole === 'patient').length}
                </p>
              </div>
              <User className="h-10 w-10 text-purple-500 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/50 dark:to-emerald-900/30">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">Nurses</p>
                <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-300 mt-1">
                  {mockConversations.filter(c => c.participantRole === 'nurse').length}
                </p>
              </div>
              <Heart className="h-10 w-10 text-emerald-500 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Doctors</p>
                <p className="text-3xl font-bold text-blue-700 dark:text-blue-300 mt-1">
                  {mockConversations.filter(c => c.participantRole === 'doctor').length}
                </p>
              </div>
              <Stethoscope className="h-10 w-10 text-blue-500 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-amber-600 dark:text-amber-400 font-medium">Laboratory</p>
                <p className="text-3xl font-bold text-amber-700 dark:text-amber-300 mt-1">
                  {mockConversations.filter(c => c.participantRole === 'lab').length}
                </p>
              </div>
              <FlaskConical className="h-10 w-10 text-amber-500 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-pink-200 dark:border-pink-800 bg-gradient-to-br from-pink-50 to-pink-100/50 dark:from-pink-950/50 dark:to-pink-900/30">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-pink-600 dark:text-pink-400 font-medium">Pharmacy</p>
                <p className="text-3xl font-bold text-pink-700 dark:text-pink-300 mt-1">
                  {mockConversations.filter(c => c.participantRole === 'pharmacy').length}
                </p>
              </div>
              <Pill className="h-10 w-10 text-pink-500 opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Chat Interface */}
      <Card className="border-2">
        <CardContent className="p-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 h-[700px]">
            {/* Conversations List */}
            <div className="border-r border-border">
              <div className="p-4 border-b space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Conversations
                  </h3>
                  {totalUnread > 0 && (
                    <Badge variant="destructive" className="animate-pulse">
                      {totalUnread} new
                    </Badge>
                  )}
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search conversations..."
                    value={chatSearchQuery}
                    onChange={(e) => setChatSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={roleFilter} onValueChange={setRoleFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="patient">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Patients
                      </div>
                    </SelectItem>
                    <SelectItem value="nurse">
                      <div className="flex items-center gap-2">
                        <Heart className="h-4 w-4" />
                        Nurses
                      </div>
                    </SelectItem>
                    <SelectItem value="doctor">
                      <div className="flex items-center gap-2">
                        <Stethoscope className="h-4 w-4" />
                        Doctors
                      </div>
                    </SelectItem>
                    <SelectItem value="lab">
                      <div className="flex items-center gap-2">
                        <FlaskConical className="h-4 w-4" />
                        Laboratory
                      </div>
                    </SelectItem>
                    <SelectItem value="pharmacy">
                      <div className="flex items-center gap-2">
                        <Pill className="h-4 w-4" />
                        Pharmacy
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <ScrollArea className="h-[calc(700px-200px)]">
                <div className="divide-y">
                  {filterConversations().map((conversation) => {
                    const RoleIcon = getRoleIcon(conversation.participantRole);
                    return (
                      <button
                        key={conversation.id}
                        onClick={() => setSelectedConversation(conversation)}
                        className={`w-full p-4 text-left hover:bg-muted/50 transition-colors ${
                          selectedConversation?.id === conversation.id ? 'bg-muted' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative">
                            <Avatar className="h-12 w-12 border-2 border-background">
                              <AvatarImage src={getPatientImage(conversation.participantName)} />
                              <AvatarFallback className={getRoleColor(conversation.participantRole)}>
                                <RoleIcon className="h-5 w-5" />
                              </AvatarFallback>
                            </Avatar>
                            {conversation.isOnline && (
                              <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-background" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <p className="font-semibold truncate">{conversation.participantName}</p>
                              {conversation.unreadCount > 0 && (
                                <Badge variant="destructive" className="ml-2 h-5 min-w-5 px-1.5 text-xs">
                                  {conversation.unreadCount}
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline" className={`${getRoleColor(conversation.participantRole)} text-xs px-1.5 py-0`}>
                                {conversation.participantRole}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {conversation.participantId}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {conversation.lastMessageTime.toLocaleString('en-NG', {
                                hour: '2-digit',
                                minute: '2-digit',
                                day: 'numeric',
                                month: 'short'
                              })}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </ScrollArea>
            </div>

            {/* Chat Area */}
            <div className="lg:col-span-2 flex flex-col">
              {selectedConversation ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b flex items-center justify-between bg-muted/30">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12 border-2 border-primary/20">
                        <AvatarImage src={getPatientImage(selectedConversation.participantName)} />
                        <AvatarFallback className={getRoleColor(selectedConversation.participantRole)}>
                          {selectedConversation.participantName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold flex items-center gap-2">
                          {selectedConversation.participantName}
                          {selectedConversation.isOnline && (
                            <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                              <Circle className="h-2 w-2 fill-current" />
                              Online
                            </span>
                          )}
                        </h4>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className={`${getRoleColor(selectedConversation.participantRole)} text-xs`}>
                            {selectedConversation.participantRole}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {selectedConversation.participantId}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-5 w-5" />
                    </Button>
                  </div>

                  {/* Messages */}
                  <ScrollArea className="flex-1 p-4">
                    <div className="space-y-4">
                      {(mockMessages[selectedConversation.id] || []).map((message) => {
                        const isCurrentUser = message.senderId === 'DR-CURRENT';
                        return (
                          <div
                            key={message.id}
                            className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
                          >
                            <div className={`max-w-[70%] space-y-1`}>
                              {!isCurrentUser && (
                                <div className="flex items-center gap-2 mb-1">
                                  <Badge variant="outline" className={`${getRoleColor(message.senderRole)} text-xs`}>
                                    {message.senderName}
                                  </Badge>
                                </div>
                              )}
                              <div
                                className={`p-3 rounded-lg ${
                                  isCurrentUser
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted'
                                }`}
                              >
                                <p className="text-sm">{message.message}</p>
                                {message.attachment && (
                                  <div className="mt-2 p-2 bg-background/20 rounded border border-border/50 flex items-center gap-2">
                                    <FileText className="h-4 w-4" />
                                    <span className="text-xs truncate">{message.attachment.name}</span>
                                  </div>
                                )}
                              </div>
                              <div className={`flex items-center gap-1 text-xs text-muted-foreground ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                                <span>
                                  {message.timestamp.toLocaleTimeString('en-NG', {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </span>
                                {isCurrentUser && (
                                  <>
                                    {message.status === 'read' && <CheckCheck className="h-3 w-3 text-blue-500" />}
                                    {message.status === 'delivered' && <CheckCheck className="h-3 w-3" />}
                                    {message.status === 'sent' && <CheckCircle className="h-3 w-3" />}
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </ScrollArea>

                  {/* Message Input */}
                  <div className="p-4 border-t">
                    <div className="flex items-end gap-2">
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-9 w-9">
                          <Paperclip className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-9 w-9">
                          <ImageIcon className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-9 w-9">
                          <Smile className="h-4 w-4" />
                        </Button>
                      </div>
                      <Textarea
                        placeholder="Type a message..."
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendChatMessage();
                          }
                        }}
                        className="min-h-[44px] max-h-32 resize-none"
                        rows={1}
                      />
                      <Button 
                        onClick={handleSendChatMessage}
                        disabled={!chatMessage.trim()}
                        className="h-11"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center bg-muted/20">
                  <div className="text-center">
                    <MessageSquare className="h-20 w-20 mx-auto mb-4 text-muted-foreground opacity-30" />
                    <p className="text-lg font-medium text-muted-foreground">Select a conversation</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Choose a conversation from the list to start messaging
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
