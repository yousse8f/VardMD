import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { Card, CardContent } from "../../ui/card";
import {
  Plus,
  Trash2,
  FileText,
  Download,
  Send,
  CheckCircle,
  Clock,
  AlertCircle,
  User,
  Calendar,
  DollarSign,
  Mail,
  Phone,
  MapPin,
  X
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export interface Invoice {
  id: string;
  invoiceNumber: string;
  patientName: string;
  patientId: string;
  patientEmail?: string;
  patientPhone?: string;
  patientAddress?: string;
  date: string;
  dueDate: string;
  amount: number;
  paidAmount: number;
  status: 'paid' | 'pending' | 'overdue' | 'cancelled' | 'partial';
  paymentMethod?: string;
  services: { name: string; quantity: number; rate: number; amount: number }[];
  issuedBy: string;
  notes?: string;
  discount?: number;
  tax?: number;
}

interface InvoiceItem {
  name: string;
  quantity: number;
  rate: number;
  amount: number;
}

// Create Invoice Modal
interface CreateInvoiceModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (invoice: Partial<Invoice>) => void;
}

export function CreateInvoiceModal({ open, onClose, onSave }: CreateInvoiceModalProps) {
  const [patientName, setPatientName] = useState("");
  const [patientId, setPatientId] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [patientAddress, setPatientAddress] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [notes, setNotes] = useState("");
  const [discount, setDiscount] = useState(0);
  const [tax, setTax] = useState(0);
  const [items, setItems] = useState<InvoiceItem[]>([
    { name: "", quantity: 1, rate: 0, amount: 0 }
  ]);

  const addItem = () => {
    setItems([...items, { name: "", quantity: 1, rate: 0, amount: 0 }]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    
    // Calculate amount
    if (field === 'quantity' || field === 'rate') {
      newItems[index].amount = newItems[index].quantity * newItems[index].rate;
    }
    
    setItems(newItems);
  };

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => sum + item.amount, 0);
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const discountAmount = (subtotal * discount) / 100;
    const taxAmount = ((subtotal - discountAmount) * tax) / 100;
    return subtotal - discountAmount + taxAmount;
  };

  const handleSave = () => {
    if (!patientName || !patientId || items.some(item => !item.name || item.rate === 0)) {
      toast.error("Please fill in all required fields");
      return;
    }

    const invoiceData: Partial<Invoice> = {
      invoiceNumber: `INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
      patientName,
      patientId,
      patientEmail,
      patientPhone,
      patientAddress,
      date: new Date().toISOString().split('T')[0],
      dueDate,
      amount: calculateTotal(),
      paidAmount: 0,
      status: 'pending',
      services: items,
      issuedBy: 'Accounts Department',
      notes,
      discount,
      tax
    };

    onSave(invoiceData);
    toast.success("Invoice created successfully");
    onClose();
    resetForm();
  };

  const resetForm = () => {
    setPatientName("");
    setPatientId("");
    setPatientEmail("");
    setPatientPhone("");
    setPatientAddress("");
    setDueDate("");
    setNotes("");
    setDiscount(0);
    setTax(0);
    setItems([{ name: "", quantity: 1, rate: 0, amount: 0 }]);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#1e3a8a] dark:text-blue-400" />
            Create New Invoice
          </DialogTitle>
          <DialogDescription>
            Fill in the details to generate a new patient invoice
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Patient Information */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <User className="h-4 w-4" />
              Patient Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="patientName">Patient Name *</Label>
                <Input
                  id="patientName"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Enter patient name"
                />
              </div>
              <div>
                <Label htmlFor="patientId">Patient ID *</Label>
                <Input
                  id="patientId"
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  placeholder="PT-2024-XXXX"
                />
              </div>
              <div>
                <Label htmlFor="patientEmail">Email</Label>
                <Input
                  id="patientEmail"
                  type="email"
                  value={patientEmail}
                  onChange={(e) => setPatientEmail(e.target.value)}
                  placeholder="patient@example.com"
                />
              </div>
              <div>
                <Label htmlFor="patientPhone">Phone</Label>
                <Input
                  id="patientPhone"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="+234 XXX XXX XXXX"
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="patientAddress">Address</Label>
                <Input
                  id="patientAddress"
                  value={patientAddress}
                  onChange={(e) => setPatientAddress(e.target.value)}
                  placeholder="Patient address"
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Invoice Details */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Invoice Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="dueDate">Due Date *</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Services/Items */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Services & Items
              </h3>
              <Button size="sm" variant="outline" onClick={addItem}>
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </Button>
            </div>

            <div className="space-y-2">
              {items.map((item, index) => (
                <Card key={index} className="p-4">
                  <div className="grid grid-cols-12 gap-3 items-end">
                    <div className="col-span-5">
                      <Label>Service/Item Name *</Label>
                      <Input
                        value={item.name}
                        onChange={(e) => updateItem(index, 'name', e.target.value)}
                        placeholder="e.g., Consultation, Lab Test"
                      />
                    </div>
                    <div className="col-span-2">
                      <Label>Quantity</Label>
                      <Input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value) || 1)}
                        min="1"
                      />
                    </div>
                    <div className="col-span-2">
                      <Label>Rate (₦)</Label>
                      <Input
                        type="number"
                        value={item.rate}
                        onChange={(e) => updateItem(index, 'rate', parseFloat(e.target.value) || 0)}
                        min="0"
                      />
                    </div>
                    <div className="col-span-2">
                      <Label>Amount (₦)</Label>
                      <Input
                        type="text"
                        value={item.amount.toLocaleString('en-NG')}
                        disabled
                        className="bg-muted"
                      />
                    </div>
                    <div className="col-span-1">
                      {items.length > 1 && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeItem(index)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <Separator />

          {/* Calculations */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="discount">Discount (%)</Label>
                <Input
                  id="discount"
                  type="number"
                  value={discount}
                  onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                  min="0"
                  max="100"
                />
              </div>
              <div>
                <Label htmlFor="tax">Tax/VAT (%)</Label>
                <Input
                  id="tax"
                  type="number"
                  value={tax}
                  onChange={(e) => setTax(parseFloat(e.target.value) || 0)}
                  min="0"
                  max="100"
                />
              </div>
            </div>

            <Card className="bg-[#1e3a8a]/5 dark:bg-blue-950/30 border-[#1e3a8a]/20 dark:border-blue-800">
              <CardContent className="pt-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-semibold">₦{calculateSubtotal().toLocaleString('en-NG')}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-red-600">
                      <span>Discount ({discount}%):</span>
                      <span className="font-semibold">-₦{((calculateSubtotal() * discount) / 100).toLocaleString('en-NG')}</span>
                    </div>
                  )}
                  {tax > 0 && (
                    <div className="flex justify-between text-[#1e3a8a] dark:text-blue-400">
                      <span>Tax ({tax}%):</span>
                      <span className="font-semibold">+₦{(((calculateSubtotal() - (calculateSubtotal() * discount) / 100) * tax) / 100).toLocaleString('en-NG')}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between text-lg">
                    <span className="font-bold">Total Amount:</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">₦{calculateTotal().toLocaleString('en-NG')}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Notes */}
          <div>
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any additional information or payment instructions"
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-[#1e3a8a] hover:bg-[#1e40af] dark:bg-blue-600 dark:hover:bg-blue-700 text-white">
            <FileText className="h-4 w-4 mr-2" />
            Create Invoice
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// View Invoice Modal
interface ViewInvoiceModalProps {
  open: boolean;
  onClose: () => void;
  invoice: Invoice | null;
}

export function ViewInvoiceModal({ open, onClose, invoice }: ViewInvoiceModalProps) {
  if (!invoice) return null;

  const formatCurrency = (amount: number) => {
    return `₦${amount.toLocaleString('en-NG')}`;
  };

  const getStatusBadge = (status: string) => {
    const configs = {
      paid: { className: 'bg-emerald-500 text-white', icon: CheckCircle, label: 'PAID' },
      pending: { className: 'bg-amber-500 text-white', icon: Clock, label: 'PENDING' },
      overdue: { className: 'bg-red-500 text-white', icon: AlertCircle, label: 'OVERDUE' },
      cancelled: { className: 'bg-gray-500 text-white', icon: X, label: 'CANCELLED' },
      partial: { className: 'bg-blue-500 text-white', icon: DollarSign, label: 'PARTIAL' }
    };

    const config = configs[status as keyof typeof configs] || configs.pending;
    const Icon = config.icon;

    return (
      <Badge className={config.className}>
        <Icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#1e3a8a] dark:text-blue-400" />
            Invoice Details
          </DialogTitle>
          <DialogDescription>
            View complete invoice information and payment details
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold text-[#1e3a8a] dark:text-blue-400 mb-1">{invoice.invoiceNumber}</h2>
              <p className="text-sm text-muted-foreground">Issued by {invoice.issuedBy}</p>
            </div>
            {getStatusBadge(invoice.status)}
          </div>

          <Separator />

          {/* Patient & Date Info */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-muted-foreground">BILL TO</h3>
              <div className="space-y-2">
                <p className="font-bold text-lg">{invoice.patientName}</p>
                <p className="text-sm flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  {invoice.patientId}
                </p>
                {invoice.patientEmail && (
                  <p className="text-sm flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    {invoice.patientEmail}
                  </p>
                )}
                {invoice.patientPhone && (
                  <p className="text-sm flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    {invoice.patientPhone}
                  </p>
                )}
                {invoice.patientAddress && (
                  <p className="text-sm flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    {invoice.patientAddress}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-muted-foreground">INVOICE DETAILS</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Issue Date:</span>
                  <span className="font-semibold">{new Date(invoice.date).toLocaleDateString('en-NG')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Due Date:</span>
                  <span className="font-semibold">{new Date(invoice.dueDate).toLocaleDateString('en-NG')}</span>
                </div>
                {invoice.paymentMethod && (
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Payment Method:</span>
                    <span className="font-semibold">{invoice.paymentMethod}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <Separator />

          {/* Services */}
          <div className="space-y-3">
            <h3 className="font-semibold">SERVICES</h3>
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm">Description</th>
                    <th className="px-4 py-3 text-right text-sm">Qty</th>
                    <th className="px-4 py-3 text-right text-sm">Rate</th>
                    <th className="px-4 py-3 text-right text-sm">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.services.map((service, index) => (
                    <tr key={index} className="border-t">
                      <td className="px-4 py-3">{service.name}</td>
                      <td className="px-4 py-3 text-right">{service.quantity}</td>
                      <td className="px-4 py-3 text-right">{formatCurrency(service.rate)}</td>
                      <td className="px-4 py-3 text-right font-semibold">{formatCurrency(service.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Total */}
          <div className="flex justify-end">
            <Card className="w-80 bg-[#1e3a8a]/5 dark:bg-blue-950/30 border-[#1e3a8a]/20 dark:border-blue-800">
              <CardContent className="pt-4">
                <div className="space-y-2">
                  {invoice.discount && invoice.discount > 0 && (
                    <div className="flex justify-between text-sm text-red-600">
                      <span>Discount ({invoice.discount}%):</span>
                      <span className="font-semibold">-{formatCurrency((invoice.amount * invoice.discount) / 100)}</span>
                    </div>
                  )}
                  {invoice.tax && invoice.tax > 0 && (
                    <div className="flex justify-between text-sm text-[#1e3a8a] dark:text-blue-400">
                      <span>Tax ({invoice.tax}%):</span>
                      <span className="font-semibold">+{formatCurrency((invoice.amount * invoice.tax) / 100)}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between text-lg">
                    <span className="font-bold">Total Amount:</span>
                    <span className="font-bold text-[#1e3a8a] dark:text-blue-400">{formatCurrency(invoice.amount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Paid Amount:</span>
                    <span className="font-semibold text-emerald-600">{formatCurrency(invoice.paidAmount)}</span>
                  </div>
                  {invoice.amount - invoice.paidAmount > 0 && (
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Balance Due:</span>
                      <span className="font-bold text-red-600">{formatCurrency(invoice.amount - invoice.paidAmount)}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold mb-2">NOTES</h3>
                <p className="text-sm text-muted-foreground">{invoice.notes}</p>
              </div>
            </>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Send Invoice Modal
interface SendInvoiceModalProps {
  open: boolean;
  onClose: () => void;
  invoice: Invoice | null;
  onSend: (email: string, message: string) => void;
}

export function SendInvoiceModal({ open, onClose, invoice, onSend }: SendInvoiceModalProps) {
  const [email, setEmail] = useState(invoice?.patientEmail || "");
  const [message, setMessage] = useState(
    `Dear ${invoice?.patientName || 'Patient'},\n\nPlease find attached your invoice (${invoice?.invoiceNumber || ''}) for the amount of ₦${invoice?.amount.toLocaleString('en-NG') || 0}.\n\nKindly make payment by ${invoice?.dueDate ? new Date(invoice.dueDate).toLocaleDateString('en-NG') : 'the due date'}.\n\nThank you for choosing our services.\n\nBest regards,\nAccounts Department`
  );

  const handleSend = () => {
    if (!email) {
      toast.error("Please enter an email address");
      return;
    }
    
    onSend(email, message);
    toast.success("Invoice sent successfully");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Send className="h-5 w-5 text-[#1e3a8a] dark:text-blue-400" />
            Send Invoice
          </DialogTitle>
          <DialogDescription>
            Send invoice {invoice?.invoiceNumber} to patient via email
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label htmlFor="email">Recipient Email *</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="patient@example.com"
            />
          </div>

          <div>
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={8}
              placeholder="Enter message to include with invoice"
            />
          </div>

          <Card className="bg-[#1e3a8a]/5 dark:bg-blue-950/30 border-[#1e3a8a]/20 dark:border-blue-800">
            <CardContent className="pt-4">
              <div className="flex items-start gap-3">
                <FileText className="h-5 w-5 text-[#1e3a8a] dark:text-blue-400 mt-0.5" />
                <div>
                  <p className="font-semibold">{invoice?.invoiceNumber}</p>
                  <p className="text-sm text-muted-foreground">Amount: ₦{invoice?.amount.toLocaleString('en-NG')}</p>
                  <p className="text-sm text-muted-foreground">Patient: {invoice?.patientName}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSend} className="bg-[#1e3a8a] hover:bg-[#1e40af] dark:bg-blue-600 dark:hover:bg-blue-700 text-white">
            <Send className="h-4 w-4 mr-2" />
            Send Invoice
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
