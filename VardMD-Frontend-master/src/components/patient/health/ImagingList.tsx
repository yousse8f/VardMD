import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { 
  Scan,
  Search,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  Download,
  MessageSquare,
  Eye,
  ArrowRight,
  QrCode
} from "lucide-react";
import { ImagingDetail } from "./ImagingDetail";

interface ImagingOrder {
  id: string;
  modality: string;
  studyType: string;
  orderDate: string;
  scheduledDate?: string;
  completedDate?: string;
  status: 'Pending' | 'Scheduled' | 'Completed' | 'Report Available';
  provider: {
    name: string;
    specialty: string;
  };
  encounter: {
    id: string;
    date: string;
  };
  priority: 'Routine' | 'Urgent' | 'STAT';
  facility: {
    name: string;
    location: string;
  };
  hasResults: boolean;
  hasImages: boolean;
  preparationInstructions?: string;
  bodyPart: string;
}

const mockImagingOrders: ImagingOrder[] = [
  {
    id: "img_001",
    modality: "Chest X-Ray",
    studyType: "X-Ray",
    orderDate: "15 Aug 2025",
    scheduledDate: "16 Aug 2025",
    completedDate: "16 Aug 2025",
    status: "Report Available",
    provider: {
      name: "Dr. Adebayo Okafor",
      specialty: "Cardiology"
    },
    encounter: {
      id: "enc_001",
      date: "15 Aug 2025"
    },
    priority: "Routine",
    facility: {
      name: "Lagos Radiology Center",
      location: "Victoria Island, Lagos"
    },
    hasResults: true,
    hasImages: true,
    bodyPart: "Chest"
  },
  {
    id: "img_002",
    modality: "Abdominal Ultrasound",
    studyType: "Ultrasound",
    orderDate: "08 Aug 2025",
    scheduledDate: "10 Aug 2025",
    completedDate: "10 Aug 2025",
    status: "Report Available",
    provider: {
      name: "Dr. Fatima Ibrahim",
      specialty: "General Practice"
    },
    encounter: {
      id: "enc_002",
      date: "08 Aug 2025"
    },
    priority: "Routine",
    facility: {
      name: "Eko Diagnostic Center",
      location: "Ikeja, Lagos"
    },
    hasResults: true,
    hasImages: true,
    bodyPart: "Abdomen",
    preparationInstructions: "Fast for 8 hours before the exam. Drink 32oz of water 1 hour before appointment."
  },
  {
    id: "img_003",
    modality: "Brain MRI",
    studyType: "MRI",
    orderDate: "20 Aug 2025",
    scheduledDate: "25 Aug 2025",
    status: "Scheduled",
    provider: {
      name: "Dr. Kemi Adebayo",
      specialty: "Neurology"
    },
    encounter: {
      id: "enc_004",
      date: "20 Aug 2025"
    },
    priority: "Urgent",
    facility: {
      name: "Federal Medical Centre Radiology",
      location: "Yaba, Lagos"
    },
    hasResults: false,
    hasImages: false,
    bodyPart: "Brain",
    preparationInstructions: "Remove all metal objects. Inform technologist of any implants or claustrophobia."
  }
];

export function ImagingList() {
  const [selectedImaging, setSelectedImaging] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterModality, setFilterModality] = useState<string>("all");

  const filteredImaging = mockImagingOrders.filter(imaging => {
    const matchesSearch = imaging.modality.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         imaging.provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         imaging.bodyPart.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === "all" || imaging.status.toLowerCase().replace(/\s+/g, '-') === filterStatus;
    const matchesModality = filterModality === "all" || imaging.studyType.toLowerCase() === filterModality;
    
    return matchesSearch && matchesStatus && matchesModality;
  });

  const pendingImaging = filteredImaging.filter(imaging => !imaging.hasResults);
  const completedImaging = filteredImaging.filter(imaging => imaging.hasResults);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Report Available':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'Completed':
        return <Clock className="h-4 w-4 text-blue-600" />;
      case 'Scheduled':
        return <Calendar className="h-4 w-4 text-blue-600" />;
      case 'Pending':
        return <AlertCircle className="h-4 w-4 text-orange-600" />;
      default:
        return <Scan className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Report Available':
        return 'default';
      case 'Completed':
      case 'Scheduled':
        return 'secondary';
      case 'Pending':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  const getModalityIcon = (modality: string) => {
    // Simple icon based on modality type
    return <Scan className="h-6 w-6 text-purple-600" />;
  };

  if (selectedImaging) {
    const imaging = mockImagingOrders.find(i => i.id === selectedImaging);
    return (
      <ImagingDetail 
        imaging={imaging!} 
        onBack={() => setSelectedImaging(null)} 
      />
    );
  }

  const ImagingCard = ({ imaging }: { imaging: ImagingOrder }) => (
    <Card key={imaging.id} className="cursor-pointer hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4 flex-1">
            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center">
              {getModalityIcon(imaging.modality)}
            </div>
            
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-medium">{imaging.modality}</h3>
                <Badge variant="outline">{imaging.studyType}</Badge>
                <Badge variant="outline">{imaging.bodyPart}</Badge>
                {imaging.priority !== 'Routine' && (
                  <Badge variant={imaging.priority === 'STAT' ? 'destructive' : 'secondary'}>
                    {imaging.priority}
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                {getStatusIcon(imaging.status)}
                <Badge variant={getStatusColor(imaging.status) as "default" | "secondary" | "destructive"}>
                  {imaging.status}
                </Badge>
              </div>
              
              <div className="text-sm text-muted-foreground space-y-1">
                <div className="flex items-center gap-4">
                  <span>Ordered by {imaging.provider.name}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {imaging.orderDate}
                  </span>
                </div>
                <div>{imaging.facility.name} • {imaging.facility.location}</div>
                {imaging.scheduledDate && (
                  <div className="flex items-center gap-1 text-blue-600">
                    <Calendar className="h-3 w-3" />
                    Scheduled: {imaging.scheduledDate}
                  </div>
                )}
                {imaging.preparationInstructions && (
                  <div className="text-orange-600">⚠️ Preparation required</div>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImaging(imaging.id);
              }}
              className="gap-2"
            >
              {imaging.hasResults ? 'View Report' : 'View Order'} 
              <ArrowRight className="h-3 w-3" />
            </Button>
            
            <div className="flex gap-1">
              {imaging.hasImages && (
                <Button variant="ghost" size="sm" className="p-2" title="View Images">
                  <Eye className="h-4 w-4" />
                </Button>
              )}
              {imaging.hasResults && (
                <Button variant="ghost" size="sm" className="p-2" title="Download Report">
                  <Download className="h-4 w-4" />
                </Button>
              )}
              {imaging.status === 'Scheduled' && (
                <Button variant="ghost" size="sm" className="p-2" title="Show QR Code">
                  <QrCode className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1>My Imaging</h1>
        <p className="text-muted-foreground">Track your radiology scans and view results</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by scan type, provider, or body part..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="report-available">Report Available</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="scheduled">Scheduled</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterModality} onValueChange={setFilterModality}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Modality" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="x-ray">X-Ray</SelectItem>
            <SelectItem value="ct">CT Scan</SelectItem>
            <SelectItem value="mri">MRI</SelectItem>
            <SelectItem value="ultrasound">Ultrasound</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabs for Pending vs Completed */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All ({filteredImaging.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({pendingImaging.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedImaging.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredImaging.map((imaging) => (
            <ImagingCard key={imaging.id} imaging={imaging} />
          ))}
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          {pendingImaging.map((imaging) => (
            <ImagingCard key={imaging.id} imaging={imaging} />
          ))}
          {pendingImaging.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3>All caught up!</h3>
                <p className="text-muted-foreground">No pending imaging studies at the moment.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedImaging.map((imaging) => (
            <ImagingCard key={imaging.id} imaging={imaging} />
          ))}
          
          {completedImaging.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <Scan className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3>No completed scans</h3>
                <p className="text-muted-foreground">Your completed imaging studies will appear here.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {filteredImaging.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Scan className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3>No imaging studies found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters to find what you're looking for.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}