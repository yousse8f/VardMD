import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { 
  Heart, 
  Thermometer, 
  Activity, 
  Wind, 
  Droplets, 
  Scale, 
  AlertTriangle,
  Clock,
  Printer,
  Save,
  ArrowRight,
  Brain
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { EmergencyPatientData } from "./EmergencyIntakeModal";

interface EmergencyTriageScreenProps {
  emergencyPatient: EmergencyPatientData;
  onTriageComplete: (triageData: TriageData) => void;
  onBack: () => void;
}

export interface TriageData {
  tempId: string;
  vitals: {
    bloodPressure: string;
    heartRate: string;
    spo2: string;
    temperature: string;
    respiration: string;
    bloodGlucose: string;
    weight: string;
  };
  traumaNotes: string;
  glasgowComaScale: string;
  severity: 'Critical' | 'Urgent' | 'Stable';
  triageTime: string;
  nurseName: string;
}

export function EmergencyTriageScreen({ emergencyPatient, onTriageComplete, onBack }: EmergencyTriageScreenProps) {
  const [vitals, setVitals] = useState({
    bloodPressure: '',
    heartRate: '',
    spo2: '',
    temperature: '',
    respiration: '',
    bloodGlucose: '',
    weight: ''
  });

  const [traumaNotes, setTraumaNotes] = useState('');
  const [glasgowComaScale, setGlasgowComaScale] = useState('15');
  const [severity, setSeverity] = useState<'Critical' | 'Urgent' | 'Stable'>('Urgent');
  const [elapsedTime, setElapsedTime] = useState(0);

  // Timer for triage duration
  useEffect(() => {
    const arrivalTime = new Date(emergencyPatient.arrivalTime);
    const interval = setInterval(() => {
      const now = new Date();
      const diff = Math.floor((now.getTime() - arrivalTime.getTime()) / 1000 / 60);
      setElapsedTime(diff);
    }, 1000);

    return () => clearInterval(interval);
  }, [emergencyPatient.arrivalTime]);

  const handleSaveAndNotify = () => {
    // Validation
    if (!vitals.bloodPressure || !vitals.heartRate || !vitals.temperature) {
      toast.error("Please enter at least BP, Heart Rate, and Temperature");
      return;
    }

    const triageData: TriageData = {
      tempId: emergencyPatient.tempId,
      vitals,
      traumaNotes,
      glasgowComaScale,
      severity,
      triageTime: new Date().toISOString(),
      nurseName: 'Nurse Ayo Adebayo' // Would come from auth context in real app
    };

    toast.success(
      <div>
        <p className="font-medium">✅ Triage Completed</p>
        <p className="text-sm text-muted-foreground">Patient: {emergencyPatient.name}</p>
        <p className="text-sm mt-1">
          <span className={`font-medium ${
            severity === 'Critical' ? 'text-red-500' : 
            severity === 'Urgent' ? 'text-amber-500' : 'text-green-500'
          }`}>
            Severity: {severity}
          </span>
        </p>
        <p className="text-xs text-primary mt-2">Doctor has been notified</p>
      </div>,
      { duration: 4000 }
    );

    onTriageComplete(triageData);
  };

  const handlePrintWristband = () => {
    toast.success("Printing wristband...", {
      description: `${emergencyPatient.tempId} - ${emergencyPatient.name}`,
      duration: 2000
    });
  };

  const getSeverityColor = (sev: string) => {
    switch (sev) {
      case 'Critical': return 'bg-red-500 hover:bg-red-600';
      case 'Urgent': return 'bg-amber-500 hover:bg-amber-600';
      case 'Stable': return 'bg-green-500 hover:bg-green-600';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/20">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-3 flex-1">
              <CardTitle className="flex items-center gap-2 text-xl">
                <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400 animate-pulse" />
                Emergency Triage & Vitals
              </CardTitle>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <div>
                  <span className="text-xs text-muted-foreground">Patient ID:</span>
                  <p className="font-medium text-red-700 dark:text-red-300">{emergencyPatient.tempId}</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">Name:</span>
                  <p className="font-medium text-red-700 dark:text-red-300">{emergencyPatient.name}</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">Arrival Mode:</span>
                  <p className="font-medium text-red-700 dark:text-red-300">{emergencyPatient.arrivalMode}</p>
                </div>
              </div>
            </div>
            
            {/* Triage Timer */}
            <div className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg">
              <Clock className="h-4 w-4" />
              <div className="text-right">
                <p className="text-xs opacity-90">Triage Timer</p>
                <p className="font-mono">{elapsedTime} min{elapsedTime !== 1 ? 's' : ''}</p>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Vitals Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            Vital Signs
          </CardTitle>
          <CardDescription>Record current vital signs - quick assessment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Blood Pressure */}
            <div>
              <Label htmlFor="bp" className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-red-500" />
                Blood Pressure *
              </Label>
              <Input
                id="bp"
                placeholder="e.g., 120/80"
                value={vitals.bloodPressure}
                onChange={(e) => setVitals({...vitals, bloodPressure: e.target.value})}
              />
              <p className="text-xs text-muted-foreground mt-1">mmHg</p>
            </div>

            {/* Heart Rate */}
            <div>
              <Label htmlFor="hr" className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-pink-500" />
                Heart Rate *
              </Label>
              <Input
                id="hr"
                placeholder="e.g., 72"
                value={vitals.heartRate}
                onChange={(e) => setVitals({...vitals, heartRate: e.target.value})}
              />
              <p className="text-xs text-muted-foreground mt-1">bpm</p>
            </div>

            {/* SpO2 */}
            <div>
              <Label htmlFor="spo2" className="flex items-center gap-2">
                <Droplets className="h-4 w-4 text-cyan-500" />
                SpO₂
              </Label>
              <Input
                id="spo2"
                placeholder="e.g., 98"
                value={vitals.spo2}
                onChange={(e) => setVitals({...vitals, spo2: e.target.value})}
              />
              <p className="text-xs text-muted-foreground mt-1">%</p>
            </div>

            {/* Temperature */}
            <div>
              <Label htmlFor="temp" className="flex items-center gap-2">
                <Thermometer className="h-4 w-4 text-orange-500" />
                Temperature *
              </Label>
              <Input
                id="temp"
                placeholder="e.g., 36.8"
                value={vitals.temperature}
                onChange={(e) => setVitals({...vitals, temperature: e.target.value})}
              />
              <p className="text-xs text-muted-foreground mt-1">°Celsius</p>
            </div>

            {/* Respiration */}
            <div>
              <Label htmlFor="resp" className="flex items-center gap-2">
                <Wind className="h-4 w-4 text-blue-500" />
                Respiration Rate
              </Label>
              <Input
                id="resp"
                placeholder="e.g., 16"
                value={vitals.respiration}
                onChange={(e) => setVitals({...vitals, respiration: e.target.value})}
              />
              <p className="text-xs text-muted-foreground mt-1">breaths/min</p>
            </div>

            {/* Blood Glucose */}
            <div>
              <Label htmlFor="glucose" className="flex items-center gap-2">
                <Droplets className="h-4 w-4 text-purple-500" />
                Blood Glucose
              </Label>
              <Input
                id="glucose"
                placeholder="e.g., 90"
                value={vitals.bloodGlucose}
                onChange={(e) => setVitals({...vitals, bloodGlucose: e.target.value})}
              />
              <p className="text-xs text-muted-foreground mt-1">mg/dL</p>
            </div>

            {/* Weight */}
            <div>
              <Label htmlFor="weight" className="flex items-center gap-2">
                <Scale className="h-4 w-4 text-teal-500" />
                Weight
              </Label>
              <Input
                id="weight"
                placeholder="e.g., 70"
                value={vitals.weight}
                onChange={(e) => setVitals({...vitals, weight: e.target.value})}
              />
              <p className="text-xs text-muted-foreground mt-1">kg</p>
            </div>

            {/* Glasgow Coma Scale */}
            <div>
              <Label htmlFor="gcs" className="flex items-center gap-2">
                <Brain className="h-4 w-4 text-indigo-500" />
                Glasgow Coma Scale (GCS)
              </Label>
              <Input
                id="gcs"
                placeholder="e.g., 15"
                value={glasgowComaScale}
                onChange={(e) => setGlasgowComaScale(e.target.value)}
              />
              <p className="text-xs text-muted-foreground mt-1">3-15 scale</p>
            </div>
          </div>

          {/* Trauma Notes */}
          <div className="mt-4">
            <Label htmlFor="traumaNotes">Trauma / Assessment Notes</Label>
            <Textarea
              id="traumaNotes"
              placeholder="Brief description of injuries, trauma, or presenting condition..."
              value={traumaNotes}
              onChange={(e) => setTraumaNotes(e.target.value)}
              rows={3}
              className="mt-2"
            />
          </div>
        </CardContent>
      </Card>

      {/* Triage Severity Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            Triage Severity
          </CardTitle>
          <CardDescription>Assign patient priority level based on assessment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Button
              variant={severity === 'Critical' ? 'default' : 'outline'}
              className={severity === 'Critical' ? getSeverityColor('Critical') : ''}
              onClick={() => setSeverity('Critical')}
            >
              🟥 Critical
            </Button>
            <Button
              variant={severity === 'Urgent' ? 'default' : 'outline'}
              className={severity === 'Urgent' ? getSeverityColor('Urgent') : ''}
              onClick={() => setSeverity('Urgent')}
            >
              🟨 Urgent
            </Button>
            <Button
              variant={severity === 'Stable' ? 'default' : 'outline'}
              className={severity === 'Stable' ? getSeverityColor('Stable') : ''}
              onClick={() => setSeverity('Stable')}
            >
              🟩 Stable
            </Button>
          </div>

          {/* Severity Description */}
          <div className="mt-4 p-3 bg-muted/50 rounded-lg">
            <p className="text-sm">
              {severity === 'Critical' && '🟥 Critical: Immediate life-threatening condition requiring instant intervention'}
              {severity === 'Urgent' && '🟨 Urgent: Serious condition requiring prompt medical attention'}
              {severity === 'Stable' && '🟩 Stable: Non-critical condition, can wait for routine care'}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-3">
        <Button 
          variant="outline" 
          onClick={onBack}
          className="flex-1"
        >
          Back
        </Button>
        <Button 
          variant="outline"
          onClick={handlePrintWristband}
          className="flex-1"
        >
          <Printer className="h-4 w-4 mr-2" />
          Print Wristband
        </Button>
        <Button 
          onClick={handleSaveAndNotify}
          className="flex-1 bg-primary hover:bg-primary-hover"
        >
          <Save className="h-4 w-4 mr-2" />
          Save & Notify Doctor
        </Button>
      </div>
    </div>
  );
}
