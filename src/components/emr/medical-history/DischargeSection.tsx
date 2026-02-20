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
  LogOut,
  FileText,
  Download,
  Eye,
  Calendar,
  Clock,
  User,
  Stethoscope,
  Printer,
  CheckCircle2,
  AlertCircle,
  Pill,
  Activity
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { format } from "date-fns";

interface DischargeRecord {
  id: string;
  dischargeNumber: string;
  dischargeDate: string;
  dischargeTime: string;
  admissionNumber: string;
  admissionDate: string;
  dischargingDoctor: string;
  finalDiagnosis: string;
  dischargeType: 'Home' | 'Transfer' | 'AMA' | 'Deceased';
  dischargeCondition: 'Improved' | 'Stable' | 'Critical' | 'Deceased';
  followUpInstructions: string;
  medications: string[];
  dietInstructions?: string;
  activityRestrictions?: string;
  followUpDate?: string;
  notes?: string;
}

interface DischargeSectionProps {
  patientId: string;
  displayStyle: 'cards' | 'table';
}

export function DischargeSection({ patientId, displayStyle }: DischargeSectionProps) {
  const [showDischargeModal, setShowDischargeModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [selectedDischarge, setSelectedDischarge] = useState<DischargeRecord | null>(null);

  // Mock active admissions for discharge
  const [activeAdmissions] = useState([
    {
      id: "ADM-001",
      admissionNumber: "ADM-2025-001234",
      admissionDate: "2025-10-05",
      ward: "Medical Ward B",
      bed: "B-12"
    }
  ]);

  // Mock discharge records
  const [dischargeRecords] = useState<DischargeRecord[]>([
    {
      id: "DIS-001",
      dischargeNumber: "DIS-2025-000987",
      dischargeDate: "2025-10-02",
      dischargeTime: "15:30",
      admissionNumber: "ADM-2025-001156",
      admissionDate: "2025-09-28",
      dischargingDoctor: "Dr. Chiamaka Obi",
      finalDiagnosis: "Cholelithiasis - Post laparoscopic cholecystectomy",
      dischargeType: "Home",
      dischargeCondition: "Improved",
      followUpInstructions: "Return for wound check in 1 week. Remove sutures in 10 days.",
      medications: [
        "Paracetamol 500mg - 2 tablets 3x daily for pain",
        "Amoxicillin 500mg - 1 capsule 3x daily for 7 days"
      ],
      dietInstructions: "Low-fat diet for 4 weeks. Avoid fried and fatty foods.",
      activityRestrictions: "No heavy lifting for 2 weeks. Light walking encouraged.",
      followUpDate: "2025-10-09",
      notes: "Patient recovered well post-surgery. All vitals stable. Wound healing appropriately."
    },
    {
      id: "DIS-002",
      dischargeNumber: "DIS-2025-000876",
      dischargeDate: "2025-08-22",
      dischargeTime: "11:00",
      admissionNumber: "ADM-2025-001089",
      admissionDate: "2025-08-15",
      dischargingDoctor: "Dr. Emeka Nwankwo",
      finalDiagnosis: "Severe pneumonia with acute respiratory failure - Resolved",
      dischargeType: "Home",
      dischargeCondition: "Stable",
      followUpInstructions: "Continue antibiotics as prescribed. Pulmonary rehabilitation recommended.",
      medications: [
        "Levofloxacin 500mg - 1 tablet daily for 10 more days",
        "Prednisolone 20mg - 1 tablet daily, tapering dose"
      ],
      dietInstructions: "High protein diet to aid recovery. Adequate hydration.",
      activityRestrictions: "Gradual return to normal activities. Breathing exercises 3x daily.",
      followUpDate: "2025-08-29",
      notes: "Successfully extubated after 5 days. Oxygen saturation stable at room air."
    }
  ]);

  const [newDischarge, setNewDischarge] = useState({
    admissionId: "",
    dischargingDoctor: "",
    finalDiagnosis: "",
    dischargeType: "Home" as const,
    dischargeCondition: "Improved" as const,
    followUpInstructions: "",
    medications: "",
    dietInstructions: "",
    activityRestrictions: "",
    followUpDate: "",
    notes: ""
  });

  const handleDischargePatient = () => {
    const selectedAdmission = activeAdmissions.find(a => a.id === newDischarge.admissionId);
    
    toast.success(
      <div>
        <p className="font-medium">Patient Discharged Successfully</p>
        <p className="text-sm text-muted-foreground">
          Discharge summary generated for {selectedAdmission?.admissionNumber}
        </p>
      </div>
    );

    setShowDischargeModal(false);
    setNewDischarge({
      admissionId: "",
      dischargingDoctor: "",
      finalDiagnosis: "",
      dischargeType: "Home",
      dischargeCondition: "Improved",
      followUpInstructions: "",
      medications: "",
      dietInstructions: "",
      activityRestrictions: "",
      followUpDate: "",
      notes: ""
    });
  };

  const handleDownloadNote = (discharge: DischargeRecord) => {
    toast.success(
      <div>
        <p className="font-medium">Discharge Note Downloaded</p>
        <p className="text-sm text-muted-foreground">
          {discharge.dischargeNumber}.pdf
        </p>
      </div>
    );
  };

  const handlePrintNote = (discharge: DischargeRecord) => {
    toast.success(
      <div>
        <p className="font-medium">Sending to Printer</p>
        <p className="text-sm text-muted-foreground">
          Discharge note for {discharge.dischargeNumber}
        </p>
      </div>
    );
  };

  const getDischargeTypeBadge = (type: DischargeRecord['dischargeType']) => {
    const variants = {
      'Home': 'bg-green-500',
      'Transfer': 'bg-blue-500',
      'AMA': 'bg-amber-500',
      'Deceased': 'bg-gray-500'
    };
    return (
      <Badge className={`${variants[type]} text-white`}>
        {type}
      </Badge>
    );
  };

  const getConditionBadge = (condition: DischargeRecord['dischargeCondition']) => {
    const variants = {
      'Improved': 'bg-green-500',
      'Stable': 'bg-blue-500',
      'Critical': 'bg-red-500',
      'Deceased': 'bg-gray-500'
    };
    return (
      <Badge className={`${variants[condition]} text-white`}>
        {condition}
      </Badge>
    );
  };

  return (
    <Card className="bg-white dark:bg-card border-2 border-muted">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-purple-50 dark:bg-purple-950/30 flex items-center justify-center border border-purple-200 dark:border-purple-800">
              <LogOut className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <CardTitle>Discharge Records</CardTitle>
              <CardDescription>
                Patient discharge summaries and notes
              </CardDescription>
            </div>
          </div>
          <Button
            onClick={() => setShowDischargeModal(true)}
            className="bg-purple-600 hover:bg-purple-700 text-white shadow-md hover:shadow-lg transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={activeAdmissions.length === 0}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Discharge Patient
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="bg-muted/30 rounded-lg p-4">
          {activeAdmissions.length > 0 && (
            <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-950/30 border-2 border-blue-200 dark:border-blue-800 rounded-lg">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                  {activeAdmissions.length} active admission(s) available for discharge
                </span>
              </div>
            </div>
          )}

          {displayStyle === 'cards' ? (
            <div className="space-y-3">
              {dischargeRecords.length === 0 ? (
                <div className="text-center py-12">
                  <LogOut className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="font-medium mb-2">No Discharge Records</h3>
                  <p className="text-sm text-muted-foreground">
                    No discharge summaries available for this patient
                  </p>
                </div>
              ) : (
                dischargeRecords.map((discharge) => (
                  <Card key={discharge.id} className="bg-white dark:bg-card border-2 border-purple-300 dark:border-purple-700 hover:border-purple-400 dark:hover:border-purple-600 hover:shadow-md transition-all">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-semibold">
                              {discharge.dischargeNumber}
                            </h4>
                            {getDischargeTypeBadge(discharge.dischargeType)}
                            {getConditionBadge(discharge.dischargeCondition)}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {format(new Date(discharge.dischargeDate), 'MMM dd, yyyy')}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {discharge.dischargeTime}
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-1 flex-shrink-0">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedDischarge(discharge);
                              setShowNoteModal(true);
                            }}
                            className="border-2 border-muted"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDownloadNote(discharge)}
                            className="border-2 border-muted"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handlePrintNote(discharge)}
                            className="border-2 border-muted"
                          >
                            <Printer className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div>
                          <p className="text-muted-foreground text-xs">Admission Reference</p>
                          <p className="font-medium">
                            {discharge.admissionNumber} ({format(new Date(discharge.admissionDate), 'MMM dd, yyyy')})
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">Discharging Doctor</p>
                          <div className="flex items-center gap-1">
                            <Stethoscope className="h-3 w-3 text-muted-foreground" />
                            <span className="font-medium">{discharge.dischargingDoctor}</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">Final Diagnosis</p>
                          <p className="font-medium">{discharge.finalDiagnosis}</p>
                        </div>
                        {discharge.followUpDate && (
                          <div>
                            <p className="text-muted-foreground text-xs">Follow-up Scheduled</p>
                            <p>{format(new Date(discharge.followUpDate), 'MMM dd, yyyy')}</p>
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
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Discharge #</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Date & Time</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Admission Ref</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Doctor</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Type</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Condition</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dischargeRecords.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center text-gray-500 dark:text-gray-400 py-8">
                          No discharge records found
                        </TableCell>
                      </TableRow>
                    ) : (
                      dischargeRecords.map((discharge) => (
                        <TableRow key={discharge.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                          <TableCell className="font-medium text-gray-900 dark:text-gray-100">
                            {discharge.dischargeNumber}
                          </TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">
                            <div className="space-y-1">
                              <p>{format(new Date(discharge.dischargeDate), 'MMM dd, yyyy')}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">{discharge.dischargeTime}</p>
                            </div>
                          </TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">{discharge.admissionNumber}</TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">{discharge.dischargingDoctor}</TableCell>
                          <TableCell>{getDischargeTypeBadge(discharge.dischargeType)}</TableCell>
                          <TableCell>{getConditionBadge(discharge.dischargeCondition)}</TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setSelectedDischarge(discharge);
                                  setShowNoteModal(true);
                                }}
                                className="text-primary hover:text-primary-hover dark:text-primary-foreground"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDownloadNote(discharge)}
                                className="text-primary hover:text-primary-hover dark:text-primary-foreground"
                              >
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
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

      {/* Discharge Patient Modal */}
      <Dialog open={showDischargeModal} onOpenChange={setShowDischargeModal}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <LogOut className="h-5 w-5 text-primary" />
              Discharge Patient
            </DialogTitle>
            <DialogDescription>
              Create discharge summary and release patient
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label>Active Admission <span className="text-red-500">*</span></Label>
              <Select value={newDischarge.admissionId} onValueChange={(v) => setNewDischarge({...newDischarge, admissionId: v})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select admission to discharge" />
                </SelectTrigger>
                <SelectContent>
                  {activeAdmissions.map(adm => (
                    <SelectItem key={adm.id} value={adm.id}>
                      {adm.admissionNumber} - {adm.ward} ({adm.bed}) - Admitted {format(new Date(adm.admissionDate), 'MMM dd')}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Discharging Doctor <span className="text-red-500">*</span></Label>
                <Select value={newDischarge.dischargingDoctor} onValueChange={(v) => setNewDischarge({...newDischarge, dischargingDoctor: v})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Dr. Adebayo Ogundimu">Dr. Adebayo Ogundimu</SelectItem>
                    <SelectItem value="Dr. Chiamaka Obi">Dr. Chiamaka Obi</SelectItem>
                    <SelectItem value="Dr. Emeka Nwankwo">Dr. Emeka Nwankwo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Follow-up Date</Label>
                <Input
                  type="date"
                  value={newDischarge.followUpDate}
                  onChange={(e) => setNewDischarge({...newDischarge, followUpDate: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Discharge Type <span className="text-red-500">*</span></Label>
                <Select value={newDischarge.dischargeType} onValueChange={(v: any) => setNewDischarge({...newDischarge, dischargeType: v})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Home">Home</SelectItem>
                    <SelectItem value="Transfer">Transfer to Another Facility</SelectItem>
                    <SelectItem value="AMA">Against Medical Advice (AMA)</SelectItem>
                    <SelectItem value="Deceased">Deceased</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Discharge Condition <span className="text-red-500">*</span></Label>
                <Select value={newDischarge.dischargeCondition} onValueChange={(v: any) => setNewDischarge({...newDischarge, dischargeCondition: v})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Improved">Improved</SelectItem>
                    <SelectItem value="Stable">Stable</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                    <SelectItem value="Deceased">Deceased</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Final Diagnosis <span className="text-red-500">*</span></Label>
              <Textarea
                placeholder="Enter final diagnosis"
                value={newDischarge.finalDiagnosis}
                onChange={(e) => setNewDischarge({...newDischarge, finalDiagnosis: e.target.value})}
                rows={2}
              />
            </div>

            <div>
              <Label>Discharge Medications</Label>
              <Textarea
                placeholder="List medications (one per line)"
                value={newDischarge.medications}
                onChange={(e) => setNewDischarge({...newDischarge, medications: e.target.value})}
                rows={3}
              />
            </div>

            <div>
              <Label>Follow-up Instructions <span className="text-red-500">*</span></Label>
              <Textarea
                placeholder="Enter follow-up care instructions"
                value={newDischarge.followUpInstructions}
                onChange={(e) => setNewDischarge({...newDischarge, followUpInstructions: e.target.value})}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Diet Instructions</Label>
                <Textarea
                  placeholder="Enter diet recommendations"
                  value={newDischarge.dietInstructions}
                  onChange={(e) => setNewDischarge({...newDischarge, dietInstructions: e.target.value})}
                  rows={2}
                />
              </div>

              <div>
                <Label>Activity Restrictions</Label>
                <Textarea
                  placeholder="Enter activity limitations"
                  value={newDischarge.activityRestrictions}
                  onChange={(e) => setNewDischarge({...newDischarge, activityRestrictions: e.target.value})}
                  rows={2}
                />
              </div>
            </div>

            <div>
              <Label>Additional Notes</Label>
              <Textarea
                placeholder="Any other relevant information"
                value={newDischarge.notes}
                onChange={(e) => setNewDischarge({...newDischarge, notes: e.target.value})}
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDischargeModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleDischargePatient}
              disabled={!newDischarge.admissionId || !newDischarge.dischargingDoctor || !newDischarge.finalDiagnosis || !newDischarge.followUpInstructions}
            >
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Discharge Patient
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Discharge Note Modal */}
      <Dialog open={showNoteModal} onOpenChange={setShowNoteModal}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Discharge Summary
            </DialogTitle>
            <DialogDescription>
              Complete discharge note and summary
            </DialogDescription>
          </DialogHeader>

          {selectedDischarge && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-lg">{selectedDischarge.dischargeNumber}</h3>
                  {getDischargeTypeBadge(selectedDischarge.dischargeType)}
                  {getConditionBadge(selectedDischarge.dischargeCondition)}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadNote(selectedDischarge)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePrintNote(selectedDischarge)}
                  >
                    <Printer className="h-4 w-4 mr-2" />
                    Print
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Discharge Date & Time</p>
                  <p className="font-medium">
                    {format(new Date(selectedDischarge.dischargeDate), 'MMM dd, yyyy')} at {selectedDischarge.dischargeTime}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Admission Reference</p>
                  <p className="font-medium">{selectedDischarge.admissionNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Admission Date</p>
                  <p className="font-medium">{format(new Date(selectedDischarge.admissionDate), 'MMM dd, yyyy')}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Discharging Doctor</p>
                  <p className="font-medium">{selectedDischarge.dischargingDoctor}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="text-muted-foreground flex items-center gap-2">
                    <Stethoscope className="h-4 w-4" />
                    Final Diagnosis
                  </Label>
                  <p className="mt-1 font-medium">{selectedDischarge.finalDiagnosis}</p>
                </div>

                <div>
                  <Label className="text-muted-foreground flex items-center gap-2">
                    <Pill className="h-4 w-4" />
                    Discharge Medications
                  </Label>
                  <ul className="mt-2 space-y-1">
                    {selectedDischarge.medications.map((med, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{med}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Label className="text-muted-foreground flex items-center gap-2">
                    <Activity className="h-4 w-4" />
                    Follow-up Instructions
                  </Label>
                  <p className="mt-1">{selectedDischarge.followUpInstructions}</p>
                </div>

                {selectedDischarge.dietInstructions && (
                  <div>
                    <Label className="text-muted-foreground">Diet Instructions</Label>
                    <p className="mt-1">{selectedDischarge.dietInstructions}</p>
                  </div>
                )}

                {selectedDischarge.activityRestrictions && (
                  <div>
                    <Label className="text-muted-foreground">Activity Restrictions</Label>
                    <p className="mt-1">{selectedDischarge.activityRestrictions}</p>
                  </div>
                )}

                {selectedDischarge.followUpDate && (
                  <div>
                    <Label className="text-muted-foreground flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Follow-up Appointment
                    </Label>
                    <p className="mt-1">{format(new Date(selectedDischarge.followUpDate), 'MMMM dd, yyyy')}</p>
                  </div>
                )}

                {selectedDischarge.notes && (
                  <div>
                    <Label className="text-muted-foreground">Additional Notes</Label>
                    <p className="mt-1">{selectedDischarge.notes}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowNoteModal(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}