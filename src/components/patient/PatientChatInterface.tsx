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
  providerUserId?: string;
  name: string;
  specialty: string;
  avatar?: string;
  isOnline: boolean;
  lastSeen?: Date;
}

export function PatientChatInterface() {
  const { user } = useAuth();
  const [selectedProvider, setSelectedProvider] = useState<ActiveProvider | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentThreadId, setCurrentThreadId] = useState<string | null>(null);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [activeProviders, setActiveProviders] = useState<ActiveProvider[]>([]);
  const [isLoadingThreads, setIsLoadingThreads] = useState(true);
  const [visibleMessagesCount, setVisibleMessagesCount] = useState(10);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const formatTime = (date: Date) =>
    date.toLocaleTimeString("en-NG", { hour: "2-digit", minute: "2-digit", hour12: true });

  const formatLastSeen = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return date.toLocaleDateString("en-NG");
  };

  // Show the last N messages (most recent messages)
  const visibleMessages = messages.slice(-visibleMessagesCount);

  // ---------------------- Scroll handling ----------------------
  const isUserNearBottom = useRef(true);
  const isLoadingOlderMessages = useRef(false);
  const shouldAutoScroll = useRef(false); // Only true for initial load
  const hasScrolledInitially = useRef(false); // Track if initial scroll happened
  const savedScrollState = useRef<{ height: number; top: number } | null>(null);

  // Check if user is at or near bottom of scroll container
  const checkIfNearBottom = (container: HTMLDivElement, threshold = 100): boolean => {
    const { scrollTop, scrollHeight, clientHeight } = container;
    const distanceFromBottom = scrollHeight - scrollTop - clientHeight;
    return distanceFromBottom <= threshold;
  };

  // Auto-scroll effect - only on initial load (once per thread)
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container || isLoadingOlderMessages.current || !shouldAutoScroll.current) return;

    // Only scroll to bottom once when chat first opens
    if (shouldAutoScroll.current && !hasScrolledInitially.current && messages.length > 0) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (container) {
            container.scrollTop = container.scrollHeight;
            isUserNearBottom.current = true;
            hasScrolledInitially.current = true;
            shouldAutoScroll.current = false; // Reset after initial scroll
          }
        });
      });
    }
  }, [messages.length, currentThreadId]);

  // Restore scroll position when visible messages count changes (during loading)
  // This ensures users stay in their exact position when scroll area grows
  // CRITICAL: This prevents any visible scrolling when older messages load
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container || !isLoadingOlderMessages.current || !savedScrollState.current) return;

    // Restore scroll position immediately and repeatedly to ensure it sticks
    const restorePosition = () => {
      if (!container || !savedScrollState.current || !isLoadingOlderMessages.current) return false;
      
      const { height: previousHeight, top: previousTop } = savedScrollState.current;
      const newHeight = container.scrollHeight;
      const heightDifference = newHeight - previousHeight;
      const newTop = previousTop + heightDifference;
      
      // Set scroll position immediately - this prevents any visible scrolling
      // The scroll area grows but user stays in exact same position
      container.scrollTop = newTop;
      
      // Verify position was set correctly
      const actualTop = container.scrollTop;
      const isCorrect = Math.abs(actualTop - newTop) <= 1;
      
      // If not correct, try again immediately
      if (!isCorrect) {
        container.scrollTop = newTop;
      }
      
      return isCorrect || Math.abs(container.scrollTop - newTop) <= 1;
    };

    // Immediate restoration attempt - do this synchronously if possible
    restorePosition();

    // Multiple restoration attempts to ensure position is maintained
    // This handles cases where browser needs multiple frames to apply changes
    requestAnimationFrame(() => {
      const wasCorrect = restorePosition();
      if (!wasCorrect) {
        // Try again in same frame if needed
        restorePosition();
      }
      
      requestAnimationFrame(() => {
        restorePosition(); // Final attempt to ensure position is locked
      });
    });
  }, [visibleMessagesCount]);

  // Auto-scroll for new messages - only if user is at bottom (not initial load)
  useEffect(() => {
    const container = messagesContainerRef.current;
    // Don't auto-scroll if we're loading older messages or doing initial scroll
    if (!container || isLoadingOlderMessages.current || shouldAutoScroll.current || isLoadingMore) return;

    // Only auto-scroll if user is near bottom and we've already done initial scroll
    // This handles new messages arriving via socket
    if (isUserNearBottom.current && hasScrolledInitially.current) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (container && !isLoadingOlderMessages.current) {
            container.scrollTop = container.scrollHeight;
          }
        });
      });
    }
  }, [messages.length]);

  // Scroll handler - tracks user position
  const handleScroll = () => {
    const container = messagesContainerRef.current;
    // Completely ignore scroll events while loading older messages to prevent interference
    if (!container || isLoadingOlderMessages.current || isLoadingMore) return;

    // Update whether user is near bottom
    isUserNearBottom.current = checkIfNearBottom(container);

    // Load older messages when scrolled to top
    if (container.scrollTop === 0 && visibleMessagesCount < messages.length && !isLoadingMore) {
      loadOlderMessages();
    }
  };

  // Load older messages silently - no scroll jump, just grows the scrollable area
  // Users stay in their exact current position when scroll area grows
  const loadOlderMessages = () => {
    const container = messagesContainerRef.current;
    if (!container || isLoadingMore || visibleMessagesCount >= messages.length) return;

    isLoadingOlderMessages.current = true;
    
    // Save current scroll state BEFORE any DOM changes to ref for immediate restoration
    // This is critical for maintaining the exact visual position - users must not move
    const previousScrollHeight = container.scrollHeight;
    const previousScrollTop = container.scrollTop;
    savedScrollState.current = { height: previousScrollHeight, top: previousScrollTop };

    // Show loading indicator
    setIsLoadingMore(true);

    // Update visible messages count - this will trigger re-render with more messages at the top
    // The useEffect watching visibleMessagesCount will restore scroll position immediately
    setVisibleMessagesCount((prev) => Math.min(prev + 10, messages.length));

    // Continuous verification loop to ensure scroll position stays correct
    // This prevents any possibility of the chat scrolling during loading
    let verificationAttempts = 0;
    const maxAttempts = 10;
    
    const verifyAndRestore = () => {
      if (!container || !savedScrollState.current) return;
      
      const { height: previousHeight, top: previousTop } = savedScrollState.current;
      const currentScrollHeight = container.scrollHeight;
      const heightDifference = currentScrollHeight - previousHeight;
      const expectedScrollTop = previousTop + heightDifference;
      const currentScrollTop = container.scrollTop;
      
      // If scroll position is wrong, fix it immediately
      if (Math.abs(currentScrollTop - expectedScrollTop) > 1) {
        container.scrollTop = expectedScrollTop;
        verificationAttempts++;
        
        // Continue verifying until position is correct or max attempts reached
        if (verificationAttempts < maxAttempts) {
          requestAnimationFrame(verifyAndRestore);
        } else {
          // Final attempt - force correct position
          container.scrollTop = expectedScrollTop;
          finishLoading();
        }
      } else {
        // Position is correct, finish loading
        finishLoading();
      }
    };
    
    const finishLoading = () => {
      if (container && savedScrollState.current) {
        // One final check and correction
        const { height: previousHeight, top: previousTop } = savedScrollState.current;
        const finalScrollHeight = container.scrollHeight;
        const finalHeightDifference = finalScrollHeight - previousHeight;
        const finalScrollTop = previousTop + finalHeightDifference;
        
        // Ensure scroll position is exactly right
        container.scrollTop = finalScrollTop;
        
        // Update bottom detection
        isUserNearBottom.current = checkIfNearBottom(container);
        
        // Clear saved state and reset flags
        savedScrollState.current = null;
        setIsLoadingMore(false);
        isLoadingOlderMessages.current = false;
      }
    };

    // Start verification after DOM updates
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          verifyAndRestore();
        });
      });
    });
  };

  // ---------------------- Initialize thread ----------------------
  useEffect(() => {
    const initializeThread = async () => {
      if (!user?.id || !selectedProvider) {
        setCurrentThreadId(null);
        return;
      }
      try {
        setCurrentThreadId(selectedProvider.id);
        if (socketService.isConnected()) {
          await socketService.joinThread(selectedProvider.id);
        }
      } catch (error: any) {
        console.error(error);
        toast.error("Could not start chat");
      }
    };
    initializeThread();
  }, [user?.id, selectedProvider]);

  // ---------------------- Fetch threads ----------------------
  useEffect(() => {
    const fetchThreads = async () => {
      if (!user?.id) return;
      setIsLoadingThreads(true);

      try {
        const { getUserThreads } = await import("../../lib/api/chat");
        const threads = await getUserThreads();

        const providers: ActiveProvider[] = threads.map((thread: any) => {
          const provider = thread.provider;
          const providerUser = provider?.user;
          return {
            id: thread.id,
            providerUserId: providerUser?.id,
            name: providerUser?.firstName && providerUser?.lastName
              ? `${providerUser.firstName} ${providerUser.lastName}`
              : "Healthcare Provider",
            specialty: provider?.specialization || "General Practice",
            isOnline: providerUser?.isOnline || false,
            lastSeen: providerUser?.lastSeen ? new Date(providerUser.lastSeen) : undefined,
            avatar: providerUser?.profilePicture,
          };
        });

        setActiveProviders(providers);
      } catch (error) {
        console.error(error);
        toast.error("Could not load conversations");
      } finally {
        setIsLoadingThreads(false);
      }
    };
    fetchThreads();
  }, [user?.id]);

  // ---------------------- Fetch chat history ----------------------
  useEffect(() => {
    const fetchHistory = async () => {
      if (!currentThreadId) {
        setMessages([]);
        setVisibleMessagesCount(10);
        hasScrolledInitially.current = false;
        return;
      }

      setIsLoadingHistory(true);
      // Reset for new thread - show only 10 messages initially
      setVisibleMessagesCount(10);
      hasScrolledInitially.current = false;
      shouldAutoScroll.current = true; // Enable auto-scroll for initial load
      isUserNearBottom.current = true;

      try {
        const history = await getMessages(currentThreadId);
        const formattedHistory: Message[] = history.map((msg: any) => ({
          id: msg.id,
          senderUserId: msg.senderUserId,
          senderName: msg.sender?.firstName
            ? `${msg.sender.firstName} ${msg.sender.lastName}`
            : msg.senderUserId === user?.id
              ? "You"
              : selectedProvider?.name || "Provider",
          body: msg.body,
          messageType: msg.messageType || "TEXT",
          threadId: msg.threadId,
          timestamp: new Date(msg.createdAt || msg.timestamp),
        }));
        setMessages(formattedHistory);
        // Only show last 10 messages initially
        // User can scroll up to load more
      } catch (error) {
        console.error(error);
        toast.error("Could not load chat history");
      } finally {
        setIsLoadingHistory(false);
      }
    };
    fetchHistory();
  }, [currentThreadId, user?.id, selectedProvider]);

  // ---------------------- Socket listeners ----------------------
  useEffect(() => {
    if (!socketService.isConnected()) return;

    const handleNewMessage = (message: any) => {
      const formattedMessage: Message = {
        id: message.id,
        senderUserId: message.senderUserId,
        senderName: message.senderUserId === user?.id ? "You" : selectedProvider?.name || "Provider",
        body: message.body,
        messageType: message.messageType || "TEXT",
        threadId: message.threadId,
        timestamp: new Date(message.createdAt || message.timestamp),
      };

      setMessages((prev) => {
        if (prev.find((m) => m.id === formattedMessage.id)) return prev;
        const newMessages = [...prev, formattedMessage];
        // If user is at bottom, increase visible count to show new message
        // This makes the scroll container grow to include the new message
        if (isUserNearBottom.current && hasScrolledInitially.current) {
          setVisibleMessagesCount((count) => {
            // Only increase if the new message would be beyond current visible count
            return newMessages.length > count ? newMessages.length : count;
          });
        }
        return newMessages;
      });
    };

    const handlePresenceChanged = (data: { userId: string; isOnline: boolean; lastSeen: Date | string }) => {
      setActiveProviders((prev) =>
        prev.map((provider) =>
          provider.providerUserId === data.userId
            ? { ...provider, isOnline: data.isOnline, lastSeen: data.lastSeen ? new Date(data.lastSeen) : undefined }
            : provider
        )
      );

      setSelectedProvider((prev) =>
        prev && prev.providerUserId === data.userId
          ? { ...prev, isOnline: data.isOnline, lastSeen: data.lastSeen ? new Date(data.lastSeen) : undefined }
          : prev
      );
    };

    socketService.on("newMessage", handleNewMessage);
    socketService.on("userPresenceChanged", handlePresenceChanged);

    return () => {
      socketService.off("newMessage", handleNewMessage);
      socketService.off("userPresenceChanged", handlePresenceChanged);
    };
  }, [user?.id, selectedProvider]);

  // ---------------------- Send message ----------------------
  const handleSendMessage = async () => {
    if (!newMessage.trim() || !currentThreadId || isConnecting) return;
    setIsConnecting(true);

    try {
      await socketService.sendMessage(currentThreadId, newMessage.trim());
      setNewMessage("");
      // When user sends a message, ensure they can see it
      isUserNearBottom.current = true;
      // Don't force scroll - let the auto-scroll effect handle it if user is at bottom
    } catch (error: any) {
      console.error(error);
      toast.error("Failed to send message: " + error.message);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };



  // ---------------------- Render ----------------------
  return (
    <Card className="h-[600px] max-h-[600px] flex flex-col overflow-hidden">
      <CardHeader className="border-b space-y-4">
        <CardTitle className="flex items-center gap-2">
          <span>Chat with Care Team</span>
          {selectedProvider && (
            <Badge variant="secondary" className="ml-auto">
              {selectedProvider.isOnline ? (
                <div className="flex items-center gap-1">
                  <Circle className="w-2 h-2 fill-green-500 text-green-500" />
                  Online
                </div>
              ) : (
                <div className="flex items-center gap-1">
                  <Circle className="w-2 h-2 fill-muted-foreground/70 text-muted-foreground/70" />
                  {selectedProvider.lastSeen && `Last seen ${formatLastSeen(selectedProvider.lastSeen)}`}
                </div>
              )}
            </Badge>
          )}
        </CardTitle>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground/70" />
          <Input
            type="text"
            placeholder="Search conversations, doctors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </CardHeader>

      <CardContent className="flex-1 h-0 flex p-0 overflow-hidden">
        {/* Providers List */}
        <div className="w-80 border-r bg-muted/30 flex flex-col h-full">
          <div className="p-4 border-b bg-card">
            <h3 className="font-medium text-sm text-foreground">Active Conversations</h3>
          </div>
          <div className="flex-1 h-0 overflow-y-auto">
            <div className="p-2 space-y-1">
              {activeProviders.map((provider) => (
                <div
                  key={provider.id}
                  onClick={() => setSelectedProvider(provider)}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedProvider?.id === provider.id ? "bg-primary/10 border border-primary/20" : "hover:bg-muted/50"
                  }`}
                >
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={provider.avatar} />
                      <AvatarFallback>
                        <User className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-card ${provider.isOnline ? "bg-green-500" : "bg-muted-foreground/70"}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{provider.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{provider.specialty}</p>
                    {!provider.isOnline && provider.lastSeen && (
                      <p className="text-xs text-muted-foreground/70">{formatLastSeen(provider.lastSeen)}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 h-0 flex flex-col overflow-hidden">
          {selectedProvider ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b bg-card flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={selectedProvider.avatar} />
                  <AvatarFallback>
                    <User className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-medium">{selectedProvider.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedProvider.specialty}</p>
                </div>
              </div>

              {/* Messages */}
              <div
                ref={messagesContainerRef}
                className="flex-1 h-0 overflow-y-auto p-4 flex flex-col"
                onScroll={handleScroll}
              >
                <div className="space-y-4 flex flex-col">
                  {isLoadingMore && (
                    <div className="flex justify-center py-2 relative" style={{ minHeight: '24px' }}>
                      <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                    </div>
                  )}

                  {isLoadingHistory && (
                    <div className="flex justify-center py-4">
                      <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                    </div>
                  )}

                  {!isLoadingHistory && messages.length === 0 && currentThreadId && (
                    <div className="text-center text-muted-foreground text-sm py-8">
                      <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p>No messages yet. Start the conversation!</p>
                    </div>
                  )}

                  {visibleMessages.map((message) => {
                    const isOwn = message.senderUserId === user?.id;
                    return (
                      <div key={message.id} data-message-id={message.id} className={`flex gap-3 ${isOwn ? "flex-row-reverse" : "flex-row"}`}>
                        {!isOwn && (
                          <Avatar className="h-8 w-8 mt-1">
                            <AvatarImage src={selectedProvider?.avatar} />
                            <AvatarFallback>
                              <User className="h-4 w-4" />
                            </AvatarFallback>
                          </Avatar>
                        )}
                        <div className={`max-w-[70%] rounded-lg px-3 py-2 ${isOwn ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
                          <p className="text-xs font-medium mb-1 opacity-90">{message.senderName || (isOwn ? "You" : "Provider")}</p>
                          <p className="text-sm">{message.body}</p>
                          <p className={`text-xs mt-1 ${isOwn ? "text-primary-foreground/70" : "text-muted-foreground/70"}`}>{formatTime(message.timestamp)}</p>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Message Input */}
              <div className="p-4 border-t bg-card">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <div className="flex-1 relative">
                    <Input
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder={currentThreadId ? "Type your message..." : "Select a provider to start chatting"}
                      disabled={!currentThreadId || isConnecting}
                      className="pr-10"
                    />
                    <Button variant="ghost" size="sm" className="absolute right-1 top-1/2 -translate-y-1/2">
                      <Smile className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim() || !currentThreadId || isConnecting}
                    size="sm"
                    className={isConnecting ? "animate-pulse" : ""}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-background">
              <div className="text-center">
                <div className="bg-muted rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                  <User className="h-12 w-12 text-muted-foreground/70" />
                </div>
                <h3 className="font-medium text-foreground mb-2">Select a conversation</h3>
                <p className="text-sm text-muted-foreground">Choose a healthcare provider from the list to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
