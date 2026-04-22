import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Separator } from "../../ui/separator";
import {
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  CreditCard,
  Shield,
  Calendar,
  User,
  Building,
  X
} from "lucide-react";

interface InvoiceDetailModalProps {
  invoice: {
    id: string;
    consultationId?: string;
    serviceType: 'consultation' | 'lab' | 'pharmacy' | 'imaging' | 'subscription';
    service: string;
    provider: string;
    date: string;
    dueDate: string;
    amount: number;
    status: 'paid' | 'pending' | 'overdue' | 'processing';
    hasInsurance: boolean;
    insuranceAmount?: number;
    patientAmount: number;
    isUrgent: boolean;
  } | null;
  open: boolean;
  onClose: () => void;
  onPay?: () => void;
}

export function InvoiceDetailModal({ invoice, open, onClose, onPay }: InvoiceDetailModalProps) {
  if (!invoice) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'overdue': return <AlertCircle className="h-4 w-4" />;
      case 'processing': return <Clock className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getServiceTypeLabel = (type: string) => {
    switch (type) {
      case 'consultation': return 'Medical Consultation';
      case 'lab': return 'Laboratory Test';
      case 'pharmacy': return 'Pharmacy';
      case 'imaging': return 'Imaging/Radiology';
      case 'subscription': return 'Subscription';
      default: return type;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Invoice Details
            </DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Invoice Header */}
          <div className="border border-blue-200 bg-gradient-to-br from-blue-50/80 to-indigo-50/50 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-blue-900">{invoice.id}</h3>
                <p className="text-sm text-blue-700 font-medium">{getServiceTypeLabel(invoice.serviceType)}</p>
              </div>
              <Badge className={getStatusColor(invoice.status)}>
                {getStatusIcon(invoice.status)}
                <span className="ml-1 capitalize">{invoice.status}</span>
              </Badge>
            </div>

            {invoice.isUrgent && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center gap-2 text-red-700">
                  <AlertCircle className="h-4 w-4" />
                  <span className="font-semibold">Urgent Payment Required</span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-blue-700 font-medium">Issued Date</p>
                <p className="text-blue-900 font-semibold">{invoice.date}</p>
              </div>
              <div>
                <p className="text-blue-700 font-medium">Due Date</p>
                <p className="text-blue-900 font-semibold">{invoice.dueDate}</p>
              </div>
            </div>
          </div>

          {/* Service Details */}
          <div className="space-y-4">
            <h4 className="font-semibold">Service Details</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">Service</p>
                  <p className="font-semibold">{invoice.service}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Building className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">Provider</p>
                  <p className="font-semibold">{invoice.provider}</p>
                </div>
              </div>

              {invoice.consultationId && (
                <div className="flex items-center gap-3">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-muted-foreground">Consultation ID</p>
                    <p className="font-semibold">{invoice.consultationId}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Billing Breakdown */}
          <div className="space-y-4">
            <h4 className="font-semibold">Billing Breakdown</h4>
            
            <div className="border border-gray-200 rounded-lg p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Service Charge</span>
                <span className="font-semibold">{formatCurrency(invoice.amount)}</span>
              </div>

              {invoice.hasInsurance && (
                <>
                  <Separator />
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-blue-600" />
                      <span className="text-muted-foreground">Insurance Coverage</span>
                    </div>
                    <span className="font-semibold text-green-600">
                      - {formatCurrency(invoice.insuranceAmount || 0)}
                    </span>
                  </div>
                  
                  <Separator />
                  <div className="flex justify-between">
                    <span className="font-semibold">Your Portion</span>
                    <span className="font-bold text-blue-600">
                      {formatCurrency(invoice.patientAmount)}
                    </span>
                  </div>
                </>
              )}

              {!invoice.hasInsurance && (
                <>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="font-semibold">Total Amount</span>
                    <span className="font-bold text-blue-600">
                      {formatCurrency(invoice.amount)}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Payment Status */}
          {invoice.status === 'paid' && (
            <div className="border border-green-200 bg-green-50 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-semibold text-green-900">Payment Completed</p>
                  <p className="text-sm text-green-700">This invoice has been paid in full</p>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="flex-1 gap-2">
              <Download className="h-4 w-4" />
              Download PDF
            </Button>
            
            {(invoice.status === 'pending' || invoice.status === 'overdue') && onPay && (
              <Button className="flex-1 gap-2" onClick={onPay}>
                <CreditCard className="h-4 w-4" />
                Pay Now
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
