import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import {
  X,
  User,
  Activity,
  FileText,
  Stethoscope,
  Pill,
  FlaskConical,
  Camera,
  Clock,
  Save,
  CheckCircle2,
  AlertCircle,
  Heart,
  Thermometer,
  Wind,
  Droplets,
  Calendar as CalendarIcon,
  Phone,
  Mail,
  MapPin,
  Users,
  AlertTriangle,
  History,
  ClipboardList,
  Upload,
  Download,
  Play,
  Pause,
  Scissors,
  Plus
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { format } from "date-fns";

interface ConsultationWorkspaceProps {
  patient: {
    id: string;
    mrn: string;
    name: string;
    age: number;
    sex: 'Male' | 'Female';
    dateOfBirth: string;
    phone: string;
    email: string;
    address: string;
    bloodGroup: string;
    photo?: string;
    vitals: {
      bloodPressure: string;
      temperature: string;
      pulse: string;
      respirationRate?: string;
      spo2?: string;
      weight?: string;
      height?: string;
    };
    allergies?: string[];
    chronicConditions?: string[];
    lastEncounter?: string;
    triageNotes?: string;
  };
  doctorName: string;
  onClose: () => void;
  onComplete: () => void;
}

export function ConsultationWorkspace({
  patient,
  doctorName,
  onClose,
  onComplete
}: ConsultationWorkspaceProps) {
  const [activeTab, setActiveTab] = useState('summary');
  const [sessionStartTime] = useState(new Date());
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const [autoSaveStatus, setAutoSaveStatus] = useState<'saved' | 'saving' | 'idle'>('idle');
  const [showCompleteDialog, setShowCompleteDialog] = useState(false);

  // Consultation data state
  const [consultationData, setConsultationData] = useState({
    // Vitals (editable)
    vitals: { ...patient.vitals },
    
    // Complaints / Present Illness (SOAP)
    subjective: '',
    objective: '',
    assessment: '',
    plan: '',
    
    // Diagnosis
    diagnoses: [] as Array<{ code: string; description: string; type: 'primary' | 'secondary' }>,
    
    // Investigations
    labOrders: [] as Array<{ test: string; priority: 'routine' | 'urgent'; notes: string }>,
    imagingOrders: [] as Array<{ study: string; priority: 'routine' | 'urgent'; notes: string }>,
    
    // Prescriptions
    prescriptions: [] as Array<{
      medication: string;
      dosage: string;
      frequency: string;
      duration: string;
      instructions: string;
    }>,
    
    // Care Plan
    carePlan: '',
    followUpDate: '',
    followUpInstructions: '',
    
    // Procedures
    procedures: [] as Array<{ name: string; notes: string; date: string }>,
    
    // Notes & Attachments
    clinicalNotes: '',
    attachments: [] as Array<{ name: string; type: string; url: string }>
  });

  // Session timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - sessionStartTime.getTime()) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, sessionStartTime]);

  // Auto-save simulation
  useEffect(() => {
    const autoSaveInterval = setInterval(() => {
      if (autoSaveStatus === 'idle') {
        setAutoSaveStatus('saving');
        setTimeout(() => {
          setAutoSaveStatus('saved');
          setTimeout(() => setAutoSaveStatus('idle'), 2000);
        }, 800);
      }
    }, 30000); // Auto-save every 30 seconds

    return () => clearInterval(autoSaveInterval);
  }, [autoSaveStatus]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSave = () => {
    setAutoSaveStatus('saving');
    setTimeout(() => {
      setAutoSaveStatus('saved');
      toast.success("Consultation saved successfully");
      setTimeout(() => setAutoSaveStatus('idle'), 2000);
    }, 1000);
  };

  const handleCompleteConsultation = () => {
    // Validate required fields
    if (!consultationData.assessment || consultationData.diagnoses.length === 0) {
      toast.error("Please add at least one diagnosis and assessment before completing");
      return;
    }

    setShowCompleteDialog(true);
  };

  const confirmComplete = () => {
    setIsTimerRunning(false);
    toast.success(
      <div>
        <p className="font-medium">Consultation completed successfully!</p>
        <p className="text-sm text-muted-foreground">
          Session duration: {formatTime(elapsedTime)}
        </p>
      </div>
    );
    setShowCompleteDialog(false);
    onComplete();
  };

  const addDiagnosis = () => {
    setConsultationData(prev => ({
      ...prev,
      diagnoses: [
        ...prev.diagnoses,
        { code: '', description: '', type: 'primary' }
      ]
    }));
  };

  const addPrescription = () => {
    setConsultationData(prev => ({
      ...prev,
      prescriptions: [
        ...prev.prescriptions,
        { medication: '', dosage: '', frequency: '', duration: '', instructions: '' }
      ]
    }));
  };

  const addLabOrder = () => {
    setConsultationData(prev => ({
      ...prev,
      labOrders: [
        ...prev.labOrders,
        { test: '', priority: 'routine', notes: '' }
      ]
    }));
  };

  const addImagingOrder = () => {
    setConsultationData(prev => ({
      ...prev,
      imagingOrders: [
        ...prev.imagingOrders,
        { study: '', priority: 'routine', notes: '' }
      ]
    }));
  };

  return (
    <div className="fixed inset-0 bg-background z-50 overflow-hidden flex flex-col animate-in slide-in-from-right duration-500">
      {/* Header - Patient Context Bar */}
      <div className="bg-gradient-to-r from-primary to-primary-hover text-white shadow-lg">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Patient Info */}
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full border-4 border-white/30 overflow-hidden bg-white">
                {patient.photo ? (
                  <img src={patient.photo} alt={patient.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/10">
                    <User className="h-8 w-8 text-primary" />
                  </div>
                )}
              </div>
              <div>
                <h2 className="text-xl font-semibold">{patient.name}</h2>
                <div className="flex items-center gap-4 text-sm text-white/90">
                  <span className="font-mono">{patient.mrn}</span>
                  <span>•</span>
                  <span>{patient.age}y • {patient.sex}</span>
                  <span>•</span>
                  <span>{patient.bloodGroup}</span>
                </div>
              </div>
            </div>

            {/* Session Info & Actions */}
            <div className="flex items-center gap-6">
              {/* Allergies Alert */}
              {patient.allergies && patient.allergies.length > 0 && (
                <div className="bg-error/20 border border-error/40 rounded-lg px-4 py-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-white" />
                    <div>
                      <p className="text-xs font-medium">ALLERGIES</p>
                      <p className="text-sm">{patient.allergies.join(', ')}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Session Timer */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <div>
                      <p className="text-xs opacity-90">Session Duration</p>
                      <p className="text-lg font-mono font-semibold">{formatTime(elapsedTime)}</p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-white hover:bg-white/20"
                    onClick={() => setIsTimerRunning(!isTimerRunning)}
                  >
                    {isTimerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {/* Auto-save Status */}
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2">
                <Save className="h-4 w-4" />
                <span className="text-sm">
                  {autoSaveStatus === 'saving' && '💾 Saving...'}
                  {autoSaveStatus === 'saved' && '✓ Saved'}
                  {autoSaveStatus === 'idle' && 'Auto-save'}
                </span>
              </div>

              {/* Close Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Session Banner */}
          <div className="mt-3 flex items-center gap-2 text-sm text-white/80">
            <Stethoscope className="h-4 w-4" />
            <span>
              Consultation started at {format(sessionStartTime, 'hh:mm a')} by Dr. {doctorName}
            </span>
          </div>
        </div>

        {/* Tabs Navigation - Sticky */}
        <div className="bg-white/5 backdrop-blur-sm border-t border-white/10">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full justify-start h-auto p-0 bg-transparent gap-0 overflow-x-auto">
              <TabsTrigger 
                value="summary" 
                className="data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/70 rounded-none border-b-2 border-transparent data-[state=active]:border-white px-6 py-3"
              >
                <User className="h-4 w-4 mr-2" />
                Patient Summary
              </TabsTrigger>
              <TabsTrigger 
                value="vitals"
                className="data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/70 rounded-none border-b-2 border-transparent data-[state=active]:border-white px-6 py-3"
              >
                <Activity className="h-4 w-4 mr-2" />
                Vitals
              </TabsTrigger>
              <TabsTrigger 
                value="history"
                className="data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/70 rounded-none border-b-2 border-transparent data-[state=active]:border-white px-6 py-3"
              >
                <History className="h-4 w-4 mr-2" />
                Medical History
              </TabsTrigger>
              <TabsTrigger 
                value="soap"
                className="data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/70 rounded-none border-b-2 border-transparent data-[state=active]:border-white px-6 py-3"
              >
                <ClipboardList className="h-4 w-4 mr-2" />
                SOAP Notes
              </TabsTrigger>
              <TabsTrigger 
                value="diagnosis"
                className="data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/70 rounded-none border-b-2 border-transparent data-[state=active]:border-white px-6 py-3"
              >
                <Stethoscope className="h-4 w-4 mr-2" />
                Diagnosis
              </TabsTrigger>
              <TabsTrigger 
                value="investigations"
                className="data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/70 rounded-none border-b-2 border-transparent data-[state=active]:border-white px-6 py-3"
              >
                <FlaskConical className="h-4 w-4 mr-2" />
                Investigations
              </TabsTrigger>
              <TabsTrigger 
                value="prescriptions"
                className="data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/70 rounded-none border-b-2 border-transparent data-[state=active]:border-white px-6 py-3"
              >
                <Pill className="h-4 w-4 mr-2" />
                Prescriptions
              </TabsTrigger>
              <TabsTrigger 
                value="careplan"
                className="data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/70 rounded-none border-b-2 border-transparent data-[state=active]:border-white px-6 py-3"
              >
                <FileText className="h-4 w-4 mr-2" />
                Care Plan
              </TabsTrigger>
              <TabsTrigger 
                value="notes"
                className="data-[state=active]:bg-white/20 data-[state=active]:text-white text-white/70 rounded-none border-b-2 border-transparent data-[state=active]:border-white px-6 py-3"
              >
                <Camera className="h-4 w-4 mr-2" />
                Notes & Files
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto bg-muted/30">
        <div className="max-w-7xl mx-auto p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            {/* Patient Summary Tab */}
            <TabsContent value="summary" className="mt-0 space-y-6">
              <Card className="shadow-card">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
                  <CardTitle>Patient Demographics & Summary</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Phone className="h-5 w-5 text-primary" />
                        <div>
                          <Label className="text-xs text-muted-foreground">Phone</Label>
                          <p className="font-medium">{patient.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Mail className="h-5 w-5 text-primary" />
                        <div>
                          <Label className="text-xs text-muted-foreground">Email</Label>
                          <p className="font-medium">{patient.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <MapPin className="h-5 w-5 text-primary" />
                        <div>
                          <Label className="text-xs text-muted-foreground">Address</Label>
                          <p className="font-medium">{patient.address}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <CalendarIcon className="h-5 w-5 text-primary" />
                        <div>
                          <Label className="text-xs text-muted-foreground">Date of Birth</Label>
                          <p className="font-medium">{format(new Date(patient.dateOfBirth), 'PPP')}</p>
                        </div>
                      </div>
                      {patient.lastEncounter && (
                        <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                          <History className="h-5 w-5 text-primary" />
                          <div>
                            <Label className="text-xs text-muted-foreground">Last Visit</Label>
                            <p className="font-medium">{format(new Date(patient.lastEncounter), 'PPP')}</p>
                          </div>
                        </div>
                      )}
                      {patient.chronicConditions && patient.chronicConditions.length > 0 && (
                        <div className="p-3 bg-warning/10 border border-warning/30 rounded-lg">
                          <Label className="text-xs text-muted-foreground mb-2 block">Chronic Conditions</Label>
                          <div className="flex flex-wrap gap-2">
                            {patient.chronicConditions.map((condition, idx) => (
                              <Badge key={idx} variant="outline" className="bg-warning/20">
                                {condition}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {patient.triageNotes && (
                    <div className="mt-6 p-4 bg-info/10 border border-info/30 rounded-lg">
                      <Label className="text-sm font-medium mb-2 block flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-info" />
                        Triage Notes
                      </Label>
                      <p className="text-sm">{patient.triageNotes}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Vitals Tab */}
            <TabsContent value="vitals" className="mt-0 space-y-6">
              <Card className="shadow-card">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
                  <CardTitle>Current Vitals (Editable)</CardTitle>
                  <CardDescription>Update vitals during consultation as needed</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="bp" className="flex items-center gap-2 mb-2">
                        <Heart className="h-4 w-4 text-error" />
                        Blood Pressure
                      </Label>
                      <Input
                        id="bp"
                        value={consultationData.vitals.bloodPressure}
                        onChange={(e) => setConsultationData(prev => ({
                          ...prev,
                          vitals: { ...prev.vitals, bloodPressure: e.target.value }
                        }))}
                        placeholder="120/80"
                      />
                      <p className="text-xs text-muted-foreground mt-1">mmHg</p>
                    </div>

                    <div>
                      <Label htmlFor="temp" className="flex items-center gap-2 mb-2">
                        <Thermometer className="h-4 w-4 text-warning" />
                        Temperature
                      </Label>
                      <Input
                        id="temp"
                        value={consultationData.vitals.temperature}
                        onChange={(e) => setConsultationData(prev => ({
                          ...prev,
                          vitals: { ...prev.vitals, temperature: e.target.value }
                        }))}
                        placeholder="36.8"
                      />
                      <p className="text-xs text-muted-foreground mt-1">°C</p>
                    </div>

                    <div>
                      <Label htmlFor="pulse" className="flex items-center gap-2 mb-2">
                        <Activity className="h-4 w-4 text-success" />
                        Pulse Rate
                      </Label>
                      <Input
                        id="pulse"
                        value={consultationData.vitals.pulse}
                        onChange={(e) => setConsultationData(prev => ({
                          ...prev,
                          vitals: { ...prev.vitals, pulse: e.target.value }
                        }))}
                        placeholder="72"
                      />
                      <p className="text-xs text-muted-foreground mt-1">bpm</p>
                    </div>

                    <div>
                      <Label htmlFor="resp" className="flex items-center gap-2 mb-2">
                        <Wind className="h-4 w-4 text-info" />
                        Respiration
                      </Label>
                      <Input
                        id="resp"
                        value={consultationData.vitals.respirationRate || ''}
                        onChange={(e) => setConsultationData(prev => ({
                          ...prev,
                          vitals: { ...prev.vitals, respirationRate: e.target.value }
                        }))}
                        placeholder="16"
                      />
                      <p className="text-xs text-muted-foreground mt-1">breaths/min</p>
                    </div>

                    <div>
                      <Label htmlFor="spo2" className="flex items-center gap-2 mb-2">
                        <Droplets className="h-4 w-4 text-info" />
                        SpO₂
                      </Label>
                      <Input
                        id="spo2"
                        value={consultationData.vitals.spo2 || ''}
                        onChange={(e) => setConsultationData(prev => ({
                          ...prev,
                          vitals: { ...prev.vitals, spo2: e.target.value }
                        }))}
                        placeholder="98"
                      />
                      <p className="text-xs text-muted-foreground mt-1">%</p>
                    </div>

                    <div>
                      <Label htmlFor="weight">Weight</Label>
                      <Input
                        id="weight"
                        value={consultationData.vitals.weight || ''}
                        onChange={(e) => setConsultationData(prev => ({
                          ...prev,
                          vitals: { ...prev.vitals, weight: e.target.value }
                        }))}
                        placeholder="70"
                      />
                      <p className="text-xs text-muted-foreground mt-1">kg</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Medical History Tab */}
            <TabsContent value="history" className="mt-0">
              <Card className="shadow-card">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
                  <CardTitle>Medical History Summary</CardTitle>
                  <CardDescription>Comprehensive patient medical history and background</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  {/* Chronic Conditions */}
                  {patient.chronicConditions && patient.chronicConditions.length > 0 && (
                    <div className="p-4 bg-warning/10 border border-warning/30 rounded-lg">
                      <Label className="text-base font-semibold mb-3 block flex items-center gap-2">
                        <AlertCircle className="h-5 w-5 text-warning" />
                        Chronic Conditions
                      </Label>
                      <div className="flex flex-wrap gap-2">
                        {patient.chronicConditions.map((condition, idx) => (
                          <Badge key={idx} variant="outline" className="bg-warning/20 border-warning/40">
                            {condition}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Allergies */}
                  {patient.allergies && patient.allergies.length > 0 && (
                    <div className="p-4 bg-error/10 border border-error/30 rounded-lg">
                      <Label className="text-base font-semibold mb-3 block flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-error" />
                        Known Allergies
                      </Label>
                      <div className="flex flex-wrap gap-2">
                        {patient.allergies.map((allergy, idx) => (
                          <Badge key={idx} variant="destructive" className="bg-error">
                            {allergy}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <Separator />

                  {/* Medical History Categories */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Past Medical History */}
                    <Card className="shadow-sm">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center gap-2">
                          <FileText className="h-4 w-4 text-primary" />
                          Past Medical History
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-muted-foreground">Previous Surgeries:</span>
                            <span className="font-medium">None reported</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-muted-foreground">Major Illnesses:</span>
                            <span className="font-medium">See chronic conditions</span>
                          </div>
                          <div className="flex justify-between py-2">
                            <span className="text-muted-foreground">Hospitalizations:</span>
                            <span className="font-medium">3 total</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Family History */}
                    <Card className="shadow-sm">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center gap-2">
                          <Users className="h-4 w-4 text-primary" />
                          Family History
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-muted-foreground">Diabetes:</span>
                            <span className="font-medium">Father (Type 2)</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-muted-foreground">Hypertension:</span>
                            <span className="font-medium">Mother</span>
                          </div>
                          <div className="flex justify-between py-2">
                            <span className="text-muted-foreground">Cancer:</span>
                            <span className="font-medium">None reported</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Current Medications */}
                    <Card className="shadow-sm">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center gap-2">
                          <Pill className="h-4 w-4 text-primary" />
                          Current Medications
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="p-3 bg-muted/30 rounded-lg">
                            <p className="font-medium">Metformin 500mg</p>
                            <p className="text-xs text-muted-foreground">Twice daily with meals</p>
                          </div>
                          <div className="p-3 bg-muted/30 rounded-lg">
                            <p className="font-medium">Lisinopril 10mg</p>
                            <p className="text-xs text-muted-foreground">Once daily in the morning</p>
                          </div>
                          <div className="p-3 bg-muted/30 rounded-lg">
                            <p className="font-medium">Aspirin 81mg</p>
                            <p className="text-xs text-muted-foreground">Once daily</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Social History */}
                    <Card className="shadow-sm">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center gap-2">
                          <User className="h-4 w-4 text-primary" />
                          Social History
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-muted-foreground">Smoking:</span>
                            <span className="font-medium">Non-smoker</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-muted-foreground">Alcohol:</span>
                            <span className="font-medium">Occasional (social)</span>
                          </div>
                          <div className="flex justify-between py-2">
                            <span className="text-muted-foreground">Exercise:</span>
                            <span className="font-medium">2-3 times/week</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Recent Encounters */}
                  <div>
                    <Label className="text-base font-semibold mb-3 block">Recent Encounters</Label>
                    <Card className="shadow-sm">
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="flex items-start gap-3 pb-3 border-b">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <CalendarIcon className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">Routine Checkup</p>
                              <p className="text-sm text-muted-foreground">
                                {patient.lastEncounter ? format(new Date(patient.lastEncounter), 'PPP') : 'N/A'}
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Dr. Chukwuemeka Okafor • General Medicine
                              </p>
                            </div>
                            <Button variant="ghost" size="sm">View</Button>
                          </div>
                          <div className="flex items-start gap-3 pb-3 border-b">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <CalendarIcon className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">Diabetes Follow-up</p>
                              <p className="text-sm text-muted-foreground">September 15, 2025</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Dr. Amina Yusuf • Endocrinology
                              </p>
                            </div>
                            <Button variant="ghost" size="sm">View</Button>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <CalendarIcon className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">Hypertension Review</p>
                              <p className="text-sm text-muted-foreground">August 20, 2025</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Dr. Ngozi Eze • Cardiology
                              </p>
                            </div>
                            <Button variant="ghost" size="sm">View</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Action Button */}
                  <div className="flex justify-end pt-4">
                    <Button variant="outline">
                      <FileText className="h-4 w-4 mr-2" />
                      View Complete Medical History
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* SOAP Notes Tab */}
            <TabsContent value="soap" className="mt-0 space-y-6">
              <Card className="shadow-card">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
                  <CardTitle>SOAP Notes</CardTitle>
                  <CardDescription>Document clinical findings using SOAP format</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <Label htmlFor="subjective" className="text-base font-semibold mb-2 block">
                      Subjective (Chief Complaint & History)
                    </Label>
                    <Textarea
                      id="subjective"
                      rows={4}
                      placeholder="Patient's complaints, symptoms, and history in their own words..."
                      value={consultationData.subjective}
                      onChange={(e) => setConsultationData(prev => ({ ...prev, subjective: e.target.value }))}
                    />
                  </div>

                  <Separator />

                  <div>
                    <Label htmlFor="objective" className="text-base font-semibold mb-2 block">
                      Objective (Physical Examination & Findings)
                    </Label>
                    <Textarea
                      id="objective"
                      rows={4}
                      placeholder="Physical examination findings, vital signs, lab results..."
                      value={consultationData.objective}
                      onChange={(e) => setConsultationData(prev => ({ ...prev, objective: e.target.value }))}
                    />
                  </div>

                  <Separator />

                  <div>
                    <Label htmlFor="assessment" className="text-base font-semibold mb-2 block">
                      Assessment (Clinical Impression)
                    </Label>
                    <Textarea
                      id="assessment"
                      rows={4}
                      placeholder="Your clinical assessment, differential diagnosis..."
                      value={consultationData.assessment}
                      onChange={(e) => setConsultationData(prev => ({ ...prev, assessment: e.target.value }))}
                    />
                  </div>

                  <Separator />

                  <div>
                    <Label htmlFor="plan" className="text-base font-semibold mb-2 block">
                      Plan (Treatment & Follow-up)
                    </Label>
                    <Textarea
                      id="plan"
                      rows={4}
                      placeholder="Treatment plan, medications, investigations, follow-up..."
                      value={consultationData.plan}
                      onChange={(e) => setConsultationData(prev => ({ ...prev, plan: e.target.value }))}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Diagnosis Tab */}
            <TabsContent value="diagnosis" className="mt-0 space-y-6">
              <Card className="shadow-card">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Diagnosis (ICD-10)</CardTitle>
                      <CardDescription>Add primary and secondary diagnoses</CardDescription>
                    </div>
                    <Button onClick={addDiagnosis}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Diagnosis
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  {consultationData.diagnoses.length === 0 ? (
                    <div className="text-center py-12">
                      <Stethoscope className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">No diagnoses added yet</p>
                      <Button onClick={addDiagnosis}>Add First Diagnosis</Button>
                    </div>
                  ) : (
                    consultationData.diagnoses.map((diagnosis, index) => (
                      <Card key={index} className="p-4">
                        <div className="grid grid-cols-12 gap-4">
                          <div className="col-span-3">
                            <Label>ICD-10 Code</Label>
                            <Input placeholder="e.g., J00" />
                          </div>
                          <div className="col-span-6">
                            <Label>Description</Label>
                            <Input placeholder="e.g., Acute nasopharyngitis (common cold)" />
                          </div>
                          <div className="col-span-3">
                            <Label>Type</Label>
                            <Select defaultValue="primary">
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="primary">Primary</SelectItem>
                                <SelectItem value="secondary">Secondary</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </Card>
                    ))
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Investigations Tab */}
            <TabsContent value="investigations" className="mt-0 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Lab Orders */}
                <Card className="shadow-card">
                  <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <FlaskConical className="h-5 w-5 text-primary" />
                          Laboratory Tests
                        </CardTitle>
                      </div>
                      <Button size="sm" onClick={addLabOrder}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 space-y-3">
                    {consultationData.labOrders.length === 0 ? (
                      <p className="text-center text-sm text-muted-foreground py-4">
                        No lab orders yet
                      </p>
                    ) : (
                      consultationData.labOrders.map((order, idx) => (
                        <Card key={idx} className="p-3">
                          <Input placeholder="Test name (e.g., Full Blood Count)" className="mb-2" />
                          <Select defaultValue="routine">
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="routine">Routine</SelectItem>
                              <SelectItem value="urgent">Urgent</SelectItem>
                            </SelectContent>
                          </Select>
                        </Card>
                      ))
                    )}
                  </CardContent>
                </Card>

                {/* Imaging Orders */}
                <Card className="shadow-card">
                  <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Camera className="h-5 w-5 text-primary" />
                          Imaging Studies
                        </CardTitle>
                      </div>
                      <Button size="sm" onClick={addImagingOrder}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 space-y-3">
                    {consultationData.imagingOrders.length === 0 ? (
                      <p className="text-center text-sm text-muted-foreground py-4">
                        No imaging orders yet
                      </p>
                    ) : (
                      consultationData.imagingOrders.map((order, idx) => (
                        <Card key={idx} className="p-3">
                          <Input placeholder="Study (e.g., Chest X-Ray)" className="mb-2" />
                          <Select defaultValue="routine">
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="routine">Routine</SelectItem>
                              <SelectItem value="urgent">Urgent</SelectItem>
                            </SelectContent>
                          </Select>
                        </Card>
                      ))
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Prescriptions Tab */}
            <TabsContent value="prescriptions" className="mt-0 space-y-6">
              <Card className="shadow-card">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Prescriptions</CardTitle>
                      <CardDescription>Write or renew medications (syncs with Pharmacy)</CardDescription>
                    </div>
                    <Button onClick={addPrescription}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Medication
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  {consultationData.prescriptions.length === 0 ? (
                    <div className="text-center py-12">
                      <Pill className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">No prescriptions added yet</p>
                      <Button onClick={addPrescription}>Add First Prescription</Button>
                    </div>
                  ) : (
                    consultationData.prescriptions.map((rx, index) => (
                      <Card key={index} className="p-4">
                        <div className="grid grid-cols-12 gap-4">
                          <div className="col-span-4">
                            <Label>Medication</Label>
                            <Input placeholder="e.g., Paracetamol" />
                          </div>
                          <div className="col-span-2">
                            <Label>Dosage</Label>
                            <Input placeholder="500mg" />
                          </div>
                          <div className="col-span-2">
                            <Label>Frequency</Label>
                            <Input placeholder="TDS" />
                          </div>
                          <div className="col-span-2">
                            <Label>Duration</Label>
                            <Input placeholder="7 days" />
                          </div>
                          <div className="col-span-12">
                            <Label>Instructions</Label>
                            <Textarea rows={2} placeholder="Take after meals..." />
                          </div>
                        </div>
                      </Card>
                    ))
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Care Plan Tab */}
            <TabsContent value="careplan" className="mt-0 space-y-6">
              <Card className="shadow-card">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
                  <CardTitle>Care Plan & Follow-up</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <Label htmlFor="careplan">Treatment Plan & Instructions</Label>
                    <Textarea
                      id="careplan"
                      rows={6}
                      placeholder="Comprehensive care plan, lifestyle modifications, patient education..."
                      value={consultationData.carePlan}
                      onChange={(e) => setConsultationData(prev => ({ ...prev, carePlan: e.target.value }))}
                    />
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="followup">Follow-up Date</Label>
                      <Input
                        id="followup"
                        type="date"
                        value={consultationData.followUpDate}
                        onChange={(e) => setConsultationData(prev => ({ ...prev, followUpDate: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="followupnotes">Follow-up Instructions</Label>
                      <Input
                        id="followupnotes"
                        placeholder="e.g., Review lab results, reassess symptoms"
                        value={consultationData.followUpInstructions}
                        onChange={(e) => setConsultationData(prev => ({ ...prev, followUpInstructions: e.target.value }))}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notes & Attachments Tab */}
            <TabsContent value="notes" className="mt-0 space-y-6">
              <Card className="shadow-card">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
                  <CardTitle>Clinical Notes & Attachments</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <Label htmlFor="notes">Additional Clinical Notes</Label>
                    <Textarea
                      id="notes"
                      rows={6}
                      placeholder="Any additional observations, notes, or remarks..."
                      value={consultationData.clinicalNotes}
                      onChange={(e) => setConsultationData(prev => ({ ...prev, clinicalNotes: e.target.value }))}
                    />
                  </div>

                  <Separator />

                  <div>
                    <Label className="mb-3 block">Attachments</Label>
                    <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center hover:border-primary hover:bg-primary/5 transition-all cursor-pointer">
                      <Upload className="h-12 w-12 text-primary mx-auto mb-4" />
                      <p className="font-medium mb-1">Upload Files</p>
                      <p className="text-sm text-muted-foreground">
                        Photos, PDFs, scanned results, etc.
                      </p>
                      <Button variant="outline" className="mt-4">
                        Browse Files
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Footer - Action Buttons */}
      <div className="bg-card border-t shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={onClose}>
              Close Without Saving
            </Button>

            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button onClick={handleCompleteConsultation} size="lg">
                <CheckCircle2 className="h-5 w-5 mr-2" />
                Complete Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Complete Consultation Confirmation Dialog */}
      <Dialog open={showCompleteDialog} onOpenChange={setShowCompleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Complete Consultation?</DialogTitle>
            <DialogDescription>
              This will lock the medical note and mark the consultation as complete. 
              You won't be able to edit it without admin override.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="p-4 bg-info/10 border border-info/30 rounded-lg">
              <p className="text-sm">
                <strong>Session Duration:</strong> {formatTime(elapsedTime)}
              </p>
              <p className="text-sm mt-2">
                <strong>Patient:</strong> {patient.name} ({patient.mrn})
              </p>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setShowCompleteDialog(false)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={confirmComplete} className="flex-1">
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Confirm & Complete
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}