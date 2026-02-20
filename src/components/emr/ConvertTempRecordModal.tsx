import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Search, 
  User, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail,
  Users,
  Shield,
  CheckCircle2,
  AlertTriangle,
  Clock,
  FileText,
  Heart,
  Activity,
  Thermometer,
  Droplets,
  Wind,
  Brain,
  Eye,
  XCircle
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { EmergencyPatientData } from "./EmergencyIntakeModal";
import { TriageData } from "./EmergencyTriageScreen";
import { format } from "date-fns";
import { EmergencyRecordDetailView } from "./EmergencyRecordDetailView";
import { useEmergency } from "./EmergencyContext";

interface ConvertTempRecordModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConvert: (tempId: string, mrnData: MRNData) => void;
}

export interface MRNData {
  tempId: string;
  mrn: string;
  fullName: string;
  dateOfBirth: string;
  address: string;
  phone: string;
  email: string;
  nextOfKin: string;
  relationship: string;
  kinPhone: string;
  insuranceProvider: string;
  insuranceNumber: string;
  conversionDate: string;
}

export function ConvertTempRecordModal({ 
  open, 
  onOpenChange, 
  onConvert 
}: ConvertTempRecordModalProps) {
  const { emergencyCases } = useEmergency();
  const [searchTempId, setSearchTempId] = useState('');
  const [selectedCase, setSelectedCase] = useState<any | null>(null);
  const [showConversionForm, setShowConversionForm] = useState(false);
  const [showDetailView, setShowDetailView] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const [conversionData, setConversionData] = useState({
    fullName: '',
    dateOfBirth: '',
    address: '',
    phone: '',
    email: '',
    nextOfKin: '',
    relationship: '',
    kinPhone: '',
    insuranceProvider: '',
    insuranceNumber: ''
  });

  const handleSearch = () => {
    if (!searchTempId.trim()) {
      toast.error("Please enter a temporary ID");
      return;
    }

    const found = emergencyCases.find(c => 
      c.emergency.tempId.toLowerCase().includes(searchTempId.toLowerCase())
    );

    if (found) {
      setSelectedCase(found);
      setNotFound(false);
      // Pre-fill name if not "Unknown"
      if (found.emergency.name && !found.emergency.name.includes('Unknown')) {
        setConversionData(prev => ({ ...prev, fullName: found.emergency.name }));
      }
      toast.success(`Temporary record found: ${found.emergency.tempId}`);
    } else {
      setNotFound(true);
      setSelectedCase(null);
      toast.error("Temporary record not found in system");
    }
  };

  const handleConvert = () => {
    if (!selectedCase) return;

    // Validation
    if (!conversionData.fullName || !conversionData.dateOfBirth || 
        !conversionData.address || !conversionData.phone) {
      toast.error("Please complete all required fields");
      return;
    }

    // Generate MRN
    const mrn = `MRN-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 99999) + 1).padStart(5, '0')}`;

    const mrnData: MRNData = {
      tempId: selectedCase.emergency.tempId,
      mrn,
      ...conversionData,
      conversionDate: new Date().toISOString()
    };

    toast.success(
      <div>
        <p className="font-medium">✅ MRN Created Successfully!</p>
        <p className="text-sm text-muted-foreground mt-1">{mrn}</p>
        <p className="text-sm mt-1">
          Patient: {conversionData.fullName}
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          Emergency data has been linked to permanent record
        </p>
      </div>,
      { duration: 5000 }
    );

    onConvert(selectedCase.emergency.tempId, mrnData);
    
    // Reset
    setSearchTempId('');
    setSelectedCase(null);
    setShowConversionForm(false);
    setConversionData({
      fullName: '',
      dateOfBirth: '',
      address: '',
      phone: '',
      email: '',
      nextOfKin: '',
      relationship: '',
      kinPhone: '',
      insuranceProvider: '',
      insuranceNumber: ''
    });
    onOpenChange(false);
  };

  const getTimeElapsed = (arrivalTime: string) => {
    const arrival = new Date(arrivalTime);
    const now = new Date();
    const diff = Math.floor((now.getTime() - arrival.getTime()) / 1000 / 60);
    if (diff < 60) return `${diff} mins ago`;
    const hours = Math.floor(diff / 60);
    return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <FileText className="h-6 w-6 text-primary" />
            Convert Temporary Record to Permanent MRN
          </DialogTitle>
          <DialogDescription>
            Search for emergency patient and complete full registration
          </DialogDescription>
        </DialogHeader>

        {/* Enhanced Detail View */}
        {showDetailView && selectedCase ? (
          <EmergencyRecordDetailView
            emergencyCase={selectedCase}
            onConvert={() => {
              setShowDetailView(false);
              setShowConversionForm(true);
            }}
            onClose={() => {
              setShowDetailView(false);
              setSelectedCase(null);
            }}
          />
        ) : (
          <div className="space-y-6 py-4">
          {/* Search Section */}
          {!showConversionForm && (
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Enter Temporary ID (e.g., TEMP-2025-00034)"
                    value={searchTempId}
                    onChange={(e) => {
                      setSearchTempId(e.target.value);
                      setNotFound(false);
                    }}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    className="pl-10"
                  />
                </div>
                <Button onClick={handleSearch}>
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>

              {/* Not Found Message */}
              {notFound && (
                <Card className="border-2 border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <XCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="font-medium text-amber-700 dark:text-amber-300">
                          Temporary Record Not Found
                        </p>
                        <p className="text-sm text-amber-600 dark:text-amber-400 mt-1">
                          The ID "{searchTempId}" was not found in the emergency records system.
                        </p>
                        <ul className="text-sm text-amber-600 dark:text-amber-400 mt-2 space-y-1 ml-4 list-disc">
                          <li>Verify the temporary ID is correct</li>
                          <li>Check if the patient has already been converted</li>
                          <li>Ensure the emergency intake was completed</li>
                        </ul>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-3"
                          onClick={() => {
                            setNotFound(false);
                            setSearchTempId('');
                          }}
                        >
                          Clear Search
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Quick Access - Recent Emergency Cases */}
              {emergencyCases.length > 0 && !selectedCase && !notFound && (
                <div>
                  <Label className="text-sm text-muted-foreground mb-3 block">
                    Recent Emergency Cases:
                  </Label>
                  <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto">
                    {emergencyCases.slice(0, 5).map((emergencyCase, index) => (
                      <div
                        key={index}
                        className="p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                        onClick={() => {
                          setSearchTempId(emergencyCase.emergency.tempId);
                          handleSearch();
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            {emergencyCase.emergency.photo ? (
                              <img
                                src={emergencyCase.emergency.photo}
                                alt={emergencyCase.emergency.name}
                                className="h-10 w-10 rounded-full object-cover"
                              />
                            ) : (
                              <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                                <User className="h-5 w-5 text-muted-foreground" />
                              </div>
                            )}
                            <div>
                              <p className="font-medium text-sm">{emergencyCase.emergency.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {emergencyCase.emergency.tempId} • {getTimeElapsed(emergencyCase.emergency.arrivalTime)}
                              </p>
                            </div>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {emergencyCase.currentStatus || 'In Progress'}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Selected Case Details - Quick Preview */}
          {selectedCase && !showConversionForm && !showDetailView && (
            <div className="space-y-4">
              {/* Emergency Header Card */}
              <Card className="border-2 border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
                      Emergency Record Found
                    </CardTitle>
                    <Badge className={
                      selectedCase.triage.severity === 'Critical' 
                        ? 'bg-red-500 text-white' 
                        : selectedCase.triage.severity === 'Urgent'
                        ? 'bg-amber-500 text-white'
                        : 'bg-green-500 text-white'
                    }>
                      {selectedCase.triage.severity}
                    </Badge>
                  </div>
                </CardHeader>
              </Card>

              {/* Patient Overview Card */}
              <Card className="border-2 border-primary/30 bg-primary/5">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      {selectedCase.emergency.photo ? (
                        <img
                          src={selectedCase.emergency.photo}
                          alt={selectedCase.emergency.name}
                          className="h-20 w-20 rounded-full object-cover border-2 border-primary"
                        />
                      ) : (
                        <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
                          <User className="h-10 w-10 text-muted-foreground" />
                        </div>
                      )}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-medium">{selectedCase.emergency.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {selectedCase.emergency.tempId}
                            </p>
                          </div>
                          <Badge className="bg-amber-500 text-white">
                            Temporary Record
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mt-3">
                          <div>
                            <span className="text-muted-foreground text-xs">Arrival Time:</span>
                            <p className="font-medium">
                              {format(new Date(selectedCase.emergency.arrivalTime), 'PPp')}
                            </p>
                          </div>
                          <div>
                            <span className="text-muted-foreground text-xs">Current Status:</span>
                            <p className="font-medium">{selectedCase.currentStatus || 'Admitted to Ward'}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground text-xs">Incident Type:</span>
                            <p className="font-medium">{selectedCase.emergency.incidentType}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground text-xs">Triage Level:</span>
                            <p className="font-medium">{selectedCase.triage.severity}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button 
                        onClick={() => setShowDetailView(true)}
                        variant="outline"
                        className="flex-1"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Full Details
                      </Button>
                      <Button 
                        onClick={() => setShowConversionForm(true)}
                        className="flex-1 bg-primary hover:bg-primary-hover"
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        Convert to MRN
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Conversion Form */}
          {showConversionForm && selectedCase && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 p-3 bg-primary/10 rounded-lg border border-primary/20">
                <AlertTriangle className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">Converting: {selectedCase.emergency.tempId}</p>
                  <p className="text-xs text-muted-foreground">
                    Complete full bio-data to generate permanent MRN
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="md:col-span-2">
                  <Label htmlFor="fullName" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Full Legal Name *
                  </Label>
                  <Input
                    id="fullName"
                    placeholder="e.g., Chukwuemeka Okonkwo"
                    value={conversionData.fullName}
                    onChange={(e) => setConversionData({...conversionData, fullName: e.target.value})}
                  />
                </div>

                {/* Date of Birth */}
                <div>
                  <Label htmlFor="dob" className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Date of Birth *
                  </Label>
                  <Input
                    id="dob"
                    type="date"
                    value={conversionData.dateOfBirth}
                    onChange={(e) => setConversionData({...conversionData, dateOfBirth: e.target.value})}
                  />
                </div>

                {/* Phone */}
                <div>
                  <Label htmlFor="phone" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    placeholder="+234 XXX XXX XXXX"
                    value={conversionData.phone}
                    onChange={(e) => setConversionData({...conversionData, phone: e.target.value})}
                  />
                </div>

                {/* Address */}
                <div className="md:col-span-2">
                  <Label htmlFor="address" className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Residential Address *
                  </Label>
                  <Input
                    id="address"
                    placeholder="e.g., 25 Allen Avenue, Ikeja, Lagos"
                    value={conversionData.address}
                    onChange={(e) => setConversionData({...conversionData, address: e.target.value})}
                  />
                </div>

                {/* Email */}
                <div>
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="patient@email.com"
                    value={conversionData.email}
                    onChange={(e) => setConversionData({...conversionData, email: e.target.value})}
                  />
                </div>

                {/* Guardian from Emergency (if available) */}
                {selectedCase.emergency.guardianContact && (
                  <div className="md:col-span-2">
                    <Label className="text-xs text-muted-foreground">Emergency Contact (from intake):</Label>
                    <p className="text-sm p-2 bg-muted rounded">{selectedCase.emergency.guardianContact}</p>
                  </div>
                )}

                {/* Next of Kin */}
                <div>
                  <Label htmlFor="nextOfKin" className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Next of Kin Name
                  </Label>
                  <Input
                    id="nextOfKin"
                    placeholder="e.g., Ada Okonkwo"
                    value={conversionData.nextOfKin}
                    onChange={(e) => setConversionData({...conversionData, nextOfKin: e.target.value})}
                  />
                </div>

                {/* Relationship */}
                <div>
                  <Label htmlFor="relationship">Relationship</Label>
                  <Select
                    value={conversionData.relationship}
                    onValueChange={(value) => setConversionData({...conversionData, relationship: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select relationship" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Spouse">Spouse</SelectItem>
                      <SelectItem value="Parent">Parent</SelectItem>
                      <SelectItem value="Child">Child</SelectItem>
                      <SelectItem value="Sibling">Sibling</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Kin Phone */}
                <div>
                  <Label htmlFor="kinPhone">Next of Kin Phone</Label>
                  <Input
                    id="kinPhone"
                    placeholder="+234 XXX XXX XXXX"
                    value={conversionData.kinPhone}
                    onChange={(e) => setConversionData({...conversionData, kinPhone: e.target.value})}
                  />
                </div>

                {/* Insurance Provider */}
                <div>
                  <Label htmlFor="insurance" className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Insurance Provider (HMO)
                  </Label>
                  <Select
                    value={conversionData.insuranceProvider}
                    onValueChange={(value) => setConversionData({...conversionData, insuranceProvider: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select HMO" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="None">No Insurance</SelectItem>
                      <SelectItem value="Avon HMO">Avon HMO</SelectItem>
                      <SelectItem value="Hygeia HMO">Hygeia HMO</SelectItem>
                      <SelectItem value="Reliance HMO">Reliance HMO</SelectItem>
                      <SelectItem value="AXA Mansard">AXA Mansard</SelectItem>
                      <SelectItem value="NHIS">NHIS</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Insurance Number */}
                <div>
                  <Label htmlFor="insuranceNumber">Insurance Number</Label>
                  <Input
                    id="insuranceNumber"
                    placeholder="e.g., HMO-123456"
                    value={conversionData.insuranceNumber}
                    onChange={(e) => setConversionData({...conversionData, insuranceNumber: e.target.value})}
                  />
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex gap-3 pt-4 border-t">
                <Button 
                  variant="outline"
                  onClick={() => setShowConversionForm(false)}
                  className="flex-1"
                >
                  Back
                </Button>
                <Button 
                  onClick={handleConvert}
                  className="flex-1 bg-primary hover:bg-primary-hover"
                >
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Generate MRN & Merge Data
                </Button>
              </div>
            </div>
          )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
