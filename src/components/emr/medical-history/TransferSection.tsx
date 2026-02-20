import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../ui/table";
import {
  ArrowRightLeft,
  Building2,
  Bed,
  Eye,
  Calendar,
  Clock,
  User,
  Stethoscope,
  AlertCircle,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { format } from "date-fns";

interface Transfer {
  id: string;
  transferNumber: string;
  transferDate: string;
  transferTime: string;
  fromWard: string;
  fromBed: string;
  toWard: string;
  toBed: string;
  requestedBy: string;
  approvedBy?: string;
  reason: string;
  status: 'Pending' | 'Completed' | 'Cancelled';
  notes?: string;
  completedDate?: string;
}

interface TransferSectionProps {
  patientId: string;
  displayStyle: 'cards' | 'table';
}

export function TransferSection({ patientId, displayStyle }: TransferSectionProps) {
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedTransfer, setSelectedTransfer] = useState<Transfer | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  // Mock current admission for transfer
  const [currentAdmission] = useState({
    admissionNumber: "ADM-2025-001234",
    ward: "Medical Ward B",
    bed: "B-12"
  });

  // Mock transfers data
  const [transfers, setTransfers] = useState<Transfer[]>([
    {
      id: "TRF-001",
      transferNumber: "TRF-2025-000123",
      transferDate: "2025-10-08",
      transferTime: "10:30",
      fromWard: "Emergency Ward",
      fromBed: "ER-05",
      toWard: "Medical Ward B",
      toBed: "B-12",
      requestedBy: "Dr. Adebayo Ogundimu",
      approvedBy: "Nurse Joy Adekunle",
      reason: "Patient stabilized, requires continued monitoring in medical ward",
      status: "Completed",
      completedDate: "2025-10-08",
      notes: "All vitals stable. Patient transferred without complications."
    },
    {
      id: "TRF-002",
      transferNumber: "TRF-2025-000087",
      transferDate: "2025-09-30",
      transferTime: "14:15",
      fromWard: "ICU",
      fromBed: "ICU-03",
      toWard: "Medical Ward A",
      toBed: "A-08",
      requestedBy: "Dr. Emeka Nwankwo",
      approvedBy: "Nurse Grace Obi",
      reason: "Respiratory status improved, downgrade from ICU to general ward",
      status: "Completed",
      completedDate: "2025-09-30",
      notes: "Successfully weaned off ventilator. Ready for general ward care."
    },
    {
      id: "TRF-003",
      transferNumber: "TRF-2025-000065",
      transferDate: "2025-09-22",
      transferTime: "08:45",
      fromWard: "Surgical Ward A",
      fromBed: "A-15",
      toWard: "ICU",
      toBed: "ICU-02",
      requestedBy: "Dr. Chiamaka Obi",
      reason: "Post-operative complications - respiratory distress",
      status: "Completed",
      approvedBy: "Dr. Emeka Nwankwo",
      completedDate: "2025-09-22",
      notes: "Emergency transfer due to respiratory compromise. Now stable in ICU."
    }
  ]);

  const [newTransfer, setNewTransfer] = useState({
    toWard: "",
    toBed: "",
    requestedBy: "",
    reason: "",
    notes: ""
  });

  const handleTransferPatient = () => {
    const transfer: Transfer = {
      id: `TRF-${String(transfers.length + 1).padStart(3, '0')}`,
      transferNumber: `TRF-2025-${String(Math.floor(Math.random() * 10000)).padStart(6, '0')}`,
      transferDate: format(new Date(), 'yyyy-MM-dd'),
      transferTime: format(new Date(), 'HH:mm'),
      fromWard: currentAdmission.ward,
      fromBed: currentAdmission.bed,
      status: 'Completed',
      completedDate: format(new Date(), 'yyyy-MM-dd'),
      ...newTransfer
    };

    setTransfers([transfer, ...transfers]);
    setShowTransferModal(false);
    setNewTransfer({
      toWard: "",
      toBed: "",
      requestedBy: "",
      reason: "",
      notes: ""
    });

    toast.success(
      <div>
        <p className="font-medium">Patient Transferred Successfully</p>
        <p className="text-sm text-muted-foreground">
          Transfer #{transfer.transferNumber} completed
        </p>
      </div>
    );
  };

  const filteredTransfers = transfers.filter(transfer => {
    if (filter === 'all') return true;
    if (filter === 'pending') return transfer.status === 'Pending';
    if (filter === 'completed') return transfer.status === 'Completed';
    return true;
  });

  const getStatusBadge = (status: Transfer['status']) => {
    const variants = {
      'Pending': 'bg-amber-500',
      'Completed': 'bg-green-500',
      'Cancelled': 'bg-red-500'
    };
    return (
      <Badge className={`${variants[status]} text-white`}>
        {status}
      </Badge>
    );
  };

  const wards = [
    "Medical Ward A",
    "Medical Ward B",
    "Surgical Ward A",
    "Surgical Ward B",
    "ICU",
    "Pediatric Ward",
    "Maternity Ward",
    "Emergency Ward"
  ];

  return (
    <Card className="bg-white dark:bg-card border-2 border-muted">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-green-50 dark:bg-green-950/30 flex items-center justify-center border border-green-200 dark:border-green-800">
              <ArrowRightLeft className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <CardTitle>Ward Transfers</CardTitle>
              <CardDescription>
                Patient ward and bed transfer history
              </CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Select value={filter} onValueChange={(v: any) => setFilter(v)}>
              <SelectTrigger className="w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Transfers</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Button
              onClick={() => setShowTransferModal(true)}
              className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-200 font-medium"
            >
              <ArrowRightLeft className="h-4 w-4 mr-2" />
              Transfer Patient
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="bg-muted/30 rounded-lg p-4">
          {currentAdmission && (
            <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-950/30 border-2 border-blue-200 dark:border-blue-800 rounded-lg">
              <div className="flex items-center gap-2">
                <Bed className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                  Current Location: {currentAdmission.ward} - {currentAdmission.bed}
                </span>
              </div>
            </div>
          )}

          {displayStyle === 'cards' ? (
            <div className="space-y-3">
              {filteredTransfers.length === 0 ? (
                <div className="text-center py-12">
                  <ArrowRightLeft className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="font-medium mb-2">No Transfer Records</h3>
                  <p className="text-sm text-muted-foreground">
                    {filter === 'all' 
                      ? 'No transfer history available'
                      : `No ${filter} transfers found`}
                  </p>
                </div>
              ) : (
                filteredTransfers.map((transfer) => (
                  <Card key={transfer.id} className="bg-white dark:bg-card border-2 border-green-300 dark:border-green-700 hover:border-green-400 dark:hover:border-green-600 hover:shadow-md transition-all">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-semibold">
                              {transfer.transferNumber}
                            </h4>
                            {getStatusBadge(transfer.status)}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {format(new Date(transfer.transferDate), 'MMM dd, yyyy')}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {transfer.transferTime}
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedTransfer(transfer);
                            setShowDetailsModal(true);
                          }}
                          className="border-2 border-muted flex-shrink-0"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                      </div>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-3">
                        <div className="flex-1 text-center p-2 bg-red-50 dark:bg-red-950/30 rounded border-2 border-red-200 dark:border-red-800">
                          <p className="text-xs text-muted-foreground mb-1">From</p>
                          <div className="flex items-center justify-center gap-1">
                            <Building2 className="h-3 w-3 text-muted-foreground" />
                            <span className="font-medium text-sm">{transfer.fromWard}</span>
                          </div>
                          <p className="text-xs font-medium mt-1">{transfer.fromBed}</p>
                        </div>
                        
                        <ArrowRight className="h-5 w-5 text-muted-foreground flex-shrink-0 self-center rotate-90 sm:rotate-0" />
                        
                        <div className="flex-1 text-center p-2 bg-green-50 dark:bg-green-950/30 rounded border-2 border-green-200 dark:border-green-800">
                          <p className="text-xs text-muted-foreground mb-1">To</p>
                          <div className="flex items-center justify-center gap-1">
                            <Building2 className="h-3 w-3 text-muted-foreground" />
                            <span className="font-medium text-sm">{transfer.toWard}</span>
                          </div>
                          <p className="text-xs font-medium mt-1">{transfer.toBed}</p>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div>
                          <p className="text-muted-foreground text-xs">Requested By</p>
                          <div className="flex items-center gap-1">
                            <Stethoscope className="h-3 w-3 text-muted-foreground" />
                            <span className="font-medium">{transfer.requestedBy}</span>
                          </div>
                        </div>
                        {transfer.approvedBy && (
                          <div>
                            <p className="text-muted-foreground text-xs">Approved By</p>
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3 text-muted-foreground" />
                              <span className="font-medium">{transfer.approvedBy}</span>
                            </div>
                          </div>
                        )}
                        <div>
                          <p className="text-muted-foreground text-xs">Reason for Transfer</p>
                          <p>{transfer.reason}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <div className="bg-white dark:bg-gray-900 rounded-lg min-w-[800px]">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-b border-gray-200 dark:border-gray-700">
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Transfer #</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Date & Time</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">From</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">To</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Requested By</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Status</TableHead>
                      <TableHead className="text-gray-900 dark:text-gray-100 font-semibold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTransfers.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center text-gray-500 dark:text-gray-400 py-8">
                          No transfer records found
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredTransfers.map((transfer) => (
                        <TableRow key={transfer.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                          <TableCell className="font-medium text-gray-900 dark:text-gray-100">
                            {transfer.transferNumber}
                          </TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">
                            <div className="space-y-1">
                              <p>{format(new Date(transfer.transferDate), 'MMM dd, yyyy')}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">{transfer.transferTime}</p>
                            </div>
                          </TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">
                            <div>
                              <p className="font-medium">{transfer.fromWard}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">{transfer.fromBed}</p>
                            </div>
                          </TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">
                            <div>
                              <p className="font-medium">{transfer.toWard}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">{transfer.toBed}</p>
                            </div>
                          </TableCell>
                          <TableCell className="text-gray-700 dark:text-gray-300">{transfer.requestedBy}</TableCell>
                          <TableCell>{getStatusBadge(transfer.status)}</TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedTransfer(transfer);
                                setShowDetailsModal(true);
                              }}
                              className="text-primary hover:text-primary-hover dark:text-primary-foreground"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </div>
      </CardContent>

      {/* Transfer Patient Modal */}
      <Dialog open={showTransferModal} onOpenChange={setShowTransferModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ArrowRightLeft className="h-5 w-5 text-primary" />
              Transfer Patient
            </DialogTitle>
            <DialogDescription>
              Transfer patient to a different ward or bed
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <Label className="text-muted-foreground">Current Location</Label>
              <div className="flex items-center gap-2 mt-1">
                <Building2 className="h-4 w-4 text-primary" />
                <span className="font-medium">{currentAdmission.ward} - {currentAdmission.bed}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Destination Ward <span className="text-red-500">*</span></Label>
                <Select value={newTransfer.toWard} onValueChange={(v) => setNewTransfer({...newTransfer, toWard: v})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select ward" />
                  </SelectTrigger>
                  <SelectContent>
                    {wards.filter(w => w !== currentAdmission.ward).map(ward => (
                      <SelectItem key={ward} value={ward}>{ward}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Destination Bed <span className="text-red-500">*</span></Label>
                <Input
                  placeholder="e.g., A-15"
                  value={newTransfer.toBed}
                  onChange={(e) => setNewTransfer({...newTransfer, toBed: e.target.value})}
                />
              </div>
            </div>

            <div>
              <Label>Requested By <span className="text-red-500">*</span></Label>
              <Select value={newTransfer.requestedBy} onValueChange={(v) => setNewTransfer({...newTransfer, requestedBy: v})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select staff member" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Dr. Adebayo Ogundimu">Dr. Adebayo Ogundimu</SelectItem>
                  <SelectItem value="Dr. Chiamaka Obi">Dr. Chiamaka Obi</SelectItem>
                  <SelectItem value="Dr. Emeka Nwankwo">Dr. Emeka Nwankwo</SelectItem>
                  <SelectItem value="Nurse Joy Adekunle">Nurse Joy Adekunle</SelectItem>
                  <SelectItem value="Nurse Grace Obi">Nurse Grace Obi</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Reason for Transfer <span className="text-red-500">*</span></Label>
              <Textarea
                placeholder="Enter reason for ward/bed transfer"
                value={newTransfer.reason}
                onChange={(e) => setNewTransfer({...newTransfer, reason: e.target.value})}
                rows={3}
              />
            </div>

            <div>
              <Label>Additional Notes</Label>
              <Textarea
                placeholder="Any special instructions or considerations"
                value={newTransfer.notes}
                onChange={(e) => setNewTransfer({...newTransfer, notes: e.target.value})}
                rows={2}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTransferModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleTransferPatient}
              disabled={!newTransfer.toWard || !newTransfer.toBed || !newTransfer.requestedBy || !newTransfer.reason}
            >
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Transfer Patient
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Transfer Details Modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ArrowRightLeft className="h-5 w-5 text-primary" />
              Transfer Details
            </DialogTitle>
            <DialogDescription>
              Complete transfer record information
            </DialogDescription>
          </DialogHeader>

          {selectedTransfer && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-lg">{selectedTransfer.transferNumber}</h3>
                {getStatusBadge(selectedTransfer.status)}
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Transfer Date & Time</p>
                  <p className="font-medium">
                    {format(new Date(selectedTransfer.transferDate), 'MMM dd, yyyy')} at {selectedTransfer.transferTime}
                  </p>
                </div>
                {selectedTransfer.completedDate && (
                  <div>
                    <p className="text-sm text-muted-foreground">Completed Date</p>
                    <p className="font-medium">{format(new Date(selectedTransfer.completedDate), 'MMM dd, yyyy')}</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                  <Label className="text-muted-foreground text-xs">From</Label>
                  <div className="mt-2">
                    <p className="font-medium">{selectedTransfer.fromWard}</p>
                    <p className="text-sm text-muted-foreground">{selectedTransfer.fromBed}</p>
                  </div>
                </div>

                <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                  <Label className="text-muted-foreground text-xs">To</Label>
                  <div className="mt-2">
                    <p className="font-medium">{selectedTransfer.toWard}</p>
                    <p className="text-sm text-muted-foreground">{selectedTransfer.toBed}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <Label className="text-muted-foreground">Requested By</Label>
                  <p className="mt-1">{selectedTransfer.requestedBy}</p>
                </div>

                {selectedTransfer.approvedBy && (
                  <div>
                    <Label className="text-muted-foreground">Approved By</Label>
                    <p className="mt-1">{selectedTransfer.approvedBy}</p>
                  </div>
                )}

                <div>
                  <Label className="text-muted-foreground">Reason for Transfer</Label>
                  <p className="mt-1">{selectedTransfer.reason}</p>
                </div>

                {selectedTransfer.notes && (
                  <div>
                    <Label className="text-muted-foreground">Additional Notes</Label>
                    <p className="mt-1">{selectedTransfer.notes}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetailsModal(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}