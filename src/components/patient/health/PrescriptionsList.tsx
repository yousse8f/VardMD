import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { 
  Pill,
  Search,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  MessageSquare,
  MapPin,
  ArrowRight,
  Bell
} from "lucide-react";
import { PrescriptionDetail } from "./PrescriptionDetail";

interface Prescription {
  id: string;
  medicationName: string;
  genericName?: string;
  form: string; // tablet, capsule, syrup, injection
  strength: string;
  dosage: string;
  frequency: string;
  duration: string;
  prescribedDate: string;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Completed' | 'Expired' | 'Refill Available';
  provider: {
    name: string;
    specialty: string;
  };
  encounter: {
    id: string;
    date: string;
  };
  pharmacy: {
    name: string;
    location: string;
    status: 'Pending' | 'Processing' | 'Ready' | 'Dispensed' | 'Completed';
    lastUpdate?: string;
  };
  refills: {
    remaining: number;
    total: number;
  };
  instructions?: string;
  indications?: string;
  sideEffects?: string[];
  reminders?: boolean;
}

const mockPrescriptions: Prescription[] = [
  {
    id: "rx_001",
    medicationName: "Lisinopril",
    genericName: "Lisinopril",
    form: "Tablet",
    strength: "10mg",
    dosage: "1 tablet",
    frequency: "Once daily",
    duration: "90 days",
    prescribedDate: "15 Aug 2025",
    startDate: "16 Aug 2025",
    endDate: "15 Nov 2025",
    status: "Active",
    provider: {
      name: "Dr. Adebayo Okafor",
      specialty: "Cardiology"
    },
    encounter: {
      id: "enc_001",
      date: "15 Aug 2025"
    },
    pharmacy: {
      name: "HealthPlus Pharmacy",
      location: "Victoria Island, Lagos",
      status: "Dispensed",
      lastUpdate: "17 Aug 2025"
    },
    refills: {
      remaining: 2,
      total: 3
    },
    instructions: "Take with food in the morning",
    indications: "Hypertension management",
    sideEffects: ["Dry cough", "Dizziness", "Fatigue"],
    reminders: true
  },
  {
    id: "rx_002",
    medicationName: "Metformin XR",
    genericName: "Metformin Extended Release",
    form: "Tablet",
    strength: "500mg",
    dosage: "2 tablets",
    frequency: "Twice daily",
    duration: "30 days",
    prescribedDate: "01 Aug 2025",
    startDate: "02 Aug 2025",
    endDate: "01 Sep 2025",
    status: "Refill Available",
    provider: {
      name: "Dr. Chukwuma Eze",
      specialty: "Endocrinology"
    },
    encounter: {
      id: "enc_003",
      date: "01 Aug 2025"
    },
    pharmacy: {
      name: "Mega Pharmacy",
      location: "Ikeja, Lagos",
      status: "Completed",
      lastUpdate: "01 Sep 2025"
    },
    refills: {
      remaining: 5,
      total: 5
    },
    instructions: "Take with meals to reduce stomach upset",
    indications: "Type 2 Diabetes management",
    sideEffects: ["Nausea", "Diarrhea", "Stomach upset"],
    reminders: true
  },
  {
    id: "rx_003",
    medicationName: "Amoxicillin",
    genericName: "Amoxicillin",
    form: "Capsule",
    strength: "500mg",
    dosage: "1 capsule",
    frequency: "Three times daily",
    duration: "7 days",
    prescribedDate: "10 Aug 2025",
    startDate: "10 Aug 2025",
    endDate: "17 Aug 2025",
    status: "Completed",
    provider: {
      name: "Dr. Fatima Ibrahim",
      specialty: "General Practice"
    },
    encounter: {
      id: "enc_002",
      date: "08 Aug 2025"
    },
    pharmacy: {
      name: "FirstMed Pharmacy",
      location: "Lekki, Lagos",
      status: "Completed",
      lastUpdate: "11 Aug 2025"
    },
    refills: {
      remaining: 0,
      total: 0
    },
    instructions: "Complete full course even if feeling better",
    indications: "Bacterial infection treatment",
    sideEffects: ["Nausea", "Diarrhea", "Allergic reactions"]
  },
  {
    id: "rx_004",
    medicationName: "Vitamin D3",
    genericName: "Cholecalciferol",
    form: "Tablet",
    strength: "1000 IU",
    dosage: "1 tablet",
    frequency: "Once daily",
    duration: "30 days",
    prescribedDate: "20 Aug 2025",
    startDate: "21 Aug 2025",
    endDate: "20 Sep 2025",
    status: "Active",
    provider: {
      name: "Dr. Fatima Ibrahim",
      specialty: "General Practice"
    },
    encounter: {
      id: "enc_002",
      date: "08 Aug 2025"
    },
    pharmacy: {
      name: "MedPlus Pharmacy",
      location: "Abuja",
      status: "Ready",
      lastUpdate: "21 Aug 2025"
    },
    refills: {
      remaining: 1,
      total: 2
    },
    instructions: "Take with largest meal of the day",
    indications: "Vitamin D deficiency"
  }
];

export function PrescriptionsList() {
  const [selectedPrescription, setSelectedPrescription] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterProvider, setFilterProvider] = useState<string>("all");

  const filteredPrescriptions = mockPrescriptions.filter(rx => {
    const matchesSearch = rx.medicationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rx.genericName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rx.provider.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === "all" || rx.status.toLowerCase().replace(/\s+/g, '-') === filterStatus;
    const matchesProvider = filterProvider === "all" || rx.provider.name === filterProvider;
    
    return matchesSearch && matchesStatus && matchesProvider;
  });

  const activePrescriptions = filteredPrescriptions.filter(rx => rx.status === 'Active');
  const refillAvailable = filteredPrescriptions.filter(rx => rx.status === 'Refill Available');
  const pastPrescriptions = filteredPrescriptions.filter(rx => rx.status === 'Completed' || rx.status === 'Expired');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'Refill Available':
        return <RefreshCw className="h-4 w-4 text-blue-600" />;
      case 'Completed':
        return <CheckCircle className="h-4 w-4 text-muted-foreground" />;
      case 'Expired':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Pill className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'default';
      case 'Refill Available':
        return 'secondary';
      case 'Completed':
        return 'outline';
      case 'Expired':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  const getPharmacyStatusColor = (status: string) => {
    switch (status) {
      case 'Ready':
        return 'default';
      case 'Dispensed':
      case 'Completed':
        return 'secondary';
      case 'Processing':
        return 'secondary';
      case 'Pending':
        return 'outline';
      default:
        return 'outline';
    }
  };

  if (selectedPrescription) {
    const prescription = mockPrescriptions.find(p => p.id === selectedPrescription);
    return (
      <PrescriptionDetail 
        prescription={prescription!} 
        onBack={() => setSelectedPrescription(null)} 
      />
    );
  }

  const PrescriptionCard = ({ prescription }: { prescription: Prescription }) => (
    <Card key={prescription.id} className="cursor-pointer hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4 flex-1">
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
              <Pill className="h-6 w-6 text-green-600" />
            </div>
            
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-medium">{prescription.medicationName}</h3>
                <Badge variant="outline">{prescription.strength}</Badge>
                <Badge variant="outline">{prescription.form}</Badge>
              </div>
              
              <div className="flex items-center gap-2">
                {getStatusIcon(prescription.status)}
                <Badge variant={getStatusColor(prescription.status) as "default" | "secondary" | "outline" | "destructive"}>
                  {prescription.status}
                </Badge>
                {prescription.reminders && (
                  <Badge variant="outline" className="text-xs gap-1">
                    <Bell className="h-3 w-3" />
                    Reminders On
                  </Badge>
                )}
              </div>
              
              <div className="text-sm text-muted-foreground space-y-1">
                <div className="flex items-center gap-4">
                  <span>{prescription.dosage} {prescription.frequency}</span>
                  <span>•</span>
                  <span>{prescription.duration}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span>Prescribed by {prescription.provider.name}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {prescription.prescribedDate}
                  </span>
                </div>
                
                {/* Pharmacy Status */}
                <div className="flex items-center gap-2 pt-1">
                  <MapPin className="h-3 w-3" />
                  <span>{prescription.pharmacy.name}</span>
                  <Badge variant={getPharmacyStatusColor(prescription.pharmacy.status) as "default" | "secondary" | "outline"} className="text-xs">
                    {prescription.pharmacy.status}
                  </Badge>
                </div>
                
                {/* Refills */}
                {prescription.refills.total > 0 && (
                  <div className="text-xs">
                    Refills: {prescription.refills.remaining}/{prescription.refills.total} remaining
                  </div>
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
                setSelectedPrescription(prescription.id);
              }}
              className="gap-2"
            >
              View Details <ArrowRight className="h-3 w-3" />
            </Button>
            
            <div className="flex gap-1">
              {prescription.status === 'Refill Available' && (
                <Button variant="default" size="sm" className="text-xs">
                  Request Refill
                </Button>
              )}
              {prescription.status === 'Active' && (
                <Button variant="ghost" size="sm" className="p-2" title="Set Reminders">
                  <Bell className="h-4 w-4" />
                </Button>
              )}
              <Button variant="ghost" size="sm" className="p-2" title="Message Provider">
                <MessageSquare className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1>My Prescriptions</h1>
        <p className="text-muted-foreground">Manage your medications and refills</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by medication name or provider..."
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
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="refill-available">Refill Available</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="expired">Expired</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterProvider} onValueChange={setFilterProvider}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Provider" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Providers</SelectItem>
            <SelectItem value="Dr. Adebayo Okafor">Dr. Adebayo Okafor</SelectItem>
            <SelectItem value="Dr. Chukwuma Eze">Dr. Chukwuma Eze</SelectItem>
            <SelectItem value="Dr. Fatima Ibrahim">Dr. Fatima Ibrahim</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-xl font-medium">{activePrescriptions.length}</span>
            </div>
            <p className="text-sm text-muted-foreground">Active Medications</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <RefreshCw className="h-5 w-5 text-blue-600" />
              <span className="text-xl font-medium">{refillAvailable.length}</span>
            </div>
            <p className="text-sm text-muted-foreground">Refills Available</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Bell className="h-5 w-5 text-purple-600" />
              <span className="text-xl font-medium">
                {mockPrescriptions.filter(rx => rx.reminders).length}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">With Reminders</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Different Categories */}
      <Tabs defaultValue="active" className="space-y-4">
        <TabsList>
          <TabsTrigger value="active">Active ({activePrescriptions.length})</TabsTrigger>
          <TabsTrigger value="refills">Refills ({refillAvailable.length})</TabsTrigger>
          <TabsTrigger value="past">Past ({pastPrescriptions.length})</TabsTrigger>
          <TabsTrigger value="all">All ({filteredPrescriptions.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activePrescriptions.map((prescription) => (
            <PrescriptionCard key={prescription.id} prescription={prescription} />
          ))}
          
          {activePrescriptions.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <Pill className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3>No active medications</h3>
                <p className="text-muted-foreground">Your active prescriptions will appear here.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="refills" className="space-y-4">
          {refillAvailable.length > 0 && (
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-800">
                  <RefreshCw className="h-5 w-5" />
                  Refills Available
                </CardTitle>
                <CardDescription className="text-blue-700">
                  You have medications ready for refill. Request them before they expire.
                </CardDescription>
              </CardHeader>
            </Card>
          )}
          
          {refillAvailable.map((prescription) => (
            <PrescriptionCard key={prescription.id} prescription={prescription} />
          ))}
          
          {refillAvailable.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3>No refills needed</h3>
                <p className="text-muted-foreground">All your medications are up to date.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          {pastPrescriptions.map((prescription) => (
            <PrescriptionCard key={prescription.id} prescription={prescription} />
          ))}
          
          {pastPrescriptions.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <Pill className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3>No past medications</h3>
                <p className="text-muted-foreground">Your completed prescriptions will appear here.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          {filteredPrescriptions.map((prescription) => (
            <PrescriptionCard key={prescription.id} prescription={prescription} />
          ))}
        </TabsContent>
      </Tabs>

      {filteredPrescriptions.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Pill className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3>No prescriptions found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters to find what you're looking for.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}