import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Separator } from "../../ui/separator";
import {
  Pill,
  Plus,
  Search,
  Eye,
  Download,
  Clock,
  CheckCircle,
  XCircle,
  Calendar,
  User,
  AlertCircle,
  FileText,
  Printer
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { OrderDrugsModal } from "../modals/OrderDrugsModal";
import { getPatientImage } from "../../../utils/patientImages";

interface Medication {
  drugName: string;
  dosage: string;
  frequency: string;
  duration: string;
  route: string;
  instructions?: string;
}

interface Prescription {
  id: string;
  prescriptionId: string;
  patientName: string;
  patientId: string;
  dateIssued: string;
  status: 'active' | 'dispensed' | 'expired' | 'cancelled';
  medications: Medication[];
  diagnosis: string;
  pharmacyNotes?: string;
  dispensedDate?: string;
  dispensedBy?: string;
  expiryDate: string;
  refillsAllowed: number;
  refillsRemaining: number;
}

const mockPrescriptions: Prescription[] = [
  {
    id: 'RX001',
    prescriptionId: 'RX-2025-10-001',
    patientName: 'Adaeze Nwosu',
    patientId: 'PT-2024-0234',
    dateIssued: '2025-10-15T10:30:00',
    status: 'active',
    diagnosis: 'Hypertension, Type 2 Diabetes',
    expiryDate: '2025-11-15',
    refillsAllowed: 2,
    refillsRemaining: 2,
    medications: [
      {
        drugName: 'Amlodipine',
        dosage: '5mg',
        frequency: 'Once daily',
        duration: '30 days',
        route: 'Oral',
        instructions: 'Take in the morning with food'
      },
      {
        drugName: 'Metformin',
        dosage: '500mg',
        frequency: 'Twice daily',
        duration: '30 days',
        route: 'Oral',
        instructions: 'Take with meals to reduce stomach upset'
      }
    ]
  },
  {
    id: 'RX002',
    prescriptionId: 'RX-2025-10-002',
    patientName: 'Ibrahim Yusuf',
    patientId: 'PT-2024-0123',
    dateIssued: '2025-10-14T14:20:00',
    status: 'dispensed',
    diagnosis: 'Upper Respiratory Tract Infection',
    expiryDate: '2025-10-21',
    refillsAllowed: 0,
    refillsRemaining: 0,
    dispensedDate: '2025-10-14T16:30:00',
    dispensedBy: 'Pharmacist Aisha Mohammed',
    medications: [
      {
        drugName: 'Amoxicillin',
        dosage: '500mg',
        frequency: 'Three times daily',
        duration: '7 days',
        route: 'Oral',
        instructions: 'Complete the full course even if symptoms improve'
      },
      {
        drugName: 'Paracetamol',
        dosage: '500mg',
        frequency: 'Every 6 hours as needed',
        duration: '7 days',
        route: 'Oral',
        instructions: 'For fever and pain relief. Do not exceed 4g per day'
      }
    ]
  },
  {
    id: 'RX003',
    prescriptionId: 'RX-2025-09-028',
    patientName: 'Chiamaka Okafor',
    patientId: 'PT-2024-0891',
    dateIssued: '2025-09-28T11:15:00',
    status: 'expired',
    diagnosis: 'Migraine',
    expiryDate: '2025-10-12',
    refillsAllowed: 1,
    refillsRemaining: 0,
    dispensedDate: '2025-09-28T15:00:00',
    dispensedBy: 'Pharmacist Chinedu Okeke',
    medications: [
      {
        drugName: 'Sumatriptan',
        dosage: '50mg',
        frequency: 'As needed',
        duration: '14 days',
        route: 'Oral',
        instructions: 'Take at onset of migraine. May repeat after 2 hours if needed'
      }
    ]
  },
  {
    id: 'RX004',
    prescriptionId: 'RX-2025-10-003',
    patientName: 'Musa Abdullahi',
    patientId: 'PT-2024-0567',
    dateIssued: '2025-10-15T09:00:00',
    status: 'active',
    diagnosis: 'Gastroesophageal Reflux Disease (GERD)',
    expiryDate: '2025-11-15',
    refillsAllowed: 3,
    refillsRemaining: 3,
    medications: [
      {
        drugName: 'Omeprazole',
        dosage: '20mg',
        frequency: 'Once daily',
        duration: '30 days',
        route: 'Oral',
        instructions: 'Take 30 minutes before breakfast'
      }
    ]
  }
];

export function DoctorPrescriptions() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [showNewPrescriptionModal, setShowNewPrescriptionModal] = useState(false);

  const filteredPrescriptions = mockPrescriptions.filter(rx => {
    const matchesSearch = 
      rx.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rx.prescriptionId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rx.diagnosis.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || rx.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const configs = {
      active: { 
        variant: 'default' as const, 
        className: 'bg-green-500 hover:bg-green-600 dark:bg-green-600',
        icon: CheckCircle
      },
      dispensed: { 
        variant: 'default' as const, 
        className: 'bg-blue-500 hover:bg-blue-600 dark:bg-blue-600',
        icon: Pill
      },
      expired: { 
        variant: 'outline' as const, 
        className: 'text-muted-foreground',
        icon: Clock
      },
      cancelled: { 
        variant: 'destructive' as const, 
        className: '',
        icon: XCircle
      }
    };
    
    const config = configs[status as keyof typeof configs] || configs.active;
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className={config.className}>
        <Icon className="h-3 w-3 mr-1" />
        {status.toUpperCase()}
      </Badge>
    );
  };

  const handlePrintPrescription = (prescription: Prescription) => {
    toast.success(`Printing prescription ${prescription.prescriptionId}`);
  };

  const handleDownloadPrescription = (prescription: Prescription) => {
    toast.success(`Downloading prescription ${prescription.prescriptionId}`);
  };

  const handleCancelPrescription = (prescription: Prescription) => {
    toast.success(`Prescription ${prescription.prescriptionId} cancelled`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <Pill className="h-6 w-6 text-primary" />
            Prescriptions
          </h2>
          <p className="text-muted-foreground mt-1">
            Manage patient prescriptions and medications
          </p>
        </div>
        <Button onClick={() => setShowNewPrescriptionModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Prescription
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm text-blue-600 dark:text-blue-400">Total Today</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{mockPrescriptions.length}</p>
            <p className="text-sm text-muted-foreground mt-1">All prescriptions</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span className="text-sm text-amber-600 dark:text-amber-400">Waiting</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {mockPrescriptions.filter(rx => rx.status === 'active').length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">To be dispensed</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/50 dark:to-purple-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Pill className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm text-purple-600 dark:text-purple-400">In Progress</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {mockPrescriptions.filter(rx => 
                rx.status === 'dispensed' && 
                rx.dispensedDate && 
                new Date(rx.dispensedDate).toDateString() === new Date().toDateString()
              ).length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Being processed</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/50 dark:to-emerald-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm text-emerald-600 dark:text-emerald-400">Completed</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {mockPrescriptions.filter(rx => rx.status === 'dispensed').length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Today</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by patient name, prescription ID, or diagnosis..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prescriptions</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="dispensed">Dispensed</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Prescriptions List */}
      <div className="space-y-4">
        {filteredPrescriptions.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Pill className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">No prescriptions match your criteria</p>
            </CardContent>
          </Card>
        ) : (
          filteredPrescriptions.map((prescription) => (
            <Card key={prescription.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="flex-1 space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={getPatientImage(prescription.patientName)} />
                          <AvatarFallback>
                            {prescription.patientName.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold text-lg">{prescription.patientName}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <p className="text-sm text-muted-foreground">{prescription.patientId}</p>
                            <span className="text-muted-foreground">•</span>
                            <p className="text-sm text-muted-foreground">{prescription.prescriptionId}</p>
                          </div>
                        </div>
                      </div>
                      {getStatusBadge(prescription.status)}
                    </div>

                    {/* Diagnosis */}
                    <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
                      <p className="text-sm text-muted-foreground mb-1">Diagnosis:</p>
                      <p className="font-medium text-blue-900 dark:text-blue-100">{prescription.diagnosis}</p>
                    </div>

                    {/* Medications */}
                    <div className="space-y-2">
                      <p className="font-medium">Medications ({prescription.medications.length}):</p>
                      <div className="space-y-2">
                        {prescription.medications.map((med, idx) => (
                          <div key={idx} className="p-3 border rounded-lg bg-muted/30">
                            <div className="flex items-start justify-between gap-2 flex-wrap">
                              <div className="flex-1">
                                <p className="font-medium">
                                  {med.drugName} - {med.dosage}
                                </p>
                                <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                                  <span className="text-muted-foreground">
                                    {med.frequency} • {med.duration} • {med.route}
                                  </span>
                                </div>
                                {med.instructions && (
                                  <p className="text-sm text-muted-foreground mt-2 italic">
                                    📝 {med.instructions}
                                  </p>
                                )}
                              </div>
                              <Badge variant="outline" className="shrink-0">
                                <Pill className="h-3 w-3 mr-1" />
                                {med.route}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    {/* Meta Info */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Date Issued</p>
                        <p className="font-medium flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(prescription.dateIssued).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Expiry Date</p>
                        <p className="font-medium flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {new Date(prescription.expiryDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Refills</p>
                        <p className="font-medium">
                          {prescription.refillsRemaining} of {prescription.refillsAllowed} remaining
                        </p>
                      </div>
                      {prescription.dispensedDate && (
                        <>
                          <div>
                            <p className="text-muted-foreground">Dispensed</p>
                            <p className="font-medium flex items-center gap-1">
                              <CheckCircle className="h-3 w-3 text-green-500" />
                              {new Date(prescription.dispensedDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="md:col-span-2">
                            <p className="text-muted-foreground">Dispensed By</p>
                            <p className="font-medium flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {prescription.dispensedBy}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex lg:flex-col gap-2 lg:min-w-[140px]">
                    <Button 
                      variant="outline" 
                      className="flex-1 lg:flex-none"
                      onClick={() => setSelectedPrescription(prescription)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex-1 lg:flex-none"
                      onClick={() => handlePrintPrescription(prescription)}
                    >
                      <Printer className="h-4 w-4 mr-2" />
                      Print
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex-1 lg:flex-none"
                      onClick={() => handleDownloadPrescription(prescription)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      PDF
                    </Button>
                    {prescription.status === 'active' && (
                      <Button 
                        variant="destructive" 
                        className="flex-1 lg:flex-none"
                        onClick={() => handleCancelPrescription(prescription)}
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Cancel
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Prescription Detail Dialog */}
      <Dialog open={!!selectedPrescription} onOpenChange={() => setSelectedPrescription(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Prescription Details</DialogTitle>
            <DialogDescription>
              {selectedPrescription?.prescriptionId} - {selectedPrescription?.patientName}
            </DialogDescription>
          </DialogHeader>
          
          {selectedPrescription && (
            <div className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Patient</p>
                    <p className="font-medium">{selectedPrescription.patientName}</p>
                    <p className="text-sm text-muted-foreground">{selectedPrescription.patientId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Prescription ID</p>
                    <p className="font-medium">{selectedPrescription.prescriptionId}</p>
                  </div>
                </div>
                <Separator />
                <div>
                  <p className="text-sm text-muted-foreground">Diagnosis</p>
                  <p className="font-medium">{selectedPrescription.diagnosis}</p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Prescribed Medications</h4>
                <div className="space-y-3">
                  {selectedPrescription.medications.map((med, idx) => (
                    <div key={idx} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold">{med.drugName}</p>
                          <p className="text-sm text-muted-foreground">{med.dosage}</p>
                        </div>
                        <Badge variant="outline">{med.route}</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm mt-3">
                        <div>
                          <p className="text-muted-foreground">Frequency</p>
                          <p className="font-medium">{med.frequency}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Duration</p>
                          <p className="font-medium">{med.duration}</p>
                        </div>
                      </div>
                      {med.instructions && (
                        <div className="mt-3 p-2 bg-amber-50 dark:bg-amber-950/30 rounded border border-amber-200 dark:border-amber-800">
                          <p className="text-sm font-medium mb-1">Instructions:</p>
                          <p className="text-sm">{med.instructions}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t">
                <Button variant="outline" onClick={() => handlePrintPrescription(selectedPrescription)}>
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </Button>
                <Button onClick={() => handleDownloadPrescription(selectedPrescription)}>
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* New Prescription Modal */}
      <OrderDrugsModal
        open={showNewPrescriptionModal}
        onClose={() => setShowNewPrescriptionModal(false)}
      />
    </div>
  );
}
