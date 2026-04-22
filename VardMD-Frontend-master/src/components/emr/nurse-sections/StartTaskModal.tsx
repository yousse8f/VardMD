import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Separator } from "../../ui/separator";
import { Card, CardContent } from "../../ui/card";
import { 
  User, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Thermometer,
  Activity,
  Heart,
  Droplets,
  Wind
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { getPatientImage } from "../../../utils/patientImages";

interface Task {
  id: string;
  time: string;
  patient: string;
  patientId: string;
  type: 'vitals' | 'medication' | 'procedure' | 'assessment' | 'triage';
  location: string;
  priority: 'urgent' | 'high' | 'normal';
  status: 'pending' | 'in-progress' | 'completed';
  notes?: string;
}

interface StartTaskModalProps {
  open: boolean;
  onClose: () => void;
  task: Task | null;
  onComplete: (taskId: string, data: any) => void;
}

export function StartTaskModal({ open, onClose, task, onComplete }: StartTaskModalProps) {
  const [step, setStep] = useState<'start' | 'vitals' | 'notes' | 'complete'>('start');
  const [vitals, setVitals] = useState({
    temperature: '',
    bloodPressure: '',
    heartRate: '',
    respiratoryRate: '',
    oxygenSaturation: '',
    weight: ''
  });
  const [notes, setNotes] = useState('');

  if (!task) return null;

  const handleStart = () => {
    if (task.type === 'vitals') {
      setStep('vitals');
    } else {
      setStep('notes');
    }
    toast.success('Task started');
  };

  const handleVitalsSubmit = () => {
    // Validate vitals
    if (!vitals.temperature || !vitals.bloodPressure || !vitals.heartRate) {
      toast.error('Please fill in all required vitals');
      return;
    }
    setStep('notes');
  };

  const handleComplete = () => {
    onComplete(task.id, {
      vitals: task.type === 'vitals' ? vitals : null,
      notes,
      completedAt: new Date().toISOString()
    });
    toast.success('Task completed successfully');
    onClose();
    // Reset
    setStep('start');
    setVitals({
      temperature: '',
      bloodPressure: '',
      heartRate: '',
      respiratoryRate: '',
      oxygenSaturation: '',
      weight: ''
    });
    setNotes('');
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-500 text-white';
      case 'high':
        return 'bg-orange-500 text-white';
      default:
        return 'bg-blue-500 text-white';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {step === 'start' && 'Start Task'}
            {step === 'vitals' && 'Record Vitals'}
            {step === 'notes' && 'Add Notes'}
            {step === 'complete' && 'Task Complete'}
          </DialogTitle>
          <DialogDescription>
            {step === 'start' && 'Review task details and begin'}
            {step === 'vitals' && 'Enter patient vital signs'}
            {step === 'notes' && 'Add any additional notes or observations'}
          </DialogDescription>
        </DialogHeader>

        {/* Patient Info Card */}
        <Card className="border-2">
          <CardContent className="p-4">
            <div className="flex items-start gap-4">
              <Avatar className="h-14 w-14 border-2 border-primary/20">
                <AvatarImage src={getPatientImage(task.patient)} />
                <AvatarFallback>
                  {task.patient.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-lg">{task.patient}</h3>
                    <p className="text-sm text-muted-foreground">{task.patientId}</p>
                  </div>
                  <Badge className={getPriorityColor(task.priority)}>
                    {task.priority}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{task.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{task.location}</span>
                  </div>
                </div>
                
                {task.notes && (
                  <p className="text-sm text-muted-foreground mt-2 italic">
                    {task.notes}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Separator />

        {/* Step Content */}
        {step === 'start' && (
          <div className="space-y-4">
            <div className="bg-muted/50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Task Type: {task.type}</h4>
              <p className="text-sm text-muted-foreground">
                {task.type === 'vitals' && 'Record patient vital signs including temperature, blood pressure, heart rate, and oxygen saturation.'}
                {task.type === 'medication' && 'Administer prescribed medication according to the treatment plan.'}
                {task.type === 'procedure' && 'Perform the scheduled procedure as per doctor\'s orders.'}
                {task.type === 'assessment' && 'Complete comprehensive patient assessment.'}
                {task.type === 'triage' && 'Perform triage assessment to determine priority level.'}
              </p>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button onClick={handleStart}>
                Start Task
              </Button>
            </div>
          </div>
        )}

        {step === 'vitals' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="temperature" className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4 text-red-500" />
                  Temperature (°C) *
                </Label>
                <Input
                  id="temperature"
                  type="number"
                  step="0.1"
                  placeholder="36.5"
                  value={vitals.temperature}
                  onChange={(e) => setVitals({ ...vitals, temperature: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bloodPressure" className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-blue-500" />
                  Blood Pressure *
                </Label>
                <Input
                  id="bloodPressure"
                  placeholder="120/80"
                  value={vitals.bloodPressure}
                  onChange={(e) => setVitals({ ...vitals, bloodPressure: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="heartRate" className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-pink-500" />
                  Heart Rate (bpm) *
                </Label>
                <Input
                  id="heartRate"
                  type="number"
                  placeholder="72"
                  value={vitals.heartRate}
                  onChange={(e) => setVitals({ ...vitals, heartRate: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="respiratoryRate" className="flex items-center gap-2">
                  <Wind className="h-4 w-4 text-cyan-500" />
                  Respiratory Rate (rpm)
                </Label>
                <Input
                  id="respiratoryRate"
                  type="number"
                  placeholder="16"
                  value={vitals.respiratoryRate}
                  onChange={(e) => setVitals({ ...vitals, respiratoryRate: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="oxygenSaturation" className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-blue-500" />
                  Oxygen Saturation (%)
                </Label>
                <Input
                  id="oxygenSaturation"
                  type="number"
                  placeholder="98"
                  value={vitals.oxygenSaturation}
                  onChange={(e) => setVitals({ ...vitals, oxygenSaturation: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight" className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-purple-500" />
                  Weight (kg)
                </Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  placeholder="70.5"
                  value={vitals.weight}
                  onChange={(e) => setVitals({ ...vitals, weight: e.target.value })}
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setStep('start')}>
                Back
              </Button>
              <Button onClick={handleVitalsSubmit}>
                Continue
              </Button>
            </div>
          </div>
        )}

        {step === 'notes' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="notes">Clinical Notes</Label>
              <Textarea
                id="notes"
                placeholder="Enter any observations, patient condition, or additional information..."
                rows={6}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                    Task Summary
                  </p>
                  <p className="text-blue-700 dark:text-blue-300">
                    {task.type === 'vitals' && 'Vitals have been recorded. Add any additional observations before completing.'}
                    {task.type !== 'vitals' && 'Add clinical notes about the task performed.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setStep(task.type === 'vitals' ? 'vitals' : 'start')}>
                Back
              </Button>
              <Button onClick={handleComplete} className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Complete Task
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
