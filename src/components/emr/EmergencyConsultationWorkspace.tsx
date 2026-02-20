import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import {
  AlertTriangle,
  Clock,
  Activity,
  FileText,
  Pill,
  TestTube,
  Scan,
  Syringe,
  HeartPulse,
  Users,
  Save,
  X,
  ArrowRight,
  Printer,
  AlertCircle,
  CheckCircle2,
  Heart,
  Thermometer,
  Wind,
  Droplets
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { EmergencyPatientData } from "./EmergencyIntakeModal";
import { TriageData } from "./EmergencyTriageScreen";

interface EmergencyConsultationWorkspaceProps {
  emergencyCase: {
    emergency: EmergencyPatientData;
    triage: TriageData;
  };
  onComplete: () => void;
  onClose: () => void;
}

export function EmergencyConsultationWorkspace({
  emergencyCase,
  onComplete,
  onClose
}: EmergencyConsultationWorkspaceProps) {
  const { emergency, triage } = emergencyCase;
  const [activeTab, setActiveTab] = useState('vitals');
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isActive, setIsActive] = useState(true);

  // Clinical Notes
  const [clinicalNotes, setClinicalNotes] = useState({
    subjective: triage.traumaNotes || '',
    objective: '',
    assessment: '',
    plan: ''
  });

  // Quick Orders
  const [labOrders, setLabOrders] = useState<string[]>([]);
  const [imagingOrders, setImagingOrders] = useState<string[]>([]);
  const [medications, setMedications] = useState<string[]>([]);

  // Procedures
  const [procedures, setProcedures] = useState<Array<{
    name: string;
    time: string;
    notes: string;
  }>>([]);

  // Medications Administered
  const [administeredMeds, setAdministeredMeds] = useState<Array<{
    drug: string;
    dose: string;
    route: string;
    time: string;
  }>>([]);

  // Disposition
  const [disposition, setDisposition] = useState<'Admit' | 'Discharge' | 'Referral' | ''>('');
  const [dispositionNotes, setDispositionNotes] = useState('');

  // Timer
  useEffect(() => {
    const arrivalTime = new Date(emergency.arrivalTime);
    const interval = setInterval(() => {
      const now = new Date();
      const diff = Math.floor((now.getTime() - arrivalTime.getTime()) / 1000 / 60);
      setElapsedTime(diff);
    }, 1000);

    return () => clearInterval(interval);
  }, [emergency.arrivalTime]);

  const handleSaveNote = () => {
    toast.success("Clinical notes saved", {
      description: `Emergency consultation for ${emergency.name}`,
      duration: 2000
    });
  };

  const handleCompleteConsultation = () => {
    if (!disposition) {
      toast.error("Please select a disposition (Admit/Discharge/Referral)");
      return;
    }

    if (!clinicalNotes.assessment || !clinicalNotes.plan) {
      toast.error("Please complete Assessment and Plan before finishing");
      return;
    }

    toast.success(
      <div>
        <p className="font-medium">✅ Emergency Consultation Completed</p>
        <p className="text-sm text-muted-foreground mt-1">{emergency.tempId}</p>
        <p className="text-sm mt-1">Disposition: {disposition}</p>
        <p className="text-xs text-muted-foreground mt-2">
          Total Time: {elapsedTime} minutes
        </p>
      </div>,
      { duration: 5000 }
    );

    setIsActive(false);
    onComplete();
  };

  const quickLabTests = [
    "Complete Blood Count (CBC)",
    "Blood Glucose",
    "Electrolytes",
    "Cardiac Enzymes (Troponin)",
    "Arterial Blood Gas (ABG)",
    "Liver Function Test (LFT)",
    "Renal Function Test (RFT)",
    "Coagulation Profile"
  ];

  const quickImagingStudies = [
    "Chest X-Ray",
    "Abdominal X-Ray",
    "CT Head (Plain)",
    "CT Chest/Abdomen/Pelvis",
    "Ultrasound Abdomen",
    "ECG",
    "Echocardiogram"
  ];

  const commonProcedures = [
    "IV Line Insertion",
    "Oxygen Therapy",
    "Nasogastric Tube",
    "Urinary Catheter",
    "CPR",
    "Wound Suturing",
    "Splinting/Casting"
  ];

  const emergencyMedications = [
    "Epinephrine",
    "Atropine",
    "Normal Saline (IV)",
    "Dextrose",
    "Morphine",
    "Antiemetic",
    "Antibiotics",
    "Analgesics"
  ];

  return (
    <div className="space-y-4">
      {/* Sticky Header - Emergency Active Banner */}
      <Card className="sticky top-0 z-10 border-2 border-red-500 dark:border-red-600 bg-red-50 dark:bg-red-950/30">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1">
              <div className={`h-3 w-3 rounded-full ${isActive ? 'bg-red-500 animate-pulse' : 'bg-gray-400'}`} />
              <div>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
                  Emergency Consultation Active
                </CardTitle>
                <div className="flex items-center gap-4 mt-1">
                  <span className="font-medium text-red-700 dark:text-red-300 text-sm">
                    {emergency.tempId} • {emergency.name}
                  </span>
                  <Badge className={
                    triage.severity === 'Critical' 
                      ? 'bg-red-500 text-white' 
                      : triage.severity === 'Urgent'
                      ? 'bg-amber-500 text-white'
                      : 'bg-green-500 text-white'
                  }>
                    {triage.severity}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Timer */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg">
                <Clock className="h-4 w-4" />
                <div className="text-right">
                  <p className="text-xs opacity-90">Consultation Time</p>
                  <p className="font-mono">{elapsedTime} min</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={onClose}
                className="border-red-300 dark:border-red-800"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-6 w-full">
          <TabsTrigger value="vitals">
            <Activity className="h-4 w-4 mr-2" />
            Vitals
          </TabsTrigger>
          <TabsTrigger value="clinical-notes">
            <FileText className="h-4 w-4 mr-2" />
            Clinical Notes
          </TabsTrigger>
          <TabsTrigger value="orders">
            <TestTube className="h-4 w-4 mr-2" />
            Quick Orders
          </TabsTrigger>
          <TabsTrigger value="procedures">
            <Syringe className="h-4 w-4 mr-2" />
            Procedures
          </TabsTrigger>
          <TabsTrigger value="medications">
            <Pill className="h-4 w-4 mr-2" />
            Medications
          </TabsTrigger>
          <TabsTrigger value="disposition">
            <ArrowRight className="h-4 w-4 mr-2" />
            Disposition
          </TabsTrigger>
        </TabsList>

        {/* Vitals Summary Tab */}
        <TabsContent value="vitals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Latest Vitals (From Triage)</CardTitle>
              <CardDescription>
                Recorded by {triage.nurseName} at {new Date(triage.triageTime).toLocaleTimeString()}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="bg-red-50 dark:bg-red-950/20">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Heart className="h-5 w-5 text-red-500" />
                      <Label className="text-sm">Blood Pressure</Label>
                    </div>
                    <p className="text-2xl font-medium">{triage.vitals.bloodPressure}</p>
                    <p className="text-xs text-muted-foreground">mmHg</p>
                  </CardContent>
                </Card>

                <Card className="bg-pink-50 dark:bg-pink-950/20">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="h-5 w-5 text-pink-500" />
                      <Label className="text-sm">Heart Rate</Label>
                    </div>
                    <p className="text-2xl font-medium">{triage.vitals.heartRate}</p>
                    <p className="text-xs text-muted-foreground">bpm</p>
                  </CardContent>
                </Card>

                <Card className="bg-orange-50 dark:bg-orange-950/20">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Thermometer className="h-5 w-5 text-orange-500" />
                      <Label className="text-sm">Temperature</Label>
                    </div>
                    <p className="text-2xl font-medium">{triage.vitals.temperature}</p>
                    <p className="text-xs text-muted-foreground">°C</p>
                  </CardContent>
                </Card>

                <Card className="bg-cyan-50 dark:bg-cyan-950/20">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplets className="h-5 w-5 text-cyan-500" />
                      <Label className="text-sm">SpO₂</Label>
                    </div>
                    <p className="text-2xl font-medium">{triage.vitals.spo2}</p>
                    <p className="text-xs text-muted-foreground">%</p>
                  </CardContent>
                </Card>

                {triage.vitals.respiration && (
                  <Card className="bg-blue-50 dark:bg-blue-950/20">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Wind className="h-5 w-5 text-blue-500" />
                        <Label className="text-sm">Respiration</Label>
                      </div>
                      <p className="text-2xl font-medium">{triage.vitals.respiration}</p>
                      <p className="text-xs text-muted-foreground">breaths/min</p>
                    </CardContent>
                  </Card>
                )}

                {triage.vitals.bloodGlucose && (
                  <Card className="bg-purple-50 dark:bg-purple-950/20">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Droplets className="h-5 w-5 text-purple-500" />
                        <Label className="text-sm">Blood Glucose</Label>
                      </div>
                      <p className="text-2xl font-medium">{triage.vitals.bloodGlucose}</p>
                      <p className="text-xs text-muted-foreground">mg/dL</p>
                    </CardContent>
                  </Card>
                )}
              </div>

              {triage.glasgowComaScale && (
                <div className="mt-4 p-3 bg-indigo-50 dark:bg-indigo-950/20 rounded-lg">
                  <Label className="text-sm">Glasgow Coma Scale (GCS)</Label>
                  <p className="text-xl font-medium text-indigo-700 dark:text-indigo-300">
                    {triage.glasgowComaScale}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Clinical Notes Tab - SOAP Format */}
        <TabsContent value="clinical-notes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Clinical Notes (SOAP Format)</CardTitle>
              <CardDescription>Document emergency assessment and treatment plan</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="subjective">Subjective (Chief Complaint & History)</Label>
                <Textarea
                  id="subjective"
                  placeholder="Patient's complaint, history of presenting illness..."
                  value={clinicalNotes.subjective}
                  onChange={(e) => setClinicalNotes({...clinicalNotes, subjective: e.target.value})}
                  rows={3}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="objective">Objective (Physical Examination Findings)</Label>
                <Textarea
                  id="objective"
                  placeholder="Physical exam findings, vital signs interpretation..."
                  value={clinicalNotes.objective}
                  onChange={(e) => setClinicalNotes({...clinicalNotes, objective: e.target.value})}
                  rows={3}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="assessment">Assessment (Diagnosis) *</Label>
                <Textarea
                  id="assessment"
                  placeholder="Primary diagnosis, differential diagnoses..."
                  value={clinicalNotes.assessment}
                  onChange={(e) => setClinicalNotes({...clinicalNotes, assessment: e.target.value})}
                  rows={3}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="plan">Plan (Treatment & Management) *</Label>
                <Textarea
                  id="plan"
                  placeholder="Treatment plan, interventions, follow-up..."
                  value={clinicalNotes.plan}
                  onChange={(e) => setClinicalNotes({...clinicalNotes, plan: e.target.value})}
                  rows={3}
                  className="mt-2"
                />
              </div>

              <Button onClick={handleSaveNote} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save Note
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Quick Orders Tab */}
        <TabsContent value="orders" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Lab Orders */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <TestTube className="h-5 w-5 text-primary" />
                  Lab Tests
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickLabTests.map((test) => (
                  <div key={test} className="flex items-center space-x-2">
                    <Checkbox
                      id={test}
                      checked={labOrders.includes(test)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setLabOrders([...labOrders, test]);
                        } else {
                          setLabOrders(labOrders.filter(t => t !== test));
                        }
                      }}
                    />
                    <label htmlFor={test} className="text-sm cursor-pointer">
                      {test}
                    </label>
                  </div>
                ))}
                {labOrders.length > 0 && (
                  <Button 
                    onClick={() => toast.success(`${labOrders.length} lab test(s) ordered`)}
                    className="w-full mt-3"
                    size="sm"
                  >
                    Order Selected Tests ({labOrders.length})
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Imaging Orders */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Scan className="h-5 w-5 text-primary" />
                  Imaging Studies
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickImagingStudies.map((study) => (
                  <div key={study} className="flex items-center space-x-2">
                    <Checkbox
                      id={study}
                      checked={imagingOrders.includes(study)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setImagingOrders([...imagingOrders, study]);
                        } else {
                          setImagingOrders(imagingOrders.filter(s => s !== study));
                        }
                      }}
                    />
                    <label htmlFor={study} className="text-sm cursor-pointer">
                      {study}
                    </label>
                  </div>
                ))}
                {imagingOrders.length > 0 && (
                  <Button 
                    onClick={() => toast.success(`${imagingOrders.length} imaging study(s) ordered`)}
                    className="w-full mt-3"
                    size="sm"
                  >
                    Order Selected Studies ({imagingOrders.length})
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Procedures Tab */}
        <TabsContent value="procedures" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Emergency Procedures</CardTitle>
              <CardDescription>Document procedures performed during resuscitation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {commonProcedures.map((proc) => (
                  <Button
                    key={proc}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setProcedures([...procedures, {
                        name: proc,
                        time: new Date().toLocaleTimeString(),
                        notes: ''
                      }]);
                      toast.success(`Added: ${proc}`);
                    }}
                  >
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    {proc}
                  </Button>
                ))}
              </div>

              {procedures.length > 0 && (
                <div className="mt-4 space-y-2">
                  <Label>Procedures Performed:</Label>
                  {procedures.map((proc, index) => (
                    <div key={index} className="p-3 bg-muted rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{proc.name}</p>
                          <p className="text-xs text-muted-foreground">Time: {proc.time}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setProcedures(procedures.filter((_, i) => i !== index))}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Medications Tab */}
        <TabsContent value="medications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Medications Administered</CardTitle>
              <CardDescription>Record emergency medications given</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {emergencyMedications.map((med) => (
                  <Button
                    key={med}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setMedications([...medications, med]);
                      toast.success(`Added: ${med}`);
                    }}
                  >
                    <Pill className="h-4 w-4 mr-2" />
                    {med}
                  </Button>
                ))}
              </div>

              {medications.length > 0 && (
                <div className="mt-4 space-y-2">
                  <Label>Medications Given:</Label>
                  {medications.map((med, index) => (
                    <div key={index} className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium text-green-700 dark:text-green-300">{med}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date().toLocaleTimeString()}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setMedications(medications.filter((_, i) => i !== index))}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Disposition Tab */}
        <TabsContent value="disposition" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Patient Disposition</CardTitle>
              <CardDescription>Determine next steps for patient care</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Disposition Decision *</Label>
                <div className="grid grid-cols-3 gap-3 mt-2">
                  <Button
                    variant={disposition === 'Admit' ? 'default' : 'outline'}
                    onClick={() => setDisposition('Admit')}
                    className={disposition === 'Admit' ? 'bg-blue-600 text-white' : ''}
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Admit to Ward
                  </Button>
                  <Button
                    variant={disposition === 'Discharge' ? 'default' : 'outline'}
                    onClick={() => setDisposition('Discharge')}
                    className={disposition === 'Discharge' ? 'bg-green-600 text-white' : ''}
                  >
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Discharge Home
                  </Button>
                  <Button
                    variant={disposition === 'Referral' ? 'default' : 'outline'}
                    onClick={() => setDisposition('Referral')}
                    className={disposition === 'Referral' ? 'bg-amber-600 text-white' : ''}
                  >
                    <ArrowRight className="h-4 w-4 mr-2" />
                    Refer/Transfer
                  </Button>
                </div>
              </div>

              <div>
                <Label htmlFor="dispositionNotes">Disposition Notes & Instructions</Label>
                <Textarea
                  id="dispositionNotes"
                  placeholder="Ward assignment, discharge instructions, referral details..."
                  value={dispositionNotes}
                  onChange={(e) => setDispositionNotes(e.target.value)}
                  rows={4}
                  className="mt-2"
                />
              </div>

              {disposition && (
                <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                  <p className="font-medium text-sm">Selected Disposition:</p>
                  <p className="text-lg font-medium text-primary mt-1">{disposition}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Bottom Action Bar */}
      <Card className="sticky bottom-0 border-2 border-primary/20 bg-background/95 backdrop-blur">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button 
              onClick={handleSaveNote}
              variant="outline" 
              className="flex-1"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Progress
            </Button>
            <Button 
              onClick={handleCompleteConsultation}
              className="flex-1 bg-primary hover:bg-primary-hover"
            >
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Complete Consultation
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
