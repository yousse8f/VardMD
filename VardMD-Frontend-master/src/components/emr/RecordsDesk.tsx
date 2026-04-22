import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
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
  Search,
  UserPlus,
  Users,
  Activity,
  Camera,
  Fingerprint,
  Heart,
  Thermometer,
  Wind,
  Droplets,
  AlertCircle,
  CheckCircle2,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  ArrowRight,
  FileText,
  Clock,
  AlertTriangle
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { format } from "date-fns";
import { PhotoUploadModal } from "./PhotoUploadModal";
import { EmergencyIntakeModal, EmergencyPatientData } from "./EmergencyIntakeModal";
import { EmergencyTriageScreen, TriageData } from "./EmergencyTriageScreen";
import { ConvertTempRecordModal } from "./ConvertTempRecordModal";
import { useEmergency } from "./EmergencyContext";

interface Patient {
  id: string;
  mrn: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  phone: string;
  email: string;
  address: string;
  emergencyContact: string;
  emergencyPhone: string;
  dateOfBirth: string;
  photo?: string;
  lastVisit?: string;
  lastVitals?: {
    bloodPressure: string;
    temperature: string;
    pulse: string;
    respirationRate: string;
    spo2: string;
    weight: string;
    height: string;
  };
}

interface VitalsData {
  bloodPressure: string;
  temperature: string;
  pulse: string;
  respirationRate: string;
  spo2: string;
  weight: string;
  height: string;
  painLevel: string;
  nurseNotes: string;
}

export function RecordsDesk() {
  const { addEmergencyCase, removeEmergencyCase } = useEmergency();
  const [mode, setMode] = useState<'select' | 'new' | 'existing' | 'emergency' | 'emergency-triage'>('select');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showBiometricModal, setShowBiometricModal] = useState(false);
  const [biometricEnrolled, setBiometricEnrolled] = useState(false);
  const [showPhotoUpload, setShowPhotoUpload] = useState(false);
  const [uploadedPhoto, setUploadedPhoto] = useState<string>('');
  
  // Emergency State
  const [showEmergencyIntake, setShowEmergencyIntake] = useState(false);
  const [currentEmergency, setCurrentEmergency] = useState<EmergencyPatientData | null>(null);
  const [showConvertModal, setShowConvertModal] = useState(false);
  
  // New Patient Form Data
  const [newPatientData, setNewPatientData] = useState({
    fullName: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    phone: '',
    email: '',
    emergencyContact: '',
    emergencyPhone: '',
    photo: ''
  });

  // Vitals Data
  const [vitalsData, setVitalsData] = useState<VitalsData>({
    bloodPressure: '',
    temperature: '',
    pulse: '',
    respirationRate: '',
    spo2: '',
    weight: '',
    height: '',
    painLevel: '0',
    nurseNotes: ''
  });

  // Mock existing patients - in real app would come from API
  const mockPatients: Patient[] = [
    {
      id: "P001",
      mrn: "MRN-098234",
      name: "Chioma Nwosu",
      age: 34,
      gender: "Female",
      phone: "+234 803 456 7890",
      email: "chioma.nwosu@email.com",
      address: "15 Adeola Odeku Street, Victoria Island, Lagos",
      emergencyContact: "Emeka Nwosu (Husband)",
      emergencyPhone: "+234 803 456 7891",
      dateOfBirth: "1990-05-15",
      photo: "https://images.unsplash.com/photo-1631558554226-fb65b25aa939?w=400",
      lastVisit: "2025-09-20",
      lastVitals: {
        bloodPressure: "120/80",
        temperature: "36.8",
        pulse: "72",
        respirationRate: "16",
        spo2: "98",
        weight: "65",
        height: "165"
      }
    },
    {
      id: "P002",
      mrn: "MRN-098235",
      name: "Ahmed Bello",
      age: 45,
      gender: "Male",
      phone: "+234 805 123 4567",
      email: "ahmed.bello@email.com",
      address: "42 Admiralty Way, Lekki Phase 1, Lagos",
      emergencyContact: "Fatima Bello (Wife)",
      emergencyPhone: "+234 805 123 4568",
      dateOfBirth: "1979-08-22",
      photo: "https://images.unsplash.com/photo-1631558554184-319c88f4f8a4?w=400",
      lastVisit: "2025-10-01",
      lastVitals: {
        bloodPressure: "135/85",
        temperature: "37.0",
        pulse: "78",
        respirationRate: "18",
        spo2: "97",
        weight: "82",
        height: "175"
      }
    },
    {
      id: "P003",
      mrn: "MRN-098236",
      name: "Ngozi Okeke",
      age: 28,
      gender: "Female",
      phone: "+234 807 890 1234",
      email: "ngozi.okeke@email.com",
      address: "78 Fola Osibo Street, Lekki Phase 1, Lagos",
      emergencyContact: "Chukwudi Okeke (Brother)",
      emergencyPhone: "+234 807 890 1235",
      dateOfBirth: "1996-12-10",
      photo: "https://images.unsplash.com/photo-1576091358783-a212ec293ff3?w=400",
      lastVisit: "2025-10-05"
    }
  ];

  const handleSearchPatient = () => {
    const found = mockPatients.find(p => 
      p.mrn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.phone.includes(searchQuery)
    );
    
    if (found) {
      setSelectedPatient(found);
      // Pre-fill last vitals if available
      if (found.lastVitals) {
        setVitalsData(prev => ({
          ...prev,
          ...found.lastVitals,
          painLevel: '0',
          nurseNotes: ''
        }));
      }
      toast.success(`Patient found: ${found.name}`);
    } else {
      toast.error("Patient not found. Please check MRN, name, or phone number.");
    }
  };

  const handleEnrollBiometric = () => {
    setShowBiometricModal(true);
  };

  const handleBiometricCapture = () => {
    // Simulate biometric capture
    setTimeout(() => {
      setBiometricEnrolled(true);
      setShowBiometricModal(false);
      toast.success("Fingerprint enrolled successfully!");
    }, 2000);
  };

  const handlePhotoUploaded = (photoUrl: string) => {
    setUploadedPhoto(photoUrl);
    setNewPatientData(prev => ({ ...prev, photo: photoUrl }));
  };

  const handleSaveAndProceed = () => {
    // Validate vitals
    if (!vitalsData.bloodPressure || !vitalsData.temperature || !vitalsData.pulse) {
      toast.error("Please enter at least Blood Pressure, Temperature, and Pulse");
      return;
    }

    const patientInfo = mode === 'new' 
      ? { name: newPatientData.fullName, mrn: `MRN-${Date.now()}` }
      : { name: selectedPatient?.name, mrn: selectedPatient?.mrn };

    toast.success(
      <div>
        <p className="font-medium">Patient vitals recorded successfully!</p>
        <p className="text-sm text-muted-foreground">{patientInfo.name} ({patientInfo.mrn})</p>
        <p className="text-sm text-primary mt-1">Proceeding to Doctor Assignment...</p>
      </div>,
      { duration: 3000 }
    );

    // Reset form after short delay
    setTimeout(() => {
      setMode('select');
      setSelectedPatient(null);
      setNewPatientData({
        fullName: '', dateOfBirth: '', gender: '', address: '',
        phone: '', email: '', emergencyContact: '', emergencyPhone: '', photo: ''
      });
      setVitalsData({
        bloodPressure: '', temperature: '', pulse: '', respirationRate: '',
        spo2: '', weight: '', height: '', painLevel: '0', nurseNotes: ''
      });
      setBiometricEnrolled(false);
    }, 3000);
  };

  const handleCancel = () => {
    setMode('select');
    setSelectedPatient(null);
    setSearchQuery('');
    setNewPatientData({
      fullName: '', dateOfBirth: '', gender: '', address: '',
      phone: '', email: '', emergencyContact: '', emergencyPhone: '', photo: ''
    });
    setVitalsData({
      bloodPressure: '', temperature: '', pulse: '', respirationRate: '',
      spo2: '', weight: '', height: '', painLevel: '0', nurseNotes: ''
    });
    setBiometricEnrolled(false);
  };

  // Emergency Handlers
  const handleEmergencyCreated = (tempId: string, emergencyData: EmergencyPatientData) => {
    setCurrentEmergency(emergencyData);
    setMode('emergency-triage');
  };

  const handleTriageComplete = (triageData: TriageData) => {
    // Add to emergency context with complete triage data
    if (currentEmergency) {
      addEmergencyCase({
        emergency: currentEmergency,
        triage: triageData,
        status: 'Pending',
        location: 'Emergency Bay'
      });
    }
    
    // Reset to select mode
    setMode('select');
    setCurrentEmergency(null);
  };

  const handleConvertRecord = (tempId: string, mrnData: any) => {
    // In real app, this would update the backend
    console.log('Converting record:', { tempId, mrnData });
    
    // Remove from emergency cases after conversion
    removeEmergencyCase(tempId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h1 className="mb-2">Records Desk</h1>
          <p className="text-muted-foreground">
            Patient Intake & Triage - First point of contact for all incoming patients
          </p>
        </div>
        
        {/* Emergency Intake Button - Always Visible */}
        <div className="flex gap-3">
          <Button 
            variant="outline"
            onClick={() => setShowConvertModal(true)}
            className="bg-indigo-50 dark:bg-indigo-950/30 border-2 border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 font-medium shadow-sm hover:shadow-md transition-all duration-200"
          >
            <FileText className="h-4 w-4 mr-2" />
            Convert Temp Record
          </Button>
          <Button 
            onClick={() => setShowEmergencyIntake(true)}
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white border-2 border-red-800 font-semibold animate-pulse shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
          >
            <AlertTriangle className="h-5 w-5 mr-2" />
            🚨 Emergency Intake
          </Button>
        </div>
      </div>

      {/* Emergency Triage Screen */}
      {mode === 'emergency-triage' && currentEmergency && (
        <EmergencyTriageScreen
          emergencyPatient={currentEmergency}
          onTriageComplete={handleTriageComplete}
          onBack={() => {
            setMode('select');
            setCurrentEmergency(null);
          }}
        />
      )}

      {/* Mode Selection */}
      {mode === 'select' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="card-indigo hover:shadow-lg transition-shadow cursor-pointer border-2"
                onClick={() => setMode('new')}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
                  <UserPlus className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle>New Patient</CardTitle>
                  <CardDescription className="text-white/90">Register a new patient (No MRN)</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-white/80">
                Complete bio-data form, capture photo, enroll fingerprint, and collect vitals for first-time patients.
              </p>
              <Button className="w-full mt-4 bg-white/30 text-white border-2 border-white/50 hover:bg-white/40 shadow-md hover:shadow-lg transition-all duration-200 font-medium">
                <UserPlus className="h-4 w-4 mr-2" />
                Start New Registration
              </Button>
            </CardContent>
          </Card>

          <Card className="card-teal hover:shadow-lg transition-shadow cursor-pointer border-2"
                onClick={() => setMode('existing')}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle>Existing Patient</CardTitle>
                  <CardDescription className="text-white/90">Update vitals for returning patient</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-white/80">
                Search by MRN, name, or phone to quickly locate patient and update their vitals.
              </p>
              <Button className="w-full mt-4 bg-white/30 text-white border-2 border-white/50 hover:bg-white/40 shadow-md hover:shadow-lg transition-all duration-200 font-medium">
                <Search className="h-4 w-4 mr-2" />
                Search Existing Patient
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Existing Patient Search */}
      {mode === 'existing' && !selectedPatient && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5 text-primary" />
              Search Existing Patient
            </CardTitle>
            <CardDescription>
              Enter MRN, patient name, or phone number to locate patient record
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by MRN, Name, or Phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearchPatient()}
                  className="pl-10"
                />
              </div>
              <Button 
                onClick={handleSearchPatient}
                className="bg-primary hover:bg-primary-hover shadow-sm hover:shadow-md transition-all duration-200"
              >
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
              <Button 
                variant="outline" 
                onClick={handleCancel}
                className="border-2 hover:bg-muted/50 transition-all duration-200"
              >
                Cancel
              </Button>
            </div>

            {/* Quick Search Results Preview */}
            {searchQuery && (
              <div className="mt-4 space-y-2">
                <Label className="text-sm text-muted-foreground">Quick Matches:</Label>
                {mockPatients
                  .filter(p => 
                    p.mrn.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    p.phone.includes(searchQuery)
                  )
                  .slice(0, 3)
                  .map(patient => (
                    <div
                      key={patient.id}
                      className="p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                      onClick={() => {
                        setSearchQuery(patient.mrn);
                        handleSearchPatient();
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <img 
                          src={patient.photo} 
                          alt={patient.name}
                          className="h-10 w-10 rounded-full"
                        />
                        <div className="flex-1">
                          <p className="font-medium">{patient.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {patient.mrn} • {patient.gender} • {patient.age} years
                          </p>
                        </div>
                        <Badge variant="secondary">{patient.phone}</Badge>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Existing Patient - Profile & Vitals Update */}
      {mode === 'existing' && selectedPatient && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Patient Profile Summary */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-base">Patient Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col items-center text-center space-y-3">
                <img 
                  src={selectedPatient.photo} 
                  alt={selectedPatient.name}
                  className="h-24 w-24 rounded-full border-4 border-primary/20"
                />
                <div>
                  <h3 className="font-medium">{selectedPatient.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedPatient.mrn}</p>
                </div>
                <div className="flex gap-2">
                  <Badge variant="outline">{selectedPatient.gender}</Badge>
                  <Badge variant="outline">{selectedPatient.age} years</Badge>
                </div>
              </div>

              <div className="space-y-3 pt-3 border-t">
                <div className="flex items-start gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <span>{selectedPatient.phone}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <span className="break-all">{selectedPatient.email}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <span>{selectedPatient.address}</span>
                </div>
                {selectedPatient.lastVisit && (
                  <div className="flex items-start gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <span>Last Visit: {format(new Date(selectedPatient.lastVisit), 'PPP')}</span>
                  </div>
                )}
              </div>

              {selectedPatient.lastVitals && (
                <div className="pt-3 border-t">
                  <Label className="text-sm text-muted-foreground mb-2 block">Last Recorded Vitals:</Label>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">BP:</span>
                      <span>{selectedPatient.lastVitals.bloodPressure} mmHg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Temp:</span>
                      <span>{selectedPatient.lastVitals.temperature}°C</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Pulse:</span>
                      <span>{selectedPatient.lastVitals.pulse} bpm</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Vitals Collection Form */}
          <VitalsForm 
            vitalsData={vitalsData}
            setVitalsData={setVitalsData}
            onSave={handleSaveAndProceed}
            onCancel={handleCancel}
            className="lg:col-span-2"
          />
        </div>
      )}

      {/* New Patient Registration */}
      {mode === 'new' && (
        <div className="space-y-6">
          {/* Bio Data Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Patient Bio-Data
              </CardTitle>
              <CardDescription>
                Complete all required fields to register new patient
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    placeholder="e.g., Chukwuemeka Okonkwo"
                    value={newPatientData.fullName}
                    onChange={(e) => setNewPatientData({...newPatientData, fullName: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="dob">Date of Birth *</Label>
                  <Input
                    id="dob"
                    type="date"
                    value={newPatientData.dateOfBirth}
                    onChange={(e) => setNewPatientData({...newPatientData, dateOfBirth: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="gender">Gender *</Label>
                  <Select 
                    value={newPatientData.gender}
                    onValueChange={(value) => setNewPatientData({...newPatientData, gender: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="address">Address *</Label>
                  <Input
                    id="address"
                    placeholder="e.g., 25 Allen Avenue, Ikeja, Lagos"
                    value={newPatientData.address}
                    onChange={(e) => setNewPatientData({...newPatientData, address: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    placeholder="+234 XXX XXX XXXX"
                    value={newPatientData.phone}
                    onChange={(e) => setNewPatientData({...newPatientData, phone: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="patient@email.com"
                    value={newPatientData.email}
                    onChange={(e) => setNewPatientData({...newPatientData, email: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="emergencyContact">Emergency Contact Name *</Label>
                  <Input
                    id="emergencyContact"
                    placeholder="e.g., Ada Okonkwo (Wife)"
                    value={newPatientData.emergencyContact}
                    onChange={(e) => setNewPatientData({...newPatientData, emergencyContact: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="emergencyPhone">Emergency Phone *</Label>
                  <Input
                    id="emergencyPhone"
                    placeholder="+234 XXX XXX XXXX"
                    value={newPatientData.emergencyPhone}
                    onChange={(e) => setNewPatientData({...newPatientData, emergencyPhone: e.target.value})}
                  />
                </div>

                <div className="md:col-span-2 flex gap-3">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => setShowPhotoUpload(true)}
                  >
                    <Camera className="h-4 w-4 mr-2" />
                    {uploadedPhoto ? 'Change Photo' : 'Upload Photo'}
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={handleEnrollBiometric}
                  >
                    <Fingerprint className="h-4 w-4 mr-2" />
                    {biometricEnrolled ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 mr-2 text-success" />
                        Fingerprint Enrolled
                      </>
                    ) : (
                      'Enroll Fingerprint'
                    )}
                  </Button>
                </div>

                {/* Photo Preview */}
                {uploadedPhoto && (
                  <div className="md:col-span-2">
                    <Label className="mb-2 block">Patient Photo:</Label>
                    <div className="flex items-center gap-4 p-3 bg-primary/5 rounded-lg border border-primary/20">
                      <img
                        src={uploadedPhoto}
                        alt="Patient"
                        className="h-20 w-20 rounded-full object-cover border-2 border-primary"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-sm">Photo uploaded successfully</p>
                        <p className="text-xs text-muted-foreground">
                          Click "Upload Photo" to change
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Vitals Collection */}
          <VitalsForm 
            vitalsData={vitalsData}
            setVitalsData={setVitalsData}
            onSave={handleSaveAndProceed}
            onCancel={handleCancel}
          />
        </div>
      )}

      {/* Biometric Enrollment Modal */}
      <Dialog open={showBiometricModal} onOpenChange={setShowBiometricModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Fingerprint className="h-5 w-5 text-primary" />
              Fingerprint Enrollment
            </DialogTitle>
            <DialogDescription>
              Place patient's finger on the biometric scanner to capture fingerprint
            </DialogDescription>
          </DialogHeader>

          <div className="py-8">
            <div className="flex flex-col items-center space-y-6">
              <div className="h-32 w-32 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
                <Fingerprint className="h-16 w-16 text-primary" />
              </div>
              <p className="text-center text-muted-foreground">
                Scanning fingerprint...
              </p>
              <Button onClick={handleBiometricCapture} className="w-full">
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Complete Enrollment
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Photo Upload Modal */}
      <PhotoUploadModal
        open={showPhotoUpload}
        onOpenChange={setShowPhotoUpload}
        onPhotoUploaded={handlePhotoUploaded}
        currentPhoto={uploadedPhoto}
        patientName={newPatientData.fullName}
      />

      {/* Emergency Intake Modal */}
      <EmergencyIntakeModal
        open={showEmergencyIntake}
        onOpenChange={setShowEmergencyIntake}
        onEmergencyCreated={handleEmergencyCreated}
      />

      {/* Convert Temporary Record Modal */}
      <ConvertTempRecordModal
        open={showConvertModal}
        onOpenChange={setShowConvertModal}
        onConvert={handleConvertRecord}
      />
    </div>
  );
}

// Vitals Form Component
interface VitalsFormProps {
  vitalsData: VitalsData;
  setVitalsData: (data: VitalsData | ((prev: VitalsData) => VitalsData)) => void;
  onSave: () => void;
  onCancel: () => void;
  className?: string;
}

function VitalsForm({ vitalsData, setVitalsData, onSave, onCancel, className }: VitalsFormProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" />
          Vitals Collection (Triage)
        </CardTitle>
        <CardDescription>
          Record current vital signs and observations
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="bp" className="flex items-center gap-2">
              <Heart className="h-4 w-4 text-red-500" />
              Blood Pressure *
            </Label>
            <Input
              id="bp"
              placeholder="e.g., 120/80"
              value={vitalsData.bloodPressure}
              onChange={(e) => setVitalsData({...vitalsData, bloodPressure: e.target.value})}
            />
            <p className="text-xs text-muted-foreground mt-1">mmHg</p>
          </div>

          <div>
            <Label htmlFor="temp" className="flex items-center gap-2">
              <Thermometer className="h-4 w-4 text-orange-500" />
              Temperature *
            </Label>
            <Input
              id="temp"
              placeholder="e.g., 36.8"
              value={vitalsData.temperature}
              onChange={(e) => setVitalsData({...vitalsData, temperature: e.target.value})}
            />
            <p className="text-xs text-muted-foreground mt-1">°Celsius</p>
          </div>

          <div>
            <Label htmlFor="pulse" className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-green-500" />
              Pulse Rate *
            </Label>
            <Input
              id="pulse"
              placeholder="e.g., 72"
              value={vitalsData.pulse}
              onChange={(e) => setVitalsData({...vitalsData, pulse: e.target.value})}
            />
            <p className="text-xs text-muted-foreground mt-1">bpm</p>
          </div>

          <div>
            <Label htmlFor="respRate" className="flex items-center gap-2">
              <Wind className="h-4 w-4 text-blue-500" />
              Respiration Rate
            </Label>
            <Input
              id="respRate"
              placeholder="e.g., 16"
              value={vitalsData.respirationRate}
              onChange={(e) => setVitalsData({...vitalsData, respirationRate: e.target.value})}
            />
            <p className="text-xs text-muted-foreground mt-1">breaths/min</p>
          </div>

          <div>
            <Label htmlFor="spo2" className="flex items-center gap-2">
              <Droplets className="h-4 w-4 text-cyan-500" />
              SpO₂
            </Label>
            <Input
              id="spo2"
              placeholder="e.g., 98"
              value={vitalsData.spo2}
              onChange={(e) => setVitalsData({...vitalsData, spo2: e.target.value})}
            />
            <p className="text-xs text-muted-foreground mt-1">%</p>
          </div>

          <div>
            <Label htmlFor="weight">Weight</Label>
            <Input
              id="weight"
              placeholder="e.g., 70"
              value={vitalsData.weight}
              onChange={(e) => setVitalsData({...vitalsData, weight: e.target.value})}
            />
            <p className="text-xs text-muted-foreground mt-1">kg</p>
          </div>

          <div>
            <Label htmlFor="height">Height</Label>
            <Input
              id="height"
              placeholder="e.g., 170"
              value={vitalsData.height}
              onChange={(e) => setVitalsData({...vitalsData, height: e.target.value})}
            />
            <p className="text-xs text-muted-foreground mt-1">cm</p>
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="painLevel" className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-yellow-500" />
              Pain Level (0-10)
            </Label>
            <Select 
              value={vitalsData.painLevel}
              onValueChange={(value) => setVitalsData({...vitalsData, painLevel: value})}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[0,1,2,3,4,5,6,7,8,9,10].map(level => (
                  <SelectItem key={level} value={level.toString()}>
                    {level} - {level === 0 ? 'No Pain' : level <= 3 ? 'Mild' : level <= 6 ? 'Moderate' : 'Severe'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label htmlFor="nurseNotes" className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-muted-foreground" />
            Nurse Notes
          </Label>
          <Textarea
            id="nurseNotes"
            placeholder="Any observations or concerns..."
            rows={3}
            value={vitalsData.nurseNotes}
            onChange={(e) => setVitalsData({...vitalsData, nurseNotes: e.target.value})}
          />
        </div>

        <div className="flex gap-3 pt-4 border-t">
          <Button 
            onClick={onSave} 
            className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-md hover:shadow-lg transition-all duration-200 font-medium"
          >
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Save & Proceed to Doctor Assignment
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
          <Button 
            variant="outline" 
            onClick={onCancel}
            className="border-2 hover:bg-muted/50 transition-all duration-200"
          >
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}