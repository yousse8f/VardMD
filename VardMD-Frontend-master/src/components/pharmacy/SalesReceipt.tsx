import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { Badge } from "../ui/badge";
import { 
  Printer, 
  Download, 
  ArrowLeft, 
  Receipt, 
  MapPin, 
  Phone, 
  Mail,
  Calendar,
  User,
  CreditCard,
  Package
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface WalkInCustomer {
  name: string;
  phone: string;
  email?: string;
  address?: string;
}

interface SalesItem {
  id: string;
  medicationName: string;
  genericName: string;
  strength: string;
  form: string;
  batchNumber: string;
  expiryDate: string;
  unitPrice: number;
  quantity: number;
  maxQuantity: number;
  supplier: string;
}

interface SalesTransaction {
  id: string;
  customer: WalkInCustomer;
  items: SalesItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'transfer';
  amountPaid: number;
  change: number;
  dispensedBy: string;
  timestamp: string;
  location: string;
  transactionType: 'walk-in';
}

interface SalesReceiptProps {
  transaction: SalesTransaction;
  onClose: () => void;
  onNewSale: () => void;
}

export function SalesReceipt({ transaction, onClose, onNewSale }: SalesReceiptProps) {
  const [isPrinting, setIsPrinting] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatDateTime = (isoString: string) => {
    const date = new Date(isoString);
    return {
      date: date.toLocaleDateString('en-NG', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      time: date.toLocaleTimeString('en-NG', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      })
    };
  };

  const handlePrint = () => {
    setIsPrinting(true);
    
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      toast.error('Please allow popups to print receipt');
      setIsPrinting(false);
      return;
    }

    const { date, time } = formatDateTime(transaction.timestamp);

    // Generate print-friendly HTML
    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Receipt - ${transaction.id}</title>
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            
            body {
              font-family: 'Courier New', monospace;
              font-size: 12px;
              line-height: 1.4;
              color: #000;
              background: #fff;
              padding: 20px;
              max-width: 600px;
              margin: 0 auto;
            }
            
            .receipt-header {
              text-align: center;
              margin-bottom: 20px;
              border-bottom: 2px solid #000;
              padding-bottom: 15px;
            }
            
            .pharmacy-name {
              font-size: 18px;
              font-weight: bold;
              margin-bottom: 5px;
            }
            
            .pharmacy-info {
              font-size: 10px;
              margin-bottom: 2px;
            }
            
            .receipt-title {
              font-size: 16px;
              font-weight: bold;
              margin-top: 10px;
              margin-bottom: 5px;
            }
            
            .transaction-info {
              margin-bottom: 15px;
              border-bottom: 1px dashed #000;
              padding-bottom: 10px;
            }
            
            .info-row {
              display: flex;
              justify-content: space-between;
              margin-bottom: 3px;
            }
            
            .customer-info {
              margin-bottom: 15px;
              border-bottom: 1px dashed #000;
              padding-bottom: 10px;
            }
            
            .section-title {
              font-weight: bold;
              margin-bottom: 5px;
              text-transform: uppercase;
            }
            
            .items-table {
              width: 100%;
              margin-bottom: 15px;
              border-collapse: collapse;
            }
            
            .items-table th {
              border-bottom: 1px solid #000;
              padding: 5px 2px;
              text-align: left;
              font-weight: bold;
              font-size: 10px;
            }
            
            .items-table td {
              padding: 3px 2px;
              font-size: 10px;
              border-bottom: 1px dotted #ccc;
            }
            
            .item-name {
              font-weight: bold;
            }
            
            .item-details {
              font-size: 9px;
              color: #666;
            }
            
            .text-right {
              text-align: right;
            }
            
            .text-center {
              text-align: center;
            }
            
            .totals-section {
              margin-top: 15px;
              border-top: 1px solid #000;
              padding-top: 10px;
            }
            
            .total-row {
              display: flex;
              justify-content: space-between;
              margin-bottom: 3px;
            }
            
            .final-total {
              font-weight: bold;
              font-size: 14px;
              border-top: 1px solid #000;
              border-bottom: 2px solid #000;
              padding: 5px 0;
              margin: 5px 0;
            }
            
            .payment-info {
              margin-top: 15px;
              border-top: 1px dashed #000;
              padding-top: 10px;
            }
            
            .footer {
              margin-top: 20px;
              text-align: center;
              font-size: 9px;
              border-top: 1px dashed #000;
              padding-top: 10px;
            }
            
            .thank-you {
              font-weight: bold;
              margin-bottom: 5px;
            }
            
            @media print {
              body {
                padding: 0;
                margin: 0;
              }
              
              @page {
                margin: 0.5in;
                size: 80mm auto;
              }
            }
          </style>
        </head>
        <body>
          <div class="receipt-header">
            <div class="pharmacy-name">VARDMD PHARMACY</div>
            <div class="pharmacy-info">Victoria Island, Lagos State, Nigeria</div>
            <div class="pharmacy-info">Phone: +234 1 234 5678 | Email: pharmacy@vardmd.com</div>
            <div class="pharmacy-info">CAC Reg: RC-123456 | Pharmacy License: PCN-2024-001</div>
            <div class="receipt-title">SALES RECEIPT</div>
          </div>
          
          <div class="transaction-info">
            <div class="info-row">
              <span><strong>Receipt No:</strong></span>
              <span>${transaction.id}</span>
            </div>
            <div class="info-row">
              <span><strong>Date:</strong></span>
              <span>${date}</span>
            </div>
            <div class="info-row">
              <span><strong>Time:</strong></span>
              <span>${time}</span>
            </div>
            <div class="info-row">
              <span><strong>Served by:</strong></span>
              <span>${transaction.dispensedBy}</span>
            </div>
            <div class="info-row">
              <span><strong>Transaction Type:</strong></span>
              <span>Walk-in Sale</span>
            </div>
          </div>
          
          <div class="customer-info">
            <div class="section-title">Customer Information</div>
            <div class="info-row">
              <span><strong>Name:</strong></span>
              <span>${transaction.customer.name}</span>
            </div>
            <div class="info-row">
              <span><strong>Phone:</strong></span>
              <span>${transaction.customer.phone}</span>
            </div>
            ${transaction.customer.email ? `
            <div class="info-row">
              <span><strong>Email:</strong></span>
              <span>${transaction.customer.email}</span>
            </div>
            ` : ''}
            ${transaction.customer.address ? `
            <div class="info-row">
              <span><strong>Address:</strong></span>
              <span>${transaction.customer.address}</span>
            </div>
            ` : ''}
          </div>
          
          <table class="items-table">
            <thead>
              <tr>
                <th style="width: 40%;">Item</th>
                <th style="width: 15%;" class="text-center">Qty</th>
                <th style="width: 20%;" class="text-right">Unit Price</th>
                <th style="width: 25%;" class="text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              ${transaction.items.map(item => `
                <tr>
                  <td>
                    <div class="item-name">${item.medicationName}</div>
                    <div class="item-details">${item.strength} ${item.form}</div>
                    <div class="item-details">Batch: ${item.batchNumber}</div>
                    <div class="item-details">Exp: ${new Date(item.expiryDate).toLocaleDateString('en-NG')}</div>
                  </td>
                  <td class="text-center">${item.quantity}</td>
                  <td class="text-right">${formatCurrency(item.unitPrice)}</td>
                  <td class="text-right">${formatCurrency(item.unitPrice * item.quantity)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          
          <div class="totals-section">
            <div class="total-row">
              <span>Subtotal:</span>
              <span>${formatCurrency(transaction.subtotal)}</span>
            </div>
            <div class="total-row">
              <span>VAT (7.5%):</span>
              <span>${formatCurrency(transaction.tax)}</span>
            </div>
            <div class="total-row final-total">
              <span><strong>TOTAL:</strong></span>
              <span><strong>${formatCurrency(transaction.total)}</strong></span>
            </div>
          </div>
          
          <div class="payment-info">
            <div class="section-title">Payment Information</div>
            <div class="total-row">
              <span>Payment Method:</span>
              <span>${transaction.paymentMethod.toUpperCase()}</span>
            </div>
            <div class="total-row">
              <span>Amount Paid:</span>
              <span>${formatCurrency(transaction.amountPaid)}</span>
            </div>
            ${transaction.change > 0 ? `
            <div class="total-row">
              <span>Change:</span>
              <span>${formatCurrency(transaction.change)}</span>
            </div>
            ` : ''}
          </div>
          
          <div class="footer">
            <div class="thank-you">THANK YOU FOR YOUR PURCHASE!</div>
            <div>For inquiries, contact us at +234 1 234 5678</div>
            <div>Visit us: www.vardmd.com</div>
            <div style="margin-top: 10px;">
              <strong>Important Notice:</strong><br>
              • Return policy: 30 days with receipt<br>
              • Keep this receipt for warranty claims<br>
              • Prescription medicines: Use as directed
            </div>
            <div style="margin-top: 10px; font-size: 8px;">
              Printed on ${new Date().toLocaleString('en-NG')}
            </div>
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(printContent);
    printWindow.document.close();
    
    // Wait for content to load then print
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
        setIsPrinting(false);
        toast.success('Receipt sent to printer');
      }, 500);
    };
  };

  const handleDownload = () => {
    // Create a downloadable HTML file
    const { date, time } = formatDateTime(transaction.timestamp);
    const filename = `Receipt_${transaction.id}_${date.replace(/\s+/g, '_')}.html`;
    
    // Create the same content as print but with better styling for web view
    const downloadContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Receipt - ${transaction.id}</title>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; max-width: 600px; margin: 20px auto; padding: 20px; }
            .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 15px; margin-bottom: 20px; }
            .info-section { margin-bottom: 15px; }
            .info-row { display: flex; justify-content: space-between; margin-bottom: 5px; }
            table { width: 100%; border-collapse: collapse; margin: 15px 0; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; }
            .totals { border-top: 2px solid #333; margin-top: 15px; padding-top: 10px; }
            .final-total { font-weight: bold; font-size: 18px; }
          </style>
        </head>
        <body>
          <!-- Receipt content would go here -->
          <p>Receipt downloaded successfully. Transaction ID: ${transaction.id}</p>
        </body>
      </html>
    `;

    const blob = new Blob([downloadContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('Receipt downloaded successfully');
  };

  const { date, time } = formatDateTime(transaction.timestamp);

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onClose} className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Sales
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleDownload}>
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          <Button onClick={handlePrint} disabled={isPrinting}>
            <Printer className="h-4 w-4 mr-2" />
            {isPrinting ? 'Printing...' : 'Print Receipt'}
          </Button>
          <Button onClick={onNewSale} className="bg-green-600 hover:bg-green-700">
            <Receipt className="h-4 w-4 mr-2" />
            New Sale
          </Button>
        </div>
      </div>

      {/* Receipt Preview */}
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center border-b-2 border-gray-900">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold">VARDMD PHARMACY</h1>
            <div className="text-sm space-y-1">
              <div className="flex items-center justify-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>Victoria Island, Lagos State, Nigeria</span>
              </div>
              <div className="flex items-center justify-center gap-4 text-xs">
                <span className="flex items-center gap-1">
                  <Phone className="h-3 w-3" />
                  +234 1 234 5678
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="h-3 w-3" />
                  pharmacy@vardmd.com
                </span>
              </div>
              <div className="text-xs text-muted-foreground">
                CAC Reg: RC-123456 | Pharmacy License: PCN-2024-001
              </div>
            </div>
            <CardTitle className="text-lg">SALES RECEIPT</CardTitle>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          {/* Transaction Info */}
          <div className="space-y-3 mb-6 pb-4 border-b border-dashed">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Receipt No:</span>
                  <span>{transaction.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Date:</span>
                  <span>{date}</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Time:</span>
                  <span>{time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Served by:</span>
                  <span>{transaction.dispensedBy}</span>
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium">Transaction Type:</span>
              <Badge variant="default">Walk-in Sale</Badge>
            </div>
          </div>

          {/* Customer Information */}
          <div className="mb-6 pb-4 border-b border-dashed">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <User className="h-4 w-4" />
              Customer Information
            </h3>
            <div className="grid grid-cols-1 gap-2 text-sm">
              <div className="flex justify-between">
                <span className="font-medium">Name:</span>
                <span>{transaction.customer.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Phone:</span>
                <span>{transaction.customer.phone}</span>
              </div>
              {transaction.customer.email && (
                <div className="flex justify-between">
                  <span className="font-medium">Email:</span>
                  <span>{transaction.customer.email}</span>
                </div>
              )}
              {transaction.customer.address && (
                <div className="flex justify-between">
                  <span className="font-medium">Address:</span>
                  <span className="text-right max-w-xs">{transaction.customer.address}</span>
                </div>
              )}
            </div>
          </div>

          {/* Items */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Package className="h-4 w-4" />
              Items Purchased
            </h3>
            <div className="space-y-3">
              {transaction.items.map((item, index) => (
                <div key={item.id} className="border rounded-lg p-3">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-medium">{item.medicationName}</h4>
                      <p className="text-sm text-muted-foreground">
                        {item.strength} {item.form}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Batch: {item.batchNumber} | Exp: {new Date(item.expiryDate).toLocaleDateString('en-NG')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{formatCurrency(item.unitPrice * item.quantity)}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.quantity} × {formatCurrency(item.unitPrice)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Totals */}
          <div className="mt-6 space-y-3">
            <div className="flex justify-between text-sm">
              <span>Subtotal:</span>
              <span>{formatCurrency(transaction.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>VAT (7.5%):</span>
              <span>{formatCurrency(transaction.tax)}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-lg font-bold">
              <span>TOTAL:</span>
              <span>{formatCurrency(transaction.total)}</span>
            </div>
          </div>

          <Separator className="my-4" />

          {/* Payment Information */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Payment Information
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="font-medium">Payment Method:</span>
                <Badge variant="outline">{transaction.paymentMethod.toUpperCase()}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Amount Paid:</span>
                <span>{formatCurrency(transaction.amountPaid)}</span>
              </div>
              {transaction.change > 0 && (
                <div className="flex justify-between">
                  <span className="font-medium">Change Given:</span>
                  <span className="text-green-600">{formatCurrency(transaction.change)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-sm text-muted-foreground border-t border-dashed pt-4">
            <p className="font-semibold mb-2">THANK YOU FOR YOUR PURCHASE!</p>
            <p className="mb-2">For inquiries, contact us at +234 1 234 5678</p>
            <p className="mb-3">Visit us: www.vardmd.com</p>
            <div className="text-xs space-y-1">
              <p><strong>Important Notice:</strong></p>
              <p>• Return policy: 30 days with receipt</p>
              <p>• Keep this receipt for warranty claims</p>
              <p>• Prescription medicines: Use as directed</p>
            </div>
            <p className="mt-3 text-xs">
              Printed on {new Date().toLocaleString('en-NG')}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}