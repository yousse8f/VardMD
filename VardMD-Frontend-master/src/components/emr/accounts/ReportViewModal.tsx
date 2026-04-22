import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { Download, Printer, Mail, X, BarChart3, TrendingUp, TrendingDown } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface ReportViewModalProps {
  reportId: string | null;
  reportName: string;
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

export function ReportViewModal({ reportId, reportName, open, onClose }: ReportViewModalProps) {
  if (!reportId) return null;

  const handleDownload = (format: 'pdf' | 'excel' | 'csv') => {
    toast.success(`Downloading ${reportName} as ${format.toUpperCase()}...`);
  };

  const handlePrint = () => {
    toast.success('Opening print preview...');
  };

  const handleEmail = () => {
    toast.success('Opening email dialog...');
  };

  // Mock data based on report type
  const getReportData = () => {
    switch (reportId) {
      case 'revenue-summary':
        return {
          summary: [
            { label: 'Total Revenue', value: 2450000, change: '+12%', trend: 'up' },
            { label: 'Cash Payments', value: 850000, change: '+8%', trend: 'up' },
            { label: 'Card Payments', value: 720000, change: '+15%', trend: 'up' },
            { label: 'Bank Transfers', value: 530000, change: '+5%', trend: 'up' },
            { label: 'HMO Claims', value: 350000, change: '-3%', trend: 'down' }
          ],
          details: [
            { date: '2025-10-21', description: 'Outpatient Services', amount: 125000, method: 'Paystack' },
            { date: '2025-10-21', description: 'Laboratory Tests', amount: 85000, method: 'Cash' },
            { date: '2025-10-20', description: 'Pharmacy Sales', amount: 150000, method: 'Bank Transfer' },
            { date: '2025-10-20', description: 'Imaging Services', amount: 95000, method: 'Card' },
            { date: '2025-10-19', description: 'Consultations', amount: 75000, method: 'Paystack' }
          ]
        };
      
      case 'daily-collections':
        return {
          summary: [
            { label: 'Today\'s Collections', value: 145000, change: '+8%', trend: 'up' },
            { label: 'Cash', value: 45000, change: '+5%', trend: 'up' },
            { label: 'Card/Online', value: 85000, change: '+12%', trend: 'up' },
            { label: 'Bank Transfer', value: 15000, change: '-2%', trend: 'down' }
          ],
          details: [
            { date: '2025-10-22', description: 'Morning Collections', amount: 65000, method: 'Mixed' },
            { date: '2025-10-22', description: 'Afternoon Collections', amount: 80000, method: 'Mixed' },
            { date: '2025-10-21', description: 'Daily Total', amount: 155000, method: 'Mixed' },
            { date: '2025-10-20', description: 'Daily Total', amount: 142000, method: 'Mixed' }
          ]
        };

      case 'invoice-aging':
        return {
          summary: [
            { label: 'Current (0-30 days)', value: 450000, change: '', trend: 'neutral' },
            { label: '31-60 days', value: 250000, change: '', trend: 'neutral' },
            { label: '61-90 days', value: 100000, change: '', trend: 'neutral' },
            { label: 'Over 90 days', value: 50000, change: '', trend: 'neutral' }
          ],
          details: [
            { date: '2025-10-15', description: 'INV-2025-0234 - Adaeze Nwosu', amount: 125000, method: '7 days old' },
            { date: '2025-09-28', description: 'INV-2025-0198 - Chiamaka Obi', amount: 95000, method: '24 days old' },
            { date: '2025-09-10', description: 'INV-2025-0145 - Fatima Abubakar', amount: 150000, method: '42 days old' },
            { date: '2025-08-15', description: 'INV-2025-0098 - Emeka Okafor', amount: 75000, method: '68 days old' }
          ]
        };

      case 'payment-methods':
        return {
          summary: [
            { label: 'Cash', value: 850000, change: '34.7%', trend: 'neutral' },
            { label: 'Card (POS)', value: 650000, change: '26.5%', trend: 'neutral' },
            { label: 'Paystack', value: 520000, change: '21.2%', trend: 'neutral' },
            { label: 'Bank Transfer', value: 430000, change: '17.6%', trend: 'neutral' }
          ],
          details: [
            { date: '2025-10-21', description: 'Cash Transactions', amount: 145000, method: '12 transactions' },
            { date: '2025-10-21', description: 'Card Transactions', amount: 125000, method: '8 transactions' },
            { date: '2025-10-21', description: 'Online Transactions', amount: 95000, method: '6 transactions' },
            { date: '2025-10-21', description: 'Bank Transfers', amount: 85000, method: '4 transactions' }
          ]
        };

      case 'hmo-claims':
        return {
          summary: [
            { label: 'Total Claims', value: 1250000, change: '', trend: 'neutral' },
            { label: 'Approved', value: 850000, change: '68%', trend: 'up' },
            { label: 'Pending', value: 320000, change: '25.6%', trend: 'neutral' },
            { label: 'Rejected', value: 80000, change: '6.4%', trend: 'down' }
          ],
          details: [
            { date: '2025-10-20', description: 'Reliance HMO', amount: 450000, method: 'Approved' },
            { date: '2025-10-18', description: 'Hygeia HMO', amount: 320000, method: 'Pending' },
            { date: '2025-10-15', description: 'Avon HMO', amount: 280000, method: 'Approved' },
            { date: '2025-10-12', description: 'Total Health Trust', amount: 200000, method: 'Approved' }
          ]
        };

      default:
        return {
          summary: [
            { label: 'Total', value: 2450000, change: '+12%', trend: 'up' }
          ],
          details: []
        };
    }
  };

  const reportData = getReportData();

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-[#1e3a8a] dark:text-blue-400" />
            {reportName}
          </DialogTitle>
          <DialogDescription>
            Generated on {new Date().toLocaleDateString('en-NG', { dateStyle: 'full' })}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Summary Section */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {reportData.summary.map((item, index) => (
                <Card key={index} className="border border-slate-200 dark:border-slate-800">
                  <CardContent className="pt-4">
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-sm text-muted-foreground">{item.label}</span>
                      {item.change && (
                        <Badge variant="outline" className={
                          item.trend === 'up' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' :
                          item.trend === 'down' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300' :
                          'bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-300'
                        }>
                          {item.trend === 'up' ? <TrendingUp className="h-3 w-3 mr-1" /> : 
                           item.trend === 'down' ? <TrendingDown className="h-3 w-3 mr-1" /> : null}
                          {item.change}
                        </Badge>
                      )}
                    </div>
                    <p className="text-2xl font-bold text-[#1e3a8a] dark:text-blue-400">
                      {formatCurrency(item.value)}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Separator />

          {/* Details Table */}
          {reportData.details.length > 0 && (
            <div>
              <h3 className="font-semibold mb-4">Detailed Breakdown</h3>
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Details</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reportData.details.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell>{row.date}</TableCell>
                        <TableCell>{row.description}</TableCell>
                        <TableCell className="font-semibold">{formatCurrency(row.amount)}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{row.method}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}

          <Separator />

          {/* Total */}
          <div className="flex justify-end">
            <Card className="w-96 bg-[#1e3a8a]/5 dark:bg-blue-950/30 border-[#1e3a8a]/20 dark:border-blue-800">
              <CardContent className="pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Grand Total:</span>
                  <span className="text-2xl font-bold text-[#1e3a8a] dark:text-blue-400">
                    {formatCurrency(reportData.summary.reduce((sum, item) => sum + item.value, 0))}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            <X className="h-4 w-4 mr-2" />
            Close
          </Button>
          <Button variant="outline" onClick={handleEmail}>
            <Mail className="h-4 w-4 mr-2" />
            Email
          </Button>
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button onClick={() => handleDownload('pdf')} className="bg-[#1e3a8a] hover:bg-[#1e40af] dark:bg-blue-600 dark:hover:bg-blue-700 text-white">
            <Download className="h-4 w-4 mr-2" />
            Download PDF
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
