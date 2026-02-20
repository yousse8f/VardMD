import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Alert, AlertDescription } from "../ui/alert";
import { ScrollArea } from "../ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { 
  MessageSquare, 
  Send, 
  Package, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  User, 
  FileText, 
  Pill, 
  Users, 
  Bell, 
  Phone, 
  Mail, 
  Activity, 
  Calendar, 
  Paperclip, 
  Download, 
  AlertCircle,
  ShieldCheck,
  Zap,
  RefreshCw,
  ArrowRight,
  CheckCheck,
  MessageCircle,
  ThumbsUp,
  ThumbsDown,
  Star,
  Flag
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { MedicationRequestModal } from "./modals/MedicationRequestModal";

type RequestStatus = 'pending' | 'processing' | 'ready' | 'completed' | 'declined';
type Priority = 'stat' | 'urgent' | 'routine';
type CommunicationType = 'request' | 'chat';

interface MedicationRequest {
  id: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  ward: string;
  bed: string;
  prescriptionId: string;
  drugName: string;
  dosage: string;
  quantity: number;
  nurse: {
    id: string;
    name: string;
    avatar?: string;
  };
  pharmacist?: {
    id: string;
    name: string;
    avatar?: string;
  };
  status: RequestStatus;
  priority: Priority;
  notes: string;
  requestedAt: string;
  updatedAt: string;
  completedAt?: string;
  substituteOffered?: {
    drugName: string;
    reason: string;
    approved: boolean;
  };
}

interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'nurse' | 'pharmacist';
  message: string;
  timestamp: string;
  attachments?: {
    id: string;
    name: string;
    url: string;
    type: string;
  }[];
  readBy: string[];
  isSystemMessage?: boolean;
}

interface ChatConversation {
  id: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  participants: {
    nurse: { id: string; name: string; avatar?: string };
    pharmacist: { id: string; name: string; avatar?: string };
  };
  messages: ChatMessage[];
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  isActive: boolean;
}

export function NursePharmacyComm() {
  const [activeTab, setActiveTab] = useState<'requests' | 'chat'>('requests');
  const [activeConversation, setActiveConversation] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showSubstituteModal, setShowSubstituteModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<MedicationRequest | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Mock current user (would come from context)
  const currentUser = {
    id: 'nurse-001',
    name: 'Nurse Grace Adeoye',
    role: 'nurse' as const,
    avatar: ''
  };

  // Mock medication requests
  const [medicationRequests, setMedicationRequests] = useState<MedicationRequest[]>([
    {
      id: 'REQ-001',
      patientId: 'PAT-001',
      patientName: 'Chioma Okoro',
      patientMrn: 'MRN-001234',
      ward: 'Medical Ward A',
      bed: 'A12',
      prescriptionId: 'RX-2025-0456',
      drugName: 'Paracetamol 500mg',
      dosage: '2 tablets TID',
      quantity: 30,
      nurse: { id: 'nurse-001', name: 'Nurse Grace Adeoye' },
      pharmacist: { id: 'pharm-001', name: 'Pharm. Kemi Adeleke' },
      status: 'processing',
      priority: 'urgent',
      notes: 'Patient experiencing fever, needs urgently for morning round',
      requestedAt: '2025-09-11 08:30',
      updatedAt: '2025-09-11 09:15'
    },
    {
      id: 'REQ-002',
      patientId: 'PAT-002',
      patientName: 'Ahmed Bello',
      patientMrn: 'MRN-001235',
      ward: 'Surgical Ward B',
      bed: 'B08',
      prescriptionId: 'RX-2025-0457',
      drugName: 'Amoxicillin 250mg',
      dosage: '1 capsule QID',
      quantity: 28,
      nurse: { id: 'nurse-002', name: 'Nurse Blessing Uche' },
      status: 'ready',
      priority: 'routine',
      notes: 'Post-operative antibiotic',
      requestedAt: '2025-09-11 07:45',
      updatedAt: '2025-09-11 09:30'
    },
    {
      id: 'REQ-003',
      patientId: 'PAT-003',
      patientName: 'Kemi Adeyemi',
      patientMrn: 'MRN-001236',
      ward: 'ICU',
      bed: 'ICU-05',
      prescriptionId: 'RX-2025-0458',
      drugName: 'Morphine 10mg/ml',
      dosage: '5mg PRN',
      quantity: 10,
      nurse: { id: 'nurse-003', name: 'Nurse Samuel Okafor' },
      pharmacist: { id: 'pharm-002', name: 'Pharm. Adebayo Tunde' },
      status: 'pending',
      priority: 'stat',
      notes: 'Patient in severe pain, requires immediate attention',
      requestedAt: '2025-09-11 10:15',
      updatedAt: '2025-09-11 10:15',
      substituteOffered: {
        drugName: 'Fentanyl 25mcg/hr patch',
        reason: 'Morphine out of stock, equivalent pain management',
        approved: false
      }
    }
  ]);

  // Mock chat conversations
  const [conversations, setConversations] = useState<ChatConversation[]>([
    {
      id: 'CHAT-001',
      patientId: 'PAT-001',
      patientName: 'Chioma Okoro',
      patientMrn: 'MRN-001234',
      participants: {
        nurse: { id: 'nurse-001', name: 'Nurse Grace Adeoye' },
        pharmacist: { id: 'pharm-001', name: 'Pharm. Kemi Adeleke' }
      },
      messages: [
        {
          id: 'MSG-001',
          senderId: 'nurse-001',
          senderName: 'Nurse Grace Adeoye',
          senderRole: 'nurse',
          message: 'Hi Kemi, quick question about the Paracetamol for Chioma Okoro. Can we increase the dosage frequency?',
          timestamp: '2025-09-11 08:45',
          readBy: ['nurse-001', 'pharm-001']
        },
        {
          id: 'MSG-002',
          senderId: 'pharm-001',
          senderName: 'Pharm. Kemi Adeleke',
          senderRole: 'pharmacist',
          message: 'Hi Grace! Let me check her weight and current vitals. What\'s her current temperature?',
          timestamp: '2025-09-11 08:47',
          readBy: ['nurse-001', 'pharm-001']
        },
        {
          id: 'MSG-003',
          senderId: 'nurse-001',
          senderName: 'Nurse Grace Adeoye',
          senderRole: 'nurse',
          message: 'Current temp is 39.2°C, and she weighs 65kg. She\'s still feeling quite uncomfortable.',
          timestamp: '2025-09-11 08:50',
          readBy: ['nurse-001', 'pharm-001']
        },
        {
          id: 'MSG-004',
          senderId: 'pharm-001',
          senderName: 'Pharm. Kemi Adeleke',
          senderRole: 'pharmacist',
          message: 'Based on her weight and temp, we can go to QID (every 6 hours). I\'ll update the dispensing order now.',
          timestamp: '2025-09-11 08:52',
          readBy: ['nurse-001', 'pharm-001']
        }
      ],
      lastMessage: 'Based on her weight and temp, we can go to QID (every 6 hours). I\'ll update the dispensing order now.',
      lastMessageAt: '2025-09-11 08:52',
      unreadCount: 0,
      isActive: true
    },
    {
      id: 'CHAT-002',
      patientId: 'PAT-003',
      patientName: 'Kemi Adeyemi',
      patientMrn: 'MRN-001236',
      participants: {
        nurse: { id: 'nurse-003', name: 'Nurse Samuel Okafor' },
        pharmacist: { id: 'pharm-002', name: 'Pharm. Adebayo Tunde' }
      },
      messages: [
        {
          id: 'MSG-005',
          senderId: 'pharm-002',
          senderName: 'Pharm. Adebayo Tunde',
          senderRole: 'pharmacist',
          message: 'Samuel, I see your morphine request for Kemi. Unfortunately, we\'re out of morphine vials. I can offer Fentanyl patches as a substitute - same pain relief, longer duration. What do you think?',
          timestamp: '2025-09-11 10:20',
          readBy: ['pharm-002']
        }
      ],
      lastMessage: 'Samuel, I see your morphine request for Kemi. Unfortunately, we\'re out of morphine vials...',
      lastMessageAt: '2025-09-11 10:20',
      unreadCount: 1,
      isActive: true
    }
  ]);

  const getStatusBadge = (status: RequestStatus) => {
    const statusConfig = {
      pending: { label: 'Pending', variant: 'secondary' as const, icon: Clock },
      processing: { label: 'Processing', variant: 'default' as const, icon: RefreshCw },
      ready: { label: 'Ready', variant: 'default' as const, icon: CheckCircle },
      completed: { label: 'Completed', variant: 'outline' as const, icon: CheckCheck },
      declined: { label: 'Declined', variant: 'destructive' as const, icon: AlertTriangle }
    };
    
    const config = statusConfig[status];
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className="flex items-center space-x-1">
        <Icon className="h-3 w-3" />
        <span>{config.label}</span>
      </Badge>
    );
  };

  const getPriorityBadge = (priority: Priority) => {
    const priorityConfig = {
      stat: { label: 'STAT', variant: 'destructive' as const, icon: Zap },
      urgent: { label: 'Urgent', variant: 'secondary' as const, icon: AlertCircle },
      routine: { label: 'Routine', variant: 'outline' as const, icon: Clock }
    };
    
    const config = priorityConfig[priority];
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className="flex items-center space-x-1">
        <Icon className="h-3 w-3" />
        <span>{config.label}</span>
      </Badge>
    );
  };

  const filteredRequests = medicationRequests.filter(request => {
    const matchesSearch = 
      request.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.patientMrn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.drugName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.ward.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || request.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const filteredConversations = conversations.filter(conv => {
    return conv.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
           conv.patientMrn.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleCreateRequest = async (requestData: any) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newRequest: MedicationRequest = {
        id: `REQ-${Date.now()}`,
        ...requestData,
        nurse: currentUser,
        status: 'pending' as RequestStatus,
        requestedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      setMedicationRequests(prev => [newRequest, ...prev]);
      toast.success('Medication request sent to pharmacy');
      setShowRequestModal(false);
    } catch (error) {
      toast.error('Failed to send request');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateRequestStatus = async (requestId: string, newStatus: RequestStatus) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setMedicationRequests(prev => prev.map(req => 
        req.id === requestId 
          ? { ...req, status: newStatus, updatedAt: new Date().toISOString() }
          : req
      ));
      
      toast.success(`Request ${newStatus.replace('_', ' ')}`);
    } catch (error) {
      toast.error('Failed to update request');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !activeConversation) return;
    
    try {
      const message: ChatMessage = {
        id: `MSG-${Date.now()}`,
        senderId: currentUser.id,
        senderName: currentUser.name,
        senderRole: currentUser.role,
        message: newMessage.trim(),
        timestamp: new Date().toISOString(),
        readBy: [currentUser.id]
      };

      setConversations(prev => prev.map(conv =>
        conv.id === activeConversation
          ? {
              ...conv,
              messages: [...conv.messages, message],
              lastMessage: message.message,
              lastMessageAt: message.timestamp
            }
          : conv
      ));

      setNewMessage('');
      toast.success('Message sent');
    } catch (error) {
      toast.error('Failed to send message');
    }
  };

  const renderRequestsTab = () => (
    <div className="space-y-6">
      {/* Header and Actions */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Medication Requests</h2>
          <p className="text-muted-foreground">Structured requests and status tracking</p>
        </div>
        <Button onClick={() => setShowRequestModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Request
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-amber-500 bg-gradient-to-br from-amber-50/80 to-amber-100/50 dark:from-amber-950/30 dark:to-amber-900/20 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 mb-1">Pending</p>
                <p className="text-2xl font-extrabold text-amber-900 dark:text-amber-100">
                  {medicationRequests.filter(r => r.status === 'pending').length}
                </p>
              </div>
              <div className="bg-amber-500 dark:bg-amber-600 rounded-full p-2 flex-shrink-0 shadow-md">
                <Clock className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 bg-gradient-to-br from-blue-50/80 to-blue-100/50 dark:from-blue-950/30 dark:to-blue-900/20 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 mb-1">Processing</p>
                <p className="text-2xl font-extrabold text-blue-900 dark:text-blue-100">
                  {medicationRequests.filter(r => r.status === 'processing').length}
                </p>
              </div>
              <div className="bg-blue-500 dark:bg-blue-600 rounded-full p-2 flex-shrink-0 shadow-md">
                <RefreshCw className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-500 bg-gradient-to-br from-emerald-50/80 to-emerald-100/50 dark:from-emerald-950/30 dark:to-emerald-900/20 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 mb-1">Ready</p>
                <p className="text-2xl font-extrabold text-emerald-900 dark:text-emerald-100">
                  {medicationRequests.filter(r => r.status === 'ready').length}
                </p>
              </div>
              <div className="bg-emerald-500 dark:bg-emerald-600 rounded-full p-2 flex-shrink-0 shadow-md">
                <CheckCircle className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500 bg-gradient-to-br from-red-50/80 to-red-100/50 dark:from-red-950/30 dark:to-red-900/20 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-red-700 dark:text-red-300 mb-1">STAT Orders</p>
                <p className="text-2xl font-extrabold text-red-900 dark:text-red-100">
                  {medicationRequests.filter(r => r.priority === 'stat').length}
                </p>
              </div>
              <div className="bg-red-500 dark:bg-red-600 rounded-full p-2 flex-shrink-0 shadow-md">
                <Zap className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search requests by patient, MRN, drug..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="ready">Ready</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="declined">Declined</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="stat">STAT</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="routine">Routine</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Requests Table */}
      <Card>
        <CardHeader>
          <CardTitle>Active Requests</CardTitle>
          <CardDescription>Track medication requests and their current status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient & Location</TableHead>
                <TableHead>Medication</TableHead>
                <TableHead>Nurse</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Updated</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{request.patientName}</p>
                      <p className="text-sm text-muted-foreground">{request.patientMrn}</p>
                      <p className="text-xs text-muted-foreground">{request.ward} - {request.bed}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{request.drugName}</p>
                      <p className="text-sm text-muted-foreground">{request.dosage}</p>
                      <p className="text-xs text-muted-foreground">Qty: {request.quantity}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={request.nurse.avatar} />
                        <AvatarFallback className="text-xs">
                          {request.nurse.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{request.nurse.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getPriorityBadge(request.priority)}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(request.status)}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-muted-foreground">
                      {new Date(request.updatedAt).toLocaleString()}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedRequest(request);
                          setShowViewModal(true);
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          // Open chat for this patient
                          const conversation = conversations.find(c => c.patientId === request.patientId);
                          if (conversation) {
                            setActiveConversation(conversation.id);
                            setActiveTab('chat');
                          }
                        }}
                      >
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredRequests.length === 0 && (
            <div className="text-center py-8">
              <Package className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
              <p className="text-muted-foreground">No medication requests found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const renderChatTab = () => (
    <div className="flex h-[600px] border rounded-lg">
      {/* Conversations List */}
      <div className="w-1/3 border-r">
        <div className="p-4 border-b">
          <h3 className="font-medium mb-2">Chat</h3>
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
        
        <ScrollArea className="h-[500px]">
          <div className="p-2">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  activeConversation === conversation.id
                    ? 'bg-primary/10 border border-primary/20'
                    : 'hover:bg-muted/50'
                }`}
                onClick={() => setActiveConversation(conversation.id)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium text-sm">{conversation.patientName}</p>
                    <p className="text-xs text-muted-foreground">{conversation.patientMrn}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-muted-foreground">
                      {new Date(conversation.lastMessageAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                    {conversation.unreadCount > 0 && (
                      <Badge variant="destructive" className="h-5 w-5 text-xs p-0 flex items-center justify-center mt-1">
                        {conversation.unreadCount}
                      </Badge>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 mb-2">
                  <Avatar className="h-5 w-5">
                    <AvatarFallback className="text-xs">
                      {conversation.participants.nurse.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  <Avatar className="h-5 w-5">
                    <AvatarFallback className="text-xs">
                      {conversation.participants.pharmacist.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                </div>
                
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {conversation.lastMessage}
                </p>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 flex flex-col">
        {activeConversation ? (
          <>
            {/* Chat Header */}
            {(() => {
              const conversation = conversations.find(c => c.id === activeConversation);
              if (!conversation) return null;
              
              return (
                <div className="p-4 border-b">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{conversation.patientName}</h3>
                      <p className="text-sm text-muted-foreground">{conversation.patientMrn}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-xs">
                        <Activity className="h-3 w-3 mr-1" />
                        Active
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Phone className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-xs">
                          {conversation.participants.nurse.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{conversation.participants.nurse.name}</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-xs">
                          {conversation.participants.pharmacist.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{conversation.participants.pharmacist.name}</span>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {conversations
                  .find(c => c.id === activeConversation)
                  ?.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.senderId === currentUser.id ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-[70%] rounded-lg p-3 ${
                          message.senderId === currentUser.id
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        }`}
                      >
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-xs font-medium">{message.senderName}</span>
                          <Badge 
                            variant={message.senderRole === 'nurse' ? 'secondary' : 'outline'} 
                            className="text-xs h-4"
                          >
                            {message.senderRole}
                          </Badge>
                        </div>
                        <p className="text-sm">{message.message}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs opacity-70">
                            {new Date(message.timestamp).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                          {message.senderId === currentUser.id && (
                            <CheckCheck className="h-3 w-3 opacity-70" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t">
              <div className="flex items-center space-x-2">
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
                <Button 
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  size="sm"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" className="text-xs">
                    <Pill className="h-3 w-3 mr-1" />
                    Quick: Stock Check
                  </Button>
                  <Button variant="ghost" size="sm" className="text-xs">
                    <AlertCircle className="h-3 w-3 mr-1" />
                    Quick: Dosage Query
                  </Button>
                </div>
                <div className="text-xs text-muted-foreground">
                  Press Enter to send
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageSquare className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
              <p className="text-muted-foreground">Select a conversation to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Internal Chat</h1>
          <p className="text-muted-foreground">
            Streamlined medication requests and real-time communication
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center space-x-1">
            <Activity className="h-3 w-3" />
            <span>Real-time</span>
          </Badge>
          <Badge variant="outline" className="flex items-center space-x-1">
            <ShieldCheck className="h-3 w-3" />
            <span>Audit Compliant</span>
          </Badge>
        </div>
      </div>

      {/* Communication Types */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium">Structured Requests</h3>
                  <p className="text-sm text-muted-foreground">
                    Formal medication requests with status tracking
                  </p>
                </div>
              </div>
              <ul className="text-sm text-muted-foreground ml-13 space-y-1">
                <li>• Medication requests based on prescriptions</li>
                <li>• Stock availability checks</li>
                <li>• Automated status updates</li>
                <li>• Priority handling (STAT, Urgent, Routine)</li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium">Real-time Messaging</h3>
                  <p className="text-sm text-muted-foreground">
                    Contextual chat for clarifications and updates
                  </p>
                </div>
              </div>
              <ul className="text-sm text-muted-foreground ml-13 space-y-1">
                <li>• Patient-context conversations</li>
                <li>• Dosage clarifications</li>
                <li>• Alternative medication discussions</li>
                <li>• File attachments support</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Interface */}
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'requests' | 'chat')}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="requests" className="flex items-center space-x-2">
            <FileText className="h-4 w-4" />
            <span>Medication Requests</span>
            {medicationRequests.filter(r => r.status === 'pending').length > 0 && (
              <Badge variant="destructive" className="h-4 w-4 text-xs p-0 flex items-center justify-center ml-2">
                {medicationRequests.filter(r => r.status === 'pending').length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="chat" className="flex items-center space-x-2">
            <MessageSquare className="h-4 w-4" />
            <span>Real-time Chat</span>
            {conversations.reduce((sum, conv) => sum + conv.unreadCount, 0) > 0 && (
              <Badge variant="destructive" className="h-4 w-4 text-xs p-0 flex items-center justify-center ml-2">
                {conversations.reduce((sum, conv) => sum + conv.unreadCount, 0)}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="requests">
          {renderRequestsTab()}
        </TabsContent>

        <TabsContent value="chat">
          {renderChatTab()}
        </TabsContent>
      </Tabs>

      {/* Medication Request Modal */}
      <MedicationRequestModal
        isOpen={showRequestModal}
        onClose={() => setShowRequestModal(false)}
        onSubmit={handleCreateRequest}
        isLoading={isLoading}
      />

      {/* View Request Details Modal */}
      <Dialog open={showViewModal} onOpenChange={setShowViewModal}>
        <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Medication Request Details</DialogTitle>
            <DialogDescription>
              Complete information about this medication request
            </DialogDescription>
          </DialogHeader>
          
          {selectedRequest && (
            <div className="space-y-6">
              {/* Patient Information */}
              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-3 flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  Patient Information
                </h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Name:</span>
                    <p className="font-medium">{selectedRequest.patientName}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">MRN:</span>
                    <p className="font-medium">{selectedRequest.patientMrn}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Ward:</span>
                    <p>{selectedRequest.ward}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Bed:</span>
                    <p>{selectedRequest.bed}</p>
                  </div>
                </div>
              </div>

              {/* Medication Details */}
              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-3 flex items-center">
                  <Pill className="h-4 w-4 mr-2" />
                  Medication Details
                </h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Drug Name:</span>
                    <p className="font-medium">{selectedRequest.drugName}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Dosage:</span>
                    <p>{selectedRequest.dosage}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Quantity:</span>
                    <p>{selectedRequest.quantity} units</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Prescription ID:</span>
                    <p className="font-medium">{selectedRequest.prescriptionId}</p>
                  </div>
                </div>
              </div>

              {/* Request Information */}
              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-3 flex items-center">
                  <FileText className="h-4 w-4 mr-2" />
                  Request Information
                </h4>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Priority:</span>
                      <div className="mt-1">{getPriorityBadge(selectedRequest.priority)}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Status:</span>
                      <div className="mt-1">{getStatusBadge(selectedRequest.status)}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Requested:</span>
                      <p>{new Date(selectedRequest.requestedAt).toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Last Updated:</span>
                      <p>{new Date(selectedRequest.updatedAt).toLocaleString()}</p>
                    </div>
                  </div>

                  {selectedRequest.completedAt && (
                    <div>
                      <span className="text-muted-foreground">Completed:</span>
                      <p>{new Date(selectedRequest.completedAt).toLocaleString()}</p>
                    </div>
                  )}

                  {selectedRequest.notes && (
                    <div>
                      <span className="text-muted-foreground">Request Notes:</span>
                      <p className="mt-1 p-2 bg-muted/30 rounded">{selectedRequest.notes}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Staff Information */}
              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-3 flex items-center">
                  <Users className="h-4 w-4 mr-2" />
                  Staff Information
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-muted-foreground text-sm">Requesting Nurse:</span>
                    <div className="flex items-center space-x-2 mt-1">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={selectedRequest.nurse.avatar} />
                        <AvatarFallback className="text-xs">
                          {selectedRequest.nurse.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{selectedRequest.nurse.name}</p>
                        <p className="text-xs text-muted-foreground">Nurse</p>
                      </div>
                    </div>
                  </div>

                  {selectedRequest.pharmacist && (
                    <div>
                      <span className="text-muted-foreground text-sm">Assigned Pharmacist:</span>
                      <div className="flex items-center space-x-2 mt-1">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={selectedRequest.pharmacist.avatar} />
                          <AvatarFallback className="text-xs">
                            {selectedRequest.pharmacist.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">{selectedRequest.pharmacist.name}</p>
                          <p className="text-xs text-muted-foreground">Pharmacist</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Substitute Information */}
              {selectedRequest.substituteOffered && (
                <div className="border rounded-lg p-4 border-orange-200 bg-orange-50/50">
                  <h4 className="font-medium mb-3 flex items-center text-orange-800">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Substitute Medication Offered
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">Substitute Drug:</span>
                      <p className="font-medium">{selectedRequest.substituteOffered.drugName}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Reason:</span>
                      <p>{selectedRequest.substituteOffered.reason}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Status:</span>
                      <Badge variant={selectedRequest.substituteOffered.approved ? 'default' : 'secondary'}>
                        {selectedRequest.substituteOffered.approved ? 'Approved' : 'Pending Approval'}
                      </Badge>
                    </div>
                  </div>
                  
                  {!selectedRequest.substituteOffered.approved && (
                    <div className="flex space-x-2 mt-3">
                      <Button 
                        size="sm"
                        onClick={() => {
                          // TODO: Approve substitute
                          toast.success('Substitute approved');
                          setShowViewModal(false);
                        }}
                      >
                        <ThumbsUp className="h-3 w-3 mr-1" />
                        Approve
                      </Button>
                      <Button 
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          // TODO: Decline substitute
                          toast.info('Substitute declined');
                          setShowViewModal(false);
                        }}
                      >
                        <ThumbsDown className="h-3 w-3 mr-1" />
                        Decline
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {/* Status Information */}
              {selectedRequest.status === 'ready' && (
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    This medication is ready for collection from the pharmacy.
                  </AlertDescription>
                </Alert>
              )}

              {selectedRequest.status === 'completed' && (
                <Alert>
                  <CheckCheck className="h-4 w-4" />
                  <AlertDescription>
                    This request has been completed successfully.
                  </AlertDescription>
                </Alert>
              )}

              {selectedRequest.status === 'declined' && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    This request was declined by the pharmacy.
                  </AlertDescription>
                </Alert>
              )}

              {/* Action Buttons */}
              <div className="flex justify-between pt-4 border-t">
                <Button variant="outline" onClick={() => setShowViewModal(false)}>
                  Close
                </Button>
                
                <div className="flex space-x-2">
                  {selectedRequest.status === 'pending' && (
                    <Button 
                      variant="outline"
                      onClick={() => {
                        // TODO: Edit request
                        toast.info('Edit functionality coming soon');
                      }}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      Edit Request
                    </Button>
                  )}

                  <Button 
                    variant="outline"
                    onClick={() => {
                      // Open chat for this patient
                      const conversation = conversations.find(c => c.patientId === selectedRequest.patientId);
                      if (conversation) {
                        setActiveConversation(conversation.id);
                        setActiveTab('chat');
                        setShowViewModal(false);
                      } else {
                        toast.info('No active conversation found for this patient');
                      }
                    }}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Chat with Pharmacy
                  </Button>

                  {selectedRequest.status === 'ready' && (
                    <Button 
                      onClick={() => {
                        // TODO: Mark as collected/received
                        toast.success('Medication marked as collected');
                        setShowViewModal(false);
                      }}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark Collected
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}