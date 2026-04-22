import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Progress } from "../../ui/progress";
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
  Shield,
  Zap,
  Monitor,
  Droplets,
  Wind,
  Brain,
  Wifi
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface ICUPatient {
  id: string;
  mrn: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  admissionDate: string;
  admissionReason: string;
  primaryDiagnosis: string;
  attendingPhysician: string;
  condition: 'Critical' | 'Very Critical' | 'Stable' | 'Improving';
  severity: 1 | 2 | 3 | 4 | 5; // 1 = least critical, 5 = most critical
  allergies: string[];
  vitals: {
    bloodPressure: string;
    heartRate: number;
    temperature: number;
    respiratoryRate: number;
    oxygenSaturation: number;
    glasgowComaScale: number;
    centralVenousPressure?: number;
    intracranialPressure?: number;
    urinOuput?: number; // ml/hr
  };
  ventilatorSettings?: {
    mode: string;
    fiO2: number;
    peep: number;
    tidalVolume: number;
    respiratoryRate: number;
  };
  medications: string[];
  procedures: string[];
  monitoring: string[];
  notes: string;
  bedNumber: string;
  location: string;
  isolation?: boolean;
  lastUpdated: string;
}

interface ICUBed {
  id: string;
  number: string;
  type: 'ICU' | 'CCU' | 'NICU' | 'PICU';
  status: 'Occupied' | 'Available' | 'Maintenance' | 'Cleaning' | 'Isolation';
  patientId?: string;
  features: string[];
  location: string;
  equipment: string[];
}

interface IntensiveCareUnitProps {
  onBack?: () => void;
}

export function IntensiveCareUnit({ onBack }: IntensiveCareUnitProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedPatient, setSelectedPatient] = useState<ICUPatient | null>(null);
  const [isPatientDialogOpen, setIsPatientDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // Mock data for ICU
  const [patients] = useState<ICUPatient[]>([
    {
      id: "ICU-001",
      mrn: "MRN-ICU-456789",
      name: "Mohammed Ibrahim",
      age: 58,
      gender: "Male",
      admissionDate: "2025-01-14T02:30:00Z",
      admissionReason: "Post-operative complications after cardiac surgery",
      primaryDiagnosis: "Acute myocardial infarction with cardiogenic shock",
      attendingPhysician: "Dr. Amina Kano",
      condition: "Very Critical",
      severity: 5,
      allergies: ["Contrast dye", "Shellfish"],
      vitals: {
        bloodPressure: "85/50",
        heartRate: 125,
        temperature: 38.2,
        respiratoryRate: 28,
        oxygenSaturation: 88,
        glasgowComaScale: 12,
        centralVenousPressure: 18,
        intracranialPressure: 15,
        urinOuput: 15
      },
      ventilatorSettings: {
        mode: "SIMV",
        fiO2: 80,
        peep: 12,
        tidalVolume: 450,
        respiratoryRate: 16
      },
      medications: ["Norepinephrine 0.5mcg/kg/min", "Propofol 50mg/hr", "Furosemide 40mg BID"],
      procedures: ["Central line insertion", "Arterial line", "Foley catheter"],
      monitoring: ["Continuous ECG", "Arterial pressure", "CVP", "Urine output"],
      notes: "Day 3 post CABG. Developed cardiogenic shock. On multiple vasopressors. Renal function declining.",
      bedNumber: "ICU-01",
      location: "Intensive Care Unit - Bay 1",
      isolation: false,
      lastUpdated: "2025-01-17T10:30:00Z"
    },
    {
      id: "ICU-002",
      mrn: "MRN-ICU-456790",
      name: "Blessing Eze",
      age: 34,
      gender: "Female",
      admissionDate: "2025-01-15T16:45:00Z",
      admissionReason: "Severe pneumonia with respiratory failure",
      primaryDiagnosis: "ARDS secondary to COVID-19 pneumonia",
      attendingPhysician: "Dr. Yemi Ogundimu",
      condition: "Critical",
      severity: 4,
      allergies: [],
      vitals: {
        bloodPressure: "110/70",
        heartRate: 98,
        temperature: 37.8,
        respiratoryRate: 22,
        oxygenSaturation: 92,
        glasgowComaScale: 15,
        urinOuput: 45
      },
      ventilatorSettings: {
        mode: "APRV",
        fiO2: 70,
        peep: 15,
        tidalVolume: 400,
        respiratoryRate: 14
      },
      medications: ["Dexamethasone 6mg daily", "Tocilizumab", "Enoxaparin 40mg daily"],
      procedures: ["Endotracheal intubation", "Central line", "Prone positioning"],
      monitoring: ["Continuous pulse oximetry", "Blood gas monitoring", "Chest X-rays"],
      notes: "Day 2 of mechanical ventilation. Improving oxygenation on APRV mode. Plan for steroid weaning.",
      bedNumber: "ICU-02",
      location: "Intensive Care Unit - Bay 2",
      isolation: true,
      lastUpdated: "2025-01-17T09:15:00Z"
    },
    {
      id: "ICU-003",
      mrn: "MRN-ICU-456791",
      name: "James Okonkwo",
      age: 42,
      gender: "Male",
      admissionDate: "2025-01-16T08:20:00Z",
      admissionReason: "Traumatic brain injury from motor vehicle accident",
      primaryDiagnosis: "Severe traumatic brain injury with cerebral edema",
      attendingPhysician: "Dr. Kemi Adebayo",
      condition: "Critical",
      severity: 4,
      allergies: ["Morphine"],
      vitals: {
        bloodPressure: "140/85",
        heartRate: 75,
        temperature: 37.0,
        respiratoryRate: 18,
        oxygenSaturation: 98,
        glasgowComaScale: 8,
        intracranialPressure: 25,
        urinOuput: 60
      },
      medications: ["Mannitol 100mg Q6H", "Levetiracetam 500mg BID", "Propofol infusion"],
      procedures: ["ICP monitor insertion", "External ventricular drain", "Tracheostomy"],
      monitoring: ["ICP monitoring", "Neurological checks Q1H", "Pupil response"],
      notes: "Day 1 post MVA. ICP elevated requiring osmotic therapy. Neurosurgery consulted for decompressive surgery.",
      bedNumber: "ICU-03",
      location: "Intensive Care Unit - Bay 3",
      isolation: false,
      lastUpdated: "2025-01-17T08:45:00Z"
    }
  ]);

  const [beds] = useState<ICUBed[]>([
    {
      id: "ICU-01",
      number: "ICU-01",
      type: "ICU",
      status: "Occupied",
      patientId: "ICU-001",
      features: ["Isolation capable", "Ventilator ready", "Dialysis ready"],
      location: "Bay 1",
      equipment: ["Ventilator", "IABP", "CRRT", "Defibrillator", "Infusion pumps x6"]
    },
    {
      id: "ICU-02",
      number: "ICU-02",
      type: "ICU",
      status: "Occupied",
      patientId: "ICU-002",
      features: ["Negative pressure", "Isolation"],
      location: "Bay 2",
      equipment: ["Ventilator", "ECMO ready", "Infusion pumps x4", "Prone positioning bed"]
    },
    {
      id: "ICU-03",
      number: "ICU-03",
      type: "ICU",
      status: "Occupied",
      patientId: "ICU-003",
      features: ["Neuro monitoring", "Ventilator ready"],
      location: "Bay 3",
      equipment: ["Ventilator", "ICP monitor", "Infusion pumps x4", "Cooling blanket"]
    },
    {
      id: "ICU-04",
      number: "ICU-04",  
      type: "ICU",
      status: "Available",
      features: ["Isolation capable", "Ventilator ready"],
      location: "Bay 4",
      equipment: ["Ventilator", "Infusion pumps x4", "Defibrillator"]
    },
    {
      id: "ICU-05",
      number: "ICU-05",
      type: "ICU",
      status: "Maintenance",
      features: ["ECMO capable", "Dialysis ready"],
      location: "Bay 5",
      equipment: ["Ventilator", "ECMO machine", "CRRT", "Infusion pumps x6"]
    }
  ]);

  const icuStats = {
    totalBeds: beds.length,
    occupiedBeds: beds.filter(bed => bed.status === 'Occupied').length,
    availableBeds: beds.filter(bed => bed.status === 'Available').length,
    criticalPatients: patients.filter(p => p.condition === 'Very Critical').length,
    ventilatorsInUse: patients.filter(p => p.ventilatorSettings).length,
    isolationBeds: beds.filter(bed => bed.features.includes('Isolation')).length
  };

  const getConditionBadge = (condition: string) => {
    const variants = {
      'Very Critical': 'destructive',
      'Critical': 'destructive',
      'Stable': 'default',
      'Improving': 'default'
    };
    return <Badge variant={variants[condition as keyof typeof variants]}>{condition}</Badge>;
  };

  const getSeverityColor = (severity: number) => {
    const colors = {
      1: 'bg-green-500',
      2: 'bg-yellow-500',
      3: 'bg-orange-500',
      4: 'bg-red-500',
      5: 'bg-red-700'
    };
    return colors[severity as keyof typeof colors];
  };

  const getBedStatusBadge = (status: string) => {
    const variants = {
      Occupied: 'destructive',
      Available: 'default',
      Maintenance: 'secondary',
      Cleaning: 'outline',
      Isolation: 'secondary'
    };
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  const handlePatientClick = (patient: ICUPatient) => {
    setSelectedPatient(patient);
    setIsPatientDialogOpen(true);
  };

  const handleAdmitPatient = () => {
    toast.success("ICU admission workflow initiated");
  };

  const handleDischargePatient = (patientId: string) => {
    toast.success("ICU discharge process started");
  };

  const handleTransferPatient = (patientId: string) => {
    toast.info("Patient transfer initiated");
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.mrn.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || 
                         (filterStatus === 'critical' && ['Critical', 'Very Critical'].includes(patient.condition)) ||
                         (filterStatus === 'stable' && ['Stable', 'Improving'].includes(patient.condition));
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
                <h1 className="text-2xl font-bold text-gray-900">Intensive Care Unit (ICU)</h1>
                <p className="text-gray-600">Critical care monitoring and life support management</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex items-center gap-2" onClick={handleAdmitPatient}>
                <UserPlus className="h-4 w-4" />
                Admit to ICU
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                Emergency Alert
              </Button>
            </div>
          </div>
        </div>

        {/* Critical Alerts Banner */}
        {icuStats.criticalPatients > 0 && (
          <div className="mb-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-500" />
                <span className="font-medium text-red-800">
                  {icuStats.criticalPatients} patient(s) in very critical condition requiring immediate attention
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total ICU Beds</CardTitle>
              <Bed className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{icuStats.totalBeds}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Occupied</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{icuStats.occupiedBeds}</div>
              <Progress value={(icuStats.occupiedBeds / icuStats.totalBeds) * 100} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Available</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{icuStats.availableBeds}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Very Critical</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{icuStats.criticalPatients}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ventilators In Use</CardTitle>
              <Wind className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{icuStats.ventilatorsInUse}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Isolation Beds</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{icuStats.isolationBeds}</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 h-12">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              ICU Overview
            </TabsTrigger>
            <TabsTrigger value="patients" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Patient Management
            </TabsTrigger>
            <TabsTrigger value="beds" className="flex items-center gap-2">
              <Bed className="h-4 w-4" />
              Bed & Equipment
            </TabsTrigger>
            <TabsTrigger value="monitoring" className="flex items-center gap-2">
              <Monitor className="h-4 w-4" />
              Real-time Monitoring
            </TabsTrigger>
          </TabsList>

          {/* ICU Overview Tab */}
          <TabsContent value="overview" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Critical Patients */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                    Critical Patients
                  </CardTitle>
                  <CardDescription>Patients requiring immediate attention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {patients.filter(p => ['Very Critical', 'Critical'].includes(p.condition)).map((patient) => (
                      <div key={patient.id} className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-gray-50 border-red-200 bg-red-50"
                           onClick={() => handlePatientClick(patient)}>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <div className={`w-3 h-3 rounded-full ${getSeverityColor(patient.severity)}`}></div>
                            <p className="font-medium text-sm">{patient.name}</p>
                            {getConditionBadge(patient.condition)}
                          </div>
                          <p className="text-xs text-gray-600">{patient.primaryDiagnosis}</p>
                          <p className="text-xs text-gray-500">Bed: {patient.bedNumber}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Heart className="h-3 w-3" />
                            {patient.vitals.heartRate} bpm
                          </div>
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Shield className="h-3 w-3" />
                            {patient.vitals.oxygenSaturation}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Equipment Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Monitor className="h-5 w-5 text-blue-500" />
                    Equipment Status
                  </CardTitle>
                  <CardDescription>Critical care equipment utilization</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Wind className="h-5 w-5 text-blue-500" />
                        <div>
                          <p className="font-medium text-sm">Ventilators</p>
                          <p className="text-xs text-gray-500">Mechanical ventilation</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{icuStats.ventilatorsInUse}/5 In Use</p>
                        <Badge variant="default">Available</Badge>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Droplets className="h-5 w-5 text-green-500" />
                        <div>
                          <p className="font-medium text-sm">CRRT Machines</p>
                          <p className="text-xs text-gray-500">Continuous renal replacement</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">1/2 In Use</p>
                        <Badge variant="default">Available</Badge>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Zap className="h-5 w-5 text-orange-500" />
                        <div>
                          <p className="font-medium text-sm">ECMO</p>
                          <p className="text-xs text-gray-500">Extracorporeal membrane oxygenation</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">0/1 In Use</p>
                        <Badge variant="default">Available</Badge>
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
                  <SelectItem value="stable">Stable Patients</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Patients Table */}
            <Card>
              <CardHeader>
                <CardTitle>ICU Patient List</CardTitle>
                <CardDescription>All patients currently in the ICU</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Bed</TableHead>
                      <TableHead>Diagnosis</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Condition</TableHead>
                      <TableHead>Vitals</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPatients.map((patient) => (
                      <TableRow key={patient.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${getSeverityColor(patient.severity)}`}></div>
                            <div>
                              <div className="font-medium">{patient.name}</div>
                              <div className="text-sm text-gray-500">{patient.mrn}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            {patient.bedNumber}
                            {patient.isolation && <Shield className="h-3 w-3 text-orange-500" />}
                          </div>
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate">{patient.primaryDiagnosis}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${getSeverityColor(patient.severity)}`}></div>
                            <span className="text-sm">{patient.severity}/5</span>
                          </div>
                        </TableCell>
                        <TableCell>{getConditionBadge(patient.condition)}</TableCell>
                        <TableCell>
                          <div className="text-xs space-y-1">
                            <div className="flex items-center gap-1">
                              <Heart className="h-3 w-3" />
                              {patient.vitals.heartRate}
                            </div>
                            <div className="flex items-center gap-1">
                              <Shield className="h-3 w-3" />
                              {patient.vitals.oxygenSaturation}%
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" onClick={() => handlePatientClick(patient)}>
                              <Monitor className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleTransferPatient(patient.id)}>
                              <Edit className="h-4 w-4" />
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

          {/* Bed & Equipment Tab */}
          <TabsContent value="beds" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>ICU Bed Status</CardTitle>
                <CardDescription>Current status of all ICU beds and equipment</CardDescription>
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
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-medium">{bed.number}</h3>
                          {getBedStatusBadge(bed.status)}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{bed.type} • {bed.location}</p>
                        
                        {patient && (
                          <div className="mb-3 pt-2 border-t">
                            <div className="flex items-center gap-2 mb-1">
                              <div className={`w-2 h-2 rounded-full ${getSeverityColor(patient.severity)}`}></div>
                              <p className="text-sm font-medium">{patient.name}</p>
                            </div>
                            <p className="text-xs text-gray-500">{patient.primaryDiagnosis}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <div className="flex items-center gap-1 text-xs">
                                <Heart className="h-3 w-3" />
                                {patient.vitals.heartRate}
                              </div>
                              <div className="flex items-center gap-1 text-xs">
                                <Shield className="h-3 w-3" />
                                {patient.vitals.oxygenSaturation}%
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="space-y-2">
                          <div>
                            <p className="text-xs font-medium text-gray-700 mb-1">Features:</p>
                            <div className="flex flex-wrap gap-1">
                              {bed.features.map((feature, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {feature}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <p className="text-xs font-medium text-gray-700 mb-1">Equipment:</p>
                            <div className="flex flex-wrap gap-1">
                              {bed.equipment.map((equipment, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {equipment}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Real-time Monitoring Tab */}
          <TabsContent value="monitoring" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Real-time Patient Monitoring</CardTitle>
                <CardDescription>Live vital signs and critical parameters</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center p-8 text-gray-500">
                  <Monitor className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p>Real-time monitoring dashboard coming soon</p>
                  <p className="text-sm">Integration with patient monitoring systems in development</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Patient Details Dialog */}
        <Dialog open={isPatientDialogOpen} onOpenChange={setIsPatientDialogOpen}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>ICU Patient Details</DialogTitle>
              <DialogDescription>
                Complete critical care patient information and monitoring
              </DialogDescription>
            </DialogHeader>
            {selectedPatient && (
              <div className="space-y-6">
                {/* Patient Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-4 h-4 rounded-full ${getSeverityColor(selectedPatient.severity)}`}></div>
                      <h3 className="text-lg font-medium">{selectedPatient.name}</h3>
                      {selectedPatient.isolation && <Shield className="h-5 w-5 text-orange-500" />}
                    </div>
                    <p className="text-sm text-gray-500">{selectedPatient.mrn}</p>
                    <div className="flex items-center gap-2 mt-2">
                      {getConditionBadge(selectedPatient.condition)}
                      <Badge variant="outline">{selectedPatient.gender}</Badge>
                      <Badge variant="outline">{selectedPatient.age} years</Badge>
                      <Badge variant="outline">Severity {selectedPatient.severity}/5</Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Bed: {selectedPatient.bedNumber}</p>
                    <p className="text-sm text-gray-500">Location: {selectedPatient.location}</p>
                    <p className="text-xs text-gray-400">
                      Last updated: {new Date(selectedPatient.lastUpdated).toLocaleString('en-NG')}
                    </p>
                  </div>
                </div>

                {/* Critical Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Medical Information */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Medical Information</h4>
                      <div className="space-y-2">
                        <div>
                          <span className="text-sm font-medium">Primary Diagnosis:</span>
                          <p className="text-sm text-gray-600">{selectedPatient.primaryDiagnosis}</p>
                        </div>
                        <div>
                          <span className="text-sm font-medium">Admission Reason:</span>
                          <p className="text-sm text-gray-600">{selectedPatient.admissionReason}</p>
                        </div>
                        <div>
                          <span className="text-sm font-medium">Attending Physician:</span>
                          <p className="text-sm text-gray-600">{selectedPatient.attendingPhysician}</p>
                        </div>
                        <div>
                          <span className="text-sm font-medium">Admission Date:</span>
                          <p className="text-sm text-gray-600">
                            {new Date(selectedPatient.admissionDate).toLocaleString('en-NG')}
                          </p>
                        </div>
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
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Brain className="h-4 w-4 text-purple-500" />
                            <span className="text-xs font-medium">GCS</span>
                          </div>
                          <p className="text-sm">{selectedPatient.vitals.glasgowComaScale}/15</p>
                        </div>
                        {selectedPatient.vitals.urinOuput && (
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-2 mb-1">
                              <Droplets className="h-4 w-4 text-blue-500" />
                              <span className="text-xs font-medium">Urine</span>
                            </div>
                            <p className="text-sm">{selectedPatient.vitals.urinOuput} ml/hr</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ventilator Settings */}
                {selectedPatient.ventilatorSettings && (
                  <div>
                    <h4 className="font-medium mb-2">Ventilator Settings</h4>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="text-xs font-medium text-blue-700">Mode</p>
                        <p className="text-sm">{selectedPatient.ventilatorSettings.mode}</p>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="text-xs font-medium text-blue-700">FiO2</p>
                        <p className="text-sm">{selectedPatient.ventilatorSettings.fiO2}%</p>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="text-xs font-medium text-blue-700">PEEP</p>
                        <p className="text-sm">{selectedPatient.ventilatorSettings.peep} cmH2O</p>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="text-xs font-medium text-blue-700">TV</p>
                        <p className="text-sm">{selectedPatient.ventilatorSettings.tidalVolume} ml</p>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="text-xs font-medium text-blue-700">RR</p>
                        <p className="text-sm">{selectedPatient.ventilatorSettings.respiratoryRate}/min</p>
                      </div>
                    </div>
                  </div>
                )}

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

                {/* Procedures and Monitoring */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Procedures</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedPatient.procedures.map((procedure, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {procedure}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Monitoring</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedPatient.monitoring.map((monitor, index) => (
                        <Badge key={index} variant="default" className="text-xs flex items-center gap-1">
                          <Wifi className="h-3 w-3" />
                          {monitor}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Clinical Notes */}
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
                    Discharge from ICU
                  </Button>
                  <Button variant="outline">
                    Update Vitals
                  </Button>
                  <Button variant="outline">
                    Add Notes
                  </Button>
                  <Button variant="outline">
                    Emergency Call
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