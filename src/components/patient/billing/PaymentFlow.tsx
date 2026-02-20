import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Separator } from "../../ui/separator";
import { 
  ArrowLeft,
  CreditCard,
  Building,
  Smartphone,
  Wallet,
  CheckCircle,
  AlertCircle,
  Lock,
  Info,
  Download,
  Receipt
} from "lucide-react";

interface PaymentFlowProps {
  onBack: () => void;
  onComplete: () => void;
  invoiceId?: string;
}

type PaymentMethod = 'card' | 'bank' | 'ussd' | 'wallet' | 'insurance';
type PaymentStep = 'select-invoices' | 'select-method' | 'payment-details' | 'confirmation' | 'success';

interface PendingInvoice {
  id: string;
  service: string;
  amount: number;
  patientAmount: number;
  selected: boolean;
}

const mockPendingInvoices: PendingInvoice[] = [
  {
    id: "INV-2025-001",
    service: "Cardiology Consultation - Dr. Adebayo Okafor",
    amount: 20000,
    patientAmount: 6000,
    selected: true
  },
  {
    id: "INV-2025-003",
    service: "Prescription - Lisinopril",
    amount: 12000,
    patientAmount: 4800,
    selected: false
  }
];

const paymentMethods = [
  {
    id: 'card' as PaymentMethod,
    name: 'Debit/Credit Card',
    description: 'Visa, Mastercard, Verve cards',
    icon: CreditCard,
    color: 'text-blue-600',
    popular: true
  },
  {
    id: 'bank' as PaymentMethod,
    name: 'Bank Transfer',
    description: 'Direct bank transfer',
    icon: Building,
    color: 'text-green-600',
    popular: false
  },
  {
    id: 'ussd' as PaymentMethod,
    name: 'USSD',
    description: '*737# and other USSD codes',
    icon: Smartphone,
    color: 'text-purple-600',
    popular: true
  },
  {
    id: 'wallet' as PaymentMethod,
    name: 'Digital Wallet',
    description: 'Paystack Wallet, other wallets',
    icon: Wallet,
    color: 'text-orange-600',
    popular: false
  }
];

const nigerianBanks = [
  'Access Bank', 'Guaranty Trust Bank', 'Zenith Bank', 'First Bank of Nigeria',
  'United Bank for Africa', 'Fidelity Bank', 'Union Bank', 'Stanbic IBTC',
  'Sterling Bank', 'Polaris Bank', 'Wema Bank', 'Ecobank'
];

export function PaymentFlow({ onBack, onComplete, invoiceId }: PaymentFlowProps) {
  const [currentStep, setCurrentStep] = useState<PaymentStep>('select-invoices');
  const [selectedInvoices, setSelectedInvoices] = useState<PendingInvoice[]>(
    mockPendingInvoices.map(inv => ({
      ...inv,
      selected: invoiceId ? inv.id === invoiceId : inv.selected
    }))
  );
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('card');
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    bank: '',
    accountNumber: '',
    phone: '',
    pin: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [saveCard, setSaveCard] = useState(false);
  const [receiptNumber, setReceiptNumber] = useState('');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getTotalAmount = () => {
    return selectedInvoices
      .filter(invoice => invoice.selected)
      .reduce((sum, invoice) => sum + invoice.patientAmount, 0);
  };

  const handleInvoiceToggle = (invoiceId: string) => {
    setSelectedInvoices(prev =>
      prev.map(invoice =>
        invoice.id === invoiceId
          ? { ...invoice, selected: !invoice.selected }
          : invoice
      )
    );
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate Paystack payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Generate mock receipt number
    setReceiptNumber(`REC-2025-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`);
    setIsProcessing(false);
    setCurrentStep('success');
  };

  const renderStepIndicator = () => {
    const steps = [
      { id: 'select-invoices', name: 'Select Invoices', completed: currentStep !== 'select-invoices' },
      { id: 'select-method', name: 'Payment Method', completed: ['payment-details', 'confirmation', 'success'].includes(currentStep) },
      { id: 'payment-details', name: 'Payment Details', completed: ['confirmation', 'success'].includes(currentStep) },
      { id: 'confirmation', name: 'Confirm', completed: currentStep === 'success' },
      { id: 'success', name: 'Complete', completed: false }
    ];

    return (
      <div className="flex items-center justify-between mb-8">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step.completed || currentStep === step.id
                ? 'bg-primary text-primary-foreground' 
                : 'bg-muted text-muted-foreground'
            }`}>
              {step.completed ? <CheckCircle className="h-4 w-4" /> : index + 1}
            </div>
            <span className={`ml-2 text-sm ${
              step.completed || currentStep === step.id ? 'text-foreground' : 'text-muted-foreground'
            }`}>
              {step.name}
            </span>
            {index < steps.length - 1 && (
              <div className={`w-12 h-0.5 ml-4 ${
                step.completed ? 'bg-primary' : 'bg-muted'
              }`} />
            )}
          </div>
        ))}
      </div>
    );
  };

  if (currentStep === 'select-invoices') {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onBack} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Billing
          </Button>
        </div>

        <div>
          <h1 className="flex items-center gap-2">
            <CreditCard className="h-6 w-6" />
            Make Payment
          </h1>
          <p className="text-muted-foreground">Select invoices to pay</p>
        </div>

        {renderStepIndicator()}

        <Card>
          <CardHeader>
            <CardTitle>Outstanding Invoices</CardTitle>
            <CardDescription>Select the invoices you want to pay</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {selectedInvoices.map((invoice) => (
                <div key={invoice.id} className="flex items-center space-x-3 p-4 border rounded-lg">
                  <Checkbox
                    checked={invoice.selected}
                    onCheckedChange={() => handleInvoiceToggle(invoice.id)}
                  />
                  <div className="flex-1">
                    <h4 className="font-medium">{invoice.id}</h4>
                    <p className="text-sm text-muted-foreground">{invoice.service}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{formatCurrency(invoice.patientAmount)}</p>
                    <p className="text-xs text-muted-foreground">Your responsibility</p>
                  </div>
                </div>
              ))}
              
              <Separator />
              
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <span className="text-lg font-medium">Total to Pay</span>
                <span className="text-2xl font-bold text-primary">
                  {formatCurrency(getTotalAmount())}
                </span>
              </div>
            </div>
            
            <Button 
              className="w-full mt-6" 
              onClick={() => setCurrentStep('select-method')}
              disabled={getTotalAmount() === 0}
            >
              Continue to Payment Method
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (currentStep === 'select-method') {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setCurrentStep('select-invoices')} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </div>

        <div>
          <h1>Choose Payment Method</h1>
          <p className="text-muted-foreground">Select how you'd like to pay {formatCurrency(getTotalAmount())}</p>
        </div>

        {renderStepIndicator()}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            return (
              <Card 
                key={method.id}
                className={`cursor-pointer hover:shadow-md transition-shadow ${
                  selectedMethod === method.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedMethod(method.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full bg-muted flex items-center justify-center ${method.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium">{method.name}</h3>
                        {method.popular && (
                          <Badge variant="secondary" className="text-xs">Popular</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{method.description}</p>
                    </div>
                    {selectedMethod === method.id && (
                      <CheckCircle className="h-5 w-5 text-primary" />
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="border-dashed">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="h-4 w-4" />
              Payments are processed securely through Paystack, Nigeria's leading payment platform
            </div>
          </CardContent>
        </Card>

        <Button 
          className="w-full" 
          onClick={() => setCurrentStep('payment-details')}
        >
          Continue to Payment Details
        </Button>
      </div>
    );
  }

  if (currentStep === 'payment-details') {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setCurrentStep('select-method')} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </div>

        <div>
          <h1>Payment Details</h1>
          <p className="text-muted-foreground">Enter your {paymentMethods.find(m => m.id === selectedMethod)?.name} details</p>
        </div>

        {renderStepIndicator()}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {(() => {
                    const method = paymentMethods.find(m => m.id === selectedMethod);
                    if (method?.icon) {
                      const Icon = method.icon;
                      return <Icon className="h-5 w-5" />;
                    }
                    return null;
                  })()}
                  {paymentMethods.find(m => m.id === selectedMethod)?.name} Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedMethod === 'card' && (
                  <>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Card Number</label>
                      <Input
                        placeholder="1234 5678 9012 3456"
                        value={paymentData.cardNumber}
                        onChange={(e) => setPaymentData({...paymentData, cardNumber: e.target.value})}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Expiry Date</label>
                        <Input
                          placeholder="MM/YY"
                          value={paymentData.expiryDate}
                          onChange={(e) => setPaymentData({...paymentData, expiryDate: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">CVV</label>
                        <Input
                          placeholder="123"
                          type="password"
                          value={paymentData.cvv}
                          onChange={(e) => setPaymentData({...paymentData, cvv: e.target.value})}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Cardholder Name</label>
                      <Input
                        placeholder="Name on card"
                        value={paymentData.cardName}
                        onChange={(e) => setPaymentData({...paymentData, cardName: e.target.value})}
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="save-card"
                        checked={saveCard}
                        onCheckedChange={setSaveCard}
                      />
                      <label htmlFor="save-card" className="text-sm">
                        Save this card for future payments (secure)
                      </label>
                    </div>
                  </>
                )}

                {selectedMethod === 'bank' && (
                  <>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Select Bank</label>
                      <Select value={paymentData.bank} onValueChange={(value) => setPaymentData({...paymentData, bank: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose your bank" />
                        </SelectTrigger>
                        <SelectContent>
                          {nigerianBanks.map(bank => (
                            <SelectItem key={bank} value={bank}>{bank}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Account Number</label>
                      <Input
                        placeholder="1234567890"
                        value={paymentData.accountNumber}
                        onChange={(e) => setPaymentData({...paymentData, accountNumber: e.target.value})}
                      />
                    </div>
                  </>
                )}

                {selectedMethod === 'ussd' && (
                  <>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Phone Number</label>
                      <Input
                        placeholder="+234 803 456 7890"
                        value={paymentData.phone}
                        onChange={(e) => setPaymentData({...paymentData, phone: e.target.value})}
                      />
                    </div>
                    <Card className="bg-blue-50 border-blue-200">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-2">
                          <Info className="h-4 w-4 text-blue-600 mt-0.5" />
                          <div className="text-sm text-blue-700">
                            <p className="font-medium mb-1">USSD Payment Instructions:</p>
                            <p>1. You'll receive a USSD code via SMS</p>
                            <p>2. Dial the code on your phone</p>
                            <p>3. Follow the prompts to complete payment</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </>
                )}

                {selectedMethod === 'wallet' && (
                  <>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Wallet PIN</label>
                      <Input
                        placeholder="Enter your wallet PIN"
                        type="password"
                        value={paymentData.pin}
                        onChange={(e) => setPaymentData({...paymentData, pin: e.target.value})}
                      />
                    </div>
                  </>
                )}

                <Button 
                  className="w-full" 
                  onClick={() => setCurrentStep('confirmation')}
                >
                  Review Payment
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Payment Summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Payment Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  {selectedInvoices.filter(inv => inv.selected).map(invoice => (
                    <div key={invoice.id} className="flex justify-between">
                      <span className="text-muted-foreground">{invoice.id}</span>
                      <span>{formatCurrency(invoice.patientAmount)}</span>
                    </div>
                  ))}
                  <Separator />
                  <div className="flex justify-between font-medium">
                    <span>Total Amount</span>
                    <span>{formatCurrency(getTotalAmount())}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 'confirmation') {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setCurrentStep('payment-details')} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </div>

        <div>
          <h1>Confirm Payment</h1>
          <p className="text-muted-foreground">Review your payment details before proceeding</p>
        </div>

        {renderStepIndicator()}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Payment Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment Method</span>
                  <span className="font-medium">{paymentMethods.find(m => m.id === selectedMethod)?.name}</span>
                </div>
                
                {selectedMethod === 'card' && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Card</span>
                    <span>•••• •••• •••• {paymentData.cardNumber.slice(-4)}</span>
                  </div>
                )}
                
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="font-medium text-lg">{formatCurrency(getTotalAmount())}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Invoices Being Paid</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                {selectedInvoices.filter(inv => inv.selected).map(invoice => (
                  <div key={invoice.id} className="flex justify-between">
                    <span className="text-muted-foreground">{invoice.id}</span>
                    <span>{formatCurrency(invoice.patientAmount)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-dashed">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="h-4 w-4" />
              Your payment information is encrypted and secure. This transaction will be processed by Paystack.
            </div>
          </CardContent>
        </Card>

        <Button 
          className="w-full" 
          onClick={handlePayment}
          disabled={isProcessing}
        >
          {isProcessing ? 'Processing Payment...' : `Pay ${formatCurrency(getTotalAmount())}`}
        </Button>
      </div>
    );
  }

  if (currentStep === 'success') {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-green-600 mb-2">Payment Successful!</h1>
          <p className="text-muted-foreground mb-6">
            Your payment of {formatCurrency(getTotalAmount())} has been processed successfully.
          </p>
          
          <Card className="max-w-md mx-auto">
            <CardContent className="p-6">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Receipt Number</span>
                  <span className="font-medium">{receiptNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment Date</span>
                  <span>{new Date().toLocaleDateString('en-NG')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount Paid</span>
                  <span className="font-medium">{formatCurrency(getTotalAmount())}</span>
                </div>
              </div>
              
              <div className="flex gap-2 mt-6">
                <Button variant="outline" className="flex-1 gap-2">
                  <Download className="h-4 w-4" />
                  Download Receipt
                </Button>
                <Button variant="outline" className="flex-1 gap-2">
                  <Receipt className="h-4 w-4" />
                  Email Receipt
                </Button>
              </div>
            </CardContent>
          </Card>
          
          <div className="flex gap-4 justify-center mt-8">
            <Button onClick={onComplete}>
              Back to Billing
            </Button>
            <Button variant="outline" onClick={() => setCurrentStep('select-invoices')}>
              Make Another Payment
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}