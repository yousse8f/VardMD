import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { ScrollArea } from '../ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Video,
  Phone,
  Mic,
  MicOff,
  VideoOff,
  Send,
  Paperclip,
  X,
  Maximize2,
  Minimize2,
  User,
  Stethoscope,
  Pill,
  FlaskConical,
  Scan,
  FileText,
  Calendar,
  Clock,
  CheckCheck,
  Users,
  Plus
} from 'lucide-react';
import { TelemedicineSession } from '../../types/chat';
import { Separator } from '../ui/separator';
import { toast } from 'sonner@2.0.3';

interface TelemedicineChatPanelProps {
  session?: TelemedicineSession;
  userRole: 'doctor' | 'nurse' | 'pharmacist' | 'lab' | 'radiology';
  isFloating?: boolean;
  onClose?: () => void;
}

export default function TelemedicineChatPanel({
  session: initialSession,
  userRole,
  isFloating = false,
  onClose
}: TelemedicineChatPanelProps) {
  const [session, setSession] = useState<TelemedicineSession>(
    initialSession || {
      session_id: 'tele-001',
      patient_id: 'pat-001',
      patient_name: 'Chioma Okonkwo',
      provider_id: 'prov-001',
      provider_name: 'Dr. Adebayo Okafor',
      provider_role: 'doctor',
      session_type: 'video',
      status: 'in-progress',
      started_at: new Date(),
      messages: [],
      participants: [
        {
          id: 'pat-001',
          name: 'Chioma Okonkwo',
          role: 'patient',
          joined_at: new Date(),
          is_active: true
        },
        {
          id: 'doc-001',
          name: 'Dr. Adebayo Okafor',
          role: 'doctor',
          joined_at: new Date(),
          is_active: true
        }
      ]
    }
  );

  const [newMessage, setNewMessage] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isExpanded, setIsExpanded] = useState(!isFloating);
  const [activeTab, setActiveTab] = useState<'chat' | 'actions' | 'timeline'>('chat');

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    const message = {
      id: `msg-${Date.now()}`,
      sender: 'provider' as const,
      senderName: session.provider_name,
      senderId: session.provider_id,
      content: newMessage,
      timestamp: new Date(),
      isRead: false
    };

    setSession({
      ...session,
      messages: [...session.messages, message]
    });

    setNewMessage('');
    toast.success('Message sent');
  };

  const handleQuickAction = (action: string) => {
    toast.info(`${action} initiated`);
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-NG', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getActionsByRole = () => {
    switch (userRole) {
      case 'doctor':
        return [
          { icon: Stethoscope, label: 'Add to EMR', action: 'add-emr' },
          { icon: Pill, label: 'Send Prescription', action: 'prescription' },
          { icon: FlaskConical, label: 'Order Lab Test', action: 'lab-order' },
          { icon: Scan, label: 'Order Imaging', action: 'imaging-order' },
          { icon: Calendar, label: 'Schedule Follow-up', action: 'follow-up' },
          { icon: FileText, label: 'Complete SOAP Note', action: 'soap-note' }
        ];
      case 'nurse':
        return [
          { icon: Stethoscope, label: 'Update Vitals', action: 'vitals' },
          { icon: FileText, label: 'Add Nursing Note', action: 'nursing-note' },
          { icon: Pill, label: 'Medication Admin', action: 'med-admin' },
          { icon: Calendar, label: 'Schedule Task', action: 'schedule-task' }
        ];
      case 'pharmacist':
        return [
          { icon: Pill, label: 'Verify Prescription', action: 'verify-rx' },
          { icon: FileText, label: 'Drug Interaction Check', action: 'interaction' },
          { icon: Stethoscope, label: 'Counseling Notes', action: 'counseling' },
          { icon: Calendar, label: 'Schedule Refill', action: 'refill' }
        ];
      case 'lab':
        return [
          { icon: FlaskConical, label: 'Confirm Test Order', action: 'confirm-test' },
          { icon: FileText, label: 'Upload Results', action: 'upload-results' },
          { icon: Calendar, label: 'Schedule Collection', action: 'schedule-collection' }
        ];
      case 'radiology':
        return [
          { icon: Scan, label: 'Confirm Imaging Order', action: 'confirm-imaging' },
          { icon: FileText, label: 'Upload Images', action: 'upload-images' },
          { icon: Calendar, label: 'Schedule Scan', action: 'schedule-scan' }
        ];
      default:
        return [];
    }
  };

  if (isFloating && !isExpanded) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          size="lg"
          className="rounded-full h-14 w-14 shadow-lg"
          onClick={() => setIsExpanded(true)}
        >
          <Video className="h-6 w-6" />
        </Button>
        {session.messages.filter(m => !m.isRead && m.sender === 'patient').length > 0 && (
          <Badge className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center">
            {session.messages.filter(m => !m.isRead && m.sender === 'patient').length}
          </Badge>
        )}
      </div>
    );
  }

  return (
    <Card className={`${isFloating ? 'fixed bottom-4 right-4 w-96 z-50 shadow-2xl' : 'h-full'}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-primary/10 text-primary">
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-base">{session.patient_name}</CardTitle>
              <CardDescription className="text-xs">
                {session.session_type === 'video' ? 'Video' : session.session_type === 'audio' ? 'Audio' : 'Chat'} Consultation
              </CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Badge 
              variant={session.status === 'in-progress' ? 'default' : 'secondary'}
              className="text-xs"
            >
              <div className="h-2 w-2 rounded-full bg-current animate-pulse mr-1" />
              {session.status === 'in-progress' ? 'Live' : session.status}
            </Badge>
            {isFloating && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsExpanded(!isExpanded)}
                >
                  {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </Button>
                {onClose && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
          <div className="px-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="chat">Chat</TabsTrigger>
              <TabsTrigger value="actions">Actions</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="chat" className="mt-0">
            <div className="flex flex-col" style={{ height: isFloating ? '400px' : '600px' }}>
              {/* Video/Audio Controls */}
              {(session.session_type === 'video' || session.session_type === 'audio') && session.status === 'in-progress' && (
                <div className="p-4 border-b bg-muted/30">
                  <div className="flex items-center justify-center gap-2">
                    <Button
                      variant={isMuted ? 'destructive' : 'default'}
                      size="sm"
                      onClick={() => setIsMuted(!isMuted)}
                    >
                      {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                    </Button>
                    {session.session_type === 'video' && (
                      <Button
                        variant={isVideoOff ? 'destructive' : 'default'}
                        size="sm"
                        onClick={() => setIsVideoOff(!isVideoOff)}
                      >
                        {isVideoOff ? <VideoOff className="h-4 w-4" /> : <Video className="h-4 w-4" />}
                      </Button>
                    )}
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => {
                        setSession({ ...session, status: 'completed' });
                        toast.success('Session ended');
                      }}
                    >
                      <Phone className="h-4 w-4 rotate-[135deg]" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-3">
                  {session.messages.length === 0 && (
                    <div className="text-center text-sm text-muted-foreground py-8">
                      <p>No messages yet</p>
                      <p className="text-xs mt-1">Start the conversation</p>
                    </div>
                  )}
                  {session.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'provider' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[80%]`}>
                        {message.sender !== 'provider' && (
                          <p className="text-xs text-muted-foreground mb-1">{message.senderName}</p>
                        )}
                        <div
                          className={`rounded-lg p-3 text-sm ${
                            message.sender === 'provider'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted'
                          }`}
                        >
                          <p>{message.content}</p>
                          <div className="flex items-center gap-1 mt-1">
                            <span className="text-xs opacity-70">{formatTime(message.timestamp)}</span>
                            {message.sender === 'provider' && message.isRead && (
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
              <div className="p-4 border-t">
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
                  <Button size="sm" onClick={handleSendMessage}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="actions" className="mt-0">
            <ScrollArea style={{ height: isFloating ? '400px' : '600px' }}>
              <div className="p-4 space-y-2">
                <h4 className="text-sm font-medium mb-3">Quick Actions</h4>
                {getActionsByRole().map((action) => (
                  <Button
                    key={action.action}
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleQuickAction(action.label)}
                  >
                    <action.icon className="h-4 w-4 mr-2" />
                    {action.label}
                  </Button>
                ))}
                
                <Separator className="my-4" />
                
                <h4 className="text-sm font-medium mb-3">Participants</h4>
                <div className="space-y-2">
                  {session.participants.map((participant) => (
                    <div
                      key={participant.id}
                      className="flex items-center gap-2 p-2 rounded border"
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {participant.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{participant.name}</p>
                        <p className="text-xs text-muted-foreground capitalize">{participant.role}</p>
                      </div>
                      {participant.is_active && (
                        <div className="h-2 w-2 rounded-full bg-green-500" />
                      )}
                    </div>
                  ))}
                </div>
                
                <Button variant="outline" className="w-full" size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Participant
                </Button>
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="timeline" className="mt-0">
            <ScrollArea style={{ height: isFloating ? '400px' : '600px' }}>
              <div className="p-4 space-y-4">
                <h4 className="text-sm font-medium">Session Timeline</h4>
                
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="h-8 w-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                        <Clock className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="w-px h-full bg-border mt-1" />
                    </div>
                    <div className="flex-1 pb-4">
                      <p className="text-sm font-medium">Session Started</p>
                      <p className="text-xs text-muted-foreground">
                        {session.started_at && formatTime(session.started_at)}
                      </p>
                    </div>
                  </div>

                  {session.participants.map((participant, index) => (
                    <div key={participant.id} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                          <Users className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        {index < session.participants.length - 1 && (
                          <div className="w-px h-full bg-border mt-1" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <p className="text-sm font-medium">{participant.name} joined</p>
                        <p className="text-xs text-muted-foreground capitalize">
                          {participant.role} • {participant.joined_at && formatTime(participant.joined_at)}
                        </p>
                      </div>
                    </div>
                  ))}

                  {session.status === 'completed' && session.ended_at && (
                    <div className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="h-8 w-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                          <CheckCheck className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Session Ended</p>
                        <p className="text-xs text-muted-foreground">
                          {formatTime(session.ended_at)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {session.linked_emr_encounter && (
                  <>
                    <Separator />
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => toast.info('Opening EMR encounter...')}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      View EMR Encounter
                    </Button>
                  </>
                )}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
