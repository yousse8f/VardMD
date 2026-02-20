import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../ui/table";
import {
  Bed,
  Plus,
  Eye,
  Calendar,
  Clock,
  User,
  Stethoscope,
  AlertCircle,
  CheckCircle2,
  FileText,
  Building2,
  ArrowRight
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { format } from "date-fns";

interface Admission {
  id: string;
  admissionNumber: string;
  admissionDate: string;
  admissionTime: string;
  ward: string;
  bed: string;
  admittingDoctor: string;
  chiefComplaint: string;
  admissionType: 'Emergency' | 'Elective' | 'Observation';
  status: 'Active' | 'Discharged' | 'Transferred';
  dischargeDate?: string;
  diagnosisOnAdmission: string;
  notes?: string;
}

interface AdmissionsSectionProps {
  patientId: string;
  displayStyle: 'cards' | 'table';
}

export function AdmissionsSection({ patientId, displayStyle }: AdmissionsSectionProps) {
  const [showAdmitModal, setShowAdmitModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedAdmission, setSelectedAdmission] = useState<Admission | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'discharged'>('all');

  // Mock admissions data
  const [admissions, setAdmissions] = useState<Admission[]>([
    {
      id: "ADM-001",
      admissionNumber: "ADM-2025-001234",
      admissionDate: "2025-10-05",
      admissionTime: "14:30",
      ward: "Medical Ward B",
      bed: "B-12",
      admittingDoctor: "Dr. Adebayo Ogundimu",
      chiefComplaint: "Severe abdominal pain, fever",
      admissionType: "Emergency",
      status: "Active",
      diagnosisOnAdmission: "Acute appendicitis, suspected peritonitis",
      notes: "Patient presented with severe RLQ pain, fever 39.2°C, elevated WBC"
    },
    {
      id: "ADM-002",
      admissionNumber: "ADM-2025-001156",
      admissionDate: "2025-09-28",
      admissionTime: "09:15",
      ward: "Surgical Ward A",
      bed: "A-05",
      admittingDoctor: "Dr. Chiamaka Obi",
      chiefComplaint: "Post-operative care after cholecystectomy",
      admissionType: "Elective",
      status: "Discharged",
      dischargeDate: "2025-10-02",
      diagnosisOnAdmission: "Cholelithiasis",
      notes: "Scheduled laparoscopic cholecystectomy completed successfully"
    },
    {
      id: "ADM-003",
      admissionNumber: "ADM-2025-001089",
      admissionDate: "2025-08-15",
      admissionTime: "16:45",
      ward: "ICU",
      bed: "ICU-03",
      admittingDoctor: "Dr. Emeka Nwankwo",
      chiefComplaint: "Respiratory distress, hypoxia",
      admissionType: "Emergency",
      status: "Discharged",
      dischargeDate: "2025-08-22",
      diagnosisOnAdmission: "Severe pneumonia, acute respiratory failure",
      notes: "Intubated and ventilated, transferred from ER"
    }
  ]);

  const [newAdmission, setNewAdmission] = useState({
    ward: "",
    bed: "",
    admittingDoctor: "",
    chiefComplaint: "",
    admissionType: "Emergency" as const,
    diagnosisOnAdmission: "",
    notes: ""
  });

  const handleAdmitPatient = () => {
    const admission: Admission = {
      id: `ADM-${String(admissions.length + 1).padStart(3, '0')}`,
      admissionNumber: `ADM-2025-${String(Math.floor(Math.random() * 10000)).padStart(6, '0')}`,
      admissionDate: format(new Date(), 'yyyy-MM-dd'),
      admissionTime: format(new Date(), 'HH:mm'),
      status: 'Active',
      ...newAdmission
    };

    setAdmissions([admission, ...admissions]);
    setShowAdmitModal(false);
    setNewAdmission({
      ward: "",
      bed: "",
      admittingDoctor: "",
      chiefComplaint: "",
      admissionType: "Emergency",
      diagnosisOnAdmission: "",
      notes: ""
    });

    toast.success(
      <div>
        <p className="font-medium">Patient Admitted Successfully</p>
        <p className="text-sm text-muted-foreground">
          Admission #{admission.admissionNumber} created
        </p>
      </div>
    );
  };

  const filteredAdmissions = admissions.filter(adm => {
    if (filter === 'all') return true;
    if (filter === 'active') return adm.status === 'Active';
    if (filter === 'discharged') return adm.status === 'Discharged';
    return true;
  });

  const getStatusBadge = (status: Admission['status']) => {
    const variants = {
      'Active': 'bg-green-500',
      'Discharged': 'bg-blue-500',
      'Transferred': 'bg-amber-500'
    };
    return (
      <Badge className={`${variants[status]} text-white`}>
        {status}
      </Badge>
    );
  };

  const getAdmissionTypeBadge = (type: Admission['admissionType']) => {
    const variants = {
      'Emergency': 'bg-red-500',
      'Elective': 'bg-blue-500',
      'Observation': 'bg-amber-500'
    };
    return (
      <Badge className={`${variants[type]} text-white`}>
        {type}
      </Badge>
    );
  };

  return (
    <Card className="bg-white dark:bg-card border-2 border-muted">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center border border-blue-200 dark:border-blue-800">
              <Bed className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <CardTitle>Admissions</CardTitle>
              <CardDescription>
                Patient admission history and records
              </CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Select value={filter} onValueChange={(v: any) => setFilter(v)}>
              <SelectTrigger className="w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Admissions</SelectItem>
                <SelectItem value="active">Active Only</SelectItem>
                <SelectItem value="discharged">Discharged</SelectItem>
              </SelectContent>
            </Select>
            <Button
              onClick={() => setShowAdmitModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-200 font-medium"
            >
              <Plus className="h-4 w-4 mr-2" />
              Admit Patient
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="bg-muted/30 rounded-lg p-4">
          {displayStyle === 'cards' ? (
            <div className="space-y-3">
              {filteredAdmissions.length === 0 ? (
                <div className="text-center py-12">
                  <Bed className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="font-medium mb-2">No Admissions Found</h3>
                  <p className="text-sm text-muted-foreground">
                    {filter === 'all' 
                      ? 'No admission records available'
                      : `No ${filter} admissions found`}
                  </p>
                </div>
              ) : (
                filteredAdmissions.map((admission) => (
                  <Card key={admission.id} className="bg-white dark:bg-card border-2 border-blue-300 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-md transition-all">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-semibold">
                              {admission.admissionNumber}
                            </h4>
                            {getStatusBadge(admission.status)}
                            {getAdmissionTypeBadge(admission.admissionType)}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {format(new Date(admission.admissionDate), 'MMM dd, yyyy')}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {admission.admissionTime}
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedAdmission(admission);
                            setShowDetailsModal(true);
                          }}
                          className="border-2 border-muted flex-shrink-0"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <div>
                          <p className="text-muted-foreground text-xs mb-1">Ward & Bed</p>
                          <div className="flex items-center gap-1">
                            <Building2 className="h-3 w-3 text-muted-foreground" />
                            <span className="font-medium">{admission.ward} - {admission.bed}</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs mb-1">Admitting Doctor</p>
                          <div className="flex items-center gap-1">
                            <Stethoscope className="h-3 w-3 text-muted-foreground" />
                            <span className="font-medium">{admission.admittingDoctor}</span>
                          </div>
                        </div>
                        <div className="col-span-1 sm:col-span-2">
                          <p className="text-muted-foreground text-xs mb-1">Chief Complaint</p>
                          <p>{admission.chiefComplaint}</p>
                        </div>
                        <div className="col-span-1 sm:col-span-2">
                          <p className="text-muted-foreground text-xs mb-1">Diagnosis on Admission</p>
                          <p className="font-medium">{admission.diagnosisOnAdmission}</p>
                        </div>
                        {admission.dischargeDate && (
                          <div className="col-span-1 sm:col-span-2">
                            <p className="text-muted-foreground text-xs mb-1">Discharge Date</p>
                            <p>{format(new Date(admission.dischargeDate), 'MMM dd, yyyy')}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <div className="bg-white dark:bg-gray-900 rounded-lg min-w-[800px]">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-b border-gray-200 dark:border-gray-700">
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Admission #</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Date & Time</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Ward & Bed</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Doctor</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Type</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Status</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAdmissions.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center text-gray-500 dark:text-gray-400 py-8">
                          No admissions found
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredAdmissions.map((admission) => (
                        <TableRow key={admission.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                          <TableCell className="font-medium text-gray-900 dark:text-gray-100">
                            {admission.admissionNumber}
                          </TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">
                            <div className="space-y-1">
                              <p>{format(new Date(admission.admissionDate), 'MMM dd, yyyy')}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">{admission.admissionTime}</p>
                            </div>
                          </TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">
                            {admission.ward} - {admission.bed}
                          </TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">{admission.admittingDoctor}</TableCell>
                          <TableCell>{getAdmissionTypeBadge(admission.admissionType)}</TableCell>
                          <TableCell>{getStatusBadge(admission.status)}</TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedAdmission(admission);
                                setShowDetailsModal(true);
                              }}
                              className="text-primary hover:text-primary-hover dark:text-primary-foreground"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </div>
      </CardContent>

      {/* Admit Patient Modal */}
      <Dialog open={showAdmitModal} onOpenChange={setShowAdmitModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Bed className="h-5 w-5 text-primary" />
              Admit Patient
            </DialogTitle>
            <DialogDescription>
              Create a new admission record for this patient
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Ward <span className="text-red-500">*</span></Label>
                <Select value={newAdmission.ward} onValueChange={(v) => setNewAdmission({...newAdmission, ward: v})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select ward" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Medical Ward B">Medical Ward B</SelectItem>
                    <SelectItem value="Surgical Ward A">Surgical Ward A</SelectItem>
                    <SelectItem value="ICU">ICU</SelectItem>
                    <SelectItem value="Pediatric Ward">Pediatric Ward</SelectItem>
                    <SelectItem value="Maternity Ward">Maternity Ward</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Bed Number <span className="text-red-500">*</span></Label>
                <Input
                  placeholder="e.g., B-12"
                  value={newAdmission.bed}
                  onChange={(e) => setNewAdmission({...newAdmission, bed: e.target.value})}
                />
              </div>
            </div>

            <div>
              <Label>Admitting Doctor <span className="text-red-500">*</span></Label>
              <Select value={newAdmission.admittingDoctor} onValueChange={(v) => setNewAdmission({...newAdmission, admittingDoctor: v})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select doctor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Dr. Adebayo Ogundimu">Dr. Adebayo Ogundimu</SelectItem>
                  <SelectItem value="Dr. Chiamaka Obi">Dr. Chiamaka Obi</SelectItem>
                  <SelectItem value="Dr. Emeka Nwankwo">Dr. Emeka Nwankwo</SelectItem>
                  <SelectItem value="Dr. Fatima Hassan">Dr. Fatima Hassan</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Admission Type <span className="text-red-500">*</span></Label>
              <Select value={newAdmission.admissionType} onValueChange={(v: any) => setNewAdmission({...newAdmission, admissionType: v})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Emergency">Emergency</SelectItem>
                  <SelectItem value="Elective">Elective</SelectItem>
                  <SelectItem value="Observation">Observation</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Chief Complaint <span className="text-red-500">*</span></Label>
              <Textarea
                placeholder="Enter chief complaint"
                value={newAdmission.chiefComplaint}
                onChange={(e) => setNewAdmission({...newAdmission, chiefComplaint: e.target.value})}
                rows={2}
              />
            </div>

            <div>
              <Label>Diagnosis on Admission <span className="text-red-500">*</span></Label>
              <Textarea
                placeholder="Enter diagnosis"
                value={newAdmission.diagnosisOnAdmission}
                onChange={(e) => setNewAdmission({...newAdmission, diagnosisOnAdmission: e.target.value})}
                rows={2}
              />
            </div>

            <div>
              <Label>Additional Notes</Label>
              <Textarea
                placeholder="Enter any additional notes"
                value={newAdmission.notes}
                onChange={(e) => setNewAdmission({...newAdmission, notes: e.target.value})}
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAdmitModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleAdmitPatient}
              disabled={!newAdmission.ward || !newAdmission.bed || !newAdmission.admittingDoctor || !newAdmission.chiefComplaint || !newAdmission.diagnosisOnAdmission}
            >
              <Bed className="h-4 w-4 mr-2" />
              Admit Patient
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Admission Details Modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Admission Details
            </DialogTitle>
            <DialogDescription>
              Complete admission record information
            </DialogDescription>
          </DialogHeader>

          {selectedAdmission && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-lg">{selectedAdmission.admissionNumber}</h3>
                {getStatusBadge(selectedAdmission.status)}
                {getAdmissionTypeBadge(selectedAdmission.admissionType)}
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Admission Date & Time</p>
                  <p className="font-medium">
                    {format(new Date(selectedAdmission.admissionDate), 'MMM dd, yyyy')} at {selectedAdmission.admissionTime}
                  </p>
                </div>
                {selectedAdmission.dischargeDate && (
                  <div>
                    <p className="text-sm text-muted-foreground">Discharge Date</p>
                    <p className="font-medium">{format(new Date(selectedAdmission.dischargeDate), 'MMM dd, yyyy')}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-muted-foreground">Ward & Bed</p>
                  <p className="font-medium">{selectedAdmission.ward} - {selectedAdmission.bed}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Admitting Doctor</p>
                  <p className="font-medium">{selectedAdmission.admittingDoctor}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <Label className="text-muted-foreground">Chief Complaint</Label>
                  <p className="mt-1">{selectedAdmission.chiefComplaint}</p>
                </div>

                <div>
                  <Label className="text-muted-foreground">Diagnosis on Admission</Label>
                  <p className="mt-1 font-medium">{selectedAdmission.diagnosisOnAdmission}</p>
                </div>

                {selectedAdmission.notes && (
                  <div>
                    <Label className="text-muted-foreground">Additional Notes</Label>
                    <p className="mt-1">{selectedAdmission.notes}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetailsModal(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}