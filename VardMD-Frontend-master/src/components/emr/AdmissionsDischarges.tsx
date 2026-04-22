import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { 
  UserPlus, 
  Search, 
  Filter, 
  Calendar,
  User,
  MapPin,
  Clock,
  Bed,
  Stethoscope,
  ArrowRightLeft,
  LogOut,
  Eye,
  FileText,
  AlertCircle
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function AdmissionsDischarges() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterWard, setFilterWard] = useState("all");
  const [selectedAdmission, setSelectedAdmission] = useState<any>(null);
  const [showNewAdmission, setShowNewAdmission] = useState(false);
  const [showTransfer, setShowTransfer] = useState(false);
  const [showDischarge, setShowDischarge] = useState(false);

  // Mock data
  const [admissions] = useState([
    {
      id: "ADM-2025-0156",
      patientName: "Chioma Okoro",
      patientMrn: "MRN-001234",
      age: 28,
      gender: "Female",
      admissionDate: "2025-08-29 14:30:15",
      ward: "Medical Ward A",
      bed: "A12",
      attendingPhysician: "Dr. Adebayo Ogundimu",
      admissionReason: "Acute abdominal pain, suspected appendicitis",
      status: "active",
      priority: "urgent",
      source: "Emergency Department",
      insuranceProvider: "AIICO Insurance",
      nextOfKin: "Mr. Chukwu Okoro (Husband)",
      allergies: ["Penicillin", "Shellfish"]
    },
    {
      id: "ADM-2025-0155",
      patientName: "Ahmed Bello",
      patientMrn: "MRN-001235",
      age: 45,
      gender: "Male",
      admissionDate: "2025-08-29 11:15:30",
      ward: "Surgical Ward B",
      bed: "B08",
      attendingPhysician: "Dr. Fatima Hassan",
      admissionReason: "Post-operative monitoring - Hernia repair",
      status: "active",
      priority: "elective",
      source: "Clinic",
      insuranceProvider: "NHIS",
      nextOfKin: "Mrs. Aisha Bello (Wife)",
      allergies: []
    },
    {
      id: "ADM-2025-0154",
      patientName: "Kemi Adeyemi",
      patientMrn: "MRN-001236",
      age: 32,
      gender: "Female",
      admissionDate: "2025-08-29 08:45:20",
      ward: "ICU",
      bed: "ICU-05",
      attendingPhysician: "Dr. Emeka Okafor",
      admissionReason: "Severe pneumonia with respiratory distress",
      status: "active",
      priority: "emergency",
      source: "Emergency Department",
      insuranceProvider: "Private Pay",
      nextOfKin: "Mr. Tunde Adeyemi (Father)",
      allergies: ["Codeine"]
    },
    {
      id: "ADM-2025-0153",
      patientName: "Ibrahim Musa",
      patientMrn: "MRN-001237",
      age: 67,
      gender: "Male",
      admissionDate: "2025-08-28 16:20:45",
      dischargeDate: "2025-08-29 10:30:00",
      ward: "Cardiology Ward",
      bed: "C15",
      attendingPhysician: "Dr. Yemi Ogundimu",
      admissionReason: "Acute myocardial infarction",
      status: "discharged",
      priority: "emergency",
      source: "Emergency Department",
      insuranceProvider: "AIICO Insurance",
      nextOfKin: "Mrs. Fatima Musa (Wife)",
      allergies: []
    }
  ]);

  const wards = [
    { value: "medical-a", label: "Medical Ward A" },
    { value: "medical-b", label: "Medical Ward B" },
    { value: "surgical-a", label: "Surgical Ward A" },
    { value: "surgical-b", label: "Surgical Ward B" },
    { value: "icu", label: "ICU" },
    { value: "cardiology", label: "Cardiology Ward" },
    { value: "pediatrics", label: "Pediatrics Ward" },
    { value: "maternity", label: "Maternity Ward" }
  ];

  const physicians = [
    { value: "dr-adebayo", label: "Dr. Adebayo Ogundimu - Internal Medicine" },
    { value: "dr-fatima", label: "Dr. Fatima Hassan - Surgery" },
    { value: "dr-emeka", label: "Dr. Emeka Okafor - Critical Care" },
    { value: "dr-yemi", label: "Dr. Yemi Ogundimu - Cardiology" },
    { value: "dr-kemi", label: "Dr. Kemi Adeleke - Emergency Medicine" }
  ];

  const filteredAdmissions = admissions.filter(admission => {
    const matchesSearch = admission.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         admission.patientMrn.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         admission.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || admission.status === filterStatus;
    const matchesWard = filterWard === "all" || admission.ward.toLowerCase().includes(filterWard.toLowerCase());
    
    return matchesSearch && matchesStatus && matchesWard;
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      active: 'default',
      discharged: 'secondary',
      transferred: 'outline'
    };
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const variants = {
      emergency: 'destructive',
      urgent: 'secondary',
      elective: 'outline'
    };
    return <Badge variant={variants[priority as keyof typeof variants]}>{priority}</Badge>;
  };

  const handleNewAdmission = () => {
    toast.success("New admission created successfully");
    setShowNewAdmission(false);
  };

  const handleTransfer = () => {
    toast.success("Patient transfer initiated");
    setShowTransfer(false);
  };

  const handleDischarge = () => {
    toast.success("Patient discharge processed");
    setShowDischarge(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admissions & Discharges</h1>
          <p className="text-gray-600">Manage patient admissions, transfers, and discharges</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={showNewAdmission} onOpenChange={setShowNewAdmission}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <UserPlus className="h-4 w-4" />
                New Admission
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Admit New Patient</DialogTitle>
                <DialogDescription>Enter patient details and admission information</DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Patient Search</Label>
                    <Input placeholder="Search by MRN or name..." />
                  </div>
                  <div>
                    <Label>Ward</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select ward" />
                      </SelectTrigger>
                      <SelectContent>
                        {wards.map(ward => (
                          <SelectItem key={ward.value} value={ward.value}>{ward.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Attending Physician</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select physician" />
                      </SelectTrigger>
                      <SelectContent>
                        {physicians.map(physician => (
                          <SelectItem key={physician.value} value={physician.value}>{physician.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Priority</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="emergency">Emergency</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                        <SelectItem value="elective">Elective</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>Admission Reason</Label>
                  <Textarea placeholder="Enter reason for admission..." />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowNewAdmission(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleNewAdmission}>
                    Admit Patient
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="card-blue">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Admissions</CardTitle>
            <User className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs">+8 today</p>
          </CardContent>
        </Card>
        <Card className="card-green">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Discharges Today</CardTitle>
            <LogOut className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs">Average: 15/day</p>
          </CardContent>
        </Card>
        <Card className="card-amber">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Discharges</CardTitle>
            <Clock className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs">Awaiting clearance</p>
          </CardContent>
        </Card>
        <Card className="card-purple">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average LOS</CardTitle>
            <Calendar className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.2</div>
            <p className="text-xs">days this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search admissions..."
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
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="discharged">Discharged</SelectItem>
                <SelectItem value="transferred">Transferred</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterWard} onValueChange={setFilterWard}>
              <SelectTrigger className="w-48">
                <Bed className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Wards</SelectItem>
                {wards.map(ward => (
                  <SelectItem key={ward.value} value={ward.value}>{ward.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Admissions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Patient Admissions</CardTitle>
          <CardDescription>Current and recent patient admissions</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Admission</TableHead>
                <TableHead>Ward & Bed</TableHead>
                <TableHead>Physician</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAdmissions.map((admission) => (
                <TableRow key={admission.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{admission.patientName}</p>
                      <p className="text-sm text-gray-600">{admission.patientMrn}</p>
                      <p className="text-xs text-gray-500">
                        {admission.age}y {admission.gender}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{admission.id}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(admission.admissionDate).toLocaleDateString('en-NG')}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(admission.admissionDate).toLocaleTimeString('en-NG')}
                      </p>
                      {getPriorityBadge(admission.priority)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{admission.ward}</p>
                      <p className="text-sm text-gray-600">Bed {admission.bed}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Stethoscope className="h-4 w-4 text-blue-500" />
                      <span className="text-sm">{admission.attendingPhysician}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(admission.status)}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setSelectedAdmission(admission)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      {admission.status === 'active' && (
                        <>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setShowTransfer(true)}
                          >
                            <ArrowRightLeft className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setShowDischarge(true)}
                          >
                            <LogOut className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredAdmissions.length === 0 && (
            <div className="text-center py-8">
              <UserPlus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No admissions found matching your criteria</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Transfer Modal */}
      <Dialog open={showTransfer} onOpenChange={setShowTransfer}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Transfer Patient</DialogTitle>
            <DialogDescription>Move patient to a different ward or bed</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Target Ward</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select target ward" />
                </SelectTrigger>
                <SelectContent>
                  {wards.map(ward => (
                    <SelectItem key={ward.value} value={ward.value}>{ward.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Target Bed</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select bed or auto-assign" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">Auto-assign available bed</SelectItem>
                  <SelectItem value="A01">A01</SelectItem>
                  <SelectItem value="A02">A02</SelectItem>
                  <SelectItem value="B01">B01</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Transfer Reason</Label>
              <Textarea placeholder="Enter reason for transfer..." />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowTransfer(false)}>
                Cancel
              </Button>
              <Button onClick={handleTransfer}>
                Transfer Patient
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Discharge Modal */}
      <Dialog open={showDischarge} onOpenChange={setShowDischarge}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Discharge Patient</DialogTitle>
            <DialogDescription>Complete discharge process and summary</DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <h4 className="font-medium text-yellow-800">Discharge Checklist</h4>
              </div>
              <div className="mt-2 space-y-1 text-sm text-yellow-700">
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>All medications reconciled</span>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>Lab results reviewed</span>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>Follow-up appointments scheduled</span>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>Patient education completed</span>
                </div>
              </div>
            </div>
            
            <div>
              <Label>Discharge Summary</Label>
              <Textarea 
                placeholder="Enter discharge summary, diagnosis, treatment provided, and follow-up instructions..."
                className="min-h-[120px]"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Discharge Date</Label>
                <Input type="datetime-local" />
              </div>
              <div>
                <Label>Discharge Disposition</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select disposition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="home">Home</SelectItem>
                    <SelectItem value="rehab">Rehabilitation</SelectItem>
                    <SelectItem value="nursing">Nursing Home</SelectItem>
                    <SelectItem value="transfer">Transfer to Another Facility</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowDischarge(false)}>
                Cancel
              </Button>
              <Button onClick={handleDischarge}>
                Complete Discharge
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Admission Detail Modal */}
      {selectedAdmission && (
        <Dialog open={!!selectedAdmission} onOpenChange={() => setSelectedAdmission(null)}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Admission Details - {selectedAdmission.id}</DialogTitle>
              <DialogDescription>Complete admission information and history</DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Patient Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Name:</span> {selectedAdmission.patientName}</div>
                    <div><span className="font-medium">MRN:</span> {selectedAdmission.patientMrn}</div>
                    <div><span className="font-medium">Age:</span> {selectedAdmission.age} years</div>
                    <div><span className="font-medium">Gender:</span> {selectedAdmission.gender}</div>
                    <div><span className="font-medium">Next of Kin:</span> {selectedAdmission.nextOfKin}</div>
                    <div><span className="font-medium">Insurance:</span> {selectedAdmission.insuranceProvider}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Admission Details</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Date:</span> {new Date(selectedAdmission.admissionDate).toLocaleString('en-NG')}</div>
                    <div><span className="font-medium">Ward:</span> {selectedAdmission.ward}</div>
                    <div><span className="font-medium">Bed:</span> {selectedAdmission.bed}</div>
                    <div><span className="font-medium">Physician:</span> {selectedAdmission.attendingPhysician}</div>
                    <div><span className="font-medium">Source:</span> {selectedAdmission.source}</div>
                    <div><span className="font-medium">Priority:</span> {getPriorityBadge(selectedAdmission.priority)}</div>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Admission Reason</h4>
                <p className="text-sm bg-gray-50 p-3 rounded">{selectedAdmission.admissionReason}</p>
              </div>
              
              {selectedAdmission.allergies.length > 0 && (
                <div>
                  <h4 className="font-medium mb-3 text-red-600">Allergies</h4>
                  <div className="flex gap-2">
                    {selectedAdmission.allergies.map((allergy: string, index: number) => (
                      <Badge key={index} variant="destructive">{allergy}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}