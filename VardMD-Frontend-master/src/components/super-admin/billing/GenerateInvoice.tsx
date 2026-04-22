import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { Checkbox } from "../../ui/checkbox";
import { 
  FileText, 
  Plus,
  Minus,
  Calculator,
  Send,
  Eye,
  Download,
  ArrowLeft,
  Building,
  Calendar,
  CreditCard
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface GenerateInvoiceProps {
  onBack: () => void;
}

interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  total: number;
}

const tenantsList = [
  { id: 'TEN-001', name: 'Lagos General Hospital', email: 'billing@lagosgeneral.com.ng' },
  { id: 'TEN-002', name: 'Victoria Medical Center', email: 'accounts@victoriamed.ng' },
  { id: 'TEN-003', name: 'Abuja Clinic Network', email: 'finance@abujaclinics.com' },
  { id: 'TEN-004', name: 'Port Harcourt Health', email: 'billing@phhealth.ng' }
];

const predefinedItems = [
  { description: 'Telemedicine Basic Plan', rate: 15000 },
  { description: 'Telemedicine Pro Plan', rate: 35000 },
  { description: 'EMR Basic Plan', rate: 45000 },
  { description: 'EMR Enterprise Plan', rate: 85000 },
  { description: 'SMS Notifications Add-on', rate: 5000 },
  { description: 'WhatsApp Integration', rate: 5000 },
  { description: 'Custom Reports', rate: 5000 },
  { description: 'API Access', rate: 5000 },
  { description: 'Staff Training Session', rate: 25000 },
  { description: 'Data Migration Service', rate: 50000 },
  { description: 'Custom Branding', rate: 15000 },
  { description: 'Multi-language Support', rate: 10000 }
];

export function GenerateInvoice({ onBack }: GenerateInvoiceProps) {
  const [invoiceData, setInvoiceData] = useState({
    tenantId: '',
    invoiceNumber: `INV-${Date.now()}`,
    issueDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    billingPeriod: '',
    notes: '',
    terms: 'Payment is due within 30 days of invoice date. Late payments may incur additional charges.',
    discountType: 'none',
    discountValue: 0,
    taxRate: 7.5, // Nigerian VAT
    sendEmail: true,
    saveAsDraft: false
  });

  const [items, setItems] = useState<InvoiceItem[]>([
    {
      id: '1',
      description: '',
      quantity: 1,
      rate: 0,
      total: 0
    }
  ]);

  const handleInvoiceDataChange = (field: string, value: string | number | boolean) => {
    setInvoiceData(prev => ({ ...prev, [field]: value }));
  };

  const handleItemChange = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        if (field === 'quantity' || field === 'rate') {
          updated.total = updated.quantity * updated.rate;
        }
        return updated;
      }
      return item;
    }));
  };

  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      description: '',
      quantity: 1,
      rate: 0,
      total: 0
    };
    setItems(prev => [...prev, newItem]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const selectPredefinedItem = (itemId: string, predefinedItem: typeof predefinedItems[0]) => {
    handleItemChange(itemId, 'description', predefinedItem.description);
    handleItemChange(itemId, 'rate', predefinedItem.rate);
  };

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => sum + item.total, 0);
  };

  const calculateDiscount = () => {
    const subtotal = calculateSubtotal();
    if (invoiceData.discountType === 'percentage') {
      return (subtotal * invoiceData.discountValue) / 100;
    } else if (invoiceData.discountType === 'fixed') {
      return invoiceData.discountValue;
    }
    return 0;
  };

  const calculateTax = () => {
    const subtotal = calculateSubtotal();
    const discount = calculateDiscount();
    return ((subtotal - discount) * invoiceData.taxRate) / 100;
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const discount = calculateDiscount();
    const tax = calculateTax();
    return subtotal - discount + tax;
  };

  const handleGenerateInvoice = () => {
    if (!invoiceData.tenantId) {
      toast.error("Please select a tenant");
      return;
    }

    const validItems = items.filter(item => item.description && item.rate > 0);
    if (validItems.length === 0) {
      toast.error("Please add at least one valid item");
      return;
    }

    // Simulate API call
    const selectedTenant = tenantsList.find(t => t.id === invoiceData.tenantId);
    if (invoiceData.saveAsDraft) {
      toast.success(`Invoice ${invoiceData.invoiceNumber} saved as draft`);
    } else {
      toast.success(`Invoice ${invoiceData.invoiceNumber} generated for ${selectedTenant?.name}`);
      if (invoiceData.sendEmail) {
        toast.success(`Invoice email sent to ${selectedTenant?.email}`);
      }
    }
    onBack();
  };

  const selectedTenant = tenantsList.find(t => t.id === invoiceData.tenantId);

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Billing
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Generate Invoice</h1>
            <p className="text-muted-foreground">Create a new invoice for tenant billing</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Save Template
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Invoice Details */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Invoice Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="tenant">Tenant *</Label>
                <Select value={invoiceData.tenantId} onValueChange={(value) => handleInvoiceDataChange('tenantId', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select tenant" />
                  </SelectTrigger>
                  <SelectContent>
                    {tenantsList.map(tenant => (
                      <SelectItem key={tenant.id} value={tenant.id}>
                        <div className="flex flex-col">
                          <span>{tenant.name}</span>
                          <span className="text-xs text-muted-foreground">{tenant.email}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="invoiceNumber">Invoice Number</Label>
                <Input
                  id="invoiceNumber"
                  value={invoiceData.invoiceNumber}
                  onChange={(e) => handleInvoiceDataChange('invoiceNumber', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="issueDate">Issue Date</Label>
                <Input
                  id="issueDate"
                  type="date"
                  value={invoiceData.issueDate}
                  onChange={(e) => handleInvoiceDataChange('issueDate', e.target.value)}
                />
              </div>
              
              <div>
                <Label htmlFor="dueDate">Due Date</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={invoiceData.dueDate}
                  onChange={(e) => handleInvoiceDataChange('dueDate', e.target.value)}
                />
              </div>
              
              <div>
                <Label htmlFor="billingPeriod">Billing Period</Label>
                <Input
                  id="billingPeriod"
                  value={invoiceData.billingPeriod}
                  onChange={(e) => handleInvoiceDataChange('billingPeriod', e.target.value)}
                  placeholder="Jan 2025"
                />
              </div>
            </div>

            <Separator />

            {/* Invoice Items */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium">Invoice Items</h4>
                <Button onClick={addItem} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Item
                </Button>
              </div>
              
              <div className="space-y-4">
                {items.map((item, index) => (
                  <Card key={item.id} className="p-4">
                    <div className="grid grid-cols-12 gap-4 items-end">
                      <div className="col-span-5">
                        <Label>Description</Label>
                        <div className="flex space-x-2">
                          <Input
                            value={item.description}
                            onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                            placeholder="Service description"
                          />
                          <Select onValueChange={(value) => {
                            const predefined = predefinedItems.find(p => p.description === value);
                            if (predefined) selectPredefinedItem(item.id, predefined);
                          }}>
                            <SelectTrigger className="w-32">
                              <SelectValue placeholder="Quick add" />
                            </SelectTrigger>
                            <SelectContent>
                              {predefinedItems.map(predefined => (
                                <SelectItem key={predefined.description} value={predefined.description}>
                                  {predefined.description}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <div className="col-span-2">
                        <Label>Quantity</Label>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(item.id, 'quantity', parseInt(e.target.value) || 0)}
                          min="1"
                        />
                      </div>
                      
                      <div className="col-span-2">
                        <Label>Rate (₦)</Label>
                        <Input
                          type="number"
                          value={item.rate}
                          onChange={(e) => handleItemChange(item.id, 'rate', parseFloat(e.target.value) || 0)}
                          min="0"
                        />
                      </div>
                      
                      <div className="col-span-2">
                        <Label>Total (₦)</Label>
                        <Input
                          value={item.total.toLocaleString()}
                          readOnly
                          className="bg-gray-50"
                        />
                      </div>
                      
                      <div className="col-span-1">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeItem(item.id)}
                          disabled={items.length === 1}
                          className="w-full"
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <Separator />

            {/* Discount and Tax */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Discount Type</Label>
                <Select value={invoiceData.discountType} onValueChange={(value) => handleInvoiceDataChange('discountType', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Discount</SelectItem>
                    <SelectItem value="percentage">Percentage</SelectItem>
                    <SelectItem value="fixed">Fixed Amount</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {invoiceData.discountType !== 'none' && (
                <div>
                  <Label>Discount Value</Label>
                  <Input
                    type="number"
                    value={invoiceData.discountValue}
                    onChange={(e) => handleInvoiceDataChange('discountValue', parseFloat(e.target.value) || 0)}
                    placeholder={invoiceData.discountType === 'percentage' ? 'Percentage' : 'Amount in ₦'}
                  />
                </div>
              )}
            </div>

            <div>
              <Label htmlFor="taxRate">Tax Rate (%)</Label>
              <Input
                id="taxRate"
                type="number"
                value={invoiceData.taxRate}
                onChange={(e) => handleInvoiceDataChange('taxRate', parseFloat(e.target.value) || 0)}
                step="0.1"
              />
              <p className="text-xs text-muted-foreground mt-1">Nigerian VAT is 7.5%</p>
            </div>

            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={invoiceData.notes}
                onChange={(e) => handleInvoiceDataChange('notes', e.target.value)}
                placeholder="Additional notes for this invoice..."
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="terms">Terms & Conditions</Label>
              <Textarea
                id="terms"
                value={invoiceData.terms}
                onChange={(e) => handleInvoiceDataChange('terms', e.target.value)}
                rows={2}
              />
            </div>
          </CardContent>
        </Card>

        {/* Invoice Summary */}
        <div className="space-y-6">
          {selectedTenant && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-sm">
                  <Building className="h-4 w-4 mr-2" />
                  Bill To
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="font-medium">{selectedTenant.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedTenant.email}</p>
                  <p className="text-xs text-muted-foreground">ID: {selectedTenant.id}</p>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-sm">
                <Calculator className="h-4 w-4 mr-2" />
                Invoice Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm">Subtotal:</span>
                <span className="font-medium">₦{calculateSubtotal().toLocaleString()}</span>
              </div>
              
              {invoiceData.discountType !== 'none' && (
                <div className="flex justify-between text-green-600">
                  <span className="text-sm">
                    Discount ({invoiceData.discountType === 'percentage' ? `${invoiceData.discountValue}%` : 'Fixed'}):
                  </span>
                  <span className="font-medium">-₦{calculateDiscount().toLocaleString()}</span>
                </div>
              )}
              
              <div className="flex justify-between">
                <span className="text-sm">Tax ({invoiceData.taxRate}%):</span>
                <span className="font-medium">₦{calculateTax().toLocaleString()}</span>
              </div>
              
              <Separator />
              
              <div className="flex justify-between">
                <span className="font-medium">Total:</span>
                <span className="font-bold text-lg">₦{calculateTotal().toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Generation Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="sendEmail"
                  checked={invoiceData.sendEmail}
                  onCheckedChange={(checked) => handleInvoiceDataChange('sendEmail', checked)}
                />
                <Label htmlFor="sendEmail" className="text-sm">Email to tenant</Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="saveAsDraft"
                  checked={invoiceData.saveAsDraft}
                  onCheckedChange={(checked) => handleInvoiceDataChange('saveAsDraft', checked)}
                />
                <Label htmlFor="saveAsDraft" className="text-sm">Save as draft</Label>
              </div>
            </CardContent>
          </Card>

          <Button onClick={handleGenerateInvoice} className="w-full" size="lg">
            <FileText className="h-4 w-4 mr-2" />
            {invoiceData.saveAsDraft ? 'Save Draft' : 'Generate Invoice'}
          </Button>
        </div>
      </div>
    </div>
  );
}