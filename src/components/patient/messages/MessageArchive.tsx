import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  Archive,
  Search,
  Download,
  Calendar,
  Filter,
  MessageSquare,
  User,
  FlaskConical,
  Pill,
  Settings,
  ExternalLink
} from "lucide-react";

interface ArchivedMessage {
  id: string;
  threadId: string;
  senderName: string;
  senderRole: 'provider' | 'nurse' | 'pharmacy' | 'lab' | 'admin';
  subject: string;
  messageCount: number;
  lastMessage: string;
  dateRange: string;
  type: 'general' | 'lab-result' | 'prescription' | 'billing' | 'appointment';
  hasAttachments: boolean;
  isImportant: boolean;
}

const mockArchivedMessages: ArchivedMessage[] = [
  {
    id: "arch_001",
    threadId: "thread_001",
    senderName: "Dr. Adebayo Okafor",
    senderRole: "provider",
    subject: "Hypertension Management Follow-up",
    messageCount: 8,
    lastMessage: "Continue current medication, see you in 3 months",
    dateRange: "Jan 2025 - Aug 2025",
    type: "general",
    hasAttachments: true,
    isImportant: true
  },
  {
    id: "arch_002",
    threadId: "thread_005",
    senderName: "Lagos Medical Laboratory",
    senderRole: "lab",
    subject: "Quarterly Lab Results - 2025",
    messageCount: 4,
    lastMessage: "Q3 2025 lipid panel results attached",
    dateRange: "Mar 2025 - Aug 2025",
    type: "lab-result",
    hasAttachments: true,
    isImportant: false
  },
  {
    id: "arch_003",
    threadId: "thread_006",
    senderName: "HealthPlus Pharmacy",
    senderRole: "pharmacy",
    subject: "Prescription Refill History",
    messageCount: 12,
    lastMessage: "Refill processed and ready for pickup",
    dateRange: "Feb 2025 - Aug 2025",
    type: "prescription",
    hasAttachments: false,
    isImportant: false
  },
  {
    id: "arch_004",
    threadId: "thread_007",
    senderName: "Dr. Chukwuma Eze",
    senderRole: "provider",
    subject: "Diabetes Care Plan Review",
    messageCount: 6,
    lastMessage: "HbA1c improvement noted, continue current plan",
    dateRange: "May 2025 - Aug 2025",
    type: "general",
    hasAttachments: true,
    isImportant: true
  },
  {
    id: "arch_005",
    threadId: "thread_008",
    senderName: "Billing Department",
    senderRole: "admin",
    subject: "2025 Insurance Claims",
    messageCount: 3,
    lastMessage: "All Q2 claims processed successfully",
    dateRange: "Apr 2025 - Jun 2025",
    type: "billing",
    hasAttachments: true,
    isImportant: false
  }
];

export function MessageArchive() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterSender, setFilterSender] = useState("all");
  const [sortBy, setSortBy] = useState("date");

  const filteredMessages = mockArchivedMessages.filter(message => {
    const matchesSearch = message.senderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.lastMessage.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === "all" || message.type === filterType;
    const matchesSender = filterSender === "all" || message.senderRole === filterSender;
    
    return matchesSearch && matchesType && matchesSender;
  });

  const getSenderIcon = (role: string) => {
    switch (role) {
      case 'provider':
        return <User className="h-4 w-4 text-primary" />;
      case 'nurse':
        return <User className="h-4 w-4 text-green-600" />;
      case 'pharmacy':
        return <Pill className="h-4 w-4 text-orange-600" />;
      case 'lab':
        return <FlaskConical className="h-4 w-4 text-blue-600" />;
      case 'admin':
        return <Settings className="h-4 w-4 text-purple-600" />;
      default:
        return <MessageSquare className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'lab-result':
        return 'bg-blue-100 text-blue-800';
      case 'prescription':
        return 'bg-orange-100 text-orange-800';
      case 'billing':
        return 'bg-purple-100 text-purple-800';
      case 'appointment':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'lab-result':
        return 'Lab Results';
      case 'prescription':
        return 'Prescription';
      case 'billing':
        return 'Billing';
      case 'appointment':
        return 'Appointment';
      default:
        return 'General';
    }
  };

  const handleExportAll = () => {
    // Handle export all messages logic
    console.log("Exporting all archived messages");
  };

  const handleExportThread = (threadId: string) => {
    // Handle export specific thread logic
    console.log("Exporting thread:", threadId);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <Archive className="h-6 w-6" />
            Message Archive
          </h1>
          <p className="text-muted-foreground">Your complete message history and records</p>
        </div>
        
        <Button onClick={handleExportAll} className="gap-2">
          <Download className="h-4 w-4" />
          Export All
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search archived messages..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger>
            <SelectValue placeholder="Message Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="general">General</SelectItem>
            <SelectItem value="lab-result">Lab Results</SelectItem>
            <SelectItem value="prescription">Prescription</SelectItem>
            <SelectItem value="billing">Billing</SelectItem>
            <SelectItem value="appointment">Appointment</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterSender} onValueChange={setFilterSender}>
          <SelectTrigger>
            <SelectValue placeholder="Sender Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Senders</SelectItem>
            <SelectItem value="provider">Providers</SelectItem>
            <SelectItem value="nurse">Nurses</SelectItem>
            <SelectItem value="pharmacy">Pharmacy</SelectItem>
            <SelectItem value="lab">Lab/Imaging</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger>
            <SelectValue placeholder="Sort By" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date">Date</SelectItem>
            <SelectItem value="sender">Sender</SelectItem>
            <SelectItem value="type">Type</SelectItem>
            <SelectItem value="importance">Importance</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Archive Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-medium mb-1">{mockArchivedMessages.length}</div>
            <div className="text-sm text-muted-foreground">Total Conversations</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-medium mb-1">
              {mockArchivedMessages.reduce((sum, msg) => sum + msg.messageCount, 0)}
            </div>
            <div className="text-sm text-muted-foreground">Total Messages</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-medium mb-1">
              {mockArchivedMessages.filter(msg => msg.hasAttachments).length}
            </div>
            <div className="text-sm text-muted-foreground">With Attachments</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-medium mb-1">
              {mockArchivedMessages.filter(msg => msg.isImportant).length}
            </div>
            <div className="text-sm text-muted-foreground">Important Threads</div>
          </CardContent>
        </Card>
      </div>

      {/* Archived Messages List */}
      <div className="space-y-4">
        {filteredMessages.map((message) => (
          <Card key={message.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                    {getSenderIcon(message.senderRole)}
                  </div>
                  
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-medium">{message.subject}</h3>
                      {message.isImportant && (
                        <Badge variant="destructive" className="text-xs">
                          Important
                        </Badge>
                      )}
                      <Badge className={`text-xs ${getTypeColor(message.type)}`}>
                        {getTypeLabel(message.type)}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{message.senderName}</span>
                      <span>•</span>
                      <span>{message.messageCount} messages</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {message.dateRange}
                      </span>
                      {message.hasAttachments && (
                        <>
                          <span>•</span>
                          <span>Has attachments</span>
                        </>
                      )}
                    </div>
                    
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      Last message: {message.lastMessage}
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleExportThread(message.threadId)}
                    className="gap-2"
                  >
                    <Download className="h-3 w-3" />
                    Export
                  </Button>
                  
                  <Button variant="outline" size="sm" className="gap-2">
                    <ExternalLink className="h-3 w-3" />
                    View
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {filteredMessages.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <Archive className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3>No archived messages found</h3>
              <p className="text-muted-foreground">
                {searchTerm ? "Try adjusting your search terms." : "Your archived messages will appear here."}
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Export Information */}
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Export Information
          </CardTitle>
          <CardDescription>
            Export your message history for personal records or sharing with other providers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-medium mb-2">Export Formats</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• PDF with full conversation history</li>
                <li>• CSV for data analysis</li>
                <li>• JSON for technical use</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Export Options</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Include attachments</li>
                <li>• Date range filtering</li>
                <li>• Privacy-compliant formatting</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}