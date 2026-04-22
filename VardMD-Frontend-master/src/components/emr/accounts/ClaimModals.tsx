import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Card, CardContent } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { Shield, Download, CheckCircle, XCircle, Clock, Send, FileCheck, User, Building2, FileText } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface InsuranceClaim {
  id: string;
  claimNumber: string;
  patientName: string;
  patientId: string;
  hmoProvider: string;
  policyNumber: string;
  invoiceNumber: string;
  claimAmount: number;
  approvedAmount: number;
  dateSubmitted: string;
  dateProcessed?: string;
  status: 'pending' | 'approved' | 'rejected' | 'under-review' | 'paid';
  submittedBy: string;
  notes?: string;
  services: string[];
}

interface SubmitClaimModalProps {
  open: boolean;
  onClose: () => void;
}

interface ViewClaimModalProps {
  claim: InsuranceClaim | null;
  open: boolean;
  onClose: () => void;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export function SubmitClaimModal({ open, onClose }: SubmitClaimModalProps) {
  const [patientId, setPatientId] = useState('');
  const [hmoProvider, setHmoProvider] = useState('');
  const [policyNumber, setPolicyNumber] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [claimAmount, setClaimAmount] = useState('');
  const [services, setServices] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    if (!patientId || !hmoProvider || !policyNumber || !invoiceNumber || !claimAmount) {
      toast.error('Please fill in all required fields');
      return;
    }

    toast.success('Insurance claim submitted successfully');
    onClose();
    
    // Reset form
    setPatientId('');
    setHmoProvider('');
    setPolicyNumber('');
    setInvoiceNumber('');
    setClaimAmount('');
    setServices('');
    setNotes('');
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[#1e3a8a] dark:text-blue-400" />
            Submit Insurance Claim
          </DialogTitle>
          <DialogDescription>
            Submit a new HMO insurance claim for processing
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="patientId">Patient ID *</Label>
              <Input
                id="patientId"
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                placeholder="PT-2024-0001"
              />
            </div>
            <div>
              <Label htmlFor="invoiceNumber">Invoice Number *</Label>
              <Input
                id="invoiceNumber"
                value={invoiceNumber}
                onChange={(e) => setInvoiceNumber(e.target.value)}
                placeholder="INV-2025-0001"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="hmoProvider">HMO Provider *</Label>
              <Select value={hmoProvider} onValueChange={setHmoProvider}>
                <SelectTrigger>
                  <SelectValue placeholder="Select HMO" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Reliance HMO">Reliance HMO</SelectItem>
                  <SelectItem value="Hygeia HMO">Hygeia HMO</SelectItem>
                  <SelectItem value="Avon HMO">Avon HMO</SelectItem>
                  <SelectItem value="Total Health Trust">Total Health Trust</SelectItem>
                  <SelectItem value="AIICO Multishield">AIICO Multishield</SelectItem>
                  <SelectItem value="AXA Mansard">AXA Mansard</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="policyNumber">Policy Number *</Label>
              <Input
                id="policyNumber"
                value={policyNumber}
                onChange={(e) => setPolicyNumber(e.target.value)}
                placeholder="POL-123456"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="claimAmount">Claim Amount (₦) *</Label>
            <Input
              id="claimAmount"
              type="number"
              value={claimAmount}
              onChange={(e) => setClaimAmount(e.target.value)}
              placeholder="0"
            />
          </div>

          <div>
            <Label htmlFor="services">Services/Procedures</Label>
            <Textarea
              id="services"
              value={services}
              onChange={(e) => setServices(e.target.value)}
              placeholder="List services (one per line)"
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Additional information..."
              rows={3}
            />
          </div>

          {claimAmount && (
            <Card className="bg-[#1e3a8a]/5 dark:bg-blue-950/30 border-[#1e3a8a]/20 dark:border-blue-800">
              <CardContent className="pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Claim Amount:</span>
                  <span className="text-2xl font-bold text-[#1e3a8a] dark:text-blue-400">
                    {formatCurrency(Number(claimAmount))}
                  </span>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="bg-[#1e3a8a] hover:bg-[#1e40af] dark:bg-blue-600 dark:hover:bg-blue-700 text-white">
            <Send className="h-4 w-4 mr-2" />
            Submit Claim
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ViewClaimModal({ claim, open, onClose }: ViewClaimModalProps) {
  if (!claim) return null;

  const handleDownload = () => {
    toast.success('Downloading claim document...');
  };

  const handleSend = () => {
    toast.success('Sending claim to HMO...');
  };

  const getStatusConfig = (status: string) => {
    const configs = {
      pending: { icon: Clock, className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' },
      approved: { icon: CheckCircle, className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' },
      rejected: { icon: XCircle, className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300' },
      'under-review': { icon: FileCheck, className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' },
      paid: { icon: CheckCircle, className: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' }
    };
    return configs[status as keyof typeof configs] || configs.pending;
  };

  const config = getStatusConfig(claim.status);
  const StatusIcon = config.icon;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[#1e3a8a] dark:text-blue-400" />
            Claim Details
          </DialogTitle>
          <DialogDescription>
            View complete insurance claim information
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold text-[#1e3a8a] dark:text-blue-400 mb-1">{claim.claimNumber}</h2>
              <p className="text-sm text-muted-foreground">Submitted on {claim.dateSubmitted}</p>
            </div>
            <Badge className={config.className}>
              <StatusIcon className="h-3 w-3 mr-1" />
              {claim.status?.replace('-', ' ') || 'Unknown'}
            </Badge>
          </div>

          <Separator />

          {/* Patient Info */}
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <User className="h-4 w-4" />
              Patient Information
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Patient Name:</span>
                <p className="font-medium mt-1">{claim.patientName}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Patient ID:</span>
                <p className="font-medium mt-1">{claim.patientId}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Insurance Info */}
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Building2 className="h-4 w-4" />
              Insurance Information
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">HMO Provider:</span>
                <p className="font-medium mt-1">{claim.hmoProvider}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Policy Number:</span>
                <p className="font-medium mt-1">{claim.policyNumber}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Invoice Number:</span>
                <p className="font-medium mt-1">{claim.invoiceNumber}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Submitted By:</span>
                <p className="font-medium mt-1">{claim.submittedBy}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Services Claimed
            </h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
              {claim.services.map((service, index) => (
                <li key={index}>{service}</li>
              ))}
            </ul>
          </div>

          {claim.notes && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold mb-2">Notes</h3>
                <p className="text-sm text-muted-foreground">{claim.notes}</p>
              </div>
            </>
          )}

          <Separator />

          {/* Amounts */}
          <div className="flex justify-end">
            <Card className="w-80 bg-[#1e3a8a]/5 dark:bg-blue-950/30 border-[#1e3a8a]/20 dark:border-blue-800">
              <CardContent className="pt-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Claim Amount:</span>
                    <span className="font-semibold">{formatCurrency(claim.claimAmount)}</span>
                  </div>
                  {claim.approvedAmount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span>Approved Amount:</span>
                      <span className="font-semibold text-emerald-600">{formatCurrency(claim.approvedAmount)}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between text-lg">
                    <span className="font-bold">Total:</span>
                    <span className="font-bold text-[#1e3a8a] dark:text-blue-400">
                      {formatCurrency(claim.approvedAmount || claim.claimAmount)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button variant="outline" onClick={handleSend}>
            <Send className="h-4 w-4 mr-2" />
            Send to HMO
          </Button>
          <Button onClick={handleDownload} className="bg-[#1e3a8a] hover:bg-[#1e40af] dark:bg-blue-600 dark:hover:bg-blue-700 text-white">
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
