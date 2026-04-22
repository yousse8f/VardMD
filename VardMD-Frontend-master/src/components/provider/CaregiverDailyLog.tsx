import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { 
  Activity,
  Utensils,
  Moon,
  Users,
  Pill,
  AlertTriangle,
  Clock,
  Plus,
  Eye,
  Save,
  Send,
  ThermometerSun,
  Heart,
  Droplets,
  Scale,
  User
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface DailyObservation {
  id: string;
  patientId: string;
  patientName: string;
  caregiverId: string;
  caregiverName: string;
  date: string;
  time: string;
  feeding: {
    appetite: 'good' | 'fair' | 'poor';
    fluidIntake: number; // in ml
    meals: {
      breakfast: boolean;
      lunch: boolean;
      dinner: boolean;
      snacks: boolean;
    };
    notes: string;
  };
  sleep: {
    hoursSlept: number;
    quality: 'good' | 'fair' | 'poor' | 'restless';
    nightWakings: number;
    notes: string;
  };
  mobility: {
    ambulation: 'independent' | 'assisted' | 'wheelchair' | 'bedbound';
    fallRisk: 'low' | 'medium' | 'high';
    exerciseCompleted: boolean;
    notes: string;
  };
  medications: {
    morningMeds: boolean;
    afternoonMeds: boolean;
    eveningMeds: boolean;
    missedDoses: string[];
    sideEffects: string;
    notes: string;
  };
  vitals: {
    temperature?: number;
    bloodPressure?: {
      systolic: number;
      diastolic: number;
    };
    heartRate?: number;
    weight?: number;
    notes: string;
  };
  behavioralObservations: {
    mood: 'good' | 'anxious' | 'depressed' | 'agitated' | 'confused';
    socialInteraction: 'good' | 'fair' | 'poor' | 'withdrawn';
    cognitiveFunction: 'alert' | 'confused' | 'disoriented';
    notes: string;
  };
  alerts: Array<{
    type: 'medical' | 'behavioral' | 'safety' | 'medication';
    severity: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    timestamp: string;
  }>;
  overallNotes: string;
  status: 'draft' | 'submitted' | 'reviewed';
}

interface CaregiverDailyLogProps {
  patientId?: string;
  isCaregiver?: boolean;
}

export function CaregiverDailyLog({ patientId, isCaregiver = false }: CaregiverDailyLogProps) {
  const [showNewObservationModal, setShowNewObservationModal] = useState(false);
  const [selectedObservation, setSelectedObservation] = useState<DailyObservation | null>(null);
  const [currentObservation, setCurrentObservation] = useState<Partial<DailyObservation>>({});

  // Mock data
  const dailyObservations: DailyObservation[] = [
    {
      id: 'obs_1',
      patientId: 'PAT001',
      patientName: 'Adebayo Ogundimu',
      caregiverId: 'CG001',
      caregiverName: 'Ngozi Okafor',
      date: 'Dec 16, 2024',
      time: '2:30 PM',
      feeding: {
        appetite: 'good',
        fluidIntake: 1200,
        meals: { breakfast: true, lunch: true, dinner: false, snacks: true },
        notes: 'Enjoyed breakfast and lunch well. Requested extra water.'
      },
      sleep: {
        hoursSlept: 7,
        quality: 'good',
        nightWakings: 1,
        notes: 'Slept well through the night. One bathroom break at 2 AM.'
      },
      mobility: {
        ambulation: 'independent',
        fallRisk: 'low',
        exerciseCompleted: true,
        notes: 'Completed morning walk and stretching exercises.'
      },
      medications: {
        morningMeds: true,
        afternoonMeds: true,
        eveningMeds: false,
        missedDoses: [],
        sideEffects: '',
        notes: 'All medications taken on schedule so far.'
      },
      vitals: {
        temperature: 98.6,
        bloodPressure: { systolic: 135, diastolic: 85 },
        heartRate: 78,
        weight: 82.5,
        notes: 'BP slightly elevated, monitoring.'
      },
      behavioralObservations: {
        mood: 'good',
        socialInteraction: 'good',
        cognitiveFunction: 'alert',
        notes: 'Engaged well in conversation, alert and responsive.'
      },
      alerts: [
        {
          type: 'medical',
          severity: 'medium',
          description: 'Blood pressure reading slightly elevated (135/85)',
          timestamp: '2:30 PM'
        }
      ],
      overallNotes: 'Good overall day. Patient is active and alert. Will continue monitoring BP.',
      status: 'submitted'
    },
    {
      id: 'obs_2',
      patientId: 'PAT002',
      patientName: 'Kemi Adebisi',
      caregiverId: 'CG001',
      caregiverName: 'Ngozi Okafor',
      date: 'Dec 16, 2024',
      time: '11:00 AM',
      feeding: {
        appetite: 'fair',
        fluidIntake: 800,
        meals: { breakfast: true, lunch: false, dinner: false, snacks: false },
        notes: 'Had breakfast but appetite seems reduced today.'
      },
      sleep: {
        hoursSlept: 5,
        quality: 'poor',
        nightWakings: 4,
        notes: 'Restless night due to breathing difficulties.'
      },
      mobility: {
        ambulation: 'assisted',
        fallRisk: 'medium',
        exerciseCompleted: false,
        notes: 'Needed assistance walking due to shortness of breath.'
      },
      medications: {
        morningMeds: true,
        afternoonMeds: false,
        eveningMeds: false,
        missedDoses: [],
        sideEffects: '',
        notes: 'Morning inhaler used as prescribed.'
      },
      vitals: {
        temperature: 99.2,
        heartRate: 95,
        notes: 'Slightly elevated temperature and heart rate.'
      },
      behavioralObservations: {
        mood: 'anxious',
        socialInteraction: 'fair',
        cognitiveFunction: 'alert',
        notes: 'Patient appears anxious about breathing symptoms.'
      },
      alerts: [
        {
          type: 'medical',
          severity: 'high',
          description: 'Increased shortness of breath and wheezing',
          timestamp: '10:30 AM'
        },
        {
          type: 'medical',
          severity: 'medium',
          description: 'Slightly elevated temperature (99.2°F)',
          timestamp: '11:00 AM'
        }
      ],
      overallNotes: 'Patient experiencing increased asthma symptoms. Doctor notification sent.',
      status: 'submitted'
    }
  ];

  const handleViewObservation = (observation: DailyObservation) => {
    setSelectedObservation(observation);
  };

  const handleNewObservation = () => {
    setCurrentObservation({
      patientId: patientId || '',
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      feeding: {
        appetite: 'good',
        fluidIntake: 0,
        meals: { breakfast: false, lunch: false, dinner: false, snacks: false },
        notes: ''
      },
      sleep: {
        hoursSlept: 0,
        quality: 'good',
        nightWakings: 0,
        notes: ''
      },
      mobility: {
        ambulation: 'independent',
        fallRisk: 'low',
        exerciseCompleted: false,
        notes: ''
      },
      medications: {
        morningMeds: false,
        afternoonMeds: false,
        eveningMeds: false,
        missedDoses: [],
        sideEffects: '',
        notes: ''
      },
      vitals: {
        notes: ''
      },
      behavioralObservations: {
        mood: 'good',
        socialInteraction: 'good',
        cognitiveFunction: 'alert',
        notes: ''
      },
      alerts: [],
      overallNotes: '',
      status: 'draft'
    });
    setShowNewObservationModal(true);
  };

  const handleSaveObservation = (isDraft = true) => {
    toast.success(isDraft ? 'Observation saved as draft' : 'Observation submitted successfully');
    setShowNewObservationModal(false);
    setCurrentObservation({});
  };

  const getAlertIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-orange-600" />;
      case 'medium':
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-blue-600" />;
    }
  };

  const renderObservationForm = () => {
    return (
      <Dialog open={showNewObservationModal} onOpenChange={setShowNewObservationModal}>
        <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Daily Patient Observation
            </DialogTitle>
            <DialogDescription>
              Record daily observations, vitals, and care activities
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="feeding" className="space-y-4">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="feeding" className="flex items-center gap-1">
                <Utensils className="h-3 w-3" />
                <span className="hidden sm:inline">Feeding</span>
              </TabsTrigger>
              <TabsTrigger value="sleep" className="flex items-center gap-1">
                <Moon className="h-3 w-3" />
                <span className="hidden sm:inline">Sleep</span>
              </TabsTrigger>
              <TabsTrigger value="mobility" className="flex items-center gap-1">
                <Activity className="h-3 w-3" />
                <span className="hidden sm:inline">Mobility</span>
              </TabsTrigger>
              <TabsTrigger value="medications" className="flex items-center gap-1">
                <Pill className="h-3 w-3" />
                <span className="hidden sm:inline">Meds</span>
              </TabsTrigger>
              <TabsTrigger value="vitals" className="flex items-center gap-1">
                <Heart className="h-3 w-3" />
                <span className="hidden sm:inline">Vitals</span>
              </TabsTrigger>
              <TabsTrigger value="behavior" className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                <span className="hidden sm:inline">Behavior</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="feeding" className="space-y-4">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Appetite</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select appetite level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="fair">Fair</SelectItem>
                        <SelectItem value="poor">Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Fluid Intake (ml)</Label>
                    <Input type="number" placeholder="0" />
                  </div>
                </div>
                
                <div>
                  <Label>Meals Completed</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                    {['breakfast', 'lunch', 'dinner', 'snacks'].map((meal) => (
                      <label key={meal} className="flex items-center space-x-2">
                        <input type="checkbox" className="rounded" />
                        <span className="capitalize">{meal}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Feeding Notes</Label>
                  <Textarea placeholder="Any additional notes about feeding..." />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="sleep" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label>Hours Slept</Label>
                  <Input type="number" placeholder="0" step="0.5" />
                </div>
                <div>
                  <Label>Sleep Quality</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select quality" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="good">Good</SelectItem>
                      <SelectItem value="fair">Fair</SelectItem>
                      <SelectItem value="poor">Poor</SelectItem>
                      <SelectItem value="restless">Restless</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Night Wakings</Label>
                  <Input type="number" placeholder="0" />
                </div>
              </div>
              
              <div>
                <Label>Sleep Notes</Label>
                <Textarea placeholder="Any additional notes about sleep patterns..." />
              </div>
            </TabsContent>

            <TabsContent value="mobility" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Ambulation Level</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select ambulation level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="independent">Independent</SelectItem>
                      <SelectItem value="assisted">Assisted</SelectItem>
                      <SelectItem value="wheelchair">Wheelchair</SelectItem>
                      <SelectItem value="bedbound">Bedbound</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Fall Risk</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select fall risk" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span>Exercise/Physical Therapy Completed</span>
                </label>
              </div>

              <div>
                <Label>Mobility Notes</Label>
                <Textarea placeholder="Any additional notes about mobility..." />
              </div>
            </TabsContent>

            <TabsContent value="medications" className="space-y-4">
              <div>
                <Label>Medications Administered</Label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2">
                  {['Morning Medications', 'Afternoon Medications', 'Evening Medications'].map((med) => (
                    <label key={med} className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span>{med}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <Label>Missed Doses</Label>
                <Input placeholder="List any missed medications..." />
              </div>

              <div>
                <Label>Side Effects Observed</Label>
                <Textarea placeholder="Any side effects or adverse reactions..." />
              </div>

              <div>
                <Label>Medication Notes</Label>
                <Textarea placeholder="Any additional notes about medications..." />
              </div>
            </TabsContent>

            <TabsContent value="vitals" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <Label>Temperature (°F)</Label>
                  <Input type="number" placeholder="98.6" step="0.1" />
                </div>
                <div>
                  <Label>Heart Rate</Label>
                  <Input type="number" placeholder="70" />
                </div>
                <div>
                  <Label>Weight (kg)</Label>
                  <Input type="number" placeholder="70.0" step="0.1" />
                </div>
                <div>
                  <Label>Blood Pressure</Label>
                  <div className="flex gap-1">
                    <Input type="number" placeholder="120" className="w-20" />
                    <span className="self-center">/</span>
                    <Input type="number" placeholder="80" className="w-20" />
                  </div>
                </div>
              </div>
              
              <div>
                <Label>Vitals Notes</Label>
                <Textarea placeholder="Any additional notes about vital signs..." />
              </div>
            </TabsContent>

            <TabsContent value="behavior" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label>Mood</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select mood" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="good">Good</SelectItem>
                      <SelectItem value="anxious">Anxious</SelectItem>
                      <SelectItem value="depressed">Depressed</SelectItem>
                      <SelectItem value="agitated">Agitated</SelectItem>
                      <SelectItem value="confused">Confused</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Social Interaction</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select interaction level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="good">Good</SelectItem>
                      <SelectItem value="fair">Fair</SelectItem>
                      <SelectItem value="poor">Poor</SelectItem>
                      <SelectItem value="withdrawn">Withdrawn</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Cognitive Function</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select cognitive level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="alert">Alert</SelectItem>
                      <SelectItem value="confused">Confused</SelectItem>
                      <SelectItem value="disoriented">Disoriented</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label>Behavioral Notes</Label>
                <Textarea placeholder="Any additional behavioral observations..." />
              </div>
            </TabsContent>
          </Tabs>

          <div className="space-y-4">
            <div>
              <Label>Overall Notes</Label>
              <Textarea placeholder="Overall assessment and summary of the day..." />
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setShowNewObservationModal(false)}>
                Cancel
              </Button>
              <Button variant="outline" onClick={() => handleSaveObservation(true)}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button onClick={() => handleSaveObservation(false)} className="bg-primary hover:bg-primary/90">
                <Send className="h-4 w-4 mr-2" />
                Submit Report
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Daily Patient Observations</h2>
          <p className="text-muted-foreground">
            {isCaregiver ? 'Record and track daily patient care activities' : 'Review caregiver reports and patient observations'}
          </p>
        </div>
        {isCaregiver && (
          <Button onClick={handleNewObservation}>
            <Plus className="h-4 w-4 mr-2" />
            New Observation
          </Button>
        )}
      </div>

      {/* Observations List */}
      <div className="space-y-4">
        {dailyObservations.map((observation) => (
          <Card key={observation.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-primary/10 rounded-full p-2">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{observation.patientName}</CardTitle>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{observation.date} at {observation.time}</span>
                      <span>•</span>
                      <span>by {observation.caregiverName}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={observation.status === 'submitted' ? 'default' : observation.status === 'reviewed' ? 'secondary' : 'outline'}>
                    {observation.status}
                  </Badge>
                  <Button size="sm" variant="outline" onClick={() => handleViewObservation(observation)}>
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Utensils className="h-4 w-4 text-green-600" />
                    <span>Appetite: {observation.feeding.appetite}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Moon className="h-4 w-4 text-blue-600" />
                    <span>Sleep: {observation.sleep.hoursSlept}h ({observation.sleep.quality})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Activity className="h-4 w-4 text-purple-600" />
                    <span>Mobility: {observation.mobility.ambulation}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Heart className="h-4 w-4 text-red-600" />
                    <span>Vitals: {observation.vitals.temperature ? `${observation.vitals.temperature}°F` : 'Not recorded'}</span>
                  </div>
                </div>

                {/* Alerts */}
                {observation.alerts.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Alerts:</p>
                    <div className="space-y-1">
                      {observation.alerts.map((alert, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm">
                          {getAlertIcon(alert.severity)}
                          <Badge variant={
                            alert.severity === 'critical' ? 'destructive' :
                            alert.severity === 'high' ? 'destructive' :
                            alert.severity === 'medium' ? 'secondary' : 'outline'
                          }>
                            {alert.severity}
                          </Badge>
                          <span>{alert.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Overall Notes */}
                {observation.overallNotes && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Overall Assessment:</p>
                    <p className="text-sm">{observation.overallNotes}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {renderObservationForm()}

      {/* Detailed View Modal */}
      {selectedObservation && (
        <Dialog open={!!selectedObservation} onOpenChange={() => setSelectedObservation(null)}>
          <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Daily Observation - {selectedObservation.patientName}
              </DialogTitle>
              <DialogDescription>
                {selectedObservation.date} at {selectedObservation.time} by {selectedObservation.caregiverName}
              </DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="details">Detailed Report</TabsTrigger>
                <TabsTrigger value="alerts">Alerts & Concerns</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Utensils className="h-4 w-4" />
                        Feeding
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <p><strong>Appetite:</strong> {selectedObservation.feeding.appetite}</p>
                        <p><strong>Fluid Intake:</strong> {selectedObservation.feeding.fluidIntake}ml</p>
                        <p><strong>Notes:</strong> {selectedObservation.feeding.notes}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Moon className="h-4 w-4" />
                        Sleep
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <p><strong>Hours:</strong> {selectedObservation.sleep.hoursSlept}h</p>
                        <p><strong>Quality:</strong> {selectedObservation.sleep.quality}</p>
                        <p><strong>Night Wakings:</strong> {selectedObservation.sleep.nightWakings}</p>
                        <p><strong>Notes:</strong> {selectedObservation.sleep.notes}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Activity className="h-4 w-4" />
                        Mobility
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <p><strong>Ambulation:</strong> {selectedObservation.mobility.ambulation}</p>
                        <p><strong>Fall Risk:</strong> {selectedObservation.mobility.fallRisk}</p>
                        <p><strong>Exercise:</strong> {selectedObservation.mobility.exerciseCompleted ? 'Completed' : 'Not completed'}</p>
                        <p><strong>Notes:</strong> {selectedObservation.mobility.notes}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Heart className="h-4 w-4" />
                        Vitals
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        {selectedObservation.vitals.temperature && (
                          <p><strong>Temperature:</strong> {selectedObservation.vitals.temperature}°F</p>
                        )}
                        {selectedObservation.vitals.bloodPressure && (
                          <p><strong>Blood Pressure:</strong> {selectedObservation.vitals.bloodPressure.systolic}/{selectedObservation.vitals.bloodPressure.diastolic}</p>
                        )}
                        {selectedObservation.vitals.heartRate && (
                          <p><strong>Heart Rate:</strong> {selectedObservation.vitals.heartRate} bpm</p>
                        )}
                        {selectedObservation.vitals.weight && (
                          <p><strong>Weight:</strong> {selectedObservation.vitals.weight} kg</p>
                        )}
                        <p><strong>Notes:</strong> {selectedObservation.vitals.notes}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="details">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">Behavioral Observations</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <p><strong>Mood:</strong> {selectedObservation.behavioralObservations.mood}</p>
                      <p><strong>Social Interaction:</strong> {selectedObservation.behavioralObservations.socialInteraction}</p>
                      <p><strong>Cognitive Function:</strong> {selectedObservation.behavioralObservations.cognitiveFunction}</p>
                    </div>
                    <p className="mt-2 text-sm"><strong>Notes:</strong> {selectedObservation.behavioralObservations.notes}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Medications</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex space-x-4">
                        <span><strong>Morning:</strong> {selectedObservation.medications.morningMeds ? 'Taken' : 'Not taken'}</span>
                        <span><strong>Afternoon:</strong> {selectedObservation.medications.afternoonMeds ? 'Taken' : 'Not taken'}</span>
                        <span><strong>Evening:</strong> {selectedObservation.medications.eveningMeds ? 'Taken' : 'Not taken'}</span>
                      </div>
                      <p><strong>Side Effects:</strong> {selectedObservation.medications.sideEffects || 'None reported'}</p>
                      <p><strong>Notes:</strong> {selectedObservation.medications.notes}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Overall Assessment</h3>
                    <p className="text-sm">{selectedObservation.overallNotes}</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="alerts">
                <div className="space-y-4">
                  {selectedObservation.alerts.length > 0 ? (
                    selectedObservation.alerts.map((alert, index) => (
                      <Card key={index}>
                        <CardContent className="p-4">
                          <div className="flex items-start space-x-3">
                            {getAlertIcon(alert.severity)}
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <Badge variant={
                                  alert.severity === 'critical' ? 'destructive' :
                                  alert.severity === 'high' ? 'destructive' :
                                  alert.severity === 'medium' ? 'secondary' : 'outline'
                                }>
                                  {alert.severity.toUpperCase()}
                                </Badge>
                                <Badge variant="outline">{alert.type}</Badge>
                                <span className="text-sm text-muted-foreground">{alert.timestamp}</span>
                              </div>
                              <p className="text-sm">{alert.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <Card>
                      <CardContent className="p-6 text-center">
                        <p className="text-muted-foreground">No alerts or concerns reported for this observation.</p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}