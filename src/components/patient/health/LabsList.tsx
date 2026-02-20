import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { 
  FlaskConical,
  Search,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  Download,
  MessageSquare,
  TrendingUp,
  ArrowRight
} from "lucide-react";
import { LabDetail } from "./LabDetail";

interface LabOrder {
  id: string;
  testName: string;
  testType: string;
  orderDate: string;
  collectionDate?: string;
  resultDate?: string;
  status: 'Pending Collection' | 'Sample Collected' | 'In Progress' | 'Results Available';
  provider: {
    name: string;
    specialty: string;
  };
  encounter: {
    id: string;
    date: string;
  };
  priority: 'Routine' | 'Urgent' | 'STAT';
  lab: {
    name: string;
    location: string;
  };
  hasResults: boolean;
  specialInstructions?: string;
}

const mockLabOrders: LabOrder[] = [
  {
    id: "lab_001",
    testName: "Complete Blood Count (CBC)",
    testType: "Hematology",
    orderDate: "15 Aug 2025",
    collectionDate: "16 Aug 2025",
    resultDate: "17 Aug 2025",
    status: "Results Available",
    provider: {
      name: "Dr. Adebayo Okafor",
      specialty: "Cardiology"
    },
    encounter: {
      id: "enc_001",
      date: "15 Aug 2025"
    },
    priority: "Routine",
    lab: {
      name: "Lagos Medical Laboratory",
      location: "Victoria Island, Lagos"
    },
    hasResults: true
  },
  {
    id: "lab_002",
    testName: "Lipid Panel",
    testType: "Chemistry",
    orderDate: "15 Aug 2025",
    collectionDate: "16 Aug 2025",
    resultDate: "17 Aug 2025",
    status: "Results Available",
    provider: {
      name: "Dr. Adebayo Okafor",
      specialty: "Cardiology"
    },
    encounter: {
      id: "enc_001",
      date: "15 Aug 2025"
    },
    priority: "Routine",
    lab: {
      name: "Lagos Medical Laboratory",
      location: "Victoria Island, Lagos"
    },
    hasResults: true,
    specialInstructions: "12-hour fasting required"
  },
  {
    id: "lab_003",
    testName: "HbA1c (Glycated Hemoglobin)",
    testType: "Chemistry",
    orderDate: "01 Aug 2025",
    collectionDate: "02 Aug 2025",
    resultDate: "03 Aug 2025",
    status: "Results Available",
    provider: {
      name: "Dr. Chukwuma Eze",
      specialty: "Endocrinology"
    },
    encounter: {
      id: "enc_003",
      date: "01 Aug 2025"
    },
    priority: "Routine",
    lab: {
      name: "Abuja Diagnostic Center",
      location: "Wuse II, Abuja"
    },
    hasResults: true
  },
  {
    id: "lab_004",
    testName: "Thyroid Function Tests",
    testType: "Endocrinology",
    orderDate: "20 Aug 2025",
    status: "Sample Collected",
    provider: {
      name: "Dr. Fatima Ibrahim",
      specialty: "General Practice"
    },
    encounter: {
      id: "enc_002",
      date: "08 Aug 2025"
    },
    priority: "Routine",
    lab: {
      name: "Eko Laboratory Services",
      location: "Ikeja, Lagos"
    },
    hasResults: false,
    collectionDate: "21 Aug 2025"
  }
];

export function LabsList() {
  const [selectedLab, setSelectedLab] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");

  const filteredLabs = mockLabOrders.filter(lab => {
    const matchesSearch = lab.testName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lab.provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lab.testType.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === "all" || lab.status.toLowerCase().replace(/\s+/g, '-') === filterStatus;
    const matchesType = filterType === "all" || lab.testType.toLowerCase() === filterType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const pendingLabs = filteredLabs.filter(lab => !lab.hasResults);
  const completedLabs = filteredLabs.filter(lab => lab.hasResults);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Results Available':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'In Progress':
      case 'Sample Collected':
        return <Clock className="h-4 w-4 text-blue-600" />;
      case 'Pending Collection':
        return <AlertCircle className="h-4 w-4 text-orange-600" />;
      default:
        return <FlaskConical className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Results Available':
        return 'default';
      case 'In Progress':
      case 'Sample Collected':
        return 'secondary';
      case 'Pending Collection':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  if (selectedLab) {
    const lab = mockLabOrders.find(l => l.id === selectedLab);
    return (
      <LabDetail 
        lab={lab!} 
        onBack={() => setSelectedLab(null)} 
      />
    );
  }

  const LabCard = ({ lab }: { lab: LabOrder }) => (
    <Card key={lab.id} className="cursor-pointer hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4 flex-1">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
              <FlaskConical className="h-6 w-6 text-blue-600" />
            </div>
            
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-medium">{lab.testName}</h3>
                <Badge variant="outline">{lab.testType}</Badge>
                {lab.priority !== 'Routine' && (
                  <Badge variant={lab.priority === 'STAT' ? 'destructive' : 'secondary'}>
                    {lab.priority}
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                {getStatusIcon(lab.status)}
                <Badge variant={getStatusColor(lab.status) as "default" | "secondary" | "destructive"}>
                  {lab.status}
                </Badge>
              </div>
              
              <div className="text-sm text-muted-foreground space-y-1">
                <div className="flex items-center gap-4">
                  <span>Ordered by {lab.provider.name}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {lab.orderDate}
                  </span>
                </div>
                <div>{lab.lab.name} • {lab.lab.location}</div>
                {lab.specialInstructions && (
                  <div className="text-orange-600">⚠️ {lab.specialInstructions}</div>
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
                setSelectedLab(lab.id);
              }}
              className="gap-2"
            >
              {lab.hasResults ? 'View Results' : 'View Order'} 
              <ArrowRight className="h-3 w-3" />
            </Button>
            
            {lab.hasResults && (
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="p-2">
                  <Download className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2">
                  <MessageSquare className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1>My Lab Tests</h1>
        <p className="text-muted-foreground">Track your lab orders and view test results</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by test name, provider, or type..."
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
            <SelectItem value="results-available">Results Available</SelectItem>
            <SelectItem value="in-progress">In Progress</SelectItem>
            <SelectItem value="sample-collected">Sample Collected</SelectItem>
            <SelectItem value="pending-collection">Pending Collection</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Test Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="hematology">Hematology</SelectItem>
            <SelectItem value="chemistry">Chemistry</SelectItem>
            <SelectItem value="endocrinology">Endocrinology</SelectItem>
            <SelectItem value="microbiology">Microbiology</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabs for Pending vs Completed */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All ({filteredLabs.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({pendingLabs.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedLabs.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredLabs.map((lab) => (
            <LabCard key={lab.id} lab={lab} />
          ))}
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          {pendingLabs.map((lab) => (
            <LabCard key={lab.id} lab={lab} />
          ))}
          {pendingLabs.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3>All caught up!</h3>
                <p className="text-muted-foreground">No pending lab tests at the moment.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedLabs.length > 0 && (
            <Card className="mb-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Lab History Analytics
                </CardTitle>
                <CardDescription>Track your health trends over time</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="gap-2">
                  <TrendingUp className="h-4 w-4" />
                  View Trends
                </Button>
              </CardContent>
            </Card>
          )}
          
          {completedLabs.map((lab) => (
            <LabCard key={lab.id} lab={lab} />
          ))}
          
          {completedLabs.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <FlaskConical className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3>No completed tests</h3>
                <p className="text-muted-foreground">Your completed lab results will appear here.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {filteredLabs.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <FlaskConical className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3>No lab tests found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters to find what you're looking for.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}