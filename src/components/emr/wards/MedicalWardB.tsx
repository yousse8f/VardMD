import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../../ui/dialog";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { 
  Bed, 
  User, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  UserPlus, 
  Search,
  Filter,
  MapPin,
  Thermometer,
  Heart,
  Activity,
  Stethoscope,
  Calendar,
  Phone,
  CreditCard,
  RotateCcw,
  Shuffle,
  ArrowLeft
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  mrn: string;
  admissionDate: string;
  diagnosis: string;
  condition: 'stable' | 'critical' | 'improving' | 'declining';
  doctor: string;
  insurance: string;
  phone: string;
  vitals?: {
    temperature: number;
    bloodPressure: string;
    heartRate: number;
    spO2: number;
  };
}

interface BedInfo {
  id: string;
  number: string;
  status: 'occupied' | 'available' | 'maintenance' | 'cleaning';
  patient?: Patient;
  section: string;
  bedType: 'standard' | 'isolation' | 'monitoring';
  lastCleaned?: string;
  notes?: string;
}

interface MedicalWardBProps {
  onBack?: () => void;
}

export function MedicalWardB({ onBack }: MedicalWardBProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedBed, setSelectedBed] = useState<BedInfo | null>(null);
  const [showAdmissionModal, setShowAdmissionModal] = useState(false);
  const [showAutoAssignModal, setShowAutoAssignModal] = useState(false);

  // Mock bed data for Medical Ward B
  const [beds, setBeds] = useState<BedInfo[]>([
    {
      id: "MB001",
      number: "B01",
      status: "occupied",
      section: "Section A",
      bedType: "standard",
      lastCleaned: "2025-01-15 06:00",
      patient: {
        id: "P001",
        name: "Adunni Okafor",
        age: 45,
        gender: "Female",
        mrn: "MRN-004567",
        admissionDate: "2025-01-14 14:30",
        diagnosis: "Pneumonia",
        condition: "improving",
        doctor: "Dr. Kemi Adebayo",
        insurance: "Hygeia HMO",
        phone: "+234 803 456 7890",
        vitals: {
          temperature: 37.8,
          bloodPressure: "130/80",
          heartRate: 88,
          spO2: 96
        }
      }
    },
    {
      id: "MB002", 
      number: "B02",
      status: "available",
      section: "Section A",
      bedType: "standard",
      lastCleaned: "2025-01-15 07:30"
    },
    {
      id: "MB003",
      number: "B03", 
      status: "occupied",
      section: "Section A",
      bedType: "monitoring",
      lastCleaned: "2025-01-15 06:00",
      patient: {
        id: "P002",
        name: "Babatunde Adeyemi",
        age: 62,
        gender: "Male",
        mrn: "MRN-004568",
        admissionDate: "2025-01-13 09:15",
        diagnosis: "Hypertensive Crisis",
        condition: "stable",
        doctor: "Dr. Fatima Hassan",
        insurance: "NHIS",
        phone: "+234 806 789 0123",
        vitals: {
          temperature: 36.8,
          bloodPressure: "150/95",
          heartRate: 92,
          spO2: 98
        }
      }
    },
    {
      id: "MB004",
      number: "B04",
      status: "maintenance",
      section: "Section A", 
      bedType: "standard",
      notes: "Bed frame repair in progress"
    },
    {
      id: "MB005",
      number: "B05",
      status: "available",
      section: "Section A",
      bedType: "isolation",
      lastCleaned: "2025-01-15 08:00"
    },
    {
      id: "MB006",
      number: "B06",
      status: "cleaning",
      section: "Section B",
      bedType: "standard",
      notes: "Deep cleaning after discharge"
    },
    {
      id: "MB007",
      number: "B07",
      status: "occupied",
      section: "Section B",
      bedType: "standard",
      lastCleaned: "2025-01-15 06:00",
      patient: {
        id: "P003",
        name: "Chioma Nwosu",
        age: 34,
        gender: "Female",
        mrn: "MRN-004569",
        admissionDate: "2025-01-15 16:45",
        diagnosis: "Malaria complications",
        condition: "stable",
        doctor: "Dr. Emeka Okafor",
        insurance: "AXA Mansard",
        phone: "+234 805 432 1098",
        vitals: {
          temperature: 38.2,
          bloodPressure: "120/75",
          heartRate: 85,
          spO2: 97
        }
      }
    },
    {
      id: "MB008",
      number: "B08",
      status: "available",
      section: "Section B",
      bedType: "standard",
      lastCleaned: "2025-01-15 09:15"
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'occupied':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'cleaning':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'critical':
        return 'text-red-600';
      case 'declining':
        return 'text-orange-600';
      case 'stable':
        return 'text-blue-600';
      case 'improving':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  const filteredBeds = beds.filter(bed => {
    const matchesSearch = bed.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bed.patient?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bed.patient?.mrn.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || bed.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const wardStats = {
    totalBeds: beds.length,
    occupied: beds.filter(bed => bed.status === 'occupied').length,
    available: beds.filter(bed => bed.status === 'available').length,
    maintenance: beds.filter(bed => bed.status === 'maintenance').length,
    cleaning: beds.filter(bed => bed.status === 'cleaning').length
  };

  const occupancyRate = Math.round((wardStats.occupied / wardStats.totalBeds) * 100);

  const handleAutoAssignBed = (patientInfo: any) => {
    const availableBeds = beds.filter(bed => bed.status === 'available');
    if (availableBeds.length === 0) {
      toast.error("No available beds in Medical Ward B");
      return;
    }

    // Simple assignment logic - can be enhanced with preferences
    let selectedBed = availableBeds[0];
    
    // Prefer isolation beds for infectious diseases
    if (patientInfo.diagnosis?.toLowerCase().includes('infectious') || 
        patientInfo.diagnosis?.toLowerCase().includes('tuberculosis')) {
      const isolationBeds = availableBeds.filter(bed => bed.bedType === 'isolation');
      if (isolationBeds.length > 0) {
        selectedBed = isolationBeds[0];
      }
    }

    // Prefer monitoring beds for critical patients
    if (patientInfo.condition === 'critical') {
      const monitoringBeds = availableBeds.filter(bed => bed.bedType === 'monitoring');
      if (monitoringBeds.length > 0) {
        selectedBed = monitoringBeds[0];
      }
    }

    setBeds(prev => prev.map(bed => 
      bed.id === selectedBed.id 
        ? { ...bed, status: 'occupied' as const, patient: patientInfo }
        : bed
    ));

    toast.success(`Patient auto-assigned to bed ${selectedBed.number}`);
    setShowAutoAssignModal(false);
  };

  const handleDischarge = (bedId: string) => {
    setBeds(prev => prev.map(bed => 
      bed.id === bedId 
        ? { ...bed, status: 'cleaning' as const, patient: undefined, notes: 'Cleaning after discharge' }
        : bed
    ));
    toast.success("Patient discharged. Bed marked for cleaning.");
  };

  const handleMarkAvailable = (bedId: string) => {
    setBeds(prev => prev.map(bed => 
      bed.id === bedId 
        ? { ...bed, status: 'available' as const, notes: undefined, lastCleaned: new Date().toISOString() }
        : bed
    ));
    toast.success("Bed marked as available");
  };

  return (
    <div className="space-y-6">
      {/* Ward Header */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-4">
          {onBack && (
            <Button variant="outline" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
          )}
          <div>
            <h1 className="text-2xl font-bold">Medical Ward B</h1>
            <p className="text-muted-foreground">
              Internal medicine and general medical conditions
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Dialog open={showAutoAssignModal} onOpenChange={setShowAutoAssignModal}>
            <DialogTrigger asChild>
              <Button>
                <Shuffle className="h-4 w-4 mr-2" />
                Auto Assign Bed
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Auto Assign Bed</DialogTitle>
                <DialogDescription>
                  System will automatically assign the most suitable available bed
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Patient Name</Label>
                    <Input placeholder="Enter patient name" />
                  </div>
                  <div>
                    <Label>MRN</Label>
                    <Input placeholder="Enter MRN" />
                  </div>
                  <div>
                    <Label>Diagnosis</Label>
                    <Input placeholder="Primary diagnosis" />
                  </div>
                  <div>
                    <Label>Condition</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="stable">Stable</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                        <SelectItem value="improving">Improving</SelectItem>
                        <SelectItem value="declining">Declining</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button className="w-full" onClick={() => handleAutoAssignBed({
                  name: "New Patient",
                  condition: "stable"
                })}>
                  Auto Assign Best Available Bed
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <UserPlus className="h-4 w-4 mr-2" />
            Manual Admission
          </Button>
        </div>
      </div>

      {/* Ward Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{wardStats.totalBeds}</div>
            <div className="text-sm text-muted-foreground">Total Beds</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{wardStats.occupied}</div>
            <div className="text-sm text-muted-foreground">Occupied</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{wardStats.available}</div>
            <div className="text-sm text-muted-foreground">Available</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{occupancyRate}%</div>
            <div className="text-sm text-muted-foreground">Occupancy</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">{wardStats.maintenance}</div>
            <div className="text-sm text-muted-foreground">Maintenance</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by bed number, patient name, or MRN..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Beds</SelectItem>
                <SelectItem value="occupied">Occupied</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="cleaning">Cleaning</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bed Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredBeds.map((bed) => (
          <Card 
            key={bed.id} 
            className={`hover:shadow-lg transition-shadow cursor-pointer ${
              bed.status === 'occupied' ? 'ring-1 ring-red-200' : 
              bed.status === 'available' ? 'ring-1 ring-green-200' : 
              'ring-1 ring-gray-200'
            }`}
            onClick={() => setSelectedBed(bed)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Bed className="h-5 w-5" />
                  <span>Bed {bed.number}</span>
                </CardTitle>
                <Badge className={getStatusColor(bed.status)}>
                  {bed.status.charAt(0).toUpperCase() + bed.status.slice(1)}
                </Badge>
              </div>
              <CardDescription className="flex items-center space-x-2">
                <MapPin className="h-3 w-3" />
                <span>{bed.section} • {bed.bedType}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {bed.patient ? (
                <>
                  <div>
                    <p className="font-medium">{bed.patient.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {bed.patient.mrn} • {bed.patient.age}y {bed.patient.gender}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">{bed.patient.diagnosis}</p>
                    <p className={`text-sm ${getConditionColor(bed.patient.condition)}`}>
                      Condition: {bed.patient.condition}
                    </p>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    <p>Dr: {bed.patient.doctor}</p>
                    <p>Insurance: {bed.patient.insurance}</p>
                  </div>
                  {bed.patient.vitals && (
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center space-x-1">
                        <Thermometer className="h-3 w-3" />
                        <span>{bed.patient.vitals.temperature}°C</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Heart className="h-3 w-3" />
                        <span>{bed.patient.vitals.heartRate} bpm</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Activity className="h-3 w-3" />
                        <span>{bed.patient.vitals.bloodPressure}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span>SpO2: {bed.patient.vitals.spO2}%</span>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-4">
                  <Bed className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    {bed.status === 'available' ? 'Ready for patient' :
                     bed.status === 'maintenance' ? 'Under maintenance' :
                     bed.status === 'cleaning' ? 'Being cleaned' : 'Bed empty'}
                  </p>
                  {bed.notes && (
                    <p className="text-xs text-muted-foreground mt-1">{bed.notes}</p>
                  )}
                </div>
              )}
              {bed.lastCleaned && (
                <p className="text-xs text-muted-foreground">
                  Last cleaned: {new Date(bed.lastCleaned).toLocaleString('en-NG')}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bed Detail Modal */}
      {selectedBed && (
        <Dialog open={!!selectedBed} onOpenChange={() => setSelectedBed(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2">
                <Bed className="h-5 w-5" />
                <span>Bed {selectedBed.number} - {selectedBed.section}</span>
              </DialogTitle>
              <DialogDescription>
                {selectedBed.bedType} bed in Medical Ward B
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              {selectedBed.patient ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-3">Patient Information</h4>
                      <div className="space-y-2 text-sm">
                        <div><strong>Name:</strong> {selectedBed.patient.name}</div>
                        <div><strong>MRN:</strong> {selectedBed.patient.mrn}</div>
                        <div><strong>Age/Gender:</strong> {selectedBed.patient.age}y {selectedBed.patient.gender}</div>
                        <div><strong>Admission:</strong> {new Date(selectedBed.patient.admissionDate).toLocaleString('en-NG')}</div>
                        <div><strong>Diagnosis:</strong> {selectedBed.patient.diagnosis}</div>
                        <div><strong>Condition:</strong> <span className={getConditionColor(selectedBed.patient.condition)}>{selectedBed.patient.condition}</span></div>
                        <div><strong>Doctor:</strong> {selectedBed.patient.doctor}</div>
                        <div><strong>Insurance:</strong> {selectedBed.patient.insurance}</div>
                      </div>
                    </div>
                    
                    {selectedBed.patient.vitals && (
                      <div>
                        <h4 className="font-medium mb-3">Latest Vitals</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center space-x-2">
                            <Thermometer className="h-4 w-4" />
                            <span>Temperature: {selectedBed.patient.vitals.temperature}°C</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Heart className="h-4 w-4" />
                            <span>Heart Rate: {selectedBed.patient.vitals.heartRate} bpm</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Activity className="h-4 w-4" />
                            <span>Blood Pressure: {selectedBed.patient.vitals.bloodPressure}</span>
                          </div>
                          <div>
                            <span>SpO2: {selectedBed.patient.vitals.spO2}%</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button 
                      variant="outline"
                      onClick={() => handleDischarge(selectedBed.id)}
                    >
                      Discharge Patient
                    </Button>
                    <Button variant="outline">
                      Transfer Patient
                    </Button>
                    <Button variant="outline">
                      Update Vitals
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h4 className="font-medium mb-3">Bed Status</h4>
                    <div className="space-y-2 text-sm">
                      <div><strong>Status:</strong> <Badge className={getStatusColor(selectedBed.status)}>{selectedBed.status}</Badge></div>
                      <div><strong>Type:</strong> {selectedBed.bedType}</div>
                      <div><strong>Section:</strong> {selectedBed.section}</div>
                      {selectedBed.lastCleaned && (
                        <div><strong>Last Cleaned:</strong> {new Date(selectedBed.lastCleaned).toLocaleString('en-NG')}</div>
                      )}
                      {selectedBed.notes && (
                        <div><strong>Notes:</strong> {selectedBed.notes}</div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    {selectedBed.status === 'cleaning' && (
                      <Button onClick={() => handleMarkAvailable(selectedBed.id)}>
                        Mark as Available
                      </Button>
                    )}
                    {selectedBed.status === 'available' && (
                      <Button>
                        Admit Patient
                      </Button>
                    )}
                    {selectedBed.status === 'maintenance' && (
                      <Button variant="outline">
                        Mark Maintenance Complete
                      </Button>
                    )}
                  </div>
                </>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}