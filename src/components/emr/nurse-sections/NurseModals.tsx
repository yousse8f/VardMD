import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { RadioGroup, RadioGroupItem } from "../../ui/radio-group";
import { 
  FileText, 
  AlertCircle, 
  Clock, 
  User, 
  MapPin,
  Syringe,
  Activity,
  Heart,
  FlaskConical,
  ScanLine,
  CheckCircle,
  UserPlus,
  Bed,
  Plus,
  X,
  Trash2,
  Eye
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { getPatientImage } from "../../../utils/patientImages";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";

// ============= ADD NOTES MODAL (Clinical Support - In Progress Tab) =============
interface AddNotesModalProps {
  open: boolean;
  onClose: () => void;
  task: {
    id: string;
    patient: string;
    patientId: string;
    taskType: string;
    description: string;
  } | null;
  onSaveNotes: (taskId: string, notes: string) => void;
}

export function AddNotesModal({ open, onClose, task, onSaveNotes }: AddNotesModalProps) {
  const [notes, setNotes] = useState("");
  const [complications, setComplications] = useState("");
  const [followUpRequired, setFollowUpRequired] = useState("no");

  const handleSave = () => {
    if (!notes.trim()) {
      toast.error("Please add clinical notes");
      return;
    }

    const fullNotes = `
Clinical Notes: ${notes}
${complications ? `\nComplications: ${complications}` : ''}
Follow-up Required: ${followUpRequired === 'yes' ? 'Yes' : 'No'}
Date: ${new Date().toLocaleString('en-NG')}
    `.trim();

    onSaveNotes(task?.id || '', fullNotes);
    toast.success("Clinical notes added successfully");
    setNotes("");
    setComplications("");
    setFollowUpRequired("no");
    onClose();
  };

  if (!task) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-600" />
            Add Clinical Notes
          </DialogTitle>
          <DialogDescription>
            Document clinical observations and progress for this task
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Task Details */}
          <Card className="bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800">
            <CardContent className="pt-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-blue-600" />
                  <span className="font-semibold">{task.patient}</span>
                  <Badge variant="outline">{task.patientId}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{task.description}</p>
                <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
                  {task.taskType}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Clinical Notes */}
          <div className="space-y-2">
            <Label htmlFor="clinical-notes">
              Clinical Notes <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="clinical-notes"
              placeholder="Document clinical observations, patient response, procedure details, etc."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={6}
              className="resize-none"
            />
          </div>

          {/* Complications/Concerns */}
          <div className="space-y-2">
            <Label htmlFor="complications">Complications or Concerns</Label>
            <Textarea
              id="complications"
              placeholder="Note any complications, adverse reactions, or concerns observed"
              value={complications}
              onChange={(e) => setComplications(e.target.value)}
              rows={3}
              className="resize-none"
            />
          </div>

          {/* Follow-up Required */}
          <div className="space-y-2">
            <Label>Follow-up Required</Label>
            <RadioGroup value={followUpRequired} onValueChange={setFollowUpRequired}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="no" id="no-followup" />
                <Label htmlFor="no-followup" className="font-normal cursor-pointer">
                  No follow-up needed
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="yes" id="yes-followup" />
                <Label htmlFor="yes-followup" className="font-normal cursor-pointer">
                  Follow-up required
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Timestamp */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{new Date().toLocaleString('en-NG', { 
              weekday: 'short',
              year: 'numeric',
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}</span>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
            <CheckCircle className="h-4 w-4 mr-2" />
            Save Notes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ============= START ORDER MODAL (Orders & Results - Lab/Imaging Tabs) =============
interface StartOrderModalProps {
  open: boolean;
  onClose: () => void;
  order: {
    id: string;
    orderNumber: string;
    patient: string;
    patientId: string;
    orderType: 'lab' | 'imaging';
    testName: string;
    orderedBy: string;
    priority: string;
    notes?: string;
  } | null;
  onStartOrder: (orderId: string, data: any) => void;
}

export function StartOrderModal({ open, onClose, order, onStartOrder }: StartOrderModalProps) {
  const [patientPrepared, setPatientPrepared] = useState(false);
  const [consentObtained, setConsentObtained] = useState(false);
  const [fastingConfirmed, setFastingConfirmed] = useState(false);
  const [specimen, setSpecimen] = useState("");
  const [collectionMethod, setCollectionMethod] = useState("");
  const [notes, setNotes] = useState("");

  const handleStart = () => {
    if (!patientPrepared || !consentObtained) {
      toast.error("Please complete all required checks");
      return;
    }

    const orderData = {
      patientPrepared,
      consentObtained,
      fastingConfirmed,
      specimen,
      collectionMethod,
      notes,
      startedBy: "Nurse Grace Adeyemi",
      startedAt: new Date().toISOString()
    };

    onStartOrder(order?.id || '', orderData);
    toast.success(`${order?.orderType === 'lab' ? 'Lab' : 'Imaging'} order started successfully`);
    
    // Reset form
    setPatientPrepared(false);
    setConsentObtained(false);
    setFastingConfirmed(false);
    setSpecimen("");
    setCollectionMethod("");
    setNotes("");
    onClose();
  };

  if (!order) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {order.orderType === 'lab' ? (
              <FlaskConical className="h-5 w-5 text-purple-600" />
            ) : (
              <ScanLine className="h-5 w-5 text-blue-600" />
            )}
            Start {order.orderType === 'lab' ? 'Lab' : 'Imaging'} Order
          </DialogTitle>
          <DialogDescription>
            Prepare and initiate order for processing
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Order Details */}
          <Card className="bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800">
            <CardContent className="pt-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Order Number</span>
                  <Badge variant="outline" className="font-mono">{order.orderNumber}</Badge>
                </div>
                <Separator />
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-blue-600" />
                  <span className="font-semibold">{order.patient}</span>
                  <Badge variant="outline">{order.patientId}</Badge>
                </div>
                <div>
                  <p className="font-semibold text-sm">Test/Procedure</p>
                  <p className="text-sm">{order.testName}</p>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Ordered by</span>
                  <span>{order.orderedBy}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Priority</span>
                  <Badge className={order.priority === 'urgent' ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'}>
                    {order.priority}
                  </Badge>
                </div>
                {order.notes && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Special Instructions</p>
                    <p className="text-sm bg-amber-50 dark:bg-amber-950/30 p-2 rounded border border-amber-200 dark:border-amber-800">
                      {order.notes}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Pre-procedure Checklist */}
          <div className="space-y-3">
            <h4 className="font-semibold flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              Pre-procedure Checklist
            </h4>

            <div className="space-y-3 p-4 border rounded-lg">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={patientPrepared}
                  onChange={(e) => setPatientPrepared(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm">
                  Patient prepared and positioned correctly <span className="text-red-500">*</span>
                </span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentObtained}
                  onChange={(e) => setConsentObtained(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm">
                  Consent obtained and documented <span className="text-red-500">*</span>
                </span>
              </label>

              {order.orderType === 'lab' && (
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={fastingConfirmed}
                    onChange={(e) => setFastingConfirmed(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm">
                    Fasting requirements confirmed (if applicable)
                  </span>
                </label>
              )}
            </div>
          </div>

          {/* Lab-specific fields */}
          {order.orderType === 'lab' && (
            <>
              <div className="space-y-2">
                <Label htmlFor="specimen">Specimen Type</Label>
                <Select value={specimen} onValueChange={setSpecimen}>
                  <SelectTrigger id="specimen">
                    <SelectValue placeholder="Select specimen type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="blood">Blood</SelectItem>
                    <SelectItem value="urine">Urine</SelectItem>
                    <SelectItem value="stool">Stool</SelectItem>
                    <SelectItem value="sputum">Sputum</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="collection-method">Collection Method</Label>
                <Select value={collectionMethod} onValueChange={setCollectionMethod}>
                  <SelectTrigger id="collection-method">
                    <SelectValue placeholder="Select collection method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="venipuncture">Venipuncture</SelectItem>
                    <SelectItem value="finger-prick">Finger Prick</SelectItem>
                    <SelectItem value="clean-catch">Clean Catch</SelectItem>
                    <SelectItem value="catheter">Catheter</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          {/* Additional Notes */}
          <div className="space-y-2">
            <Label htmlFor="order-notes">Additional Notes</Label>
            <Textarea
              id="order-notes"
              placeholder="Any additional observations or notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="resize-none"
            />
          </div>

          {/* Timestamp */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{new Date().toLocaleString('en-NG')}</span>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleStart} 
            className={order.orderType === 'lab' ? 'bg-purple-600 hover:bg-purple-700' : 'bg-blue-600 hover:bg-blue-700'}
            disabled={!patientPrepared || !consentObtained}
          >
            <Activity className="h-4 w-4 mr-2" />
            Start Order
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ============= CONTINUE TRIAGE MODAL (Emergency & Triage) =============
interface ContinueTriageModalProps {
  open: boolean;
  onClose: () => void;
  patient: {
    id: string;
    patientName: string;
    patientId?: string;
    age: number;
    gender: string;
    chiefComplaint: string;
    triageLevel: string;
  } | null;
  onContinueTriage: (patientId: string, data: any) => void;
}

export function ContinueTriageModal({ open, onClose, patient, onContinueTriage }: ContinueTriageModalProps) {
  const [temperature, setTemperature] = useState("");
  const [bloodPressure, setBloodPressure] = useState("");
  const [heartRate, setHeartRate] = useState("");
  const [respiratoryRate, setRespiratoryRate] = useState("");
  const [oxygenSaturation, setOxygenSaturation] = useState("");
  const [painLevel, setPainLevel] = useState("");
  const [consciousness, setConsciousness] = useState("");
  const [assessment, setAssessment] = useState("");
  const [immediateActions, setImmediateActions] = useState("");

  const handleContinue = () => {
    if (!temperature || !bloodPressure || !heartRate || !assessment) {
      toast.error("Please complete all required vital signs and assessment");
      return;
    }

    const triageData = {
      vitalSigns: {
        temperature,
        bloodPressure,
        heartRate,
        respiratoryRate,
        oxygenSaturation,
        painLevel,
        consciousness
      },
      assessment,
      immediateActions,
      triageNurse: "Nurse Grace Adeyemi",
      triageTime: new Date().toISOString()
    };

    onContinueTriage(patient?.id || '', triageData);
    toast.success("Triage assessment updated successfully");
    
    // Reset form
    setTemperature("");
    setBloodPressure("");
    setHeartRate("");
    setRespiratoryRate("");
    setOxygenSaturation("");
    setPainLevel("");
    setConsciousness("");
    setAssessment("");
    setImmediateActions("");
    onClose();
  };

  if (!patient) return null;

  const getTriageColor = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-red-500 text-white';
      case 'urgent': return 'bg-orange-500 text-white';
      case 'less-urgent': return 'bg-yellow-500 text-white';
      default: return 'bg-green-500 text-white';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-red-600" />
            Continue Triage Assessment
          </DialogTitle>
          <DialogDescription>
            Complete vital signs and triage assessment
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Patient Details */}
          <Card className="bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800">
            <CardContent className="pt-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-red-600" />
                    <span className="font-semibold">{patient.patientName}</span>
                    {patient.patientId && <Badge variant="outline">{patient.patientId}</Badge>}
                  </div>
                  <Badge className={getTriageColor(patient.triageLevel)}>
                    {patient.triageLevel.toUpperCase()}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Age:</span> {patient.age} years
                  </div>
                  <div>
                    <span className="text-muted-foreground">Gender:</span> {patient.gender}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Chief Complaint</p>
                  <p className="text-sm font-semibold">{patient.chiefComplaint}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vital Signs */}
          <div className="space-y-3">
            <h4 className="font-semibold flex items-center gap-2">
              <Heart className="h-4 w-4 text-red-600" />
              Vital Signs <span className="text-red-500 text-sm">* Required</span>
            </h4>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="temperature">
                  Temperature (°C) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="temperature"
                  type="number"
                  step="0.1"
                  placeholder="36.5"
                  value={temperature}
                  onChange={(e) => setTemperature(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="blood-pressure">
                  Blood Pressure (mmHg) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="blood-pressure"
                  placeholder="120/80"
                  value={bloodPressure}
                  onChange={(e) => setBloodPressure(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="heart-rate">
                  Heart Rate (bpm) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="heart-rate"
                  type="number"
                  placeholder="80"
                  value={heartRate}
                  onChange={(e) => setHeartRate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="respiratory-rate">Respiratory Rate (breaths/min)</Label>
                <Input
                  id="respiratory-rate"
                  type="number"
                  placeholder="16"
                  value={respiratoryRate}
                  onChange={(e) => setRespiratoryRate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="oxygen-saturation">O₂ Saturation (%)</Label>
                <Input
                  id="oxygen-saturation"
                  type="number"
                  placeholder="98"
                  value={oxygenSaturation}
                  onChange={(e) => setOxygenSaturation(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pain-level">Pain Level (0-10)</Label>
                <Select value={painLevel} onValueChange={setPainLevel}>
                  <SelectTrigger id="pain-level">
                    <SelectValue placeholder="Select pain level" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 11 }, (_, i) => (
                      <SelectItem key={i} value={i.toString()}>
                        {i} - {i === 0 ? 'No pain' : i <= 3 ? 'Mild' : i <= 6 ? 'Moderate' : 'Severe'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="consciousness">Level of Consciousness</Label>
              <Select value={consciousness} onValueChange={setConsciousness}>
                <SelectTrigger id="consciousness">
                  <SelectValue placeholder="Select consciousness level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="alert">Alert and Oriented</SelectItem>
                  <SelectItem value="verbal">Responds to Verbal Stimuli</SelectItem>
                  <SelectItem value="pain">Responds to Pain</SelectItem>
                  <SelectItem value="unresponsive">Unresponsive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Assessment */}
          <div className="space-y-2">
            <Label htmlFor="assessment">
              Triage Assessment <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="assessment"
              placeholder="Document your clinical assessment, observations, and recommended actions..."
              value={assessment}
              onChange={(e) => setAssessment(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>

          {/* Immediate Actions */}
          <div className="space-y-2">
            <Label htmlFor="immediate-actions">Immediate Actions Taken</Label>
            <Textarea
              id="immediate-actions"
              placeholder="Document any immediate interventions or treatments provided..."
              value={immediateActions}
              onChange={(e) => setImmediateActions(e.target.value)}
              rows={3}
              className="resize-none"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleContinue} 
            className="bg-red-600 hover:bg-red-700"
            disabled={!temperature || !bloodPressure || !heartRate || !assessment}
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Complete Triage
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ============= ADMIT PATIENT MODAL (Emergency & Triage) =============
interface AdmitPatientModalProps {
  open: boolean;
  onClose: () => void;
  patient: {
    id: string;
    patientName: string;
    patientId?: string;
    age: number;
    gender: string;
    chiefComplaint: string;
    triageLevel: string;
  } | null;
  onAdmitPatient: (patientId: string, data: any) => void;
}

export function AdmitPatientModal({ open, onClose, patient, onAdmitPatient }: AdmitPatientModalProps) {
  const [ward, setWard] = useState("");
  const [bedNumber, setBedNumber] = useState("");
  const [admittingDiagnosis, setAdmittingDiagnosis] = useState("");
  const [assignedDoctor, setAssignedDoctor] = useState("");
  const [admissionType, setAdmissionType] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [isolationRequired, setIsolationRequired] = useState(false);
  const [oxygenRequired, setOxygenRequired] = useState(false);
  const [ivAccessRequired, setIvAccessRequired] = useState(false);

  const handleAdmit = () => {
    if (!ward || !bedNumber || !admittingDiagnosis || !assignedDoctor || !admissionType) {
      toast.error("Please complete all required fields");
      return;
    }

    const admissionData = {
      ward,
      bedNumber,
      admittingDiagnosis,
      assignedDoctor,
      admissionType,
      specialInstructions,
      requirements: {
        isolation: isolationRequired,
        oxygen: oxygenRequired,
        ivAccess: ivAccessRequired
      },
      admittedBy: "Nurse Grace Adeyemi",
      admissionTime: new Date().toISOString()
    };

    onAdmitPatient(patient?.id || '', admissionData);
    toast.success(`Patient admitted to ${ward} - Bed ${bedNumber}`);
    
    // Reset form
    setWard("");
    setBedNumber("");
    setAdmittingDiagnosis("");
    setAssignedDoctor("");
    setAdmissionType("");
    setSpecialInstructions("");
    setIsolationRequired(false);
    setOxygenRequired(false);
    setIvAccessRequired(false);
    onClose();
  };

  if (!patient) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-blue-600" />
            Admit Patient to Ward
          </DialogTitle>
          <DialogDescription>
            Complete admission details and assign bed
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Patient Details */}
          <Card className="bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800">
            <CardContent className="pt-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-blue-600" />
                  <span className="font-semibold">{patient.patientName}</span>
                  {patient.patientId && <Badge variant="outline">{patient.patientId}</Badge>}
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div><span className="text-muted-foreground">Age:</span> {patient.age} years</div>
                  <div><span className="text-muted-foreground">Gender:</span> {patient.gender}</div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Chief Complaint</p>
                  <p className="text-sm">{patient.chiefComplaint}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Admission Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ward">
                Ward <span className="text-red-500">*</span>
              </Label>
              <Select value={ward} onValueChange={setWard}>
                <SelectTrigger id="ward">
                  <SelectValue placeholder="Select ward" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general-a">General Ward A</SelectItem>
                  <SelectItem value="general-b">General Ward B</SelectItem>
                  <SelectItem value="surgical">Surgical Ward</SelectItem>
                  <SelectItem value="medical">Medical Ward</SelectItem>
                  <SelectItem value="icu">Intensive Care Unit</SelectItem>
                  <SelectItem value="pediatric">Pediatric Ward</SelectItem>
                  <SelectItem value="maternity">Maternity Ward</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bed-number">
                Bed Number <span className="text-red-500">*</span>
              </Label>
              <Input
                id="bed-number"
                placeholder="e.g., A-101"
                value={bedNumber}
                onChange={(e) => setBedNumber(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="admission-type">
              Admission Type <span className="text-red-500">*</span>
            </Label>
            <Select value={admissionType} onValueChange={setAdmissionType}>
              <SelectTrigger id="admission-type">
                <SelectValue placeholder="Select admission type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="emergency">Emergency Admission</SelectItem>
                <SelectItem value="elective">Elective Admission</SelectItem>
                <SelectItem value="observation">Observation</SelectItem>
                <SelectItem value="day-case">Day Case</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="admitting-diagnosis">
              Admitting Diagnosis <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="admitting-diagnosis"
              placeholder="Enter the primary diagnosis or reason for admission"
              value={admittingDiagnosis}
              onChange={(e) => setAdmittingDiagnosis(e.target.value)}
              rows={3}
              className="resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="assigned-doctor">
              Assigned Doctor <span className="text-red-500">*</span>
            </Label>
            <Select value={assignedDoctor} onValueChange={setAssignedDoctor}>
              <SelectTrigger id="assigned-doctor">
                <SelectValue placeholder="Select attending physician" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dr-okonkwo">Dr. Adeyemi Okonkwo - Internal Medicine</SelectItem>
                <SelectItem value="dr-ibe">Dr. Ngozi Ibe - Surgery</SelectItem>
                <SelectItem value="dr-mohammed">Dr. Ibrahim Mohammed - Emergency Medicine</SelectItem>
                <SelectItem value="dr-nnamdi">Dr. Chukwuma Nnamdi - Cardiology</SelectItem>
                <SelectItem value="dr-adeleke">Dr. Funke Adeleke - General Medicine</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Special Requirements */}
          <div className="space-y-3">
            <h4 className="font-semibold">Special Requirements</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isolationRequired}
                  onChange={(e) => setIsolationRequired(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm">Isolation Required</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={oxygenRequired}
                  onChange={(e) => setOxygenRequired(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm">Oxygen Support Required</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={ivAccessRequired}
                  onChange={(e) => setIvAccessRequired(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm">IV Access Required</span>
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="special-instructions">Special Instructions</Label>
            <Textarea
              id="special-instructions"
              placeholder="Any special care instructions, dietary requirements, allergies, etc."
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              rows={3}
              className="resize-none"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleAdmit} 
            className="bg-blue-600 hover:bg-blue-700"
            disabled={!ward || !bedNumber || !admittingDiagnosis || !assignedDoctor || !admissionType}
          >
            <Bed className="h-4 w-4 mr-2" />
            Admit Patient
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ============= TAKE ACTION MODAL (Tasks & Notifications) =============
interface TakeActionModalProps {
  open: boolean;
  onClose: () => void;
  notification: {
    id: string;
    type: string;
    title: string;
    message: string;
    sender?: string;
    priority: string;
  } | null;
  onTakeAction: (notificationId: string, action: string, notes: string) => void;
}

export function TakeActionModal({ open, onClose, notification, onTakeAction }: TakeActionModalProps) {
  const [actionType, setActionType] = useState("");
  const [actionNotes, setActionNotes] = useState("");

  const handleAction = () => {
    if (!actionType) {
      toast.error("Please select an action");
      return;
    }

    onTakeAction(notification?.id || '', actionType, actionNotes);
    toast.success("Action completed successfully");
    
    setActionType("");
    setActionNotes("");
    onClose();
  };

  if (!notification) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-blue-600" />
            Take Action
          </DialogTitle>
          <DialogDescription>
            Respond to notification and document action taken
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Notification Details */}
          <Card className={
            notification.priority === 'high' 
              ? 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800'
              : 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800'
          }>
            <CardContent className="pt-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{notification.title}</span>
                  <Badge className={
                    notification.priority === 'high' 
                      ? 'bg-red-500 text-white' 
                      : 'bg-blue-500 text-white'
                  }>
                    {notification.priority}
                  </Badge>
                </div>
                <p className="text-sm">{notification.message}</p>
                {notification.sender && (
                  <p className="text-xs text-muted-foreground">From: {notification.sender}</p>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2">
            <Label htmlFor="action-type">
              Action Type <span className="text-red-500">*</span>
            </Label>
            <Select value={actionType} onValueChange={setActionType}>
              <SelectTrigger id="action-type">
                <SelectValue placeholder="Select action taken" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="attended">Attended to Patient</SelectItem>
                <SelectItem value="escalated">Escalated to Doctor</SelectItem>
                <SelectItem value="completed">Task Completed</SelectItem>
                <SelectItem value="acknowledged">Acknowledged</SelectItem>
                <SelectItem value="delegated">Delegated to Another Nurse</SelectItem>
                <SelectItem value="postponed">Postponed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="action-notes">Action Notes</Label>
            <Textarea
              id="action-notes"
              placeholder="Document the action taken and any relevant details..."
              value={actionNotes}
              onChange={(e) => setActionNotes(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleAction} 
            className="bg-blue-600 hover:bg-blue-700"
            disabled={!actionType}
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Confirm Action
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ============= MARK AND DELETE MODAL (Tasks & Notifications) =============
interface MarkDeleteModalProps {
  open: boolean;
  onClose: () => void;
  notification: {
    id: string;
    title: string;
    type: string;
  } | null;
  mode: 'mark' | 'delete';
  onConfirm: (notificationId: string, mode: 'mark' | 'delete') => void;
}

export function MarkDeleteModal({ open, onClose, notification, mode, onConfirm }: MarkDeleteModalProps) {
  const handleConfirm = () => {
    onConfirm(notification?.id || '', mode);
    if (mode === 'mark') {
      toast.success("Notification marked as read");
    } else {
      toast.success("Notification deleted");
    }
    onClose();
  };

  if (!notification) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {mode === 'mark' ? (
              <Check className="h-5 w-5 text-green-600" />
            ) : (
              <Trash2 className="h-5 w-5 text-red-600" />
            )}
            {mode === 'mark' ? 'Mark as Read' : 'Delete Notification'}
          </DialogTitle>
          <DialogDescription>
            {mode === 'mark' 
              ? 'Mark this notification as read?' 
              : 'Are you sure you want to delete this notification? This action cannot be undone.'}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <Card>
            <CardContent className="pt-4">
              <p className="font-semibold text-sm">{notification.title}</p>
              <Badge variant="outline" className="mt-2">{notification.type}</Badge>
            </CardContent>
          </Card>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleConfirm}
            className={mode === 'mark' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}
          >
            {mode === 'mark' ? (
              <>
                <Check className="h-4 w-4 mr-2" />
                Mark as Read
              </>
            ) : (
              <>
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
