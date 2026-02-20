import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Card, CardContent } from "../../ui/card";
import {
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Heart,
  Thermometer,
  Activity,
  AlertTriangle,
  FileText,
  Pill,
  Clock
} from "lucide-react";
import { getPatientImage } from "../../../utils/patientImages";

interface PatientDetailsModalProps {
  patient: {
    id: string;
    recordNo: string;
    name: string;
    age: number;
    gender: string;
    triageLevel?: string;
    chiefComplaint: string;
    arrivalTime?: string;
    vitals?: {
      bloodPressure: string;
      heartRate: number;
      temperature: number;
      spo2: number;
    };
    location: string;
    contactPhone: string;
    email?: string;
    medicalHistory?: string[];
    allergies?: string[];
    currentMedications?: string[];
  };
  onClose: () => void;
  onStartConsultation?: () => void;
}

export function PatientDetailsModal({ patient, onClose, onStartConsultation }: PatientDetailsModalProps) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Patient Details</DialogTitle>
          <DialogDescription>
            Complete patient information and medical history
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Patient Header */}
          <div className="flex items-start gap-4">
            <img
              src={getPatientImage(patient.name)}
              alt={patient.name}
              className="h-20 w-20 rounded-full object-cover border-2 border-primary/20"
            />
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-semibold">{patient.name}</h3>
                  <p className="text-muted-foreground">{patient.recordNo}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline">{patient.gender}</Badge>
                    <Badge variant="outline">{patient.age} years</Badge>
                    {patient.triageLevel && (
                      <Badge 
                        className={
                          patient.triageLevel === 'critical' ? 'bg-red-500' :
                          patient.triageLevel === 'urgent' ? 'bg-orange-500' :
                          patient.triageLevel === 'semi-urgent' ? 'bg-yellow-500' :
                          'bg-green-500'
                        }
                      >
                        {patient.triageLevel}
                      </Badge>
                    )}
                  </div>
                </div>
                {onStartConsultation && (
                  <Button onClick={onStartConsultation}>
                    Start Consultation
                  </Button>
                )}
              </div>
            </div>
          </div>

          <Separator />

          {/* Chief Complaint */}
          <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
              <div>
                <p className="font-medium text-blue-900 dark:text-blue-100 mb-1">Chief Complaint</p>
                <p className="text-blue-800 dark:text-blue-200">{patient.chiefComplaint}</p>
              </div>
            </div>
          </div>

          <Tabs defaultValue="vitals" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="vitals">Vitals</TabsTrigger>
              <TabsTrigger value="contact">Contact</TabsTrigger>
              <TabsTrigger value="medical">Medical History</TabsTrigger>
              <TabsTrigger value="medications">Medications</TabsTrigger>
            </TabsList>

            <TabsContent value="vitals" className="space-y-4">
              {patient.vitals ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <Activity className="h-8 w-8 mx-auto mb-2 text-red-500" />
                        <p className="text-sm text-muted-foreground">Blood Pressure</p>
                        <p className="text-xl font-bold">{patient.vitals.bloodPressure}</p>
                        <p className="text-xs text-muted-foreground">mmHg</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <Heart className="h-8 w-8 mx-auto mb-2 text-pink-500" />
                        <p className="text-sm text-muted-foreground">Heart Rate</p>
                        <p className="text-xl font-bold">{patient.vitals.heartRate}</p>
                        <p className="text-xs text-muted-foreground">bpm</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <Thermometer className="h-8 w-8 mx-auto mb-2 text-orange-500" />
                        <p className="text-sm text-muted-foreground">Temperature</p>
                        <p className="text-xl font-bold">{patient.vitals.temperature}</p>
                        <p className="text-xs text-muted-foreground">°C</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <Activity className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                        <p className="text-sm text-muted-foreground">SpO2</p>
                        <p className="text-xl font-bold">{patient.vitals.spo2}</p>
                        <p className="text-xs text-muted-foreground">%</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Activity className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">No vitals recorded</p>
                </div>
              )}

              {patient.arrivalTime && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>Vitals taken: {new Date(patient.arrivalTime).toLocaleString()}</span>
                </div>
              )}
            </TabsContent>

            <TabsContent value="contact" className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone Number</p>
                    <p className="font-medium">{patient.contactPhone}</p>
                  </div>
                </div>

                {patient.email && (
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email Address</p>
                      <p className="font-medium">{patient.email}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Current Location</p>
                    <p className="font-medium">{patient.location}</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="medical" className="space-y-4">
              {patient.medicalHistory && patient.medicalHistory.length > 0 ? (
                <div className="space-y-2">
                  {patient.medicalHistory.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 border rounded-lg">
                      <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div className="flex-1">
                        <p className="font-medium">{item}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">No medical history recorded</p>
                </div>
              )}

              {patient.allergies && patient.allergies.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2 text-red-600 dark:text-red-400">
                    <AlertTriangle className="h-4 w-4" />
                    Allergies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {patient.allergies.map((allergy, idx) => (
                      <Badge key={idx} variant="destructive">
                        {allergy}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="medications" className="space-y-4">
              {patient.currentMedications && patient.currentMedications.length > 0 ? (
                <div className="space-y-2">
                  {patient.currentMedications.map((med, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 border rounded-lg">
                      <Pill className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div className="flex-1">
                        <p className="font-medium">{med}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Pill className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">No current medications</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
