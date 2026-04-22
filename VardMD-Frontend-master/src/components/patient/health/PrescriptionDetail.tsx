import { useState } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { Switch } from "../../ui/switch";
import { 
  ArrowLeft,
  Pill,
  Calendar,
  Clock,
  MapPin,
  MessageSquare,
  RefreshCw,
  Bell,
  AlertTriangle,
  CheckCircle,
  Package,
  Phone,
  ExternalLink,
  Info
} from "lucide-react";

interface Prescription {
  id: string;
  medicationName: string;
  genericName?: string;
  form: string;
  strength: string;
  dosage: string;
  frequency: string;
  duration: string;
  prescribedDate: string;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Completed' | 'Expired' | 'Refill Available';
  provider: {
    name: string;
    specialty: string;
  };
  encounter: {
    id: string;
    date: string;
  };
  pharmacy: {
    name: string;
    location: string;
    status: 'Pending' | 'Processing' | 'Ready' | 'Dispensed' | 'Completed';
    lastUpdate?: string;
  };
  refills: {
    remaining: number;
    total: number;
  };
  instructions?: string;
  indications?: string;
  sideEffects?: string[];
  reminders?: boolean;
}

interface PrescriptionDetailProps {
  prescription: Prescription;
  onBack: () => void;
}

// Mock prescription history
const getPrescriptionHistory = (prescriptionId: string) => ({
  dispensingHistory: [
    {
      date: "17 Aug 2025",
      action: "Medication Dispensed",
      quantity: "30 tablets",
      pharmacy: "HealthPlus Pharmacy",
      pharmacist: "Pharm. Adebayo Lawal"
    },
    {
      date: "16 Aug 2025", 
      action: "Prescription Filled",
      quantity: "30 tablets",
      pharmacy: "HealthPlus Pharmacy",
      pharmacist: "Pharm. Adebayo Lawal"
    },
    {
      date: "15 Aug 2025",
      action: "Prescription Sent to Pharmacy",
      quantity: "30 tablets",
      pharmacy: "HealthPlus Pharmacy",
      pharmacist: "N/A"
    }
  ],
  adherenceTracking: {
    percentageCompliant: 85,
    dosesTaken: 17,
    dosesExpected: 20,
    lastTaken: "Today 8:00 AM"
  }
});

const getStatusProgress = (status: string) => {
  switch (status) {
    case 'Pending': return 25;
    case 'Processing': return 50;
    case 'Ready': return 75;
    case 'Dispensed': 
    case 'Completed': return 100;
    default: return 0;
  }
};

export function PrescriptionDetail({ prescription, onBack }: PrescriptionDetailProps) {
  const [remindersEnabled, setRemindersEnabled] = useState(prescription.reminders || false);
  const history = getPrescriptionHistory(prescription.id);
  const progress = getStatusProgress(prescription.pharmacy.status);

  const isExpiringSoon = () => {
    const endDate = new Date(prescription.endDate);
    const today = new Date();
    const daysUntilExpiration = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
    return daysUntilExpiration <= 7 && daysUntilExpiration > 0;
  };

  const isExpired = () => {
    const endDate = new Date(prescription.endDate);
    const today = new Date();
    return endDate < today;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Prescriptions
        </Button>
      </div>

      {/* Prescription Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <CardTitle className="flex items-center gap-2">
                <Pill className="h-5 w-5 text-green-600" />
                {prescription.medicationName}
              </CardTitle>
              <CardDescription className="flex items-center gap-4">
                <Badge variant="outline">{prescription.strength}</Badge>
                <Badge variant="outline">{prescription.form}</Badge>
                {prescription.genericName && prescription.genericName !== prescription.medicationName && (
                  <span className="text-sm">Generic: {prescription.genericName}</span>
                )}
              </CardDescription>
            </div>
            
            <Badge 
              variant={
                prescription.status === 'Active' ? 'default' :
                prescription.status === 'Refill Available' ? 'secondary' :
                prescription.status === 'Expired' ? 'destructive' : 'outline'
              }
            >
              {prescription.status}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Expiration Warning */}
          {isExpiringSoon() && (
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-orange-800">Expiring Soon</h4>
                  <p className="text-sm text-orange-700">
                    This prescription expires on {prescription.endDate}. Contact your provider for a refill if needed.
                  </p>
                </div>
              </div>
            </div>
          )}

          {isExpired() && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-red-800">Prescription Expired</h4>
                  <p className="text-sm text-red-700">
                    This prescription expired on {prescription.endDate}. You'll need a new prescription from your provider.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Dosage Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Dosage Instructions</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Dosage:</span>
                    <span>{prescription.dosage}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Frequency:</span>
                    <span>{prescription.frequency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration:</span>
                    <span>{prescription.duration}</span>
                  </div>
                </div>
              </div>

              {prescription.instructions && (
                <div>
                  <h4 className="font-medium mb-2">Special Instructions</h4>
                  <p className="text-sm">{prescription.instructions}</p>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Prescription Dates</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Prescribed: {prescription.prescribedDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Start: {prescription.startDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>End: {prescription.endDate}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Refills</h4>
                <div className="text-sm">
                  <div className="flex justify-between items-center">
                    <span>Remaining:</span>
                    <span>{prescription.refills.remaining}/{prescription.refills.total}</span>
                  </div>
                  <Progress 
                    value={(prescription.refills.remaining / prescription.refills.total) * 100} 
                    className="h-2 mt-2" 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Provider Information */}
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Prescribing Provider</h4>
                <p className="text-sm text-muted-foreground">{prescription.provider.name}</p>
                <p className="text-sm text-muted-foreground">{prescription.provider.specialty}</p>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                View Encounter <ExternalLink className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pharmacy Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-blue-600" />
            Pharmacy Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">{prescription.pharmacy.name}</h4>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-3 w-3" />
                {prescription.pharmacy.location}
              </div>
            </div>
            <Badge variant={
              prescription.pharmacy.status === 'Ready' || prescription.pharmacy.status === 'Dispensed' ? 'default' : 'secondary'
            }>
              {prescription.pharmacy.status}
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Prescription Progress</span>
              <span>{prescription.pharmacy.status}</span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Pending</span>
              <span>Processing</span>
              <span>Ready</span>
              <span>Dispensed</span>
            </div>
          </div>

          {prescription.pharmacy.lastUpdate && (
            <p className="text-sm text-muted-foreground">
              Last updated: {prescription.pharmacy.lastUpdate}
            </p>
          )}

          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Phone className="h-4 w-4" />
              Call Pharmacy
            </Button>
            {prescription.pharmacy.status === 'Ready' && (
              <Button size="sm" className="gap-2">
                <MapPin className="h-4 w-4" />
                Get Directions
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Medication Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {prescription.indications && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-blue-600" />
                What is this for?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{prescription.indications}</p>
            </CardContent>
          </Card>
        )}

        {prescription.sideEffects && prescription.sideEffects.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                Possible Side Effects
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1 text-sm">
                {prescription.sideEffects.map((effect, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-2 flex-shrink-0" />
                    {effect}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground mt-3">
                Contact your provider if you experience any concerning side effects.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Medication Reminders */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-purple-600" />
            Medication Reminders
          </CardTitle>
          <CardDescription>Get notified when it's time to take your medication</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Daily Reminders</h4>
              <p className="text-sm text-muted-foreground">
                Receive push notifications for your medication schedule
              </p>
            </div>
            <Switch 
              checked={remindersEnabled} 
              onCheckedChange={setRemindersEnabled}
            />
          </div>

          {remindersEnabled && (
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <h4 className="font-medium text-purple-800 mb-2">Reminder Schedule</h4>
              <p className="text-sm text-purple-700">
                Based on your "{prescription.frequency}" schedule, you'll receive reminders at optimal times.
              </p>
            </div>
          )}

          {/* Adherence Tracking */}
          {prescription.status === 'Active' && (
            <div className="space-y-3">
              <h4 className="font-medium">Adherence Tracking</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-xl font-medium text-green-600">
                    {history.adherenceTracking.percentageCompliant}%
                  </p>
                  <p className="text-xs text-muted-foreground">Compliance Rate</p>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-xl font-medium">
                    {history.adherenceTracking.dosesTaken}/{history.adherenceTracking.dosesExpected}
                  </p>
                  <p className="text-xs text-muted-foreground">Doses This Week</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Last taken: {history.adherenceTracking.lastTaken}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dispensing History */}
      <Card>
        <CardHeader>
          <CardTitle>Dispensing History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {history.dispensingHistory.map((event, index) => (
              <div key={index} className="flex items-start gap-3 pb-3 border-b last:border-b-0">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-sm">{event.action}</h4>
                    <span className="text-xs text-muted-foreground">{event.date}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Quantity: {event.quantity} • {event.pharmacy}
                  </p>
                  {event.pharmacist !== 'N/A' && (
                    <p className="text-xs text-muted-foreground">
                      Pharmacist: {event.pharmacist}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-3">
            {prescription.status === 'Refill Available' && (
              <Button className="gap-2">
                <RefreshCw className="h-4 w-4" />
                Request Refill
              </Button>
            )}
            <Button variant="outline" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Ask Provider Question
            </Button>
            <Button variant="outline" className="gap-2">
              <Phone className="h-4 w-4" />
              Contact Pharmacy
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}