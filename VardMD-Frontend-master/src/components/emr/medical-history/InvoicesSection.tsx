import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Receipt, Eye, Download, CreditCard } from "lucide-react";

interface InvoicesSectionProps {
  patientId: string;
  displayStyle: 'cards' | 'table';
}

export function InvoicesSection({ patientId, displayStyle }: InvoicesSectionProps) {
  const [activeTab, setActiveTab] = useState('unpaid');

  // Mock invoices data
  const invoices = [
    {
      id: "INV-2025-001",
      date: "2025-10-05",
      description: "Consultation & Lab Tests",
      amount: 45000,
      status: "Unpaid" as const,
      dueDate: "2025-10-12"
    },
    {
      id: "INV-2025-002",
      date: "2025-10-01",
      description: "Medication - Antibiotics Course",
      amount: 12500,
      status: "Unpaid" as const,
      dueDate: "2025-10-08"
    },
    {
      id: "INV-2025-003",
      date: "2025-09-20",
      description: "Follow-up Consultation",
      amount: 25000,
      status: "Paid" as const,
      paidDate: "2025-09-22",
      paymentMethod: "Paystack - Card"
    },
    {
      id: "INV-2025-004",
      date: "2025-09-15",
      description: "Chest X-Ray Imaging",
      amount: 18000,
      status: "Paid" as const,
      paidDate: "2025-09-15",
      paymentMethod: "Paystack - Transfer"
    },
    {
      id: "INV-2025-005",
      date: "2025-09-01",
      description: "Annual Health Checkup Package",
      amount: 85000,
      status: "Partially Paid" as const,
      paidAmount: 50000,
      balance: 35000,
      dueDate: "2025-10-01"
    },
    {
      id: "INV-2025-006",
      date: "2025-08-20",
      description: "Emergency Consultation",
      amount: 35000,
      status: "Overdue" as const,
      dueDate: "2025-08-27"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-400';
      case 'Unpaid': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-400';
      case 'Partially Paid': return 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-400';
      case 'Overdue': return 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filterInvoicesByStatus = (status: string) => {
    switch (status) {
      case 'unpaid':
        return invoices.filter(inv => inv.status === 'Unpaid' || inv.status === 'Partially Paid' || inv.status === 'Overdue');
      case 'paid':
        return invoices.filter(inv => inv.status === 'Paid');
      case 'overdue':
        return invoices.filter(inv => inv.status === 'Overdue');
      case 'all':
      default:
        return invoices;
    }
  };

  const formatCurrency = (amount: number) => {
    return `₦${amount.toLocaleString('en-NG')}`;
  };

  const renderTable = (filteredInvoices: typeof invoices) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice #</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Due/Paid Date</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {filteredInvoices.length === 0 ? (
          <TableRow>
            <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
              No invoices found
            </TableCell>
          </TableRow>
        ) : (
          filteredInvoices.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableCell className="font-medium">{invoice.id}</TableCell>
              <TableCell>{new Date(invoice.date).toLocaleDateString('en-NG')}</TableCell>
              <TableCell>{invoice.description}</TableCell>
              <TableCell>
                {invoice.status === 'Partially Paid' ? (
                  <div>
                    <div>{formatCurrency(invoice.amount)}</div>
                    <div className="text-xs text-muted-foreground">
                      Paid: {formatCurrency(invoice.paidAmount!)} | Balance: {formatCurrency(invoice.balance!)}
                    </div>
                  </div>
                ) : (
                  formatCurrency(invoice.amount)
                )}
              </TableCell>
              <TableCell>
                <Badge className={getStatusColor(invoice.status)}>{invoice.status}</Badge>
              </TableCell>
              <TableCell>
                {invoice.status === 'Paid' 
                  ? `Paid: ${new Date(invoice.paidDate!).toLocaleDateString('en-NG')}`
                  : invoice.dueDate 
                    ? `Due: ${new Date(invoice.dueDate).toLocaleDateString('en-NG')}`
                    : '-'
                }
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end space-x-2">
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                  {(invoice.status === 'Unpaid' || invoice.status === 'Partially Paid' || invoice.status === 'Overdue') && (
                    <Button variant="default" size="sm">
                      <CreditCard className="h-4 w-4 mr-1" />
                      Pay
                    </Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );

  const renderCards = (filteredInvoices: typeof invoices) => (
    <div className="space-y-3">
      {filteredInvoices.length === 0 ? (
        <div className="text-center text-muted-foreground py-8">
          No invoices found
        </div>
      ) : (
        filteredInvoices.map((invoice) => (
          <div
            key={invoice.id}
            className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-start space-x-3 flex-1">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Receipt className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium">{invoice.id}</h4>
                  <Badge className={getStatusColor(invoice.status)}>{invoice.status}</Badge>
                </div>
                <p className="text-sm mb-2">{invoice.description}</p>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span>Date: {new Date(invoice.date).toLocaleDateString('en-NG', { 
                    month: 'short', 
                    day: 'numeric',
                    year: 'numeric'
                  })}</span>
                  {invoice.status === 'Paid' && invoice.paidDate && (
                    <span>Paid: {new Date(invoice.paidDate).toLocaleDateString('en-NG', { 
                      month: 'short', 
                      day: 'numeric'
                    })}</span>
                  )}
                  {(invoice.status === 'Unpaid' || invoice.status === 'Overdue' || invoice.status === 'Partially Paid') && invoice.dueDate && (
                    <span className={invoice.status === 'Overdue' ? 'text-red-600 dark:text-red-400' : ''}>
                      Due: {new Date(invoice.dueDate).toLocaleDateString('en-NG', { 
                        month: 'short', 
                        day: 'numeric'
                      })}
                    </span>
                  )}
                  {invoice.status === 'Paid' && invoice.paymentMethod && (
                    <span>via {invoice.paymentMethod}</span>
                  )}
                </div>
                {invoice.status === 'Partially Paid' && (
                  <div className="mt-2 text-sm">
                    <span className="text-muted-foreground">Paid: </span>
                    <span className="font-medium">{formatCurrency(invoice.paidAmount!)}</span>
                    <span className="text-muted-foreground"> | Balance: </span>
                    <span className="font-medium text-red-600 dark:text-red-400">{formatCurrency(invoice.balance!)}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="text-right mr-4">
                <p className="font-semibold">{formatCurrency(invoice.amount)}</p>
              </div>
              <Button variant="ghost" size="sm">
                <Eye className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
              {(invoice.status === 'Unpaid' || invoice.status === 'Partially Paid' || invoice.status === 'Overdue') && (
                <Button variant="default" size="sm">
                  <CreditCard className="h-4 w-4 mr-1" />
                  Pay
                </Button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2">
          <Receipt className="h-5 w-5 text-primary" />
          <CardTitle>Patient Invoices</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-4">
            <TabsTrigger value="unpaid">
              Unpaid ({invoices.filter(inv => inv.status === 'Unpaid' || inv.status === 'Partially Paid' || inv.status === 'Overdue').length})
            </TabsTrigger>
            <TabsTrigger value="overdue">
              Overdue ({invoices.filter(inv => inv.status === 'Overdue').length})
            </TabsTrigger>
            <TabsTrigger value="paid">
              Paid ({invoices.filter(inv => inv.status === 'Paid').length})
            </TabsTrigger>
            <TabsTrigger value="all">
              All ({invoices.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="unpaid">
            {displayStyle === 'table' 
              ? renderTable(filterInvoicesByStatus('unpaid'))
              : renderCards(filterInvoicesByStatus('unpaid'))
            }
          </TabsContent>

          <TabsContent value="overdue">
            {displayStyle === 'table' 
              ? renderTable(filterInvoicesByStatus('overdue'))
              : renderCards(filterInvoicesByStatus('overdue'))
            }
          </TabsContent>

          <TabsContent value="paid">
            {displayStyle === 'table' 
              ? renderTable(filterInvoicesByStatus('paid'))
              : renderCards(filterInvoicesByStatus('paid'))
            }
          </TabsContent>

          <TabsContent value="all">
            {displayStyle === 'table' 
              ? renderTable(filterInvoicesByStatus('all'))
              : renderCards(filterInvoicesByStatus('all'))
            }
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
