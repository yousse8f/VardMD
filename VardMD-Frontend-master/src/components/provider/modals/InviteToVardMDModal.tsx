import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Card, CardContent } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { 
  UserPlus, 
  Mail,
  Building2,
  Phone,
  User,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface InviteToVardMDModalProps {
  isOpen: boolean;
  onClose: () => void;
  providerName: string;
  providerType: string;
  providerAddress: string;
}

export function InviteToVardMDModal({ 
  isOpen, 
  onClose, 
  providerName, 
  providerType,
  providerAddress 
}: InviteToVardMDModalProps) {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [message, setMessage] = useState(
    `Hello,\n\nI would like to invite ${providerName} to join the VardMD network. We believe your facility would be a great addition to our platform for seamless healthcare collaboration and patient referrals.\n\nBest regards`
  );
  const [step, setStep] = useState<'details' | 'confirm'>('details');

  const handleSubmit = () => {
    if (!contactName || !contactEmail) {
      toast.error('Please fill in all required fields');
      return;
    }

    toast.success(`Invitation sent successfully to ${providerName}`);
    onClose();
    // Reset form
    setStep('details');
    setContactName('');
    setContactEmail('');
    setContactPhone('');
  };

  const renderContent = () => {
    switch (step) {
      case 'details':
        return (
          <div className="space-y-4">
            {/* Provider Info Card */}
            <Card className="border-2 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Building2 className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-semibold">{providerName}</p>
                    <p className="text-sm text-muted-foreground">{providerType}</p>
                    <p className="text-xs text-muted-foreground mt-1">{providerAddress}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Benefits Banner */}
            <Card className="border-2 border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/30">
              <CardContent className="p-4">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-900 dark:text-green-100 mb-2">
                      VardMD Network Benefits
                    </p>
                    <ul className="text-xs text-green-800 dark:text-green-200 space-y-1">
                      <li>✓ Seamless patient referrals</li>
                      <li>✓ Integrated healthcare collaboration</li>
                      <li>✓ Verified accreditation badge</li>
                      <li>✓ Increased patient visibility</li>
                      <li>✓ Digital health records integration</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div>
              <Label>Contact Person Name *</Label>
              <Input
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Enter contact person name"
              />
            </div>

            <div>
              <Label>Email Address *</Label>
              <Input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="email@example.com"
              />
            </div>

            <div>
              <Label>Phone Number (Optional)</Label>
              <Input
                type="tel"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="+234 XXX XXX XXXX"
              />
            </div>

            <div>
              <Label>Personal Message</Label>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Add a personal message to your invitation..."
                rows={5}
              />
            </div>

            <Button 
              className="w-full" 
              onClick={() => setStep('confirm')}
              disabled={!contactName || !contactEmail}
            >
              Continue to Review
            </Button>
          </div>
        );

      case 'confirm':
        return (
          <div className="space-y-4">
            <Card className="border-2 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30">
              <CardContent className="p-4 space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Inviting</p>
                  <p className="font-semibold">{providerName}</p>
                  <p className="text-sm text-muted-foreground">{providerType}</p>
                </div>

                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-blue-600" />
                  <div>
                    <p className="text-xs text-muted-foreground">Contact Person</p>
                    <p className="font-semibold text-sm">{contactName}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-blue-600" />
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="font-semibold text-sm">{contactEmail}</p>
                  </div>
                </div>

                {contactPhone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-blue-600" />
                    <div>
                      <p className="text-xs text-muted-foreground">Phone</p>
                      <p className="font-semibold text-sm">{contactPhone}</p>
                    </div>
                  </div>
                )}

                {message && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Message</p>
                    <p className="text-sm whitespace-pre-wrap">{message}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-2 border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/30">
              <CardContent className="p-4">
                <p className="text-xs text-green-800 dark:text-green-200">
                  The invitation will be sent to {contactEmail} with information about joining the VardMD network. 
                  They will receive a link to register and complete their profile.
                </p>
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
                className="flex-1 bg-blue-600 hover:bg-blue-700" 
                onClick={handleSubmit}
              >
                <UserPlus className="h-4 w-4 mr-2" />
                Send Invitation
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
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            Invite to VardMD Network
          </DialogTitle>
          <DialogDescription>
            Step {step === 'details' ? '1' : '2'} of 2 - Invite {providerName} to join VardMD
          </DialogDescription>
        </DialogHeader>

        {renderContent()}
      </DialogContent>
    </Dialog>
  );
}
