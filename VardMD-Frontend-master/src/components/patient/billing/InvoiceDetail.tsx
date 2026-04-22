import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Separator } from "../../ui/separator";
import { 
  ArrowLeft,
  Download,
  CreditCard,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Clock,
  FileText,
  User,
  Calendar,
  Building,
  Receipt,
  ExternalLink
} from "lucide-react";

interface InvoiceDetailProps {
  invoiceId: string;
  onBack: () => void;
}

interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface InvoiceDetails {
  id: string;
  consultationId?: string;
  status: 'paid' | 'pending' | 'overdue' | 'processing';
  issueDate: string;
  dueDate: string;
  paidDate?: string;
  serviceType: string;
  provider: {
    name: string;
    specialty?: string;
    address: string;
    phone: string;
  };
  patient: {
    name: string;
    address: string;
    phone: string;
  };
  items: InvoiceItem[];
  subtotal: number;
  insurance: {
    provider: string;
    policyNumber: string;
    coveragePercent: number;
    coverageAmount: number;
    claimId?: string;
    claimStatus?: 'pending' | 'approved' | 'denied';
  };
  patientResponsibility: number;
  totalAmount: number;
  paymentMethod?: string;
  receiptNumber?: string;
}

// Mock invoice data
const mockInvoiceDetails: { [key: string]: InvoiceDetails } = {
  "INV-2025-001": {
    id: "INV-2025-001",
    consultationId: "CONS-001",
    status: "pending",
    issueDate: "Aug 15, 2025",
    dueDate: "Aug 25, 2025",
    serviceType: "Cardiology Consultation",
    provider: {
      name: "Dr. Adebayo Okafor",
      specialty: "Cardiology",
      address: "Lagos University Teaching Hospital, Idi-Araba, Lagos",
      phone: "+234-1-234-5678"
    },
    patient: {
      name: "Adebayo Ogundimu",
      address: "45 Admiralty Way, Lekki, Lagos State",
      phone: "+234-803-456-7890"
    },
    items: [
      {
        id: "1",
        description: "Cardiology Consultation - Initial Visit",
        quantity: 1,
        unitPrice: 15000,
        totalPrice: 15000
      },
      {
        id: "2",
        description: "ECG Test",
        quantity: 1,
        unitPrice: 5000,
        totalPrice: 5000
      }
    ],
    subtotal: 20000,
    insurance: {
      provider: "AXA Mansard HMO",
      policyNumber: "AXA-12345-NG",
      coveragePercent: 70,
      coverageAmount: 14000,
      claimId: "CLM-2025-001",
      claimStatus: "approved"
    },
    patientResponsibility: 6000,
    totalAmount: 20000
  },
  "INV-2025-002": {
    id: "INV-2025-002",
    status: "paid",
    issueDate: "Aug 12, 2025",
    dueDate: "Aug 22, 2025",
    paidDate: "Aug 14, 2025",
    serviceType: "Laboratory Test",
    provider: {
      name: "Lagos Medical Laboratory",
      address: "Victoria Island, Lagos",
      phone: "+234-1-789-0123"
    },
    patient: {
      name: "Adebayo Ogundimu",
      address: "45 Admiralty Way, Lekki, Lagos State",
      phone: "+234-803-456-7890"
    },
    items: [
      {
        id: "1",
        description: "Complete Blood Count (CBC)",
        quantity: 1,
        unitPrice: 6000,
        totalPrice: 6000
      },
      {
        id: "2",
        description: "Lab Processing Fee",
        quantity: 1,
        unitPrice: 2000,
        totalPrice: 2000
      }
    ],
    subtotal: 8000,
    insurance: {
      provider: "AXA Mansard HMO",
      policyNumber: "AXA-12345-NG",
      coveragePercent: 50,
      coverageAmount: 4000,
      claimId: "CLM-2025-002",
      claimStatus: "approved"
    },
    patientResponsibility: 4000,
    totalAmount: 8000,
    paymentMethod: "Card •••• 4567",
    receiptNumber: "REC-2025-002"
  }
};

export function InvoiceDetail({ invoiceId, onBack }: InvoiceDetailProps) {
  const invoice = mockInvoiceDetails[invoiceId];

  if (!invoice) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onBack} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Invoices
          </Button>
        </div>
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3>Invoice not found</h3>
            <p className="text-muted-foreground">The requested invoice could not be found.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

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

  const getClaimStatusColor = (status?: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'denied': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Invoices
        </Button>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <FileText className="h-6 w-6" />
            Invoice {invoice.id}
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <Badge className={`${getStatusColor(invoice.status)}`}>
              {getStatusIcon(invoice.status)}
              <span className="ml-1 capitalize">{invoice.status}</span>
            </Badge>
            {invoice.status === 'overdue' && (
              <Badge variant="destructive">
                Action Required
              </Badge>
            )}
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Download PDF
          </Button>
          <Button variant="outline" className="gap-2">
            <MessageSquare className="h-4 w-4" />
            Contact Billing
          </Button>
          {(invoice.status === 'pending' || invoice.status === 'overdue') && (
            <Button className="gap-2">
              <CreditCard className="h-4 w-4" />
              Pay Now
            </Button>
          )}
        </div>
      </div>

      {/* Quick Links */}
      {invoice.consultationId && (
        <Card className="border-dashed">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-blue-600" />
                <div>
                  <h4 className="font-medium">Related Consultation</h4>
                  <p className="text-sm text-muted-foreground">View details from your consultation</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                View Consultation
                <ExternalLink className="h-3 w-3" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Invoice Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Service Provider */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Service Provider
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <h3 className="font-medium">{invoice.provider.name}</h3>
                {invoice.provider.specialty && (
                  <p className="text-sm text-muted-foreground">{invoice.provider.specialty}</p>
                )}
                <p className="text-sm text-muted-foreground">{invoice.provider.address}</p>
                <p className="text-sm text-muted-foreground">{invoice.provider.phone}</p>
              </div>
            </CardContent>
          </Card>

          {/* Invoice Items */}
          <Card>
            <CardHeader>
              <CardTitle>Service Details</CardTitle>
              <CardDescription>Itemized breakdown of services provided</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {invoice.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between py-3 border-b last:border-b-0">
                    <div className="flex-1">
                      <h4 className="font-medium">{item.description}</h4>
                      <p className="text-sm text-muted-foreground">
                        Quantity: {item.quantity} × {formatCurrency(item.unitPrice)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{formatCurrency(item.totalPrice)}</p>
                    </div>
                  </div>
                ))}
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatCurrency(invoice.subtotal)}</span>
                  </div>
                  
                  <div className="flex justify-between text-green-600">
                    <span>Insurance Coverage ({invoice.insurance.coveragePercent}%)</span>
                    <span>-{formatCurrency(invoice.insurance.coverageAmount)}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between text-lg font-bold">
                    <span>Patient Responsibility</span>
                    <span>{formatCurrency(invoice.patientResponsibility)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Information */}
          {invoice.status === 'paid' && (
            <Card className="border-l-4 border-l-green-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700">
                  <CheckCircle className="h-5 w-5" />
                  Payment Received
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Payment Date</p>
                    <p className="font-medium">{invoice.paidDate}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Amount Paid</p>
                    <p className="font-medium">{formatCurrency(invoice.patientResponsibility)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Payment Method</p>
                    <p className="font-medium">{invoice.paymentMethod}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Receipt Number</p>
                    <p className="font-medium">{invoice.receiptNumber}</p>
                  </div>
                </div>
                <Button variant="outline" className="mt-4 gap-2">
                  <Receipt className="h-4 w-4" />
                  Download Receipt
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Invoice Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Invoice Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Invoice Number</span>
                  <span className="font-medium">{invoice.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Issue Date</span>
                  <span>{invoice.issueDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Due Date</span>
                  <span>{invoice.dueDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service Type</span>
                  <span>{invoice.serviceType}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-medium">
                  <span>Total Amount</span>
                  <span>{formatCurrency(invoice.totalAmount)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Insurance Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Insurance Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Insurance Provider</p>
                  <p className="font-medium">{invoice.insurance.provider}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Policy Number</p>
                  <p className="font-medium">{invoice.insurance.policyNumber}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Coverage</p>
                  <p className="font-medium">{invoice.insurance.coveragePercent}%</p>
                </div>
                {invoice.insurance.claimId && (
                  <>
                    <div>
                      <p className="text-muted-foreground">Claim ID</p>
                      <p className="font-medium">{invoice.insurance.claimId}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Claim Status</p>
                      <Badge className={`text-xs ${getClaimStatusColor(invoice.insurance.claimStatus)}`}>
                        {invoice.insurance.claimStatus}
                      </Badge>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Patient Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Patient Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div>
                  <p className="text-muted-foreground">Name</p>
                  <p className="font-medium">{invoice.patient.name}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Address</p>
                  <p>{invoice.patient.address}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Phone</p>
                  <p>{invoice.patient.phone}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}