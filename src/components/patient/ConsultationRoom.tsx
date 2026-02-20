import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Separator } from "../ui/separator";
import { ScrollArea } from "../ui/scroll-area";
import { Alert, AlertDescription } from "../ui/alert";
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  MessageSquare, 
  Send,
  Phone,
  Settings,
  Maximize,
  Users,
  Clock,
  AlertTriangle
} from "lucide-react";
// Simple date formatting utility
const formatDate = (date: Date, formatStr: string) => {
  const options: Intl.DateTimeFormatOptions = {};
  
  if (formatStr.includes('h:mm a')) {
    options.hour = 'numeric';
    options.minute = '2-digit';
    options.hour12 = true;
  }
  
  return new Intl.DateTimeFormat('en-US', options).format(date);
};

interface ConsultationRoomProps {
  consultation: any;
  onExit: () => void;
}

export function ConsultationRoom({ consultation, onExit }: ConsultationRoomProps) {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [chatMessage, setChatMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "1",
      sender: "provider",
      senderName: consultation.provider.name,
      message: "Hello! I can see you're connected. How are you feeling today?",
      timestamp: new Date()
    },
    {
      id: "2", 
      sender: "patient",
      senderName: "You",
      message: "Hello Doctor, I've been experiencing the symptoms we discussed.",
      timestamp: new Date()
    }
  ]);

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      const newMessage = {
        id: Date.now().toString(),
        sender: "patient",
        senderName: "You", 
        message: chatMessage.trim(),
        timestamp: new Date()
      };
      setMessages([...messages, newMessage]);
      setChatMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleEndConsultation = () => {
    if (window.confirm("Are you sure you want to end this consultation?")) {
      onExit();
    }
  };

  return (
    <div className="h-screen bg-black flex flex-col">
      {/* Header */}
      <div className="bg-white border-b p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-10 w-10">
              <AvatarImage src={consultation.provider.photo} alt={consultation.provider.name} />
              <AvatarFallback>
                {consultation.provider.name.split(' ').map((n: string) => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3>{consultation.provider.name}</h3>
              <p className="text-muted-foreground">{consultation.provider.specialty}</p>
            </div>
            <Badge variant="default" className="bg-green-100 text-green-800 border-green-200">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              In Session
            </Badge>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{formatDate(new Date(), 'h:mm a')}</span>
            </div>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Video Area */}
        <div className="flex-1 relative bg-gray-900">
          {/* Provider Video */}
          <div className="h-full relative">
            <div className="absolute inset-0 bg-gradient-to-b from-gray-800 to-gray-900 flex items-center justify-center">
              <div className="text-center text-white">
                <Avatar className="h-32 w-32 mx-auto mb-4">
                  <AvatarImage src={consultation.provider.photo} alt={consultation.provider.name} />
                  <AvatarFallback className="h-32 w-32 text-4xl">
                    {consultation.provider.name.split(' ').map((n: string) => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <h3 className="text-xl">{consultation.provider.name}</h3>
                <p className="text-gray-300">{consultation.provider.specialty}</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm">Connected</span>
                </div>
              </div>
            </div>

            {/* Patient Video (Picture-in-Picture) */}
            <div className="absolute bottom-4 right-4 w-48 h-36 bg-gray-800 rounded-lg border-2 border-white shadow-lg">
              <div className="h-full flex items-center justify-center text-white">
                {isVideoOn ? (
                  <div className="text-center">
                    <Users className="w-8 h-8 mx-auto mb-2" />
                    <span>You</span>
                  </div>
                ) : (
                  <div className="text-center">
                    <VideoOff className="w-8 h-8 mx-auto mb-2" />
                    <span>Camera Off</span>
                  </div>
                )}
              </div>
            </div>

            {/* Connection Status */}
            <div className="absolute top-4 left-4">
              <Badge variant="default" className="bg-green-100 text-green-800 border-green-200">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Connected
              </Badge>
            </div>

            {/* Full Screen Button */}
            <Button 
              variant="secondary" 
              size="sm" 
              className="absolute top-4 right-4"
            >
              <Maximize className="w-4 h-4" />
            </Button>
          </div>

          {/* Controls */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
            <div className="flex items-center gap-3 bg-white/90 backdrop-blur rounded-full px-6 py-3 shadow-lg">
              <Button
                variant={isAudioOn ? "default" : "destructive"}
                size="sm"
                className="rounded-full h-12 w-12"
                onClick={() => setIsAudioOn(!isAudioOn)}
              >
                {isAudioOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </Button>
              
              <Button
                variant={isVideoOn ? "default" : "destructive"}
                size="sm"
                className="rounded-full h-12 w-12"
                onClick={() => setIsVideoOn(!isVideoOn)}
              >
                {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </Button>
              
              <Button
                variant="destructive"
                size="sm"
                className="rounded-full h-12 w-12"
                onClick={handleEndConsultation}
              >
                <Phone className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Chat Panel */}
        <div className="w-80 bg-white border-l flex flex-col">
          <div className="p-4 border-b">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              <h3>Chat</h3>
            </div>
          </div>

          {/* Consultation Context */}
          <div className="p-4 border-b bg-gray-50">
            <h4>Consultation Details</h4>
            <p className="text-muted-foreground">{consultation.reasonForVisit}</p>
            <div className="mt-2">
              <Badge variant="secondary">{consultation.type}</Badge>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'patient' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.sender === 'patient'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{message.message}</p>
                    <p className={`text-xs mt-1 ${
                      message.sender === 'patient' 
                        ? 'text-primary-foreground/70' 
                        : 'text-gray-500'
                    }`}>
                      {formatDate(message.timestamp, 'h:mm a')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Message Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                placeholder="Type a message..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
              />
              <Button size="sm" onClick={handleSendMessage}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Connection Warning */}
      <Alert className="m-4 border-yellow-200 bg-yellow-50">
        <AlertTriangle className="h-4 w-4 text-yellow-600" />
        <AlertDescription className="text-yellow-800">
          This is a demo consultation room. In a real implementation, this would be integrated with a video calling service like Twilio, Agora, or WebRTC.
        </AlertDescription>
      </Alert>
    </div>
  );
}