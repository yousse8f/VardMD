import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ScrollArea } from '../ui/scroll-area';
import { 
  Search, 
  User,
  Phone,
  Video,
  Paperclip,
  Send,
  CheckCheck,
  Clock,
  FileText,
  Download,
  ExternalLink,
  Calendar,
  ChevronLeft,
  Stethoscope,
  AlertCircle,
  Pill,
  FlaskConical,
  Loader2
} from 'lucide-react';
import { ChatSession, ChatMessage } from '../../types/chat';
import { Separator } from '../ui/separator';
import { toast } from 'sonner@2.0.3';
import { getProviderPatientChats, ProviderPatientChatResponse, getMessages, sendMessage, ChatMessageResponse } from '../../lib/api/chat';
import { useAuth } from '../auth/AuthProvider';

/**
 * Transform API response to ChatSession format
 */
function transformApiResponseToChatSession(apiChat: ProviderPatientChatResponse): ChatSession {
  return {
    chat_id: apiChat.chat_id,
    patient_id: apiChat.patient_id,
    patient_name: apiChat.patient_name,
    provider_id: '', // Not provided by API, will be empty
    provider_name: '', // Not provided by API, will be empty
    partner_type: 'hospital', // Default, could be enhanced later
    is_vardmd_partner: true, // Default, could be enhanced later
    timestamp_start: new Date(apiChat.timestamp_start),
    timestamp_end: apiChat.timestamp_end ? new Date(apiChat.timestamp_end) : undefined,
    unread_count: apiChat.unread_count,
    status: apiChat.status,
    last_message: apiChat.last_message || undefined,
    linked_emr_record: apiChat.linked_emr_record || undefined,
    messages: [], // Messages will be loaded separately when chat is selected
    metadata: {
      consultation_type: apiChat.consultation_status || undefined,
      patient_profile_picture: apiChat.patient_profile_picture || undefined,
    },
  };
}

export default function PatientChats() {
  const { user } = useAuth();
  const [selectedChat, setSelectedChat] = useState<ChatSession | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'closed'>('all');
  const [newMessage, setNewMessage] = useState('');
  const [patientChats, setPatientChats] = useState<ChatSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch patient chats from API
  useEffect(() => {
    const fetchPatientChats = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const statusFilter = filterStatus === 'all' ? undefined : filterStatus;
        const response = await getProviderPatientChats(statusFilter);
        const transformedChats = response.map(transformApiResponseToChatSession);
        setPatientChats(transformedChats);
      } catch (err: any) {
        console.error('Failed to fetch patient chats:', err);
        setError(err.message || 'Failed to load patient chats');
        toast.error('Failed to load patient chats. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPatientChats();
  }, [filterStatus]);

  // Filter chats by search query (status filtering is done by API)
  const filteredChats = useMemo(() => {
    return patientChats.filter(chat => {
      const matchesSearch = 
        chat.patient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        chat.last_message?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [patientChats, searchQuery]);

  // Fetch messages when a chat is selected
  useEffect(() => {
    const fetchChatMessages = async () => {
      if (!selectedChat || !user) return;

      try {
        setIsLoadingMessages(true);
        const messages = await getMessages(selectedChat.chat_id);
        
        // Transform API messages to ChatMessage format
        const transformedMessages: ChatMessage[] = messages.map((msg: ChatMessageResponse) => {
          const isProvider = msg.sender.role === 'PROVIDER' || msg.sender.role === 'CARE_PROVIDER' || msg.senderUserId === user.id;
          return {
            id: msg.id,
            sender: isProvider ? 'provider' : 'patient',
            senderName: `${msg.sender.firstName} ${msg.sender.lastName}`.trim(),
            senderId: msg.senderUserId,
            content: msg.body,
            timestamp: new Date(msg.createdAt),
            attachments: [], // TODO: Add attachments if available
            isRead: true, // TODO: Implement read status
          };
        });

        // Update the selected chat with messages
        setSelectedChat(prev => prev ? {
          ...prev,
          messages: transformedMessages
        } : null);
      } catch (err: any) {
        console.error('Failed to fetch messages:', err);
        toast.error('Failed to load messages. Please try again.');
      } finally {
        setIsLoadingMessages(false);
      }
    };

    fetchChatMessages();
  }, [selectedChat?.chat_id, user]);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedChat || !user || isSendingMessage) return;

    const messageText = newMessage.trim();
    setNewMessage(''); // Clear input immediately for better UX

    try {
      setIsSendingMessage(true);

      const sentMessage = await sendMessage({
        threadId: selectedChat.chat_id,
        body: messageText,
      });

      // Transform the sent message to ChatMessage format
      const transformedMessage: ChatMessage = {
        id: sentMessage.id,
        sender: 'provider',
        senderName: `${sentMessage.sender.firstName} ${sentMessage.sender.lastName}`.trim(),
        senderId: sentMessage.senderUserId,
        content: sentMessage.body,
        timestamp: new Date(sentMessage.createdAt),
        attachments: [],
        isRead: false,
      };

      // Update the selected chat with the new message
      setSelectedChat(prev => prev ? {
        ...prev,
        messages: [...(prev.messages || []), transformedMessage],
        last_message: messageText,
      } : null);

      // Also update the chat in the list
      setPatientChats(prev => prev.map(chat => 
        chat.chat_id === selectedChat.chat_id
          ? { ...chat, last_message: messageText }
          : chat
      ));

      toast.success('Message sent');
    } catch (err: any) {
      console.error('Failed to send message:', err);
      toast.error('Failed to send message. Please try again.');
      setNewMessage(messageText); // Restore message on error
    } finally {
      setIsSendingMessage(false);
    }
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

  const handleQuickAction = (action: string) => {
    toast.info(`${action} action initiated`);
  };

  if (selectedChat) {
    return (
      <div className="h-[calc(100vh-400px)] flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="border-b p-4 bg-card flex-shrink-0">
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
                {selectedChat.metadata?.patient_profile_picture ? (
                  <AvatarImage src={selectedChat.metadata.patient_profile_picture} alt={selectedChat.patient_name} />
                ) : null}
                <AvatarFallback className="bg-primary/10 text-primary">
                  <User className="h-5 w-5" />
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-medium">{selectedChat.patient_name}</h3>
                <p className="text-sm text-muted-foreground">
                  {selectedChat.metadata?.consultation_type || 'General Consultation'}
                  {selectedChat.metadata?.specialty && ` • ${selectedChat.metadata.specialty}`}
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
                  onClick={() => toast.info('Opening patient EMR...')}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  View EMR
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="flex-1 flex min-h-0 overflow-hidden">
          {/* Messages Area */}
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {isLoadingMessages ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    <span className="ml-2 text-muted-foreground">Loading messages...</span>
                  </div>
                ) : selectedChat.messages.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <p>No messages yet. Start the conversation!</p>
                  </div>
                ) : (
                  selectedChat.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'provider' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] ${message.sender === 'provider' ? 'order-2' : 'order-1'}`}>
                      {message.sender !== 'provider' && (
                        <p className="text-xs text-muted-foreground mb-1">{message.senderName}</p>
                      )}
                      <div
                        className={`rounded-lg p-3 ${
                          message.sender === 'provider'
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
                                  message.sender === 'provider'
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
                          {message.sender === 'provider' && message.isRead && (
                            <CheckCheck className="h-3 w-3 opacity-70" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  ))
                )}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="border-t p-4 bg-card flex-shrink-0">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Input
                  placeholder="Type your response..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey && !isSendingMessage) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  className="flex-1"
                  disabled={isSendingMessage}
                />
                <Button 
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim() || isSendingMessage}
                >
                  {isSendingMessage ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Side Panel - Quick Actions & Metadata */}
          <div className="w-80 border-l p-4 bg-muted/30">
            <ScrollArea className="h-full">
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-3">Quick Actions</h4>
                  <div className="space-y-2">
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => handleQuickAction('Add to EMR')}
                    >
                      <Stethoscope className="h-4 w-4 mr-2" />
                      Add to EMR
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => handleQuickAction('Send Prescription')}
                    >
                      <Pill className="h-4 w-4 mr-2" />
                      Send Prescription
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => handleQuickAction('Create Lab Order')}
                    >
                      <FlaskConical className="h-4 w-4 mr-2" />
                      Create Lab Order
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => handleQuickAction('Schedule Follow-up')}
                    >
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Follow-up
                    </Button>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-3">Patient Information</h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-muted-foreground">Patient Name</p>
                      <p className="font-medium">{selectedChat.patient_name}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Patient ID</p>
                      <p className="font-medium">{selectedChat.patient_id}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-muted-foreground">Chat Started</p>
                        <p>{formatDate(selectedChat.timestamp_start)}</p>
                      </div>
                    </div>
                    {selectedChat.timestamp_end && (
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-muted-foreground">Chat Ended</p>
                          <p>{formatDate(selectedChat.timestamp_end)}</p>
                        </div>
                      </div>
                    )}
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
        <CardTitle>Patient Chats</CardTitle>
        <CardDescription>
          View and manage conversations with your patients
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Search and Filter */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search patient conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <Tabs value={filterStatus} onValueChange={(v) => setFilterStatus(v as any)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">All Chats</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="closed">Closed</TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Active Chats</CardDescription>
                <CardTitle>
                  {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    patientChats.filter(c => c.status === 'active').length
                  )}
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Unread Messages</CardDescription>
                <CardTitle>
                  {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    patientChats.reduce((sum, c) => sum + c.unread_count, 0)
                  )}
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Response Time (Avg)</CardDescription>
                <CardTitle>8 min</CardTitle>
              </CardHeader>
            </Card>
          </div>

          {/* Error State */}
          {error && (
            <div className="p-4 rounded-lg border border-destructive bg-destructive/10">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-destructive" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            </div>
          )}

          {/* Loading State */}
          {isLoading && !error && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              <span className="ml-2 text-muted-foreground">Loading patient chats...</span>
            </div>
          )}

          {/* Chat List */}
          {!isLoading && !error && (
            <ScrollArea className="h-[500px]">
              <div className="space-y-2">
                {filteredChats.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <User className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium">No patient chats found</p>
                    <p className="text-sm">
                      {searchQuery
                        ? 'Try adjusting your search query'
                        : filterStatus !== 'all'
                        ? `No ${filterStatus} chats at the moment`
                        : 'Start a conversation with a patient'}
                    </p>
                  </div>
                ) : (
                  filteredChats.map((chat) => (
                <div
                  key={chat.chat_id}
                  className="flex items-start gap-3 p-4 rounded-lg border hover:bg-muted/50 cursor-pointer transition-colors"
                  onClick={() => setSelectedChat(chat)}
                >
                  <Avatar className="h-12 w-12">
                    {chat.metadata?.patient_profile_picture ? (
                      <AvatarImage src={chat.metadata.patient_profile_picture} alt={chat.patient_name} />
                    ) : null}
                    <AvatarFallback className="bg-primary/10 text-primary">
                      <User className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium">{chat.patient_name}</h4>
                      <span className="text-xs text-muted-foreground">
                        {formatTime(chat.timestamp_start)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate mb-1">
                      {chat.last_message || 'No messages yet'}
                    </p>
                    <div className="flex items-center justify-between">
                      <Badge 
                        variant={chat.status === 'active' ? 'default' : 'secondary'}
                        className="text-xs capitalize"
                      >
                        {chat.status}
                      </Badge>
                      {chat.unread_count > 0 && (
                        <Badge className="h-5 w-5 rounded-full p-0 flex items-center justify-center">
                          {chat.unread_count}
                        </Badge>
                      )}
                      {chat.linked_emr_record && (
                        <Badge variant="outline" className="text-xs">
                          <FileText className="h-3 w-3 mr-1" />
                          EMR Linked
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                  ))
                )}
              </div>
            </ScrollArea>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
