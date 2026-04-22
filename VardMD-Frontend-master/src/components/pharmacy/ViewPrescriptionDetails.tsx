import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "../ui/drawer";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { 
  User, 
  Stethoscope, 
  Pill, 
  Calendar, 
  Clock, 
  AlertTriangle, 
  CheckCircle,
  XCircle,
  FileText,
  Phone,
  CreditCard,
  MapPin,
  Heart,
  Shield,
  Eye
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Prescription {
  id: string;
  patient_id: string;
  provider_id: string;
  drug_name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  status: 'pending' | 'validated' | 'dispensed' | 'rejected';
  prescribed_date: string;
  patient: {
    name: string;
    age: number;
    gender: string;
    phone: string;
    address: string;
    allergies: string[];
    insurance: string;
    mrn: string;
  };
  provider: {
    name: string;
    specialty: string;
    license: string;
    hospital: string;
  };
  quantity: number;
  refills: number;
  notes?: string;
}

interface ViewPrescriptionDetailsProps {
  prescription: Prescription;
  onValidate: (prescriptionId: string) => void;
  onReject: (prescriptionId: string, reason: string) => void;
}

export function ViewPrescriptionDetails({ prescription, onValidate, onReject }: ViewPrescriptionDetailsProps) {
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectDialog, setShowRejectDialog] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'validated':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'dispensed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (allergies: string[]) => {
    if (allergies.length > 0 && !allergies.includes('None')) {
      return 'border-red-500 bg-red-50';
    }
    return 'border-gray-200';
  };

  const handleValidate = () => {
    onValidate(prescription.id);
    toast.success("Prescription moved to clinical check");
  };

  const handleReject = () => {
    if (!rejectReason.trim()) {
      toast.error("Please provide a reason for rejection");
      return;
    }
    onReject(prescription.id, rejectReason);
    setShowRejectDialog(false);
    setRejectReason("");
    toast.success("Prescription rejected and provider notified");
  };

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline" size="sm">
          <Eye className="h-4 w-4 mr-2" />
          View Details
        </Button>
      </DrawerTrigger>
      <DrawerContent className="max-h-[90vh]">
        <DrawerHeader>
          <DrawerTitle className="flex items-center space-x-3">
            <Pill className="h-6 w-6 text-primary" />
            <span>Prescription Details - {prescription.id}</span>
          </DrawerTitle>
          <DrawerDescription>
            Review prescription details and patient information
          </DrawerDescription>
        </DrawerHeader>
        
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Status & Priority Alerts */}
          <div className="flex items-center justify-between">
            <Badge className={getStatusColor(prescription.status)}>
              {prescription.status.charAt(0).toUpperCase() + prescription.status.slice(1)}
            </Badge>
            {prescription.patient.allergies.length > 0 && !prescription.patient.allergies.includes('None') && (
              <Badge variant="destructive" className="flex items-center space-x-1">
                <AlertTriangle className="h-3 w-3" />
                <span>Allergy Alert</span>
              </Badge>
            )}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Patient Information */}
            <Card className={getPriorityColor(prescription.patient.allergies)}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-primary" />
                  <span>Patient Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-muted-foreground">Name</Label>
                    <p className="font-medium">{prescription.patient.name}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">MRN</Label>
                    <p className="font-medium">{prescription.patient.mrn}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Age</Label>
                    <p className="font-medium">{prescription.patient.age} years</p>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Gender</Label>
                    <p className="font-medium">{prescription.patient.gender}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{prescription.patient.phone}</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <span className="text-sm">{prescription.patient.address}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{prescription.patient.insurance}</span>
                  </div>
                </div>

                {/* Allergies Section */}
                <div className="border-t pt-4">
                  <Label className="text-sm text-muted-foreground flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4" />
                    <span>Known Allergies</span>
                  </Label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {prescription.patient.allergies.map((allergy, index) => (
                      <Badge 
                        key={index} 
                        variant={allergy === 'None' ? 'secondary' : 'destructive'}
                        className="text-xs"
                      >
                        {allergy}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Prescriber Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Stethoscope className="h-5 w-5 text-primary" />
                  <span>Prescriber Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm text-muted-foreground">Doctor Name</Label>
                  <p className="font-medium">{prescription.provider.name}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Specialty</Label>
                  <p className="font-medium">{prescription.provider.specialty}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">License Number</Label>
                  <p className="font-medium">{prescription.provider.license}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Hospital/Clinic</Label>
                  <p className="font-medium">{prescription.provider.hospital}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Prescribed Date</Label>
                  <p className="font-medium flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{new Date(prescription.prescribed_date).toLocaleDateString('en-NG')}</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Prescription Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Pill className="h-5 w-5 text-primary" />
                <span>Prescription Details</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <Label className="text-sm text-muted-foreground">Drug Name</Label>
                  <p className="font-medium text-lg">{prescription.drug_name}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Dosage</Label>
                  <p className="font-medium">{prescription.dosage}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Frequency</Label>
                  <p className="font-medium">{prescription.frequency}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Duration</Label>
                  <p className="font-medium">{prescription.duration}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Quantity</Label>
                  <p className="font-medium">{prescription.quantity} units</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Refills</Label>
                  <p className="font-medium">{prescription.refills}</p>
                </div>
              </div>
              
              {prescription.instructions && (
                <div className="mt-6">
                  <Label className="text-sm text-muted-foreground">Instructions</Label>
                  <p className="mt-2 p-3 bg-muted rounded-lg">{prescription.instructions}</p>
                </div>
              )}

              {prescription.notes && (
                <div className="mt-4">
                  <Label className="text-sm text-muted-foreground">Additional Notes</Label>
                  <p className="mt-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    {prescription.notes}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Action Buttons */}
          {prescription.status === 'pending' && (
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
              <Button 
                onClick={handleValidate} 
                className="flex-1"
                size="lg"
              >
                <CheckCircle className="h-5 w-5 mr-2" />
                Validate Prescription
              </Button>
              
              <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
                <DialogTrigger asChild>
                  <Button variant="destructive" className="flex-1" size="lg">
                    <XCircle className="h-5 w-5 mr-2" />
                    Reject / Query
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Reject Prescription</DialogTitle>
                    <DialogDescription>
                      Please provide a reason for rejecting this prescription. The provider will be notified.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="reject-reason">Reason for Rejection</Label>
                      <Textarea
                        id="reject-reason"
                        placeholder="Enter detailed reason for rejection..."
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                        className="min-h-[100px]"
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button 
                        variant="outline" 
                        onClick={() => setShowRejectDialog(false)}
                      >
                        Cancel
                      </Button>
                      <Button 
                        variant="destructive" 
                        onClick={handleReject}
                        disabled={!rejectReason.trim()}
                      >
                        Reject Prescription
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          )}

          {/* Status Info */}
          {prescription.status !== 'pending' && (
            <Card className="bg-muted/50">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span>
                    Status: {prescription.status.charAt(0).toUpperCase() + prescription.status.slice(1)}
                    {prescription.status === 'validated' && ' - Ready for clinical check'}
                    {prescription.status === 'dispensed' && ' - Medication dispensed to patient'}
                    {prescription.status === 'rejected' && ' - Provider has been notified'}
                  </span>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}