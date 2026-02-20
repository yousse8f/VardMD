import React, { useState, useEffect, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  Send,
  MessageSquare,
  User,
  ArrowLeft,
  Circle,
  Loader2,
} from "lucide-react";
import socketService from "../../services/socketService";
import { getMessages } from "../../lib/api/chat";
import { useAuth } from "../auth/AuthProvider";
import { toast } from "sonner";
import { usePresence } from "../../hooks/usePresence";
import { formatLastSeen } from "../../lib/utils/formatLastSeen";

interface Message {
  id: string;
  senderUserId: string;
  senderName?: string;
  body: string;
  messageType: string;
  threadId: string;
  timestamp: Date;
}

interface ProviderChatProps {
  onBack?: () => void;
  threadId?: string;
  providerName?: string;
  providerAvatar?: string;
  providerUserId?: string;
}

export function ProviderChat({
  onBack,
  threadId,
  providerName = "Your Provider",
  providerAvatar,
  providerUserId,
}: ProviderChatProps) {
  const { user } = useAuth();
  const providerPresence = usePresence(providerUserId);

  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  
  // Pagination State
  const [hasMore, setHasMore] = useState(true);
  const [offset, setOffset] = useState(0);
  const LIMIT = 10;

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isInitialLoad = useRef(true);

  const scrollToBottom = (behavior: ScrollBehavior = "smooth") => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior, block: "end" });
    }, 100);
  };

  // Fetch History Function
  const fetchHistory = useCallback(async (currentOffset: number) => {
    if (!threadId) return;
    
    setIsLoadingHistory(true);
    try {
      // Assuming getMessages accepts (threadId, limit, offset)
      const history = await getMessages(threadId, LIMIT, currentOffset);
      
      const formattedHistory: Message[] = history.map((msg: any) => ({
        id: msg.id,
        senderUserId: msg.senderUserId,
        senderName: msg.sender?.firstName 
          ? `${msg.sender.firstName} ${msg.sender.lastName}` 
          : (msg.senderUserId === user?.id ? 'You' : providerName),
        body: msg.body,
        messageType: msg.messageType || 'TEXT',
        threadId: msg.threadId,
        timestamp: new Date(msg.createdAt || msg.timestamp)
      }));

      if (formattedHistory.length < LIMIT) {
        setHasMore(false);
      }

      setMessages(prev => currentOffset === 0 ? formattedHistory : [...formattedHistory, ...prev]);
      
      // If first load, scroll to bottom. If loading more, maintain scroll position.
      if (currentOffset === 0) {
        scrollToBottom("auto");
        isInitialLoad.current = false;
      }
    } catch (error) {
      console.error('❌ Failed to load chat history:', error);
      toast.error('Could not load chat history');
    } finally {
      setIsLoadingHistory(false);
    }
  }, [threadId, user?.id, providerName]);

  // Initial Load
  useEffect(() => {
    setMessages([]);
    setOffset(0);
    setHasMore(true);
    isInitialLoad.current = true;
    fetchHistory(0);
  }, [threadId, fetchHistory]);

  // Handle Scroll to top for Infinite Loading
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop } = e.currentTarget;
    if (scrollTop === 0 && hasMore && !isLoadingHistory) {
      const nextOffset = offset + LIMIT;
      setOffset(nextOffset);
      fetchHistory(nextOffset);
    }
  };

  // Socket Logic (Simplified for brevity, same as your working version)
  useEffect(() => {
    if (!socketService.isConnected()) return;
    setIsConnected(socketService.isConnected());

    const handleNewMessage = (message: any) => {
      const formattedMessage: Message = {
        id: message.id,
        senderUserId: message.senderUserId,
        senderName: message.senderUserId === user?.id ? "You" : providerName,
        body: message.body,
        messageType: message.messageType || "TEXT",
        threadId: message.threadId,
        timestamp: new Date(message.createdAt || message.timestamp),
      };

      setMessages((prev) => {
        if (prev.find((m) => m.id === formattedMessage.id)) return prev;
        const newMsgs = [...prev, formattedMessage];
        scrollToBottom("smooth");
        return newMsgs;
      });
    };

    socketService.on("newMessage", handleNewMessage);
    if (threadId) socketService.joinThread(threadId);
    return () => socketService.off("newMessage", handleNewMessage);
  }, [threadId, providerName, user?.id]);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !threadId || isConnecting) return;
    setIsConnecting(true);
    try {
      await socketService.sendMessage(threadId, newMessage.trim());
      setNewMessage("");
      scrollToBottom("smooth");
    } catch (error: any) {
      toast.error("Failed to send message");
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <Card className="h-[600px] max-h-[600px] flex flex-col overflow-hidden">
      <CardHeader className="border-b flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {onBack && (
              <Button variant="ghost" size="sm" onClick={onBack}><ArrowLeft className="h-4 w-4" /></Button>
            )}
            <Avatar className="h-10 w-10">
              <AvatarImage src={providerAvatar} />
              <AvatarFallback><User className="h-5 w-5" /></AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-lg">{providerName}</CardTitle>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Circle className={`w-2 h-2 ${providerPresence.isOnline ? "fill-green-500 text-green-500" : "fill-gray-400 text-gray-400"}`} />
                {formatLastSeen(providerPresence.lastSeen, providerPresence.isOnline)}
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 min-h-0 p-0 overflow-hidden flex flex-col">
        {/* SCROLL CONTAINER */}
        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto p-4 scrollbar-thin"
        >
          <div className="space-y-4">
            {/* Loading more indicator at the top */}
            {isLoadingHistory && hasMore && (
              <div className="flex justify-center py-2">
                <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
              </div>
            )}

            {messages.map((message) => {
              const isOwn = message.senderUserId === user?.id;
              return (
                <div key={message.id} className={`flex gap-3 ${isOwn ? "flex-row-reverse" : "flex-row"}`}>
                  {!isOwn && (
                    <Avatar className="h-8 w-8 mt-1">
                      <AvatarImage src={providerAvatar} />
                      <AvatarFallback><User className="h-4 w-4" /></AvatarFallback>
                    </Avatar>
                  )}
                  <div className={`max-w-[75%] rounded-lg px-3 py-2 ${isOwn ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
                    <p className="text-xs font-medium mb-1 opacity-90">
                      {message.senderName || (isOwn ? "You" : providerName)}
                    </p>
                    <p className="text-sm">{message.body}</p>
                    <p className="text-[10px] mt-1 opacity-70">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} className="h-1" />
          </div>
        </div>
      </CardContent>

      <div className="p-4 border-t flex-shrink-0">
        <div className="flex items-center gap-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Type your message..."
            disabled={!isConnected || isConnecting}
          />
          <Button onClick={handleSendMessage} disabled={!newMessage.trim() || isConnecting}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}