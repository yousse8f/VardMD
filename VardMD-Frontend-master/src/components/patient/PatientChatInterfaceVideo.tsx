import React, { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  Send,
  Paperclip,
  Smile,
  Phone,
  Video,
  MoreHorizontal,
  Circle,
  User,
  Search,
  Loader2,
  MessageSquare
} from "lucide-react";
import socketService from "../../services/socketService";
import { getMessages } from "../../lib/api/chat";
import { useAuth } from "../auth/AuthProvider";
import { toast } from "sonner";

interface Message {
  id: string;
  senderUserId: string;
  senderName?: string;
  body: string;
  messageType: string;
  threadId: string;
  timestamp: Date;
}

interface ActiveProvider {
  id: string;
  providerUserId?: string; // Added for presence tracking
  name: string;
  specialty: string;
  avatar?: string;
  isOnline: boolean;
  lastSeen?: Date;
}

export function PatientChatInterfaceVideo() {
  const { user } = useAuth();
  const [selectedProvider, setSelectedProvider] = useState<ActiveProvider | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentThreadId, setCurrentThreadId] = useState<string | null>(null);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);



  // Initialize thread when provider is selected
  useEffect(() => {
    const initializeThread = async () => {
      if (!user?.id || !selectedProvider) {
        setCurrentThreadId(null);
        return;
      }

      try {
        console.log('🧵 Setting thread:', selectedProvider.id);

        // Since the provider ID is actually the thread ID now
        setCurrentThreadId(selectedProvider.id);

        // Join the thread for chat
        if (socketService.isConnected()) {
          await socketService.joinThread(selectedProvider.id);
          console.log('✅ Joined thread for chat:', selectedProvider.id);
        }
      } catch (error: any) {
        console.error('❌ Failed to initialize thread:', error);
        toast.error('Could not start chat');
      }
    };

    initializeThread();
  }, [user?.id, selectedProvider]);

  // Fetch user's threads on mount
  const [activeProviders, setActiveProviders] = useState<ActiveProvider[]>([]);
  const [isLoadingThreads, setIsLoadingThreads] = useState(true);

  useEffect(() => {
    const fetchThreads = async () => {
      if (!user?.id) return;

      try {
        setIsLoadingThreads(true);
        const { getUserThreads } = await import('../../lib/api/chat');
        const threads = await getUserThreads();

        console.log('📬 Fetched threads:', threads);

        // Convert threads to provider format
        const providers: ActiveProvider[] = threads.map((thread: any) => {
          // Get the other participant (provider)
          const provider = thread.provider;
          const providerUser = provider?.user;

          return {
            id: thread.id, // Use thread ID instead of provider ID
            providerUserId: providerUser?.id, // Store provider user ID for presence tracking
            name: providerUser?.firstName && providerUser?.lastName
              ? `${providerUser.firstName} ${providerUser.lastName}`
              : 'Healthcare Provider',
            specialty: provider?.specialization || 'General Practice',
            isOnline: providerUser?.isOnline || false, // Get initial online status from DB
            lastSeen: providerUser?.lastSeen ? new Date(providerUser.lastSeen) : undefined,
            avatar: providerUser?.profilePicture,
            threadData: thread // Store the full thread data
          };
        });

        setActiveProviders(providers);
      } catch (error) {
        console.error('❌ Failed to fetch threads:', error);
        toast.error('Could not load conversations');
      } finally {
        setIsLoadingThreads(false);
      }
    };

    fetchThreads();
  }, [user?.id]);

  // Fetch chat history when provider is selected
  useEffect(() => {
    const fetchHistory = async () => {
      if (!currentThreadId) {
        setMessages([]);
        return;
      }

      setIsLoadingHistory(true);
      try {
        console.log('📜 Fetching history for thread:', currentThreadId);
        const history = await getMessages(currentThreadId);

        const formattedHistory: Message[] = history.map((msg: any) => ({
          id: msg.id,
          senderUserId: msg.senderUserId,
          senderName: msg.sender?.firstName ? `${msg.sender.firstName} ${msg.sender.lastName}` : (msg.senderUserId === user?.id ? 'You' : selectedProvider?.name || 'Provider'),
          body: msg.body,
          messageType: msg.messageType || 'TEXT',
          threadId: msg.threadId,
          timestamp: new Date(msg.createdAt || msg.timestamp)
        }));

        setMessages(formattedHistory);
        console.log(`✅ Loaded ${formattedHistory.length} messages`);
      } catch (error) {
        console.error('❌ Failed to load chat history:', error);
        toast.error('Could not load chat history');
      } finally {
        setIsLoadingHistory(false);
      }
    };

    fetchHistory();
  }, [currentThreadId, user?.id, selectedProvider]);

  // Setup socket listeners for real-time messaging and presence
  useEffect(() => {
    if (!socketService.isConnected()) return;

    const handleNewMessage = (message: any) => {
      console.log('📨 New message received:', message);

      const formattedMessage: Message = {
        id: message.id,
        senderUserId: message.senderUserId,
        senderName: message.senderUserId === user?.id ? 'You' : selectedProvider?.name || 'Provider',
        body: message.body,
        messageType: message.messageType || 'TEXT',
        threadId: message.threadId,
        timestamp: new Date(message.createdAt || message.timestamp)
      };

      setMessages(prev => {
        if (prev.find(m => m.id === formattedMessage.id)) {
          return prev;
        }
        return [...prev, formattedMessage];
      });
    };

    // Handle presence updates
    const handlePresenceChanged = (data: { userId: string; isOnline: boolean; lastSeen: Date | string }) => {
      console.log('👤 Presence update received:', data);

      setActiveProviders(prev => prev.map(provider => {
        if (provider.providerUserId === data.userId) {
          return {
            ...provider,
            isOnline: data.isOnline,
            lastSeen: data.lastSeen ? new Date(data.lastSeen) : undefined
          };
        }
        return provider;
      }));

      // Also update selected provider if it's the one that changed
      setSelectedProvider(prev => {
        if (prev && prev.providerUserId === data.userId) {
          return {
            ...prev,
            isOnline: data.isOnline,
            lastSeen: data.lastSeen ? new Date(data.lastSeen) : undefined
          };
        }
        return prev;
      });
    };

    socketService.on('newMessage', handleNewMessage);
    socketService.on('userPresenceChanged', handlePresenceChanged);

    return () => {
      socketService.off('newMessage', handleNewMessage);
      socketService.off('userPresenceChanged', handlePresenceChanged);
    };
  }, [user?.id, selectedProvider]);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !currentThreadId || isConnecting) return;

    setIsConnecting(true);

    try {
      console.log('📤 Sending message:', { threadId: currentThreadId, body: newMessage });

      await socketService.sendMessage(currentThreadId, newMessage.trim());
      setNewMessage("");

    } catch (error: any) {
      console.error('❌ Failed to send message:', error);
      toast.error('Failed to send message: ' + error.message);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-NG', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatLastSeen = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;

    return date.toLocaleDateString('en-NG');
  };

  return (
    <Card className="
  min-h-screen 
  w-full 
  sm:max-w-[320px] 
  md:max-w-[360px] 
  lg:max-w-[380px]
  flex flex-col 
  overflow-hidden
">
      <CardContent className="flex-1 min-h-0 p-0 flex flex-col">

        {/* Providers List Wrapper */}
        <div className="bg-muted/30 flex flex-col flex-1 min-h-0">

          {/* Header */}
          <div className="p-4 border-b bg-card shrink-0">
            <h3 className="font-medium text-sm text-foreground">
              Active Conversations
            </h3>
          </div>

          {/* Providers Scroll Area */}
          <div className="flex-1 min-h-0 overflow-y-auto p-2 space-y-2">

            {activeProviders.map((provider) => {
              const isSelected = selectedProvider?.id === provider.id;

              return (
                <div key={provider.id} className="space-y-2 
            sm:ml-10
    border
    rounded-xl
    bg-card
    flex
    flex-col
    min-h-[60vh]
    max-h-[90vh]
    overflow-hidden
            "
                  style={{
                    width: window.innerWidth >= 1024 ? "530px" : "100%",
                    maxWidth: "100%",
                  }} >

                  {/* Provider Row */}
                  <div
                    onClick={() =>
                      setSelectedProvider(isSelected ? null : provider)
                    }
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${isSelected
                        ? "bg-primary/10 border border-primary/20"
                        : "hover:bg-muted/50"
                      }`}
                  >
                    <div className="relative shrink-0">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={provider.avatar} />
                        <AvatarFallback>
                          <User className="h-5 w-5" />
                        </AvatarFallback>
                      </Avatar>

                      <span
                        className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-card ${provider.isOnline
                            ? "bg-green-500"
                            : "bg-muted-foreground/60"
                          }`}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">
                        {provider.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {provider.specialty}
                      </p>
                    </div>
                  </div>

                  {/* Chat Panel */}
                  {isSelected && (
                    <div className="
                  
                  sm:ml-10 
                  border 
                  rounded-xl 
                  bg-card 
                  flex 
                  flex-col 
                  min-h-[60vh] 
                  max-h-[80vh]
                  overflow-hidden
                ">

                      {/* Chat Header */}
                      <div className="p-4 border-b bg-card flex items-center justify-between shrink-0">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={provider.avatar} />
                            <AvatarFallback>
                              <User className="h-4 w-4" />
                            </AvatarFallback>
                          </Avatar>

                          <div>
                            <h3 className="font-medium text-sm">
                              {provider.name}
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              {provider.specialty}
                            </p>
                          </div>
                        </div>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedProvider(null)}
                        >
                          ✕
                        </Button>
                      </div>

                      {/* Messages (THIS IS THE KEY FIX) */}
                      <div className="flex-1 min-h-0 overflow-y-auto p-4">
                        <div className="space-y-3">
                          {messages.map((message) => {
                            const isOwn =
                              message.senderUserId === user?.id;

                            return (
                              <div
                                key={message.id}
                                className={`flex ${isOwn ? "justify-end" : "justify-start"
                                  }`}
                              >
                                <div
                                  className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm leading-relaxed ${isOwn
                                      ? "bg-primary text-primary-foreground"
                                      : "bg-muted"
                                    }`}
                                >
                                  {message.body}
                                </div>
                              </div>
                            );
                          })}
                          <div ref={messagesEndRef} />
                        </div>
                      </div>

                      {/* Message Input */}
                      <div className="p-3 border-t bg-card shrink-0">
                        <div className="flex gap-2">
                          <Input
                            value={newMessage}
                            onChange={(e) =>
                              setNewMessage(e.target.value)
                            }
                            placeholder="Type your message…"
                            className="flex-1"
                          />
                          <Button
                            onClick={handleSendMessage}
                            className="shrink-0"
                          >
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>


  );
}