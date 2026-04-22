import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Badge } from '../../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../../ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { ScrollArea } from '../../ui/scroll-area';
import { 
  Search, 
  Hospital, 
  Stethoscope, 
  FlaskConical, 
  Scan,
  Phone,
  Video,
  Paperclip,
  Send,
  CheckCheck,
  Clock,
  FileText,
  Download,
  ExternalLink,
  Shield,
  Building2,
  MapPin,
  Calendar,
  ChevronLeft
} from 'lucide-react';
import { ChatSession, PartnerType } from '../../../types/chat';
import { Separator } from '../../ui/separator';
import { toast } from 'sonner@2.0.3';

// Mock data for partner chats
const mockPartnerChats: ChatSession[] = [
  {
    chat_id: 'chat-001',
    patient_id: 'pat-001',
    patient_name: 'Chioma Okonkwo',
    provider_id: 'prov-001',
    provider_name: 'Lagos University Teaching Hospital',
    partner_type: 'hospital',
    is_vardmd_partner: true,
    timestamp_start: new Date('2025-10-17T10:30:00'),
    timestamp_end: new Date('2025-10-17T11:15:00'),
    linked_emr_record: 'emr-12345',
    unread_count: 0,
    status: 'closed',
    last_message: 'Thank you for your consultation. Your prescription has been sent.',
    metadata: {
      consultation_type: 'Cardiology',
      specialty: 'Cardiology',
      location: 'Idi-Araba, Lagos',
      accreditation_badge: 'VardMD Verified Partner'
    },
    messages: [
      {
        id: 'msg-001',
        sender: 'patient',
        senderName: 'Chioma Okonkwo',
        senderId: 'pat-001',
        content: 'Good morning, I need to discuss my recent test results.',
        timestamp: new Date('2025-10-17T10:30:00'),
        isRead: true
      },
      {
        id: 'msg-002',
        sender: 'provider',
        senderName: 'Dr. Adebayo Okafor',
        senderId: 'doc-001',
        content: 'Good morning Chioma. I\'ve reviewed your ECG results. Let\'s discuss them.',
        timestamp: new Date('2025-10-17T10:32:00'),
        isRead: true
      },
      {
        id: 'msg-003',
        sender: 'provider',
        senderName: 'Dr. Adebayo Okafor',
        senderId: 'doc-001',
        content: 'Your results show some irregularities. I\'m prescribing medication and scheduling a follow-up.',
        timestamp: new Date('2025-10-17T10:45:00'),
        isRead: true,
        attachments: [
          {
            id: 'att-001',
            name: 'ECG_Results_Oct2025.pdf',
            type: 'lab-result',
            url: '#',
            size: 245000,
            uploadedAt: new Date('2025-10-17T10:45:00')
          },
          {
            id: 'att-002',
            name: 'Prescription_Cardiology.pdf',
            type: 'prescription',
            url: '#',
            size: 128000,
            uploadedAt: new Date('2025-10-17T10:45:00')
          }
        ]
      }
    ]
  },
  {
    chat_id: 'chat-002',
    patient_id: 'pat-001',
    patient_name: 'Chioma Okonkwo',
    provider_id: 'prov-002',
    provider_name: 'MedPlus Pharmacy',
    partner_type: 'pharmacy',
    is_vardmd_partner: true,
    timestamp_start: new Date('2025-10-18T14:20:00'),
    unread_count: 2,
    status: 'active',
    last_message: 'Your prescription is ready for pickup',
    metadata: {
      location: 'Ikeja, Lagos',
      accreditation_badge: 'VardMD Verified Partner'
    },
    messages: [
      {
        id: 'msg-004',
        sender: 'patient',
        senderName: 'Chioma Okonkwo',
        senderId: 'pat-001',
        content: 'Hello, I have a prescription from Dr. Okafor. Is the medication available?',
        timestamp: new Date('2025-10-18T14:20:00'),
        isRead: true
      },
      {
        id: 'msg-005',
        sender: 'provider',
        senderName: 'Pharmacist Kemi Bakare',
        senderId: 'pharm-001',
        content: 'Yes, we have all the medications. Total cost is ₦15,500. Would you like us to prepare it?',
        timestamp: new Date('2025-10-18T14:25:00'),
        isRead: false
      },
      {
        id: 'msg-006',
        sender: 'provider',
        senderName: 'Pharmacist Kemi Bakare',
        senderId: 'pharm-001',
        content: 'Your prescription is ready for pickup. We\'re open until 8 PM today.',
        timestamp: new Date('2025-10-18T15:10:00'),
        isRead: false
      }
    ]
  },
  {
    chat_id: 'chat-003',
    patient_id: 'pat-001',
    patient_name: 'Chioma Okonkwo',
    provider_id: 'prov-003',
    provider_name: 'Zenith Medical Lab',
    partner_type: 'lab',
    is_vardmd_partner: false,
    timestamp_start: new Date('2025-10-16T09:00:00'),
    timestamp_end: new Date('2025-10-16T09:30:00'),
    unread_count: 0,
    status: 'closed',
    last_message: 'Lab results have been sent to your portal',
    metadata: {
      location: 'Victoria Island, Lagos'
    },
    messages: [
      {
        id: 'msg-007',
        sender: 'patient',
        senderName: 'Chioma Okonkwo',
        senderId: 'pat-001',
        content: 'I need to book a lipid profile test. What are your available times?',
        timestamp: new Date('2025-10-16T09:00:00'),
        isRead: true
      },
      {
        id: 'msg-008',
        sender: 'provider',
        senderName: 'Lab Manager',
        senderId: 'lab-001',
        content: 'We have slots available today at 11 AM and 3 PM. Test costs ₦8,500.',
        timestamp: new Date('2025-10-16T09:05:00'),
        isRead: true
      }
    ]
  }
];

export default function PartnerChats() {
  const [selectedChat, setSelectedChat] = useState<ChatSession | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | PartnerType>('all');
  const [newMessage, setNewMessage] = useState('');

  const getPartnerIcon = (type: PartnerType) => {
    switch (type) {
      case 'hospital':
        return <Hospital className="h-4 w-4" />;
      case 'pharmacy':
        return <Stethoscope className="h-4 w-4" />;
      case 'lab':
        return <FlaskConical className="h-4 w-4" />;
      case 'radiology':
        return <Scan className="h-4 w-4" />;
    }
  };

  const getPartnerColor = (type: PartnerType) => {
    switch (type) {
      case 'hospital':
        return 'text-blue-600 dark:text-blue-400';
      case 'pharmacy':
        return 'text-green-600 dark:text-green-400';
      case 'lab':
        return 'text-purple-600 dark:text-purple-400';
      case 'radiology':
        return 'text-orange-600 dark:text-orange-400';
    }
  };

  const filteredChats = mockPartnerChats.filter(chat => {
    const matchesSearch = 
      chat.provider_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.last_message?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || chat.partner_type === filterType;
    return matchesSearch && matchesType;
  });

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedChat) return;
    
    toast.success('Message sent successfully');
    setNewMessage('');
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-NG', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-NG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  if (selectedChat) {
    return (
      <div className="h-[calc(100vh-200px)] flex flex-col">
        {/* Chat Header */}
        <div className="border-b p-4 bg-card">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setSelectedChat(null)}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Avatar className="h-10 w-10">
                <AvatarFallback className={getPartnerColor(selectedChat.partner_type)}>
                  {getPartnerIcon(selectedChat.partner_type)}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-medium">{selectedChat.provider_name}</h3>
                  {selectedChat.is_vardmd_partner && (
                    <Badge variant="secondary" className="text-xs">
                      <Shield className="h-3 w-3 mr-1" />
                      VardMD Partner
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {selectedChat.metadata?.specialty || selectedChat.partner_type}
                  {selectedChat.metadata?.location && ` • ${selectedChat.metadata.location}`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <Phone className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Video className="h-4 w-4" />
              </Button>
              {selectedChat.linked_emr_record && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => toast.info('Opening EMR record...')}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  View EMR
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="flex-1 flex">
          {/* Messages Area */}
          <div className="flex-1 flex flex-col">
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {selectedChat.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'patient' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] ${message.sender === 'patient' ? 'order-2' : 'order-1'}`}>
                      {message.sender !== 'patient' && (
                        <p className="text-xs text-muted-foreground mb-1">{message.senderName}</p>
                      )}
                      <div
                        className={`rounded-lg p-3 ${
                          message.sender === 'patient'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        
                        {message.attachments && message.attachments.length > 0 && (
                          <div className="mt-2 space-y-2">
                            {message.attachments.map((attachment) => (
                              <div
                                key={attachment.id}
                                className={`flex items-center gap-2 p-2 rounded ${
                                  message.sender === 'patient'
                                    ? 'bg-primary-foreground/10'
                                    : 'bg-background'
                                }`}
                              >
                                <FileText className="h-4 w-4" />
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs truncate">{attachment.name}</p>
                                  <p className="text-xs opacity-70">
                                    {(attachment.size / 1024).toFixed(0)} KB
                                  </p>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-6 w-6 p-0"
                                  onClick={() => toast.info('Downloading file...')}
                                >
                                  <Download className="h-3 w-3" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}
                        
                        <div className="flex items-center gap-1 mt-1">
                          <span className="text-xs opacity-70">{formatTime(message.timestamp)}</span>
                          {message.sender === 'patient' && message.isRead && (
                            <CheckCheck className="h-3 w-3 opacity-70" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="border-t p-4">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Input
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  className="flex-1"
                />
                <Button onClick={handleSendMessage}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Side Panel - Chat Metadata */}
          <div className="w-80 border-l p-4 bg-muted/30">
            <ScrollArea className="h-full">
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-3">Chat Information</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-muted-foreground">Started</p>
                        <p>{formatDate(selectedChat.timestamp_start)}</p>
                      </div>
                    </div>
                    {selectedChat.timestamp_end && (
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-muted-foreground">Ended</p>
                          <p>{formatDate(selectedChat.timestamp_end)}</p>
                        </div>
                      </div>
                    )}
                    {selectedChat.metadata?.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-muted-foreground">Location</p>
                          <p>{selectedChat.metadata.location}</p>
                        </div>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-muted-foreground">Partner Type</p>
                        <p className="capitalize">{selectedChat.partner_type}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-3">Shared Files</h4>
                  <div className="space-y-2">
                    {selectedChat.messages
                      .flatMap(msg => msg.attachments || [])
                      .map((attachment) => (
                        <div
                          key={attachment.id}
                          className="flex items-center gap-2 p-2 rounded border hover:bg-muted/50 cursor-pointer"
                          onClick={() => toast.info('Opening file...')}
                        >
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm truncate">{attachment.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {(attachment.size / 1024).toFixed(0)} KB
                            </p>
                          </div>
                          <ExternalLink className="h-3 w-3 text-muted-foreground" />
                        </div>
                      ))}
                    {selectedChat.messages.flatMap(msg => msg.attachments || []).length === 0 && (
                      <p className="text-sm text-muted-foreground">No files shared yet</p>
                    )}
                  </div>
                </div>

                {selectedChat.linked_emr_record && (
                  <>
                    <Separator />
                    <div>
                      <h4 className="font-medium mb-3">Linked EMR Record</h4>
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => toast.info('Opening linked EMR record...')}
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        View Record #{selectedChat.linked_emr_record}
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </ScrollArea>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Partner Chats</CardTitle>
        <CardDescription>
          View and manage conversations with VardMD Partners and healthcare providers
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Search and Filter */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <Tabs value={filterType} onValueChange={(v) => setFilterType(v as any)}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="hospital">Hospitals</TabsTrigger>
              <TabsTrigger value="pharmacy">Pharmacies</TabsTrigger>
              <TabsTrigger value="lab">Labs</TabsTrigger>
              <TabsTrigger value="radiology">Radiology</TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Chat List */}
          <ScrollArea className="h-[600px]">
            <div className="space-y-2">
              {filteredChats.map((chat) => (
                <div
                  key={chat.chat_id}
                  className="flex items-start gap-3 p-4 rounded-lg border hover:bg-muted/50 cursor-pointer transition-colors"
                  onClick={() => setSelectedChat(chat)}
                >
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className={getPartnerColor(chat.partner_type)}>
                      {getPartnerIcon(chat.partner_type)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium truncate">{chat.provider_name}</h4>
                        {chat.is_vardmd_partner && (
                          <Badge variant="secondary" className="text-xs">
                            <Shield className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {formatTime(chat.timestamp_start)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate mb-1">
                      {chat.last_message}
                    </p>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs capitalize">
                        {chat.partner_type}
                      </Badge>
                      {chat.unread_count > 0 && (
                        <Badge className="h-5 w-5 rounded-full p-0 flex items-center justify-center">
                          {chat.unread_count}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
}
