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
import { RefreshCw, Download, CheckCircle, XCircle, Clock, User, FileText, DollarSign } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Refund {
  id: string;
  refundId: string;
  patientName: string;
  patientId: string;
  invoiceNumber: string;
  originalAmount: number;
  refundAmount: number;
  reason: string;
  refundMethod: 'cash' | 'bank-transfer' | 'original-payment-method';
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  dateRequested: string;
  dateProcessed?: string;
  requestedBy: string;
  approvedBy?: string;
  notes?: string;
}

interface RequestRefundModalProps {
  open: boolean;
  onClose: () => void;
}

interface ViewRefundModalProps {
  refund: Refund | null;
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

export function RequestRefundModal({ open, onClose }: RequestRefundModalProps) {
  const [patientId, setPatientId] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [refundAmount, setRefundAmount] = useState('');
  const [reason, setReason] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    if (!patientId || !invoiceNumber || !refundAmount || !reason || !paymentMethod) {
      toast.error('Please fill in all required fields');
      return;
    }

    toast.success('Refund request submitted successfully');
    onClose();
    
    // Reset form
    setPatientId('');
    setInvoiceNumber('');
    setRefundAmount('');
    setReason('');
    setPaymentMethod('');
    setNotes('');
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5 text-[#1e3a8a] dark:text-blue-400" />
            Request Refund
          </DialogTitle>
          <DialogDescription>
            Submit a new refund request for processing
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
              <Label htmlFor="refundAmount">Refund Amount (₦) *</Label>
              <Input
                id="refundAmount"
                type="number"
                value={refundAmount}
                onChange={(e) => setRefundAmount(e.target.value)}
                placeholder="0"
              />
            </div>
            <div>
              <Label htmlFor="paymentMethod">Refund Method *</Label>
              <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                <SelectTrigger>
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
                  <SelectItem value="card-reversal">Card Reversal</SelectItem>
                  <SelectItem value="mobile-money">Mobile Money</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="reason">Reason for Refund *</Label>
            <Select value={reason} onValueChange={setReason}>
              <SelectTrigger>
                <SelectValue placeholder="Select reason" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="duplicate-payment">Duplicate Payment</SelectItem>
                <SelectItem value="service-cancelled">Service Cancelled</SelectItem>
                <SelectItem value="overpayment">Overpayment</SelectItem>
                <SelectItem value="billing-error">Billing Error</SelectItem>
                <SelectItem value="insurance-covered">Insurance Covered</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Provide additional details about the refund..."
              rows={4}
            />
          </div>

          {refundAmount && (
            <Card className="bg-[#1e3a8a]/5 dark:bg-blue-950/30 border-[#1e3a8a]/20 dark:border-blue-800">
              <CardContent className="pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Refund Amount:</span>
                  <span className="text-2xl font-bold text-[#1e3a8a] dark:text-blue-400">
                    {formatCurrency(Number(refundAmount))}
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
            <RefreshCw className="h-4 w-4 mr-2" />
            Submit Request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ViewRefundModal({ refund, open, onClose }: ViewRefundModalProps) {
  if (!refund) return null;

  const handleDownload = () => {
    toast.success('Downloading refund document...');
  };

  const getStatusConfig = (status: string) => {
    const configs = {
      pending: { icon: Clock, className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' },
      approved: { icon: CheckCircle, className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' },
      rejected: { icon: XCircle, className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300' },
      completed: { icon: CheckCircle, className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' }
    };
    return configs[status as keyof typeof configs] || configs.pending;
  };

  const config = getStatusConfig(refund.status);
  const StatusIcon = config.icon;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5 text-[#1e3a8a] dark:text-blue-400" />
            Refund Details
          </DialogTitle>
          <DialogDescription>
            View complete refund information
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold text-[#1e3a8a] dark:text-blue-400 mb-1">{refund.refundId}</h2>
              <p className="text-sm text-muted-foreground">Requested on {refund.dateRequested}</p>
            </div>
            <Badge className={config.className}>
              <StatusIcon className="h-3 w-3 mr-1" />
              {refund.status}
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
                <p className="font-medium mt-1">{refund.patientName}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Patient ID:</span>
                <p className="font-medium mt-1">{refund.patientId}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Refund Details */}
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Refund Details
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Invoice Number:</span>
                <p className="font-medium mt-1">{refund.invoiceNumber}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Refund Method:</span>
                <p className="font-medium mt-1 capitalize">{refund.refundMethod?.replace('-', ' ') || 'N/A'}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Reason:</span>
                <p className="font-medium mt-1 capitalize">{refund.reason?.replace('-', ' ') || 'N/A'}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Requested By:</span>
                <p className="font-medium mt-1">{refund.requestedBy}</p>
              </div>
              {refund.approvedBy && (
                <div>
                  <span className="text-muted-foreground">Approved By:</span>
                  <p className="font-medium mt-1">{refund.approvedBy}</p>
                </div>
              )}
              {refund.dateProcessed && (
                <div>
                  <span className="text-muted-foreground">Processed Date:</span>
                  <p className="font-medium mt-1">{refund.dateProcessed}</p>
                </div>
              )}
            </div>
          </div>

          {refund.notes && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Notes
                </h3>
                <p className="text-sm text-muted-foreground">{refund.notes}</p>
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
                    <span>Original Amount:</span>
                    <span className="font-semibold">{formatCurrency(refund.originalAmount)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg">
                    <span className="font-bold">Refund Amount:</span>
                    <span className="font-bold text-[#1e3a8a] dark:text-blue-400">{formatCurrency(refund.refundAmount)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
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
