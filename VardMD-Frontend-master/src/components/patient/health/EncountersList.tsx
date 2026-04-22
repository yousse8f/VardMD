import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  Calendar,
  Search,
  Filter,
  Download,
  MessageSquare,
  UserCheck,
  ArrowRight
} from "lucide-react";
import { EncounterDetail } from "./EncounterDetail";

interface Encounter {
  id: string;
  date: string;
  provider: {
    name: string;
    specialty: string;
    hospital: string;
    image: string;
  };
  type: 'General' | 'Specialist' | 'Follow-up';
  status: 'Completed' | 'Ongoing' | 'Cancelled';
  summary: string;
  diagnosis?: string;
  linkedOrders: {
    labs: number;
    imaging: number;
    prescriptions: number;
  };
}

const mockEncounters: Encounter[] = [
  {
    id: "enc_001",
    date: "15 Aug 2025",
    provider: {
      name: "Dr. Adebayo Okafor",
      specialty: "Cardiology",
      hospital: "Lagos University Teaching Hospital",
      image: "/api/placeholder/40/40"
    },
    type: "Specialist",
    status: "Completed",
    summary: "Routine cardiac check-up. Blood pressure stable at 120/80. Continue current medication regimen.",
    diagnosis: "Essential Hypertension (I10)",
    linkedOrders: {
      labs: 2,
      imaging: 1,
      prescriptions: 1
    }
  },
  {
    id: "enc_002",
    date: "08 Aug 2025",
    provider: {
      name: "Dr. Fatima Ibrahim",
      specialty: "General Practice",
      hospital: "Eko Hospital",
      image: "/api/placeholder/40/40"
    },
    type: "General",
    status: "Completed",
    summary: "Annual health screening. Patient reports feeling well. Discussed lifestyle modifications.",
    linkedOrders: {
      labs: 4,
      imaging: 0,
      prescriptions: 0
    }
  },
  {
    id: "enc_003",
    date: "01 Aug 2025",
    provider: {
      name: "Dr. Chukwuma Eze",
      specialty: "Endocrinology",
      hospital: "National Hospital Abuja",
      image: "/api/placeholder/40/40"
    },
    type: "Follow-up",
    status: "Completed",
    summary: "Diabetes management follow-up. HbA1c improved to 7.2%. Adjusted insulin dosage.",
    diagnosis: "Type 2 Diabetes Mellitus (E11)",
    linkedOrders: {
      labs: 1,
      imaging: 0,
      prescriptions: 2
    }
  }
];

export function EncountersList() {
  const [selectedEncounter, setSelectedEncounter] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredEncounters = mockEncounters.filter(encounter => {
    const matchesSearch = encounter.provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         encounter.provider.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         encounter.summary.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === "all" || encounter.type.toLowerCase() === filterType;
    const matchesStatus = filterStatus === "all" || encounter.status.toLowerCase() === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  if (selectedEncounter) {
    const encounter = mockEncounters.find(e => e.id === selectedEncounter);
    return (
      <EncounterDetail 
        encounter={encounter!} 
        onBack={() => setSelectedEncounter(null)} 
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1>My Encounters</h1>
        <p className="text-muted-foreground">Your consultation history and medical summaries</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by provider, specialty, or notes..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Consultation Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="general">General</SelectItem>
            <SelectItem value="specialist">Specialist</SelectItem>
            <SelectItem value="follow-up">Follow-up</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="ongoing">Ongoing</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Encounters List */}
      <div className="space-y-4">
        {filteredEncounters.map((encounter) => (
          <Card key={encounter.id} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                    <UserCheck className="h-6 w-6 text-primary" />
                  </div>
                  
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-medium">{encounter.provider.name}</h3>
                      <Badge variant="outline">{encounter.provider.specialty}</Badge>
                      <Badge 
                        variant={encounter.status === 'Completed' ? 'default' : 
                                encounter.status === 'Ongoing' ? 'secondary' : 'destructive'}
                      >
                        {encounter.status}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {encounter.date}
                      </div>
                      <span>•</span>
                      <span>{encounter.type} Consultation</span>
                      <span>•</span>
                      <span>{encounter.provider.hospital}</span>
                    </div>
                    
                    <p className="text-sm line-clamp-2">{encounter.summary}</p>
                    
                    {encounter.diagnosis && (
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {encounter.diagnosis}
                        </Badge>
                      </div>
                    )}
                    
                    {/* Linked Orders Summary */}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      {encounter.linkedOrders.labs > 0 && (
                        <span>{encounter.linkedOrders.labs} Lab(s)</span>
                      )}
                      {encounter.linkedOrders.imaging > 0 && (
                        <span>{encounter.linkedOrders.imaging} Scan(s)</span>
                      )}
                      {encounter.linkedOrders.prescriptions > 0 && (
                        <span>{encounter.linkedOrders.prescriptions} Prescription(s)</span>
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
                      setSelectedEncounter(encounter.id);
                    }}
                    className="gap-2"
                  >
                    View Details <ArrowRight className="h-3 w-3" />
                  </Button>
                  
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" className="p-2">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-2">
                      <MessageSquare className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredEncounters.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <div className="space-y-2">
              <h3>No encounters found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filters to find what you're looking for.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}