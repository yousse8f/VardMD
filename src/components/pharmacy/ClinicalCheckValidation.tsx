import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Checkbox } from "../ui/checkbox";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Alert, AlertDescription } from "../ui/alert";
import { Progress } from "../ui/progress";
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Pill, 
  Heart, 
  Scale, 
  Package,
  Clock,
  User,
  FileText,
  Stethoscope
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface ClinicalCheckItem {
  id: string;
  title: string;
  description: string;
  type: 'safety' | 'allergy' | 'dosage' | 'stock' | 'interaction';
  status: 'pending' | 'checked' | 'warning' | 'critical';
  details?: string;
  required: boolean;
}

interface Prescription {
  id: string;
  drug_name: string;
  dosage: string;
  frequency: string;
  duration: string;
  quantity: number;
  patient: {
    name: string;
    age: number;
    weight?: number;
    allergies: string[];
  };
  provider: {
    name: string;
    specialty: string;
  };
}

interface ClinicalCheckValidationProps {
  prescription: Prescription;
  onApprove: (prescriptionId: string, notes: string) => void;
  onReject: (prescriptionId: string, reason: string) => void;
}

export function ClinicalCheckValidation({ prescription, onApprove, onReject }: ClinicalCheckValidationProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [pharmacistNotes, setPharmacistNotes] = useState("");
  const [rejectionReason, setRejectionReason] = useState("");
  const [showRejectionForm, setShowRejectionForm] = useState(false);

  // Mock clinical check items - in real app this would be dynamically generated
  const [checkItems] = useState<ClinicalCheckItem[]>([
    {
      id: 'drug_interaction',
      title: 'Drug-Drug Interactions',
      description: 'Check for interactions with other prescribed medications',
      type: 'interaction',
      status: 'warning',
      details: 'No known interactions found with current medications',
      required: true
    },
    {
      id: 'allergy_check',
      title: 'Allergy Cross-Check',
      description: 'Verify drug against patient known allergies',
      type: 'allergy',
      status: 'checked',
      details: `Patient allergies: ${prescription.patient.allergies.join(', ')}`,
      required: true
    },
    {
      id: 'dosage_appropriateness',
      title: 'Dosage Appropriateness',
      description: 'Verify dosage is appropriate for patient age/weight',
      type: 'dosage',
      status: 'checked',
      details: `Age: ${prescription.patient.age}y, Weight: ${prescription.patient.weight || 'Not specified'}kg`,
      required: true
    },
    {
      id: 'stock_availability',
      title: 'Stock Availability',
      description: 'Confirm medication is available in required quantity',
      type: 'stock',
      status: 'checked',
      details: 'In stock: 150 units available',
      required: true
    },
    {
      id: 'contraindications',
      title: 'Contraindications Check',
      description: 'Review for medical contraindications',
      type: 'safety',
      status: 'pending',
      details: 'Review patient medical history for contraindications',
      required: true
    },
    {
      id: 'pregnancy_safety',
      title: 'Pregnancy Safety (If Applicable)',
      description: 'Check pregnancy category and safety',
      type: 'safety',
      status: 'checked',
      details: 'Category B - Generally safe during pregnancy',
      required: false
    }
  ]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'checked':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'critical':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'checked':
        return 'border-green-200 bg-green-50';
      case 'warning':
        return 'border-yellow-200 bg-yellow-50';
      case 'critical':
        return 'border-red-200 bg-red-50';
      default:
        return 'border-gray-200';
    }
  };

  const handleItemCheck = (itemId: string, checked: boolean) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemId]: checked
    }));
  };

  const getCompletionPercentage = () => {
    const requiredItems = checkItems.filter(item => item.required);
    const checkedRequiredItems = requiredItems.filter(item => checkedItems[item.id]);
    return Math.round((checkedRequiredItems.length / requiredItems.length) * 100);
  };

  const canApprove = () => {
    const requiredItems = checkItems.filter(item => item.required);
    const allRequiredChecked = requiredItems.every(item => checkedItems[item.id]);
    const hasCriticalIssues = checkItems.some(item => item.status === 'critical');
    return allRequiredChecked && !hasCriticalIssues;
  };

  const handleApprove = () => {
    if (!canApprove()) {
      toast.error("Please complete all required safety checks");
      return;
    }
    onApprove(prescription.id, pharmacistNotes);
    toast.success("Prescription approved and moved to dispensing queue");
  };

  const handleReject = () => {
    if (!rejectionReason.trim()) {
      toast.error("Please provide a reason for rejection");
      return;
    }
    onReject(prescription.id, rejectionReason);
    toast.success("Prescription rejected and provider notified");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-3">
            <Shield className="h-6 w-6 text-primary" />
            <span>Clinical Safety Check</span>
          </CardTitle>
          <CardDescription>
            Validate prescription safety for {prescription.patient.name} - {prescription.drug_name}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <User className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">{prescription.patient.name}</p>
                <p className="text-sm text-muted-foreground">{prescription.patient.age} years old</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Pill className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">{prescription.drug_name}</p>
                <p className="text-sm text-muted-foreground">{prescription.dosage} - {prescription.frequency}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Stethoscope className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">{prescription.provider.name}</p>
                <p className="text-sm text-muted-foreground">{prescription.provider.specialty}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Progress Indicator */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <Label>Safety Check Progress</Label>
            <span className="text-sm text-muted-foreground">{getCompletionPercentage()}% Complete</span>
          </div>
          <Progress value={getCompletionPercentage()} className="mb-2" />
          <p className="text-xs text-muted-foreground">
            Complete all required safety checks before approving prescription
          </p>
        </CardContent>
      </Card>

      {/* Safety Checklist */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Safety Checklist</h3>
        {checkItems.map((item) => (
          <Card key={item.id} className={getStatusColor(item.status)}>
            <CardContent className="p-4">
              <div className="flex items-start space-x-4">
                <div className="flex items-center space-x-3 flex-1">
                  <Checkbox
                    id={item.id}
                    checked={checkedItems[item.id] || false}
                    onCheckedChange={(checked) => handleItemCheck(item.id, checked as boolean)}
                    disabled={item.status === 'critical'}
                  />
                  {getStatusIcon(item.status)}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <Label htmlFor={item.id} className="font-medium cursor-pointer">
                        {item.title}
                      </Label>
                      {item.required && (
                        <Badge variant="secondary" className="text-xs">Required</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                    {item.details && (
                      <p className="text-xs text-muted-foreground mt-2 bg-white/50 p-2 rounded">
                        {item.details}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Critical Alerts */}
      {checkItems.some(item => item.status === 'critical') && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <strong>Critical Safety Alert:</strong> This prescription has critical safety concerns that must be resolved before dispensing.
            Contact the prescriber immediately.
          </AlertDescription>
        </Alert>
      )}

      {/* Pharmacist Notes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Pharmacist Notes</span>
          </CardTitle>
          <CardDescription>
            Add clinical notes or observations about this prescription
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Enter your clinical notes, observations, or recommendations..."
            value={pharmacistNotes}
            onChange={(e) => setPharmacistNotes(e.target.value)}
            className="min-h-[100px]"
          />
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          onClick={handleApprove}
          disabled={!canApprove()}
          className="flex-1"
          size="lg"
        >
          <CheckCircle className="h-5 w-5 mr-2" />
          Approve & Move to Dispense
        </Button>

        <Button
          onClick={() => setShowRejectionForm(!showRejectionForm)}
          variant="destructive"
          className="flex-1"
          size="lg"
        >
          <XCircle className="h-5 w-5 mr-2" />
          Reject Prescription
        </Button>
      </div>

      {/* Rejection Form */}
      {showRejectionForm && (
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-800">Reject Prescription</CardTitle>
            <CardDescription className="text-red-700">
              Provide detailed reason for rejection. The provider will be notified immediately.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="rejection-reason">Reason for Rejection</Label>
              <Textarea
                id="rejection-reason"
                placeholder="Provide detailed clinical reason for rejection..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="min-h-[100px] bg-white"
              />
            </div>
            <div className="flex space-x-2">
              <Button
                onClick={handleReject}
                variant="destructive"
                disabled={!rejectionReason.trim()}
              >
                Confirm Rejection
              </Button>
              <Button
                onClick={() => setShowRejectionForm(false)}
                variant="outline"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Help Information */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Shield className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-blue-800">Clinical Check Guidelines</p>
              <ul className="text-blue-700 mt-2 space-y-1">
                <li>• Verify all drug interactions with patient's current medications</li>
                <li>• Cross-check against known allergies and contraindications</li>
                <li>• Ensure dosage is appropriate for patient age, weight, and condition</li>
                <li>• Confirm adequate stock levels before approval</li>
                <li>• Contact prescriber if any concerns arise during validation</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}