import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Label } from "../../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Separator } from "../../ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../../ui/dialog";
import { 
  ArrowLeft,
  User,
  Calendar,
  Clock,
  FileText,
  Activity,
  Heart,
  Thermometer,
  Droplets,
  Wind,
  AlertCircle,
  CheckCircle,
  MessageSquare,
  Pill,
  FlaskConical,
  ScanLine,
  ClipboardList,
  Download,
  Printer,
  Share2,
  Video,
  Phone,
  Send
} from "lucide-react";
import { getPatientImage } from "../../../utils/patientImages";
import { toast } from "sonner@2.0.3";

interface ConsultationViewProps {
  onBack: () => void;
  consultationId?: string;
}

interface Vitals {
  temperature: string;
  bloodPressure: string;
  heartRate: string;
  respiratoryRate: string;
  oxygenSaturation: string;
  weight: string;
  height: string;
}

interface Consultation {
  id: string;
  patientName: string;
  patientId: string;
  age: number;
  gender: string;
  doctorName: string;
  doctorSpecialty: string;
  appointmentDate: string;
  appointmentTime: string;
  consultationType: 'in-person' | 'video' | 'phone';
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  chiefComplaint: string;
  vitals?: Vitals;
  nurseNotes?: string;
  doctorNotes?: string;
  prescriptions?: any[];
  labOrders?: any[];
  imagingOrders?: any[];
}

const mockConsultation: Consultation = {
  id: 'CONS-2024-001',
  patientName: 'Chidinma Eze',
  patientId: 'PT-2024-0234',
  age: 34,
  gender: 'Female',
  doctorName: 'Dr. Adeyemi Okonkwo',
  doctorSpecialty: 'Internal Medicine',
  appointmentDate: '2025-10-17',
  appointmentTime: '10:00 AM',
  consultationType: 'in-person',
  status: 'in-progress',
  chiefComplaint: 'Persistent headache and dizziness for the past 3 days',
  vitals: {
    temperature: '37.2',
    bloodPressure: '130/85',
    heartRate: '78',
    respiratoryRate: '16',
    oxygenSaturation: '98',
    weight: '68.5',
    height: '165'
  },
  nurseNotes: 'Patient appears alert and oriented. No signs of acute distress. Vital signs recorded at 09:45 AM.',
  doctorNotes: 'Patient presents with tension-type headache. No neurological deficits noted. Will monitor and prescribe appropriate medication.',
  prescriptions: [
    {
      id: 'RX-001',
      medication: 'Paracetamol 500mg',
      dosage: '1 tablet',
      frequency: 'Every 6 hours',
      duration: '5 days',
      instructions: 'Take with food'
    },
    {
      id: 'RX-002',
      medication: 'Ibuprofen 400mg',
      dosage: '1 tablet',
      frequency: 'Every 8 hours as needed',
      duration: '3 days',
      instructions: 'Take after meals'
    }
  ],
  labOrders: [
    {
      id: 'LAB-001',
      testName: 'Complete Blood Count (CBC)',
      status: 'pending',
      orderedAt: '2025-10-17 10:15 AM'
    },
    {
      id: 'LAB-002',
      testName: 'Blood Glucose (Fasting)',
      status: 'pending',
      orderedAt: '2025-10-17 10:15 AM'
    }
  ]
};

export function ConsultationView({ onBack, consultationId }: ConsultationViewProps) {
  const [consultation] = useState<Consultation>(mockConsultation);
  const [selectedTab, setSelectedTab] = useState('overview');
  const [showVitalsModal, setShowVitalsModal] = useState(false);
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [nurseNotes, setNurseNotes] = useState(consultation.nurseNotes || '');
  const [vitals, setVitals] = useState<Vitals>(consultation.vitals || {
    temperature: '',
    bloodPressure: '',
    heartRate: '',
    respiratoryRate: '',
    oxygenSaturation: '',
    weight: '',
    height: ''
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500 text-white';
      case 'in-progress':
        return 'bg-blue-500 text-white';
      case 'scheduled':
        return 'bg-yellow-500 text-white';
      case 'cancelled':
        return 'bg-red-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getConsultationTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video className="h-4 w-4" />;
      case 'phone':
        return <Phone className="h-4 w-4" />;
      default:
        return <User className="h-4 w-4" />;
    }
  };

  const handleSaveVitals = () => {
    toast.success('Vital signs updated successfully');
    setShowVitalsModal(false);
  };

  const handleSaveNotes = () => {
    toast.success('Nurse notes saved successfully');
    setShowNotesModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h2 className="text-2xl font-semibold">Consultation Details</h2>
            <p className="text-muted-foreground">{consultation.id}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          <Button variant="outline" size="sm">
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      {/* Patient & Doctor Info Card */}
      <Card className="border-2">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Patient Info */}
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <User className="h-5 w-5 text-blue-500" />
                Patient Information
              </h3>
              <div className="flex items-start gap-4">
                <Avatar className="h-16 w-16 border-2 border-primary/20">
                  <AvatarImage src={getPatientImage(consultation.patientName)} />
                  <AvatarFallback>
                    {consultation.patientName.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <div>
                    <p className="font-semibold text-lg">{consultation.patientName}</p>
                    <p className="text-sm text-muted-foreground">ID: {consultation.patientId}</p>
                  </div>
                  <div className="flex gap-4 text-sm">
                    <span>{consultation.age} years</span>
                    <span>•</span>
                    <span>{consultation.gender}</span>
                  </div>
                  <Badge className={getStatusColor(consultation.status)}>
                    {consultation.status}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Doctor Info */}
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <User className="h-5 w-5 text-green-500" />
                Doctor Information
              </h3>
              <div className="space-y-2">
                <div>
                  <p className="font-semibold text-lg">{consultation.doctorName}</p>
                  <p className="text-sm text-muted-foreground">{consultation.doctorSpecialty}</p>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  {getConsultationTypeIcon(consultation.consultationType)}
                  <span className="capitalize">{consultation.consultationType} Consultation</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{consultation.appointmentDate}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{consultation.appointmentTime}</span>
                </div>
              </div>
            </div>
          </div>

          <Separator className="my-4" />

          {/* Chief Complaint */}
          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-orange-500" />
              Chief Complaint
            </h4>
            <p className="text-sm bg-muted p-3 rounded-lg">{consultation.chiefComplaint}</p>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="vitals">Vital Signs</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Vital Signs Summary */}
            {consultation.vitals && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-blue-500" />
                      Vital Signs
                    </span>
                    <Button size="sm" variant="outline" onClick={() => setShowVitalsModal(true)}>
                      Update
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Thermometer className="h-4 w-4 text-red-500" />
                      <div>
                        <p className="text-xs text-muted-foreground">Temperature</p>
                        <p className="font-semibold">{consultation.vitals.temperature}°C</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-blue-500" />
                      <div>
                        <p className="text-xs text-muted-foreground">Blood Pressure</p>
                        <p className="font-semibold">{consultation.vitals.bloodPressure} mmHg</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-pink-500" />
                      <div>
                        <p className="text-xs text-muted-foreground">Heart Rate</p>
                        <p className="font-semibold">{consultation.vitals.heartRate} bpm</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Wind className="h-4 w-4 text-cyan-500" />
                      <div>
                        <p className="text-xs text-muted-foreground">Respiratory Rate</p>
                        <p className="font-semibold">{consultation.vitals.respiratoryRate} rpm</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Droplets className="h-4 w-4 text-blue-600" />
                      <div>
                        <p className="text-xs text-muted-foreground">SpO2</p>
                        <p className="font-semibold">{consultation.vitals.oxygenSaturation}%</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-purple-500" />
                      <div>
                        <p className="text-xs text-muted-foreground">Weight</p>
                        <p className="font-semibold">{consultation.vitals.weight} kg</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-green-500" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full justify-start" variant="outline" onClick={() => setShowNotesModal(true)}>
                  <FileText className="h-4 w-4 mr-2" />
                  Add/Edit Nurse Notes
                </Button>
                <Button className="w-full justify-start" variant="outline" onClick={() => setShowVitalsModal(true)}>
                  <Activity className="h-4 w-4 mr-2" />
                  Record Vital Signs
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Contact Doctor
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Send className="h-4 w-4 mr-2" />
                  Send to Pharmacy
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Notes Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Nurse Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Nurse Notes</CardTitle>
              </CardHeader>
              <CardContent>
                {consultation.nurseNotes ? (
                  <p className="text-sm">{consultation.nurseNotes}</p>
                ) : (
                  <p className="text-sm text-muted-foreground italic">No nurse notes recorded yet</p>
                )}
              </CardContent>
            </Card>

            {/* Doctor Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Doctor Notes</CardTitle>
              </CardHeader>
              <CardContent>
                {consultation.doctorNotes ? (
                  <p className="text-sm">{consultation.doctorNotes}</p>
                ) : (
                  <p className="text-sm text-muted-foreground italic">No doctor notes available</p>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Vitals Tab */}
        <TabsContent value="vitals">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Vital Signs</CardTitle>
                <Button onClick={() => setShowVitalsModal(true)}>
                  <Activity className="h-4 w-4 mr-2" />
                  Update Vitals
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {consultation.vitals ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 border-2 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Thermometer className="h-6 w-6 text-red-500" />
                      <span className="text-sm text-muted-foreground">Temperature</span>
                    </div>
                    <p className="text-2xl font-bold">{consultation.vitals.temperature}°C</p>
                  </div>
                  <div className="p-4 border-2 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Activity className="h-6 w-6 text-blue-500" />
                      <span className="text-sm text-muted-foreground">Blood Pressure</span>
                    </div>
                    <p className="text-2xl font-bold">{consultation.vitals.bloodPressure}</p>
                    <p className="text-xs text-muted-foreground">mmHg</p>
                  </div>
                  <div className="p-4 border-2 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Heart className="h-6 w-6 text-pink-500" />
                      <span className="text-sm text-muted-foreground">Heart Rate</span>
                    </div>
                    <p className="text-2xl font-bold">{consultation.vitals.heartRate}</p>
                    <p className="text-xs text-muted-foreground">bpm</p>
                  </div>
                  <div className="p-4 border-2 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Wind className="h-6 w-6 text-cyan-500" />
                      <span className="text-sm text-muted-foreground">Respiratory Rate</span>
                    </div>
                    <p className="text-2xl font-bold">{consultation.vitals.respiratoryRate}</p>
                    <p className="text-xs text-muted-foreground">rpm</p>
                  </div>
                  <div className="p-4 border-2 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Droplets className="h-6 w-6 text-blue-600" />
                      <span className="text-sm text-muted-foreground">Oxygen Saturation</span>
                    </div>
                    <p className="text-2xl font-bold">{consultation.vitals.oxygenSaturation}%</p>
                    <p className="text-xs text-muted-foreground">SpO2</p>
                  </div>
                  <div className="p-4 border-2 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Activity className="h-6 w-6 text-purple-500" />
                      <span className="text-sm text-muted-foreground">Weight</span>
                    </div>
                    <p className="text-2xl font-bold">{consultation.vitals.weight}</p>
                    <p className="text-xs text-muted-foreground">kg</p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Activity className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">No vital signs recorded yet</p>
                  <Button className="mt-4" onClick={() => setShowVitalsModal(true)}>
                    Record Vital Signs
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notes Tab */}
        <TabsContent value="notes">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Clinical Notes</CardTitle>
                <Button onClick={() => setShowNotesModal(true)}>
                  <FileText className="h-4 w-4 mr-2" />
                  Edit Notes
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Nurse Notes</h4>
                <div className="bg-muted p-4 rounded-lg">
                  {consultation.nurseNotes || <span className="text-muted-foreground italic">No nurse notes recorded</span>}
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Doctor Notes</h4>
                <div className="bg-muted p-4 rounded-lg">
                  {consultation.doctorNotes || <span className="text-muted-foreground italic">No doctor notes available</span>}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Orders Tab */}
        <TabsContent value="orders" className="space-y-4">
          {/* Lab Orders */}
          {consultation.labOrders && consultation.labOrders.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FlaskConical className="h-5 w-5 text-blue-500" />
                  Laboratory Orders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {consultation.labOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-semibold">{order.testName}</p>
                        <p className="text-sm text-muted-foreground">Ordered: {order.orderedAt}</p>
                      </div>
                      <Badge variant="outline" className="capitalize">{order.status}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Imaging Orders */}
          {consultation.imagingOrders && consultation.imagingOrders.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ScanLine className="h-5 w-5 text-purple-500" />
                  Imaging Orders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {consultation.imagingOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-semibold">{order.testName}</p>
                        <p className="text-sm text-muted-foreground">Ordered: {order.orderedAt}</p>
                      </div>
                      <Badge variant="outline" className="capitalize">{order.status}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {(!consultation.labOrders || consultation.labOrders.length === 0) &&
           (!consultation.imagingOrders || consultation.imagingOrders.length === 0) && (
            <Card>
              <CardContent className="py-12 text-center">
                <ClipboardList className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">No orders placed for this consultation</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Prescriptions Tab */}
        <TabsContent value="prescriptions">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Pill className="h-5 w-5 text-green-500" />
                Prescriptions
              </CardTitle>
            </CardHeader>
            <CardContent>
              {consultation.prescriptions && consultation.prescriptions.length > 0 ? (
                <div className="space-y-4">
                  {consultation.prescriptions.map((rx) => (
                    <div key={rx.id} className="p-4 border-2 rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-lg">{rx.medication}</h4>
                          <p className="text-sm text-muted-foreground">{rx.id}</p>
                        </div>
                        <Button size="sm" variant="outline">
                          <Send className="h-4 w-4 mr-1" />
                          Send to Pharmacy
                        </Button>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Dosage</p>
                          <p className="font-semibold">{rx.dosage}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Frequency</p>
                          <p className="font-semibold">{rx.frequency}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Duration</p>
                          <p className="font-semibold">{rx.duration}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Instructions</p>
                          <p className="font-semibold">{rx.instructions}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Pill className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">No prescriptions for this consultation</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Update Vitals Modal */}
      <Dialog open={showVitalsModal} onOpenChange={setShowVitalsModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Update Vital Signs</DialogTitle>
            <DialogDescription>Record patient vital signs</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Temperature (°C)</Label>
              <Input
                value={vitals.temperature}
                onChange={(e) => setVitals({ ...vitals, temperature: e.target.value })}
                placeholder="37.0"
              />
            </div>
            <div>
              <Label>Blood Pressure (mmHg)</Label>
              <Input
                value={vitals.bloodPressure}
                onChange={(e) => setVitals({ ...vitals, bloodPressure: e.target.value })}
                placeholder="120/80"
              />
            </div>
            <div>
              <Label>Heart Rate (bpm)</Label>
              <Input
                value={vitals.heartRate}
                onChange={(e) => setVitals({ ...vitals, heartRate: e.target.value })}
                placeholder="75"
              />
            </div>
            <div>
              <Label>Respiratory Rate (rpm)</Label>
              <Input
                value={vitals.respiratoryRate}
                onChange={(e) => setVitals({ ...vitals, respiratoryRate: e.target.value })}
                placeholder="16"
              />
            </div>
            <div>
              <Label>Oxygen Saturation (%)</Label>
              <Input
                value={vitals.oxygenSaturation}
                onChange={(e) => setVitals({ ...vitals, oxygenSaturation: e.target.value })}
                placeholder="98"
              />
            </div>
            <div>
              <Label>Weight (kg)</Label>
              <Input
                value={vitals.weight}
                onChange={(e) => setVitals({ ...vitals, weight: e.target.value })}
                placeholder="70"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowVitalsModal(false)}>Cancel</Button>
            <Button onClick={handleSaveVitals}>Save Vitals</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Notes Modal */}
      <Dialog open={showNotesModal} onOpenChange={setShowNotesModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Nurse Notes</DialogTitle>
            <DialogDescription>Add or update nursing observations and notes</DialogDescription>
          </DialogHeader>
          <div>
            <Label>Nurse Notes</Label>
            <Textarea
              value={nurseNotes}
              onChange={(e) => setNurseNotes(e.target.value)}
              placeholder="Enter nursing observations, patient status, and care provided..."
              rows={8}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowNotesModal(false)}>Cancel</Button>
            <Button onClick={handleSaveNotes}>Save Notes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
