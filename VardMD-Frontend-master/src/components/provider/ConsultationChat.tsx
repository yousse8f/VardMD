import React, { useState, useEffect, useRef } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Circle } from "lucide-react";
import { Send, MessageSquare, Loader2 } from "lucide-react";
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

interface ConsultationChatProps {
  patientName: string;
  threadId?: string;
  patientUserId?: string;
}

export function ConsultationChat({ patientName, threadId, patientUserId }: ConsultationChatProps) {
  const { user } = useAuth();
  const patientPresence = usePresence(patientUserId);

  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Debug: Log props changes
  console.log('💬 ConsultationChat props:', {
    patientName,
    threadId,
    patientUserId,
    userConnected: !!user?.id,
    socketConnected: socketService.isConnected()
  });

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Fetch chat history
  useEffect(() => {
    const fetchHistory = async () => {
      if (!threadId) return;

      setIsLoadingHistory(true);
      try {
        console.log('📜 Fetching history for thread:', threadId);
        const history = await getMessages(threadId);

        const formattedHistory: Message[] = history.map((msg: any) => ({
          id: msg.id,
          senderUserId: msg.senderUserId,
          senderName: msg.sender?.firstName ? `${msg.sender.firstName} ${msg.sender.lastName}` : (msg.senderUserId === user?.id ? 'You' : patientName),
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
  }, [threadId, user?.id, patientName]);

  // Setup socket listeners for real-time messaging
  useEffect(() => {
    if (!socketService.isConnected() || !threadId) return;

    const handleNewMessage = (message: any) => {
      console.log('📨 New message received:', message);

      const formattedMessage: Message = {
        id: message.id,
        senderUserId: message.senderUserId,
        senderName: message.senderUserId === user?.id ? 'You' : patientName,
        body: message.body,
        messageType: message.messageType || 'TEXT',
        threadId: message.threadId,
        timestamp: new Date(message.createdAt || message.timestamp)
      };

      setMessages(prev => {
        // Avoid duplicates
        if (prev.find(m => m.id === formattedMessage.id)) {
          return prev;
        }
        return [...prev, formattedMessage];
      });
    };

    socketService.on('newMessage', handleNewMessage);

    return () => {
      socketService.off('newMessage', handleNewMessage);
    };
  }, [threadId, user?.id, patientName]);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !threadId || isConnecting) return;

    setIsConnecting(true);

    try {
      console.log('📤 Sending message:', { threadId, body: newMessage });

      await socketService.sendMessage(threadId, newMessage.trim());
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

  return (
    <div className="flex flex-col h-full max-h-full border rounded-lg bg-background overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b bg-muted/30">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-primary" />
          <span className="font-medium">Consultation Chat</span>
        </div>
        {patientUserId && (
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Circle
              className={`w-2 h-2 ${patientPresence.isOnline
                  ? "fill-green-500 text-green-500"
                  : "fill-gray-400 text-gray-400"
                }`}
            />
            <span>
              {formatLastSeen(patientPresence.lastSeen, patientPresence.isOnline)}
            </span>
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 h-0 overflow-y-auto p-4">
        <div className="space-y-3">
          {isLoadingHistory && (
            <div className="flex justify-center py-4">
              <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
            </div>
          )}
          {!isLoadingHistory && messages.length === 0 && threadId && (
            <div className="text-center text-muted-foreground text-sm py-8">
              <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No messages yet. Start the conversation!</p>
            </div>
          )}
          {!threadId && (
            <div className="text-center text-muted-foreground text-sm py-8">
              <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>Select a patient from the worklist to start chatting</p>
            </div>
          )}
          {messages.map((message) => {
            const isOwn = message.senderUserId === user?.id;
            return (
              <div
                key={message.id}
                className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] rounded-lg px-3 py-2 ${isOwn
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                    }`}
                >
                  <p className="text-xs font-medium mb-1 opacity-90">
                    {message.senderName || (isOwn ? 'You' : 'Patient')}
                  </p>
                  <p className="text-sm">{message.body}</p>
                  <p className={`text-xs mt-1 ${isOwn
                    ? "text-primary-foreground/70"
                    : "text-muted-foreground"
                    }`}>
                    {message.timestamp.toLocaleTimeString('en-NG', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="p-3 border-t bg-muted/10">
        <div className="flex gap-2">
          <Input
            placeholder={threadId ? "Type a message..." : "Select a patient to start chatting"}
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
            disabled={!threadId || isConnecting}
          />
          <Button
            size="icon"
            onClick={handleSendMessage}
            disabled={!newMessage.trim() || !threadId || isConnecting}
            className={isConnecting ? "animate-pulse" : ""}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
