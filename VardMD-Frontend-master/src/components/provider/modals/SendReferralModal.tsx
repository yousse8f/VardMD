import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Card, CardContent } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { 
  Send, 
  User,
  FileText,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Building2
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface SendReferralModalProps {
  isOpen: boolean;
  onClose: () => void;
  providerName: string;
  providerType: string;
  providerAddress: string;
  isExternal?: boolean;
}

export function SendReferralModal({ 
  isOpen, 
  onClose, 
  providerName, 
  providerType,
  providerAddress,
  isExternal = false
}: SendReferralModalProps) {
  const [step, setStep] = useState<'patient' | 'details' | 'confirm'>('patient');
  const [patientName, setPatientName] = useState('');
  const [patientId, setPatientId] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [patientGender, setPatientGender] = useState('');
  const [referralReason, setReferralReason] = useState('');
  const [urgency, setUrgency] = useState('routine');
  const [specialtyRequired, setSpecialtyRequired] = useState('');
  const [clinicalSummary, setClinicalSummary] = useState('');
  const [requestedTests, setRequestedTests] = useState('');

  const urgencyLevels = [
    { value: 'routine', label: 'Routine', color: 'bg-blue-500' },
    { value: 'urgent', label: 'Urgent', color: 'bg-orange-500' },
    { value: 'emergency', label: 'Emergency', color: 'bg-red-500' }
  ];

  const handleSubmit = () => {
    if (!patientName || !patientId || !referralReason) {
      toast.error('Please fill in all required fields');
      return;
    }

    toast.success(`Referral sent successfully to ${providerName}${isExternal ? ' (External Provider)' : ''}`);
    onClose();
    // Reset form
    setStep('patient');
    setPatientName('');
    setPatientId('');
    setReferralReason('');
    setClinicalSummary('');
  };

  const renderContent = () => {
    switch (step) {
      case 'patient':
        return (
          <div className="space-y-4">
            <div>
              <Label>Patient Name *</Label>
              <Input
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Enter patient name"
              />
            </div>

            <div>
              <Label>Patient ID *</Label>
              <Input
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                placeholder="Enter patient ID"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Age</Label>
                <Input
                  type="number"
                  value={patientAge}
                  onChange={(e) => setPatientAge(e.target.value)}
                  placeholder="Age"
                />
              </div>
              <div>
                <Label>Gender</Label>
                <Select value={patientGender} onValueChange={setPatientGender}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button 
              className="w-full" 
              onClick={() => setStep('details')}
              disabled={!patientName || !patientId}
            >
              Continue to Referral Details
            </Button>
          </div>
        );

      case 'details':
        return (
          <div className="space-y-4">
            <div>
              <Label>Reason for Referral *</Label>
              <Textarea
                value={referralReason}
                onChange={(e) => setReferralReason(e.target.value)}
                placeholder="Enter the reason for this referral..."
                rows={3}
              />
            </div>

            <div>
              <Label>Clinical Summary</Label>
              <Textarea
                value={clinicalSummary}
                onChange={(e) => setClinicalSummary(e.target.value)}
                placeholder="Brief clinical summary and relevant history..."
                rows={3}
              />
            </div>

            <div>
              <Label>Urgency Level *</Label>
              <div className="grid grid-cols-3 gap-2">
                {urgencyLevels.map((level) => (
                  <Button
                    key={level.value}
                    variant={urgency === level.value ? "default" : "outline"}
                    onClick={() => setUrgency(level.value)}
                    className={urgency === level.value ? level.color : ''}
                  >
                    {level.label}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <Label>Specialty Required</Label>
              <Input
                value={specialtyRequired}
                onChange={(e) => setSpecialtyRequired(e.target.value)}
                placeholder="e.g., Cardiology, Orthopedics"
              />
            </div>

            <div>
              <Label>Requested Tests/Procedures</Label>
              <Textarea
                value={requestedTests}
                onChange={(e) => setRequestedTests(e.target.value)}
                placeholder="List any specific tests or procedures requested..."
                rows={2}
              />
            </div>

            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="flex-1" 
                onClick={() => setStep('patient')}
              >
                Back
              </Button>
              <Button 
                className="flex-1" 
                onClick={() => setStep('confirm')}
                disabled={!referralReason}
              >
                Continue to Review
              </Button>
            </div>
          </div>
        );

      case 'confirm':
        return (
          <div className="space-y-4">
            {isExternal && (
              <Card className="border-2 border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30">
                <CardContent className="p-4">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-amber-900 dark:text-amber-100 mb-1">
                        External Provider Referral
                      </p>
                      <p className="text-xs text-amber-800 dark:text-amber-200">
                        This referral will be tagged as "External Provider" and sent to a non-VardMD facility
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card className="border-2 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30">
              <CardContent className="p-4 space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Patient Information</p>
                  <p className="font-semibold">{patientName}</p>
                  <p className="text-sm text-muted-foreground">ID: {patientId}</p>
                  {patientAge && patientGender && (
                    <p className="text-sm text-muted-foreground">
                      {patientAge} years, {patientGender}
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-1">Urgency Level</p>
                  <Badge className={urgencyLevels.find(l => l.value === urgency)?.color}>
                    {urgencyLevels.find(l => l.value === urgency)?.label}
                  </Badge>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-1">Reason for Referral</p>
                  <p className="text-sm">{referralReason}</p>
                </div>

                {clinicalSummary && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Clinical Summary</p>
                    <p className="text-sm">{clinicalSummary}</p>
                  </div>
                )}

                {specialtyRequired && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Specialty Required</p>
                    <p className="text-sm">{specialtyRequired}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Building2 className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Referring To</p>
                    <p className="font-semibold">{providerName}</p>
                    <p className="text-sm text-muted-foreground">{providerType}</p>
                    <p className="text-xs text-muted-foreground mt-1">{providerAddress}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="flex-1" 
                onClick={() => setStep('details')}
              >
                Back
              </Button>
              <Button 
                className="flex-1 bg-green-600 hover:bg-green-700" 
                onClick={handleSubmit}
              >
                <Send className="h-4 w-4 mr-2" />
                Send Referral
              </Button>
            </div>
          </div>
        );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Send Referral to {providerName}</DialogTitle>
          <DialogDescription>
            Step {step === 'patient' ? '1' : step === 'details' ? '2' : '3'} of 3
            {isExternal && ' • External Provider'}
          </DialogDescription>
        </DialogHeader>

        {renderContent()}
      </DialogContent>
    </Dialog>
  );
}
