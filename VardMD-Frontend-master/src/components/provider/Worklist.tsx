import React from "react";
import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { 
  Search, 
  Filter, 
  Clock, 
  Users, 
  Phone, 
  Video, 
  User, 
  Calendar,
  TestTube,
  Pill,
  AlertCircle,
  CheckCircle,
  FileText,
  Eye,
  X,
  Save,
  Play,
  MessageSquare,
  Check,
  XCircle
} from "lucide-react";
import { RecordingViewerModal } from "../emr/modals/RecordingViewerModal";
import { ConsultationNotesModal } from "../emr/modals/ConsultationNotesModal";
import { toast } from "sonner";
import { 
  useProviderConsultations, 
  useConfirmConsultation, 
  useRejectConsultation,
  transformProviderConsultationsToUI 
} from "../../lib/api/provider-consultations";
import { LoadingSpinner } from "../LoadingSpinner";

interface WorklistProps {
  onStartConsultation: (consultationId: string, patientUserId?: string) => void;
}

interface Consultation {
  id: string;
  patient: string;
  patientId: string;
  reason: string;
  scheduledTime: string;
  type: "general" | "followup" | "urgent";
  mode: "video" | "phone" | "in_person";
  status: "scheduled" | "waiting" | "in_progress" | "completed" | "no_show";
  duration?: string;
  lastVisit?: string;
  recordingAvailable?: boolean;
  scheduledDate?: string;
  notes?: string;
}

interface LabResult {
  id: string;
  patient: string;
  patientId: string;
  testName: string;
  orderedDate: string;
  status: "pending" | "completed" | "reviewed";
  priority: "routine" | "urgent";
  consultationId: string;
  results?: {
    values: Array<{
      parameter: string;
      value: string;
      unit: string;
      referenceRange: string;
      status: "normal" | "abnormal" | "critical";
    }>;
    interpretation: string;
    technician: string;
    reviewedBy?: string;
    reviewDate?: string;
  };
}

interface PrescriptionRefill {
  id: string;
  patient: string;
  medication: string;
  dosage: string;
  requestDate: string;
  lastFilled: string;
  status: "pending" | "approved" | "denied";
}

export function Worklist({ onStartConsultation }: WorklistProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  
  // Lab Results Modal State
  const [showLabResultModal, setShowLabResultModal] = useState(false);
  const [selectedLabResult, setSelectedLabResult] = useState<LabResult | null>(null);
  const [reviewNotes, setReviewNotes] = useState("");

  // Refill Request Modal State
  const [showRefillModal, setShowRefillModal] = useState(false);
  const [refillAction, setRefillAction] = useState<'approve' | 'deny' | null>(null);
  const [selectedRefill, setSelectedRefill] = useState<PrescriptionRefill | null>(null);
  const [refillNotes, setRefillNotes] = useState("");

  // Recording and Notes Modal State
  const [showRecordingModal, setShowRecordingModal] = useState(false);
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [selectedConsultationForRecording, setSelectedConsultationForRecording] = useState<Consultation | null>(null);

  // Accept/Reject Consultation Modal State
  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [selectedConsultationId, setSelectedConsultationId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [acceptNotes, setAcceptNotes] = useState("");

  // Fetch consultations from API
  const { data: consultationsData, isLoading, isError, error, refetch } = useProviderConsultations({
    page: 1,
    limit: 50,
  });

  // Mutations
  const confirmMutation = useConfirmConsultation();
  const rejectMutation = useRejectConsultation();

  // Transform API consultations to UI format
  const apiConsultations = useMemo(() => {
    if (!consultationsData?.docs) return [];
    return transformProviderConsultationsToUI(consultationsData.docs);
  }, [consultationsData]);

  // Map API consultations to local Consultation interface
  const consultations: Consultation[] = useMemo(() => {
    return apiConsultations.map(c => ({
      id: c.id,
      patient: c.patient.name, // ✅ FIXED: Now showing patient name, not provider
      patientId: c.patient.userId, // ✅ FIXED: Real patient user ID for calls
      reason: c.reason,
      scheduledTime: new Date(c.scheduledTime).toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      }),
      type: c.type.toLowerCase().includes('urgent') ? 'urgent' : 
            c.type.toLowerCase().includes('follow') ? 'followup' : 'general',
      mode: c.mode || 'video', // Using mode from API
      status: c.status, // Status already mapped in transformation
      duration: '30 min',
      lastVisit: c.lastVisit ? new Date(c.lastVisit).toLocaleDateString() : 'N/A',
      scheduledDate: new Date(c.scheduledTime).toISOString().split('T')[0],
      notes: undefined, // Notes not available in ProviderWorklistConsultation
      recordingAvailable: false,
    }));
  }, [apiConsultations]);

  const labResults: LabResult[] = [
    {
      id: "lab_1",
      patient: "Adebayo Ogundimu",
      patientId: "PAT001",
      testName: "Lipid Panel",
      orderedDate: "2 days ago",
      status: "completed",
      priority: "routine",
      consultationId: "cons_1",
      results: {
        values: [
          { parameter: "Total Cholesterol", value: "195", unit: "mg/dL", referenceRange: "<200", status: "normal" },
          { parameter: "LDL Cholesterol", value: "125", unit: "mg/dL", referenceRange: "<100", status: "abnormal" },
          { parameter: "HDL Cholesterol", value: "45", unit: "mg/dL", referenceRange: ">40", status: "normal" },
          { parameter: "Triglycerides", value: "140", unit: "mg/dL", referenceRange: "<150", status: "normal" }
        ],
        interpretation: "Lipid panel shows elevated LDL cholesterol. Consider dietary modification and lifestyle changes. Follow-up in 3 months.",
        technician: "Lab Tech: Ngozi Okoro",
        reviewDate: "Dec 16, 2024"
      }
    },
    {
      id: "lab_2",
      patient: "Kemi Adebisi", 
      patientId: "PAT002",
      testName: "Cardiac Enzymes",
      orderedDate: "Yesterday",
      status: "completed",
      priority: "urgent",
      consultationId: "cons_2",
      results: {
        values: [
          { parameter: "Troponin I", value: "0.02", unit: "ng/mL", referenceRange: "<0.04", status: "normal" },
          { parameter: "CK-MB", value: "3.2", unit: "ng/mL", referenceRange: "<6.3", status: "normal" },
          { parameter: "Myoglobin", value: "45", unit: "ng/mL", referenceRange: "<90", status: "normal" }
        ],
        interpretation: "Cardiac enzymes within normal limits. No evidence of myocardial injury. Patient's chest pain likely non-cardiac in origin.",
        technician: "Lab Tech: Chinedu Eze",
        reviewDate: "Dec 16, 2024"
      }
    },
    {
      id: "lab_3",
      patient: "Emeka Nwosu",
      patientId: "PAT003",
      testName: "HbA1c",
      orderedDate: "3 days ago",
      status: "pending",
      priority: "routine",
      consultationId: "cons_3"
    }
  ];

  const prescriptionRefills: PrescriptionRefill[] = [
    {
      id: "rx_1",
      patient: "Adebayo Ogundimu",
      medication: "Lisinopril 10mg",
      dosage: "Once daily",
      requestDate: "Yesterday",
      lastFilled: "1 month ago",
      status: "pending"
    },
    {
      id: "rx_2", 
      patient: "Emeka Nwosu",
      medication: "Metformin 500mg",
      dosage: "Twice daily",
      requestDate: "2 days ago",
      lastFilled: "3 weeks ago",
      status: "pending"
    }
  ];

  // Handlers for accept/reject consultations
  const handleAcceptClick = (consultationId: string) => {
    setSelectedConsultationId(consultationId);
    setShowAcceptModal(true);
  };

  const handleRejectClick = (consultationId: string) => {
    setSelectedConsultationId(consultationId);
    setShowRejectModal(true);
  };

  const handleConfirmAccept = async () => {
    if (!selectedConsultationId) return;
    
    try {
      await confirmMutation.mutateAsync({
        id: selectedConsultationId,
        notes: acceptNotes || undefined,
      });
      setShowAcceptModal(false);
      setAcceptNotes("");
      setSelectedConsultationId(null);
    } catch (error) {
      console.error("Failed to confirm consultation:", error);
    }
  };

  const handleConfirmReject = async () => {
    if (!selectedConsultationId || !rejectReason.trim()) {
      toast.error("Please provide a reason for rejection");
      return;
    }
    
    try {
      await rejectMutation.mutateAsync({
        id: selectedConsultationId,
        reason: rejectReason,
      });
      setShowRejectModal(false);
      setRejectReason("");
      setSelectedConsultationId(null);
    } catch (error) {
      console.error("Failed to reject consultation:", error);
    }
  };

  const filteredConsultations = consultations.filter(consultation => {
    const matchesSearch = consultation.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         consultation.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         consultation.patientId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || consultation.status === statusFilter;
    const matchesType = typeFilter === "all" || consultation.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "waiting":
        return <Badge variant="destructive">Waiting</Badge>;
      case "scheduled":
        return <Badge variant="secondary">Scheduled</Badge>;
      case "in_progress":
        return <Badge className="bg-primary/10 text-primary">In Progress</Badge>;
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case "no_show":
        return <Badge variant="outline">No Show</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "urgent":
        return <Badge variant="destructive">Urgent</Badge>;
      case "followup":
        return <Badge className="bg-secondary/20 text-secondary-foreground">Follow-up</Badge>;
      case "general":
        return <Badge variant="outline">General</Badge>;
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const getModeBadge = (mode: string) => {
    switch (mode) {
      case "video":
        return <Badge className="bg-primary/10 text-primary flex items-center gap-1"><Video className="w-3 h-3" />Video</Badge>;
      case "phone":
        return <Badge className="bg-green-100 text-green-800 flex items-center gap-1"><Phone className="w-3 h-3" />Phone</Badge>;
      case "in_person":
        return <Badge className="bg-gray-100 text-gray-800 flex items-center gap-1"><User className="w-3 h-3" />In-Person</Badge>;
      default:
        return <Badge variant="outline">{mode}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Daily Worklist
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="consultations" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="consultations" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Today's Consultations ({consultations.filter(c => c.status !== 'completed').length})
              </TabsTrigger>
              <TabsTrigger value="scheduled" className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Scheduled ({consultations.filter(c => c.status === 'scheduled').length})
              </TabsTrigger>
              <TabsTrigger value="labs" className="flex items-center gap-2">
                <TestTube className="w-4 h-4" />
                Pending Labs ({labResults.filter(lab => lab.status === "completed").length})
              </TabsTrigger>
              <TabsTrigger value="prescriptions" className="flex items-center gap-2">
                <Pill className="w-4 h-4" />
                Refill Requests ({prescriptionRefills.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="consultations" className="space-y-4">
              {/* Loading State */}
              {isLoading && (
                <div className="flex items-center justify-center py-12">
                  <LoadingSpinner size="lg" />
                  <span className="ml-3 text-muted-foreground">Loading consultations...</span>
                </div>
              )}

              {/* Error State */}
              {isError && (
                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                  <AlertCircle className="w-12 h-12 text-destructive" />
                  <div className="text-center">
                    <p className="text-lg font-semibold text-destructive">Failed to load consultations</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {error?.message || "An unexpected error occurred"}
                    </p>
                  </div>
                  <Button onClick={() => refetch()} variant="outline">
                    Try Again
                  </Button>
                </div>
              )}

              {/* Filters */}
              {!isLoading && !isError && (
                <>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search by patient name, ID, or reason..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="waiting">Waiting</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="followup">Follow-up</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Consultations Table */}
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Reason for Visit</TableHead>
                      <TableHead>Time</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Mode</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredConsultations.map((consultation) => (
                      <TableRow key={consultation.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{consultation.patient}</p>
                            <p className="text-sm text-gray-500">{consultation.patientId}</p>
                            <p className="text-xs text-gray-400">Last visit: {consultation.lastVisit}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <p>{consultation.reason}</p>
                          <p className="text-sm text-gray-500">{consultation.duration}</p>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-gray-400" />
                            {consultation.scheduledTime}
                          </div>
                        </TableCell>
                        <TableCell>
                          {getTypeBadge(consultation.type)}
                        </TableCell>
                        <TableCell>
                          {getModeBadge(consultation.mode)}
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(consultation.status)}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {consultation.status === "waiting" ? (
                              <>
                                <Button
                                  size="sm"
                                  variant="default"
                                  onClick={() => handleAcceptClick(consultation.id)}
                                  disabled={confirmMutation.isPending}
                                >
                                  <Check className="w-4 h-4 mr-1" />
                                  Accept
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => handleRejectClick(consultation.id)}
                                  disabled={rejectMutation.isPending}
                                >
                                  <XCircle className="w-4 h-4 mr-1" />
                                  Reject
                                </Button>
                              </>
                            ) : consultation.status !== "completed" && consultation.status !== "no_show" ? (
                            <Button
                              size="sm"
                              onClick={() => onStartConsultation(consultation.id, consultation.patientId)}
                            >
                                {consultation.status === "in_progress" ? "Resume" : 
                               consultation.status === "scheduled" ? "Start" : "View"}
                            </Button>
                          ) : (
                            <span className="text-sm text-muted-foreground">—</span>
                          )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              
              {/* Empty State */}
              {filteredConsultations.length === 0 && !isLoading && !isError && (
                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                  <Calendar className="w-12 h-12 text-muted-foreground" />
                  <div className="text-center">
                    <p className="text-lg font-semibold">No consultations found</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {searchTerm || statusFilter !== "all" || typeFilter !== "all"
                        ? "Try adjusting your filters"
                        : "You have no consultations scheduled for today"}
                    </p>
                  </div>
                </div>
              )}
              </>
              )}
            </TabsContent>

            {/* Scheduled Consultations Tab */}
            <TabsContent value="scheduled" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {consultations.filter(c => c.status === 'scheduled').map((consultation) => (
                  <Card key={consultation.id} className="hover:shadow-lg transition-all duration-300 border-2">
                    <CardContent className="p-6">
                      <div className="flex flex-col gap-4">
                        {/* Patient Info */}
                        <div className="flex items-center gap-3 pb-3 border-b">
                          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <User className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-lg">{consultation.patient}</h4>
                            <p className="text-sm text-muted-foreground">{consultation.patientId}</p>
                          </div>
                        </div>

                        {/* Consultation Details */}
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm font-medium">{consultation.reason}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm">{consultation.scheduledDate ? new Date(consultation.scheduledDate).toLocaleDateString('en-NG', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : 'Today'}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm">{consultation.scheduledTime} • {consultation.duration}</p>
                          </div>
                        </div>

                        {/* Badges */}
                        <div className="flex gap-2 flex-wrap">
                          {getTypeBadge(consultation.type)}
                          {getModeBadge(consultation.mode)}
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col gap-2 pt-2 border-t">
                          <Button
                            size="sm"
                            className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                            onClick={() => onStartConsultation(consultation.id, consultation.patientId)}
                          >
                            <Video className="h-4 w-4 mr-2" />
                            Join Call
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full"
                            onClick={() => toast.success(`Opening chat with ${consultation.patient}`)}
                          >
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Message
                          </Button>
                          {consultation.status === 'completed' && (
                            <>
                              {consultation.recordingAvailable && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="w-full"
                                  onClick={() => {
                                    setSelectedConsultationForRecording(consultation);
                                    setShowRecordingModal(true);
                                  }}
                                >
                                  <Play className="h-4 w-4 mr-2" />
                                  Recording
                                </Button>
                              )}
                              <Button
                                variant="outline"
                                size="sm"
                                className="w-full"
                                onClick={() => {
                                  setSelectedConsultationForRecording(consultation);
                                  setShowNotesModal(true);
                                }}
                              >
                                <FileText className="h-4 w-4 mr-2" />
                                View Notes
                              </Button>
                            </>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full text-muted-foreground hover:text-foreground"
                            onClick={() => toast.info(`Calling ${consultation.patient}...`)}
                          >
                            <Phone className="h-4 w-4 mr-2" />
                            Call
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                {consultations.filter(c => c.status === 'scheduled').length === 0 && (
                  <div className="col-span-full text-center py-12 text-muted-foreground">
                    <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No scheduled consultations</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="labs" className="space-y-4">
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Test Name</TableHead>
                      <TableHead>Ordered Date</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {labResults.map((lab) => (
                      <TableRow key={lab.id}>
                        <TableCell>
                          <p className="font-medium">{lab.patient}</p>
                        </TableCell>
                        <TableCell>{lab.testName}</TableCell>
                        <TableCell>{lab.orderedDate}</TableCell>
                        <TableCell>
                          <Badge variant={lab.priority === "urgent" ? "destructive" : "secondary"}>
                            {lab.priority === "urgent" && <AlertCircle className="w-3 h-3 mr-1" />}
                            {lab.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={lab.status === "completed" ? "default" : "secondary"}>
                            {lab.status === "completed" && <CheckCircle className="w-3 h-3 mr-1" />}
                            {lab.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button 
                            size="sm" 
                            disabled={lab.status !== "completed"}
                            onClick={() => {
                              if (lab.status === "completed") {
                                setSelectedLabResult(lab);
                                setShowLabResultModal(true);
                                setReviewNotes("");
                              }
                            }}
                          >
                            <Eye className="w-3 h-3 mr-1" />
                            {lab.status === "completed" ? "Review Results" : "Pending"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="prescriptions" className="space-y-4">
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Medication</TableHead>
                      <TableHead>Dosage</TableHead>
                      <TableHead>Request Date</TableHead>
                      <TableHead>Last Filled</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {prescriptionRefills.map((prescription) => (
                      <TableRow key={prescription.id}>
                        <TableCell>
                          <p className="font-medium">{prescription.patient}</p>
                        </TableCell>
                        <TableCell>{prescription.medication}</TableCell>
                        <TableCell>{prescription.dosage}</TableCell>
                        <TableCell>{prescription.requestDate}</TableCell>
                        <TableCell>{prescription.lastFilled}</TableCell>
                        <TableCell>
                          <Badge variant={prescription.status === "pending" ? "secondary" : "default"}>
                            {prescription.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {prescription.status === "pending" ? (
                            <div className="flex gap-2">
                              <Button 
                                size="sm" 
                                variant="default"
                                onClick={() => {
                                  setSelectedRefill(prescription);
                                  setRefillAction('approve');
                                  setShowRefillModal(true);
                                  setRefillNotes("");
                                }}
                              >
                                Approve
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => {
                                  setSelectedRefill(prescription);
                                  setRefillAction('deny');
                                  setShowRefillModal(true);
                                  setRefillNotes("");
                                }}
                              >
                                Deny
                              </Button>
                            </div>
                          ) : (
                            <span className="text-sm text-muted-foreground capitalize">{prescription.status}</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Lab Results Review Modal */}
      <Dialog open={showLabResultModal} onOpenChange={setShowLabResultModal}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <TestTube className="h-5 w-5 text-primary" />
              Lab Results Review
            </DialogTitle>
            <DialogDescription>
              Review and approve laboratory test results
            </DialogDescription>
          </DialogHeader>
          
          {selectedLabResult && selectedLabResult.results && (
            <div className="space-y-6">
              {/* Patient Information */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Patient</Label>
                    <p className="font-medium">{selectedLabResult.patient}</p>
                    <p className="text-sm text-muted-foreground">{selectedLabResult.patientId}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Test</Label>
                    <p className="font-medium">{selectedLabResult.testName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Ordered Date</Label>
                    <p className="font-medium">{selectedLabResult.orderedDate}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Priority</Label>
                    <Badge variant={selectedLabResult.priority === "urgent" ? "destructive" : "secondary"}>
                      {selectedLabResult.priority === "urgent" && <AlertCircle className="w-3 h-3 mr-1" />}
                      {selectedLabResult.priority}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Test Results */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Test Results</h3>
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Parameter</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Unit</TableHead>
                        <TableHead>Reference Range</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedLabResult.results.values.map((result, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{result.parameter}</TableCell>
                          <TableCell className="font-mono">{result.value}</TableCell>
                          <TableCell>{result.unit}</TableCell>
                          <TableCell>{result.referenceRange}</TableCell>
                          <TableCell>
                            <Badge variant={
                              result.status === "normal" ? "outline" : 
                              result.status === "abnormal" ? "secondary" : "destructive"
                            }>
                              {result.status === "critical" && <AlertCircle className="w-3 h-3 mr-1" />}
                              {result.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Laboratory Interpretation */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Laboratory Interpretation</h3>
                <div className="bg-muted/30 p-4 rounded-lg">
                  <p className="text-sm leading-relaxed">{selectedLabResult.results.interpretation}</p>
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-xs text-muted-foreground">{selectedLabResult.results.technician}</p>
                    {selectedLabResult.results.reviewDate && (
                      <p className="text-xs text-muted-foreground">Results available: {selectedLabResult.results.reviewDate}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Clinical Review */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Clinical Review & Comments</h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="review-notes">Add your clinical review and recommendations</Label>
                    <Textarea
                      id="review-notes"
                      placeholder="Enter your clinical interpretation, recommendations for patient management, follow-up instructions..."
                      value={reviewNotes}
                      onChange={(e) => setReviewNotes(e.target.value)}
                      className="min-h-[120px] mt-2"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Follow-up Required</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select follow-up timeframe" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">No follow-up needed</SelectItem>
                          <SelectItem value="1week">1 week</SelectItem>
                          <SelectItem value="2weeks">2 weeks</SelectItem>
                          <SelectItem value="1month">1 month</SelectItem>
                          <SelectItem value="3months">3 months</SelectItem>
                          <SelectItem value="6months">6 months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label>Action Required</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="routine">Routine follow-up</SelectItem>
                          <SelectItem value="urgent">Urgent consultation</SelectItem>
                          <SelectItem value="repeat">Repeat testing</SelectItem>
                          <SelectItem value="referral">Specialist referral</SelectItem>
                          <SelectItem value="lifestyle">Lifestyle modification</SelectItem>
                          <SelectItem value="medication">Medication review</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <Button variant="outline" onClick={() => setShowLabResultModal(false)}>
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    toast.success("Results saved for later review");
                    setShowLabResultModal(false);
                  }}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Save Draft
                </Button>
                <Button 
                  className="bg-primary hover:bg-primary/90"
                  onClick={() => {
                    toast.success("Lab results reviewed and approved successfully");
                    setShowLabResultModal(false);
                  }}
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Approve & Send to Patient
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Refill Request Modal */}
      <Dialog open={showRefillModal} onOpenChange={setShowRefillModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Pill className="h-5 w-5 text-primary" />
              {refillAction === 'approve' ? 'Approve' : 'Deny'} Prescription Refill
            </DialogTitle>
            <DialogDescription>
              {refillAction === 'approve' 
                ? 'Review and approve this prescription refill request'
                : 'Provide a reason for denying this refill request'}
            </DialogDescription>
          </DialogHeader>
          
          {selectedRefill && (
            <div className="space-y-6">
              {/* Patient & Medication Information */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Patient</Label>
                    <p className="font-medium">{selectedRefill.patient}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Request Date</Label>
                    <p className="font-medium">{selectedRefill.requestDate}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Medication</Label>
                    <p className="font-medium">{selectedRefill.medication}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Dosage</Label>
                    <p className="font-medium">{selectedRefill.dosage}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Last Filled</Label>
                    <p className="font-medium">{selectedRefill.lastFilled}</p>
                  </div>
                </div>
              </div>

              {/* Notes/Reason */}
              <div>
                <Label htmlFor="refill-notes">
                  {refillAction === 'approve' ? 'Additional Instructions (Optional)' : 'Reason for Denial *'}
                </Label>
                <Textarea
                  id="refill-notes"
                  placeholder={refillAction === 'approve' 
                    ? 'Add any special instructions or notes for the patient or pharmacist...'
                    : 'Provide a clear reason for denying this refill request (e.g., need for reassessment, alternative medication, etc.)...'}
                  value={refillNotes}
                  onChange={(e) => setRefillNotes(e.target.value)}
                  className="min-h-[100px] mt-2"
                />
              </div>

              {refillAction === 'approve' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Quantity</Label>
                      <Input type="number" placeholder="30" defaultValue="30" />
                    </div>
                    <div>
                      <Label>Refills Allowed</Label>
                      <Select defaultValue="0">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">No refills</SelectItem>
                          <SelectItem value="1">1 refill</SelectItem>
                          <SelectItem value="2">2 refills</SelectItem>
                          <SelectItem value="3">3 refills</SelectItem>
                          <SelectItem value="6">6 refills</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label>Valid Until</Label>
                    <Input type="date" />
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <Button variant="outline" onClick={() => setShowRefillModal(false)}>
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Button 
                  variant={refillAction === 'approve' ? 'default' : 'destructive'}
                  onClick={() => {
                    if (refillAction === 'approve') {
                      toast.success(`Prescription refill approved for ${selectedRefill.patient}`);
                    } else {
                      if (!refillNotes.trim()) {
                        toast.error('Please provide a reason for denial');
                        return;
                      }
                      toast.success(`Refill request denied for ${selectedRefill.patient}`);
                    }
                    setShowRefillModal(false);
                  }}
                >
                  {refillAction === 'approve' ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Approve Refill
                    </>
                  ) : (
                    <>
                      <X className="h-4 w-4 mr-2" />
                      Deny Request
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Recording Viewer Modal */}
      {selectedConsultationForRecording && showRecordingModal && (
        <RecordingViewerModal
          appointmentId={selectedConsultationForRecording.id}
          patientName={selectedConsultationForRecording.patient}
          recordingDate={selectedConsultationForRecording.scheduledDate || new Date().toISOString()}
          onClose={() => {
            setShowRecordingModal(false);
            setSelectedConsultationForRecording(null);
          }}
        />
      )}

      {/* Consultation Notes Modal */}
      {selectedConsultationForRecording && showNotesModal && (
        <ConsultationNotesModal
          appointmentId={selectedConsultationForRecording.id}
          patientName={selectedConsultationForRecording.patient}
          consultationDate={selectedConsultationForRecording.scheduledDate || new Date().toISOString()}
          notes={selectedConsultationForRecording.notes || ''}
          onClose={() => {
            setShowNotesModal(false);
            setSelectedConsultationForRecording(null);
          }}
        />
      )}

      {/* Accept Consultation Modal */}
      <Dialog open={showAcceptModal} onOpenChange={setShowAcceptModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Accept Consultation</DialogTitle>
            <DialogDescription>
              Confirm that you want to accept this consultation request. You can add optional notes.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="accept-notes">Notes (Optional)</Label>
              <Textarea
                id="accept-notes"
                placeholder="Add any notes about this consultation..."
                value={acceptNotes}
                onChange={(e) => setAcceptNotes(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowAcceptModal(false);
                setAcceptNotes("");
                setSelectedConsultationId(null);
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmAccept}
              disabled={confirmMutation.isPending}
            >
              {confirmMutation.isPending ? (
                <>
                  <LoadingSpinner size="sm" className="mr-2" />
                  Accepting...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Accept Consultation
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Consultation Modal */}
      <Dialog open={showRejectModal} onOpenChange={setShowRejectModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Consultation</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting this consultation request. The patient will be notified.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="reject-reason">Reason for Rejection *</Label>
              <Textarea
                id="reject-reason"
                placeholder="Enter the reason for rejecting this consultation..."
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                rows={4}
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowRejectModal(false);
                setRejectReason("");
                setSelectedConsultationId(null);
              }}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmReject}
              disabled={rejectMutation.isPending || !rejectReason.trim()}
            >
              {rejectMutation.isPending ? (
                <>
                  <LoadingSpinner size="sm" className="mr-2" />
                  Rejecting...
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 mr-2" />
                  Reject Consultation
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}