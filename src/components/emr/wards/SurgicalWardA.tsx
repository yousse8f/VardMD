import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { 
  Bed, 
  UserPlus, 
  Users, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  Calendar,
  Activity,
  Heart,
  Thermometer,
  Stethoscope,
  Pill,
  FileText,
  UserMinus,
  Search,
  Filter,
  MoreHorizontal,
  Edit,
  Trash2,
  ArrowLeft,
  MapPin,
  Shield
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Patient {
  id: string;
  mrn: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  admissionDate: string;
  diagnosis: string;
  surgeonName: string;
  surgeryDate?: string;
  surgeryType?: string;
  condition: 'Critical' | 'Serious' | 'Fair' | 'Good' | 'Excellent';
  allergies: string[];
  vitals: {
    bloodPressure: string;
    heartRate: number;
    temperature: number;
    respiratoryRate: number;
    oxygenSaturation: number;
  };
  medications: string[];
  notes: string;
  dischargeDate?: string;
  bedNumber: string;
  location: string;
}

interface Bed {
  id: string;
  number: string;
  type: 'Standard' | 'Post-Op' | 'Recovery' | 'Pre-Op';
  status: 'Occupied' | 'Available' | 'Maintenance' | 'Cleaning';
  patientId?: string;
  features: string[];
  location: string;
}

interface SurgicalWardAProps {
  onBack?: () => void;
}

export function SurgicalWardA({ onBack }: SurgicalWardAProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isPatientDialogOpen, setIsPatientDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // Mock data for Surgical Ward A
  const [patients] = useState<Patient[]>([
    {
      id: "SA-001",
      mrn: "MRN-SA-789012",
      name: "Adebayo Ogundimu",
      age: 45,
      gender: "Male",
      admissionDate: "2025-01-15T08:30:00Z",
      diagnosis: "Cholecystectomy (Gallbladder Removal)",
      surgeonName: "Dr. Kemi Adebayo",
      surgeryDate: "2025-01-16T10:00:00Z",
      surgeryType: "Laparoscopic Cholecystectomy",
      condition: "Good",
      allergies: ["Penicillin"],
      vitals: {
        bloodPressure: "130/85",
        heartRate: 78,
        temperature: 37.1,
        respiratoryRate: 18,
        oxygenSaturation: 98
      },
      medications: ["Tramadol 50mg", "Omeprazole 20mg", "Dexamethasone 4mg"],
      notes: "Post-operative day 1. Patient stable, minimal pain. Drain output minimal.",
      bedNumber: "SA-101",
      location: "Surgical Ward A"
    },
    {
      id: "SA-002",
      mrn: "MRN-SA-789013",
      name: "Fatima Hassan",
      age: 38,
      gender: "Female",
      admissionDate: "2025-01-14T14:15:00Z",
      diagnosis: "Appendectomy",
      surgeonName: "Dr. Ibrahim Musa",
      surgeryDate: "2025-01-15T09:30:00Z",
      surgeryType: "Laparoscopic Appendectomy",
      condition: "Excellent",
      allergies: [],
      vitals: {
        bloodPressure: "120/75",
        heartRate: 72,
        temperature: 36.8,
        respiratoryRate: 16,
        oxygenSaturation: 99
      },
      medications: ["Paracetamol 1g", "Ibuprofen 400mg"],
      notes: "Post-operative day 2. Excellent recovery, tolerating oral diet well. Ready for discharge.",
      bedNumber: "SA-102",
      location: "Surgical Ward A"
    },
    {
      id: "SA-003",
      mrn: "MRN-SA-789014",
      name: "Chioma Okoro",
      age: 52,
      gender: "Female",
      admissionDate: "2025-01-16T11:45:00Z",
      diagnosis: "Breast Cancer - Mastectomy",
      surgeonName: "Dr. Yemi Ogundimu",
      surgeryDate: "2025-01-17T08:00:00Z",
      surgeryType: "Modified Radical Mastectomy",
      condition: "Fair",
      allergies: ["Codeine"],
      vitals: {
        bloodPressure: "140/90",
        heartRate: 85,
        temperature: 37.3,
        respiratoryRate: 20,
        oxygenSaturation: 96
      },
      medications: ["Morphine 10mg", "Ondansetron 4mg", "Cefazolin 1g"],
      notes: "Post-operative day 1. Some pain and nausea. Monitoring drain output closely.",
      bedNumber: "SA-103",
      location: "Surgical Ward A"
    }
  ]);

  const [beds] = useState<Bed[]>([
    {
      id: "SA-101",
      number: "SA-101",
      type: "Post-Op",
      status: "Occupied",
      patientId: "SA-001",
      features: ["Monitor", "O2", "Suction"],
      location: "Wing A - Room 101"
    },
    {
      id: "SA-102",
      number: "SA-102",
      type: "Post-Op",
      status: "Occupied",
      patientId: "SA-002",
      features: ["Monitor", "O2"],
      location: "Wing A - Room 102"
    },
    {
      id: "SA-103",
      number: "SA-103",
      type: "Post-Op",
      status: "Occupied",
      patientId: "SA-003",
      features: ["Monitor", "O2", "Suction", "IV Pump"],
      location: "Wing A - Room 103"
    },
    {
      id: "SA-104",
      number: "SA-104",
      type: "Post-Op",
      status: "Available",
      features: ["Monitor", "O2"],
      location: "Wing A - Room 104"
    },
    {
      id: "SA-105",
      number: "SA-105",
      type: "Recovery",
      status: "Cleaning",
      features: ["Monitor", "O2", "Suction"],
      location: "Wing A - Room 105"
    }
  ]);

  const wardStats = {
    totalBeds: beds.length,
    occupiedBeds: beds.filter(bed => bed.status === 'Occupied').length,
    availableBeds: beds.filter(bed => bed.status === 'Available').length,
    surgeriesToday: 3,
    dischargesPlanned: 1,
    criticalPatients: patients.filter(p => p.condition === 'Critical').length
  };

  const getConditionBadge = (condition: string) => {
    const variants = {
      Critical: 'destructive',
      Serious: 'secondary',
      Fair: 'outline',
      Good: 'default',
      Excellent: 'default'
    };
    return <Badge variant={variants[condition as keyof typeof variants]}>{condition}</Badge>;
  };

  const getBedStatusBadge = (status: string) => {
    const variants = {
      Occupied: 'destructive',
      Available: 'default',
      Maintenance: 'secondary',
      Cleaning: 'outline'
    };
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const handlePatientClick = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsPatientDialogOpen(true);
  };

  const handleAdmitPatient = () => {
    toast.success("Patient admission workflow initiated");
  };

  const handleDischargePatient = (patientId: string) => {
    toast.success("Patient discharge process started");
  };

  const handleTransferPatient = (patientId: string) => {
    toast.info("Patient transfer initiated");
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.mrn.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || 
                         (filterStatus === 'critical' && patient.condition === 'Critical') ||
                         (filterStatus === 'good' && ['Good', 'Excellent'].includes(patient.condition));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {onBack && (
                <Button variant="outline" size="sm" onClick={onBack}>
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              )}
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Surgical Ward A</h1>
                <p className="text-gray-600">Post-operative care and surgical recovery management</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex items-center gap-2" onClick={handleAdmitPatient}>
                <UserPlus className="h-4 w-4" />
                Admit Patient
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Surgery Schedule
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Beds</CardTitle>
              <Bed className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{wardStats.totalBeds}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Occupied</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{wardStats.occupiedBeds}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Available</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{wardStats.availableBeds}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Surgeries Today</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{wardStats.surgeriesToday}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Discharges Planned</CardTitle>
              <UserMinus className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{wardStats.dischargesPlanned}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Critical Patients</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{wardStats.criticalPatients}</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 h-12">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Ward Overview
            </TabsTrigger>
            <TabsTrigger value="patients" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Patient Management
            </TabsTrigger>
            <TabsTrigger value="beds" className="flex items-center gap-2">
              <Bed className="h-4 w-4" />
              Bed Management
            </TabsTrigger>
            <TabsTrigger value="surgery" className="flex items-center gap-2">
              <Stethoscope className="h-4 w-4" />
              Surgery Schedule
            </TabsTrigger>
          </TabsList>

          {/* Ward Overview Tab */}
          <TabsContent value="overview" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Current Patients */}
              <Card>
                <CardHeader>
                  <CardTitle>Current Patients</CardTitle>
                  <CardDescription>Patients currently in Surgical Ward A</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {patients.slice(0, 3).map((patient) => (
                      <div key={patient.id} className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                           onClick={() => handlePatientClick(patient)}>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium text-sm">{patient.name}</p>
                            {getConditionBadge(patient.condition)}
                          </div>
                          <p className="text-xs text-gray-500">{patient.diagnosis}</p>
                          <p className="text-xs text-gray-500">Bed: {patient.bedNumber}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500">
                            Admitted: {new Date(patient.admissionDate).toLocaleDateString('en-NG')}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Upcoming Surgeries */}
              <Card>
                <CardHeader>
                  <CardTitle>Today's Surgery Schedule</CardTitle>
                  <CardDescription>Scheduled surgeries for today</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-sm">Hernia Repair - Ahmed Bello</p>
                        <p className="text-xs text-gray-500">Dr. Kemi Adebayo</p>
                        <p className="text-xs text-gray-500">OR-2</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">14:00</p>
                        <Badge variant="outline">Scheduled</Badge>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-sm">Thyroidectomy - Grace Okon</p>
                        <p className="text-xs text-gray-500">Dr. Ibrahim Musa</p>
                        <p className="text-xs text-gray-500">OR-1</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">16:30</p>
                        <Badge variant="outline">Scheduled</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Patient Management Tab */}
          <TabsContent value="patients" className="space-y-6 mt-6">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search patients by name or MRN..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-[180px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Patients</SelectItem>
                  <SelectItem value="critical">Critical Only</SelectItem>
                  <SelectItem value="good">Stable Patients</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Patients Table */}
            <Card>
              <CardHeader>
                <CardTitle>Patient List</CardTitle>
                <CardDescription>All patients currently in Surgical Ward A</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Bed</TableHead>
                      <TableHead>Diagnosis</TableHead>
                      <TableHead>Surgeon</TableHead>
                      <TableHead>Condition</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPatients.map((patient) => (
                      <TableRow key={patient.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{patient.name}</div>
                            <div className="text-sm text-gray-500">{patient.mrn}</div>
                          </div>
                        </TableCell>
                        <TableCell>{patient.bedNumber}</TableCell>
                        <TableCell className="max-w-[200px] truncate">{patient.diagnosis}</TableCell>
                        <TableCell>{patient.surgeonName}</TableCell>
                        <TableCell>{getConditionBadge(patient.condition)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" onClick={() => handlePatientClick(patient)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleDischargePatient(patient.id)}>
                              <UserMinus className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bed Management Tab */}
          <TabsContent value="beds" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Bed Status Overview</CardTitle>
                <CardDescription>Current status of all beds in Surgical Ward A</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {beds.map((bed) => {
                    const patient = patients.find(p => p.id === bed.patientId);
                    return (
                      <div key={bed.id} className={`p-4 border rounded-lg ${
                        bed.status === 'Occupied' ? 'border-red-300 bg-red-50' :
                        bed.status === 'Available' ? 'border-green-300 bg-green-50' :
                        'border-gray-300 bg-gray-50'
                      }`}>
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium">{bed.number}</h3>
                          {getBedStatusBadge(bed.status)}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{bed.type}</p>
                        <p className="text-xs text-gray-500 mb-2">{bed.location}</p>
                        {patient && (
                          <div className="mt-2 pt-2 border-t">
                            <p className="text-sm font-medium">{patient.name}</p>
                            <p className="text-xs text-gray-500">{patient.diagnosis}</p>
                          </div>
                        )}
                        <div className="flex flex-wrap gap-1 mt-2">
                          {bed.features.map((feature, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Surgery Schedule Tab */}
          <TabsContent value="surgery" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Surgery Schedule</CardTitle>
                <CardDescription>Scheduled surgeries and procedures</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-8 text-gray-500">
                    <Stethoscope className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <p>Surgery schedule management coming soon</p>
                    <p className="text-sm">Integration with OR booking system in development</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Patient Details Dialog */}
        <Dialog open={isPatientDialogOpen} onOpenChange={setIsPatientDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Patient Details</DialogTitle>
              <DialogDescription>
                Complete patient information and care management
              </DialogDescription>
            </DialogHeader>
            {selectedPatient && (
              <div className="space-y-6">
                {/* Patient Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-medium">{selectedPatient.name}</h3>
                    <p className="text-sm text-gray-500">{selectedPatient.mrn}</p>
                    <div className="flex items-center gap-2 mt-2">
                      {getConditionBadge(selectedPatient.condition)}
                      <Badge variant="outline">{selectedPatient.gender}</Badge>
                      <Badge variant="outline">{selectedPatient.age} years</Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Bed: {selectedPatient.bedNumber}</p>
                    <p className="text-sm text-gray-500">Location: {selectedPatient.location}</p>
                  </div>
                </div>

                {/* Patient Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Medical Information */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Medical Information</h4>
                      <div className="space-y-2">
                        <div>
                          <span className="text-sm font-medium">Diagnosis:</span>
                          <p className="text-sm text-gray-600">{selectedPatient.diagnosis}</p>
                        </div>
                        <div>
                          <span className="text-sm font-medium">Surgeon:</span>
                          <p className="text-sm text-gray-600">{selectedPatient.surgeonName}</p>
                        </div>
                        {selectedPatient.surgeryDate && (
                          <div>
                            <span className="text-sm font-medium">Surgery Date:</span>
                            <p className="text-sm text-gray-600">
                              {new Date(selectedPatient.surgeryDate).toLocaleString('en-NG')}
                            </p>
                          </div>
                        )}
                        {selectedPatient.surgeryType && (
                          <div>
                            <span className="text-sm font-medium">Surgery Type:</span>
                            <p className="text-sm text-gray-600">{selectedPatient.surgeryType}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Allergies */}
                    <div>
                      <h4 className="font-medium mb-2">Allergies</h4>
                      <div className="flex flex-wrap gap-1">
                        {selectedPatient.allergies.length > 0 ? (
                          selectedPatient.allergies.map((allergy, index) => (
                            <Badge key={index} variant="destructive" className="text-xs">
                              {allergy}
                            </Badge>
                          ))
                        ) : (
                          <span className="text-sm text-gray-500">No known allergies</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Vital Signs */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Current Vital Signs</h4>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Heart className="h-4 w-4 text-red-500" />
                            <span className="text-xs font-medium">BP</span>
                          </div>
                          <p className="text-sm">{selectedPatient.vitals.bloodPressure}</p>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Activity className="h-4 w-4 text-blue-500" />
                            <span className="text-xs font-medium">HR</span>
                          </div>
                          <p className="text-sm">{selectedPatient.vitals.heartRate} bpm</p>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Thermometer className="h-4 w-4 text-orange-500" />
                            <span className="text-xs font-medium">Temp</span>
                          </div>
                          <p className="text-sm">{selectedPatient.vitals.temperature}°C</p>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Shield className="h-4 w-4 text-green-500" />
                            <span className="text-xs font-medium">O2 Sat</span>
                          </div>
                          <p className="text-sm">{selectedPatient.vitals.oxygenSaturation}%</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Medications */}
                <div>
                  <h4 className="font-medium mb-2">Current Medications</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedPatient.medications.map((medication, index) => (
                      <Badge key={index} variant="outline" className="flex items-center gap-1">
                        <Pill className="h-3 w-3" />
                        {medication}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <h4 className="font-medium mb-2">Clinical Notes</h4>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm">{selectedPatient.notes}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-4 border-t">
                  <Button onClick={() => handleTransferPatient(selectedPatient.id)}>
                    Transfer Patient
                  </Button>
                  <Button variant="outline" onClick={() => handleDischargePatient(selectedPatient.id)}>
                    Initiate Discharge
                  </Button>
                  <Button variant="outline">
                    Update Vitals
                  </Button>
                  <Button variant="outline">
                    Add Notes
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}