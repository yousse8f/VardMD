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
import { CreditCard, Download, CheckCircle, Calendar, User, DollarSign, FileText } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Payment {
  id: string;
  paymentId: string;
  transactionRef: string;
  patientName: string;
  patientId: string;
  invoiceNumber: string;
  amount: number;
  paymentMethod: 'cash' | 'card' | 'bank-transfer' | 'paystack' | 'mobile-money';
  status: 'completed' | 'pending' | 'failed';
  date: string;
  time: string;
  receivedBy: string;
  notes?: string;
}

interface RecordPaymentModalProps {
  open: boolean;
  onClose: () => void;
}

interface ViewPaymentModalProps {
  payment: Payment | null;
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

export function RecordPaymentModal({ open, onClose }: RecordPaymentModalProps) {
  const [patientId, setPatientId] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [transactionRef, setTransactionRef] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    if (!patientId || !invoiceNumber || !amount || !paymentMethod) {
      toast.error('Please fill in all required fields');
      return;
    }

    toast.success('Payment recorded successfully');
    onClose();
    
    // Reset form
    setPatientId('');
    setInvoiceNumber('');
    setAmount('');
    setPaymentMethod('');
    setTransactionRef('');
    setNotes('');
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-[#1e3a8a] dark:text-blue-400" />
            Record Payment
          </DialogTitle>
          <DialogDescription>
            Record a new payment transaction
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
              <Label htmlFor="amount">Amount (₦) *</Label>
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
              />
            </div>
            <div>
              <Label htmlFor="paymentMethod">Payment Method *</Label>
              <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                <SelectTrigger>
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="card">Card (POS)</SelectItem>
                  <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
                  <SelectItem value="paystack">Paystack</SelectItem>
                  <SelectItem value="mobile-money">Mobile Money</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="transactionRef">Transaction Reference</Label>
            <Input
              id="transactionRef"
              value={transactionRef}
              onChange={(e) => setTransactionRef(e.target.value)}
              placeholder="TXN-123456"
            />
          </div>

          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Additional payment notes..."
              rows={3}
            />
          </div>

          {amount && (
            <Card className="bg-[#1e3a8a]/5 dark:bg-blue-950/30 border-[#1e3a8a]/20 dark:border-blue-800">
              <CardContent className="pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Amount:</span>
                  <span className="text-2xl font-bold text-[#1e3a8a] dark:text-blue-400">
                    {formatCurrency(Number(amount))}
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
            <CheckCircle className="h-4 w-4 mr-2" />
            Record Payment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ViewPaymentModal({ payment, open, onClose }: ViewPaymentModalProps) {
  if (!payment) return null;

  const handleDownloadReceipt = () => {
    toast.success('Downloading payment receipt...');
  };

  const getStatusConfig = (status: string) => {
    const configs = {
      completed: { icon: CheckCircle, className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' },
      pending: { icon: Calendar, className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' },
      failed: { icon: FileText, className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300' }
    };
    return configs[status as keyof typeof configs] || configs.pending;
  };

  const config = getStatusConfig(payment.status);
  const StatusIcon = config.icon;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-[#1e3a8a] dark:text-blue-400" />
            Payment Details
          </DialogTitle>
          <DialogDescription>
            View complete payment transaction information
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold text-[#1e3a8a] dark:text-blue-400 mb-1">{payment.paymentId}</h2>
              <p className="text-sm text-muted-foreground">{payment.date} at {payment.time}</p>
            </div>
            <Badge className={config.className}>
              <StatusIcon className="h-3 w-3 mr-1" />
              {payment.status}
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
                <p className="font-medium mt-1">{payment.patientName}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Patient ID:</span>
                <p className="font-medium mt-1">{payment.patientId}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Payment Details */}
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Payment Details
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Invoice Number:</span>
                <p className="font-medium mt-1">{payment.invoiceNumber}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Transaction Reference:</span>
                <p className="font-medium mt-1">{payment.transactionRef}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Payment Method:</span>
                <p className="font-medium mt-1 capitalize">{payment.paymentMethod?.replace('-', ' ') || 'N/A'}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Received By:</span>
                <p className="font-medium mt-1">{payment.receivedBy}</p>
              </div>
            </div>
          </div>

          {payment.notes && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold mb-2">Notes</h3>
                <p className="text-sm text-muted-foreground">{payment.notes}</p>
              </div>
            </>
          )}

          <Separator />

          {/* Total */}
          <div className="flex justify-end">
            <Card className="w-80 bg-[#1e3a8a]/5 dark:bg-blue-950/30 border-[#1e3a8a]/20 dark:border-blue-800">
              <CardContent className="pt-4">
                <div className="flex justify-between text-lg">
                  <span className="font-bold">Amount Paid:</span>
                  <span className="font-bold text-[#1e3a8a] dark:text-blue-400">{formatCurrency(payment.amount)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button onClick={handleDownloadReceipt} className="bg-[#1e3a8a] hover:bg-[#1e40af] dark:bg-blue-600 dark:hover:bg-blue-700 text-white">
            <Download className="h-4 w-4 mr-2" />
            Download Receipt
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
