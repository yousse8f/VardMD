import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Alert, AlertDescription } from "../ui/alert";
import { Separator } from "../ui/separator";
import {
  CheckCircle,
  AlertTriangle,
  Clock,
  XCircle,
  Eye,
  Download,
  FileText,
  User,
  Calendar,
  TrendingUp,
  Sparkles
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import type { FlagType } from "./AIResultFlaggingSystem";

interface TestResult {
  parameter: string;
  value: string | number;
  unit: string;
  normalRange: string;
  flag: FlagType;
  flagSource?: "ai" | "human" | "both";
  flagReason?: string;
  aiConfidence?: number;
}

interface LabResult {
  id: string;
  orderId: string;
  patientName: string;
  patientMrn: string;
  testName: string;
  category: string;
  status: "preliminary" | "final" | "corrected";
  results: TestResult[];
  orderedBy: string;
  performedBy: string;
  validatedBy?: string;
  orderedDate: string;
  completedDate: string;
  hasCriticalResults: boolean;
  acknowledged?: boolean;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  acknowledgmentNote?: string;
}

interface CriticalResultViewerProps {
  results: LabResult[];
  userRole: "doctor" | "nurse";
  onAcknowledge?: (resultId: string, note: string) => void;
}

// Mock lab results with flags
const mockLabResults: LabResult[] = [
  {
    id: "RES-001",
    orderId: "LO-2025-10-001",
    patientName: "Adaeze Nwosu",
    patientMrn: "MRN-234567",
    testName: "Complete Blood Count (CBC)",
    category: "Hematology",
    status: "final",
    results: [
      { 
        parameter: "WBC", 
        value: "8.5", 
        unit: "×10³/μL", 
        normalRange: "4.5-11.0", 
        flag: "normal",
        flagSource: "ai",
        aiConfidence: 92
      },
      { 
        parameter: "RBC", 
        value: "3.8", 
        unit: "×10⁶/μL", 
        normalRange: "4.2-5.4", 
        flag: "abnormal",
        flagSource: "both",
        flagReason: "Value 3.8 is below normal range. Mild anemia suspected.",
        aiConfidence: 88
      },
      { 
        parameter: "Hemoglobin", 
        value: "9.2", 
        unit: "g/dL", 
        normalRange: "12.0-16.0", 
        flag: "abnormal",
        flagSource: "ai",
        flagReason: "Value 9.2 is below normal range (12.0-16.0 g/dL)",
        aiConfidence: 90
      },
      { 
        parameter: "Platelets", 
        value: "245", 
        unit: "×10³/μL", 
        normalRange: "150-400", 
        flag: "normal",
        flagSource: "ai",
        aiConfidence: 94
      }
    ],
    orderedBy: "Dr. Chukwudi Okafor",
    performedBy: "Ibrahim Musa",
    validatedBy: "Dr. Fatima Bello",
    orderedDate: "2025-10-20T09:30:00",
    completedDate: "2025-10-20T14:45:00",
    hasCriticalResults: false,
    acknowledged: true
  },
  {
    id: "RES-002",
    orderId: "LO-2025-10-002",
    patientName: "Oluwaseun Adebayo",
    patientMrn: "MRN-456789",
    testName: "Electrolyte Panel",
    category: "Biochemistry",
    status: "final",
    results: [
      { 
        parameter: "Sodium", 
        value: "138", 
        unit: "mmol/L", 
        normalRange: "135-145", 
        flag: "normal",
        flagSource: "ai",
        aiConfidence: 93
      },
      { 
        parameter: "Potassium", 
        value: "6.8", 
        unit: "mmol/L", 
        normalRange: "3.5-5.1", 
        flag: "critical",
        flagSource: "both",
        flagReason: "Value 6.8 is critically high (> 6.0 mmol/L). Severe hyperkalemia - risk of cardiac arrhythmia.",
        aiConfidence: 96
      },
      { 
        parameter: "Chloride", 
        value: "102", 
        unit: "mmol/L", 
        normalRange: "96-106", 
        flag: "normal",
        flagSource: "ai",
        aiConfidence: 91
      },
      { 
        parameter: "Bicarbonate", 
        value: "24", 
        unit: "mmol/L", 
        normalRange: "22-28", 
        flag: "normal",
        flagSource: "ai",
        aiConfidence: 92
      }
    ],
    orderedBy: "Dr. Ngozi Eze",
    performedBy: "Fatima Bello",
    validatedBy: "Dr. Ibrahim Musa",
    orderedDate: "2025-10-21T10:15:00",
    completedDate: "2025-10-21T12:30:00",
    hasCriticalResults: true,
    acknowledged: false
  },
  {
    id: "RES-003",
    orderId: "LO-2025-10-003",
    patientName: "Musa Abdullahi",
    patientMrn: "MRN-789012",
    testName: "Cardiac Markers",
    category: "Cardiac",
    status: "final",
    results: [
      { 
        parameter: "Troponin", 
        value: "0.6", 
        unit: "ng/mL", 
        normalRange: "0-0.04", 
        flag: "critical",
        flagSource: "ai",
        flagReason: "Value 0.6 is critically high (> 0.4 ng/mL). Elevated troponin indicates acute myocardial infarction.",
        aiConfidence: 98
      },
      { 
        parameter: "CK-MB", 
        value: "28", 
        unit: "U/L", 
        normalRange: "0-5", 
        flag: "critical",
        flagSource: "both",
        flagReason: "Value 28 is critically high (> 25 U/L). Elevated CK-MB confirms myocardial damage.",
        aiConfidence: 97
      },
      { 
        parameter: "Myoglobin", 
        value: "120", 
        unit: "ng/mL", 
        normalRange: "25-72", 
        flag: "abnormal",
        flagSource: "ai",
        flagReason: "Value 120 is above normal range. Elevated myoglobin.",
        aiConfidence: 89
      }
    ],
    orderedBy: "Dr. Chukwudi Okafor",
    performedBy: "Ibrahim Musa",
    validatedBy: "Dr. Fatima Bello",
    orderedDate: "2025-10-22T08:00:00",
    completedDate: "2025-10-22T09:15:00",
    hasCriticalResults: true,
    acknowledged: true,
    acknowledgedBy: "Dr. Chukwudi Okafor",
    acknowledgedAt: "2025-10-22T09:20:00",
    acknowledgmentNote: "Patient presented with chest pain. ECG confirms STEMI. Started thrombolytic therapy. Transferred to CCU."
  }
];

export function CriticalResultViewer({ results = mockLabResults, userRole, onAcknowledge }: CriticalResultViewerProps) {
  const [selectedResult, setSelectedResult] = useState<LabResult | null>(null);
  const [showAcknowledgeDialog, setShowAcknowledgeDialog] = useState(false);
  const [acknowledgmentNote, setAcknowledgmentNote] = useState("");

  const getFlagBadge = (flag: FlagType, aiConfidence?: number) => {
    const configs = {
      normal: { 
        color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-300", 
        label: "🟢 Normal", 
        icon: CheckCircle 
      },
      abnormal: { 
        color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 border-orange-300", 
        label: "🟠 Abnormal", 
        icon: AlertTriangle 
      },
      critical: { 
        color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-300 animate-pulse", 
        label: "🔴 CRITICAL", 
        icon: AlertTriangle 
      },
      borderline: { 
        color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border-yellow-300", 
        label: "🟡 Borderline", 
        icon: Clock 
      },
      inconclusive: { 
        color: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200 border-gray-300", 
        label: "⚪ Inconclusive", 
        icon: XCircle 
      }
    };

    const config = configs[flag];
    const Icon = config.icon;

    return (
      <div className="flex items-center gap-2">
        <Badge className={config.color}>
          <Icon className="h-3 w-3 mr-1" />
          {config.label}
        </Badge>
        {aiConfidence && (
          <Badge variant="outline" className="text-xs">
            <Sparkles className="h-3 w-3 mr-1" />
            AI: {aiConfidence}%
          </Badge>
        )}
      </div>
    );
  };

  const handleAcknowledge = (result: LabResult) => {
    setSelectedResult(result);
    setShowAcknowledgeDialog(true);
  };

  const submitAcknowledgment = () => {
    if (!selectedResult || !acknowledgmentNote.trim()) {
      toast.error("Please add an acknowledgment note");
      return;
    }

    if (onAcknowledge) {
      onAcknowledge(selectedResult.id, acknowledgmentNote);
    }

    toast.success("Critical results acknowledged", {
      description: `Results for ${selectedResult.patientName} have been acknowledged`
    });

    setShowAcknowledgeDialog(false);
    setAcknowledgmentNote("");
    setSelectedResult(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-NG', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const criticalResults = results.filter(r => r.hasCriticalResults && !r.acknowledged);
  const otherResults = results.filter(r => !r.hasCriticalResults || r.acknowledged);

  const ResultCard = ({ result }: { result: LabResult }) => {
    const criticalCount = result.results.filter(r => r.flag === "critical").length;
    const abnormalCount = result.results.filter(r => r.flag === "abnormal").length;

    return (
      <Card 
        className={result.hasCriticalResults && !result.acknowledged 
          ? "border-2 border-red-500 dark:border-red-600 shadow-red-500/20 mb-4" 
          : "mb-4"}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg flex items-center gap-2">
                {result.testName}
                {result.hasCriticalResults && !result.acknowledged && (
                  <Badge className="bg-red-600 text-white animate-pulse">
                    <AlertTriangle className="h-3 w-3 mr-1" />
                    {criticalCount} CRITICAL
                  </Badge>
                )}
                {abnormalCount > 0 && (
                  <Badge className="bg-yellow-600 text-white">
                    {abnormalCount} Abnormal
                  </Badge>
                )}
              </CardTitle>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  {result.patientName} ({result.patientMrn})
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {formatDate(result.completedDate)}
                </span>
              </div>
            </div>
            <Badge variant="outline">{result.category}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Results Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Parameter</th>
                  <th className="text-right py-2">Result</th>
                  <th className="text-center py-2">Unit</th>
                  <th className="text-center py-2">Normal Range</th>
                  <th className="text-center py-2">Flag</th>
                </tr>
              </thead>
              <tbody>
                {result.results.map((testResult, idx) => (
                  <tr 
                    key={idx} 
                    className={`border-b ${
                      testResult.flag === "critical" 
                        ? "bg-red-50 dark:bg-red-950/20" 
                        : testResult.flag === "abnormal"
                        ? "bg-orange-50 dark:bg-orange-950/20"
                        : testResult.flag === "borderline"
                        ? "bg-yellow-50 dark:bg-yellow-950/20"
                        : ""
                    }`}
                  >
                    <td className="py-3 font-medium">{testResult.parameter}</td>
                    <td className={`text-right py-3 text-lg font-bold ${
                      testResult.flag === "critical" 
                        ? "text-red-600 dark:text-red-400" 
                        : testResult.flag === "abnormal"
                        ? "text-orange-600 dark:text-orange-400"
                        : testResult.flag === "borderline"
                        ? "text-yellow-600 dark:text-yellow-400"
                        : "text-green-600 dark:text-green-400"
                    }`}>
                      {testResult.value}
                    </td>
                    <td className="text-center py-3">{testResult.unit}</td>
                    <td className="text-center py-3 text-green-600 dark:text-green-400">
                      {testResult.normalRange}
                    </td>
                    <td className="text-center py-3">
                      {getFlagBadge(testResult.flag, testResult.aiConfidence)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Critical/Abnormal Reasons */}
          {result.results.some(r => r.flagReason) && (
            <div className="space-y-2">
              {result.results
                .filter(r => r.flagReason)
                .map((testResult, idx) => (
                  <Alert 
                    key={idx}
                    className={
                      testResult.flag === "critical"
                        ? "border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/20"
                        : testResult.flag === "abnormal"
                        ? "border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-950/20"
                        : "border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-950/20"
                    }
                  >
                    <AlertTriangle className={`h-4 w-4 ${
                      testResult.flag === "critical" ? "text-red-600" : testResult.flag === "abnormal" ? "text-orange-600" : "text-yellow-600"
                    }`} />
                    <AlertDescription className="text-sm">
                      <strong>{testResult.parameter}:</strong> {testResult.flagReason}
                      {testResult.flagSource === "ai" && (
                        <span className="text-xs text-muted-foreground ml-2">(AI-detected)</span>
                      )}
                    </AlertDescription>
                  </Alert>
                ))}
            </div>
          )}

          {/* Metadata */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm bg-gray-50 dark:bg-gray-900 p-3 rounded-lg">
            <div>
              <p className="text-muted-foreground">Ordered By</p>
              <p className="font-medium">{result.orderedBy}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Performed By</p>
              <p className="font-medium">{result.performedBy}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Validated By</p>
              <p className="font-medium">{result.validatedBy || "Pending"}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Status</p>
              <Badge variant={result.status === "final" ? "default" : "secondary"}>
                {result.status.charAt(0).toUpperCase() + result.status.slice(1)}
              </Badge>
            </div>
          </div>

          {/* Acknowledgment Status */}
          {result.acknowledged && result.acknowledgmentNote && (
            <div className="p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <p className="font-semibold text-green-900 dark:text-green-200">Acknowledged</p>
              </div>
              <p className="text-sm text-green-800 dark:text-green-300 mb-1">
                {result.acknowledgmentNote}
              </p>
              <p className="text-xs text-muted-foreground">
                By {result.acknowledgedBy} • {formatDate(result.acknowledgedAt!)}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedResult(result)}
              className="flex-1"
            >
              <Eye className="h-4 w-4 mr-2" />
              View Details
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
            {result.hasCriticalResults && !result.acknowledged && (
              <Button
                size="sm"
                onClick={() => handleAcknowledge(result)}
                className="bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Acknowledge
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Summary */}
      {criticalResults.length > 0 && (
        <Alert className="border-red-500 dark:border-red-600 bg-red-50 dark:bg-red-950/20">
          <AlertTriangle className="h-5 w-5 text-red-600 animate-pulse" />
          <AlertDescription>
            <p className="font-bold text-red-900 dark:text-red-200">
              {criticalResults.length} result{criticalResults.length > 1 ? 's' : ''} with CRITICAL values require immediate attention
            </p>
            <p className="text-sm text-red-800 dark:text-red-300 mt-1">
              Please review and acknowledge all critical results
            </p>
          </AlertDescription>
        </Alert>
      )}

      {/* Tabs */}
      <Tabs defaultValue="critical" className="space-y-4">
        <TabsList>
          <TabsTrigger value="critical" className="relative">
            Critical Results
            {criticalResults.length > 0 && (
              <Badge className="ml-2 bg-red-600 text-white">{criticalResults.length}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="all">
            All Results
            <Badge className="ml-2" variant="outline">{results.length}</Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="critical">
          {criticalResults.length === 0 ? (
            <Card className="p-12 text-center">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <p className="text-lg font-semibold">No critical results pending acknowledgment</p>
              <p className="text-sm text-muted-foreground mt-2">
                All critical results have been reviewed and acknowledged
              </p>
            </Card>
          ) : (
            criticalResults.map(result => <ResultCard key={result.id} result={result} />)
          )}
        </TabsContent>

        <TabsContent value="all">
          {results.map(result => <ResultCard key={result.id} result={result} />)}
        </TabsContent>
      </Tabs>

      {/* Acknowledgment Dialog */}
      <Dialog open={showAcknowledgeDialog} onOpenChange={setShowAcknowledgeDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Acknowledge Critical Lab Results
            </DialogTitle>
            <DialogDescription>
              Document your review and clinical actions for this critical result
            </DialogDescription>
          </DialogHeader>

          {selectedResult && (
            <div className="space-y-4">
              <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold">{selectedResult.patientName}</p>
                    <p className="text-sm text-muted-foreground">{selectedResult.patientMrn}</p>
                  </div>
                  <Badge className="bg-red-600 text-white">🚨 CRITICAL</Badge>
                </div>

                <Separator className="my-3" />

                <p className="font-semibold mb-2">{selectedResult.testName}</p>
                {selectedResult.results
                  .filter(r => r.flag === "critical")
                  .map((r, idx) => (
                    <Alert key={idx} className="mb-2 border-red-300 dark:border-red-700">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <AlertDescription className="text-sm">
                        <strong>{r.parameter}:</strong> {r.value} {r.unit} (Normal: {r.normalRange})
                        <br />
                        <span className="text-xs">{r.flagReason}</span>
                      </AlertDescription>
                    </Alert>
                  ))}
              </div>

              <div className="space-y-2">
                <Label htmlFor="ack-note">Acknowledgment Note (Required) *</Label>
                <Textarea
                  id="ack-note"
                  value={acknowledgmentNote}
                  onChange={(e) => setAcknowledgmentNote(e.target.value)}
                  placeholder="Document clinical actions taken: What interventions were performed? Patient status? Next steps?"
                  rows={5}
                  required
                />
              </div>

              <Alert className="border-blue-200 dark:border-blue-800">
                <FileText className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-sm">
                  This acknowledgment will be permanently recorded in the patient's medical record 
                  and audit trail for compliance with Nigerian healthcare regulations.
                </AlertDescription>
              </Alert>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowAcknowledgeDialog(false);
                setAcknowledgmentNote("");
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={submitAcknowledgment}
              disabled={!acknowledgmentNote.trim()}
              className="bg-green-600 hover:bg-green-700"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Confirm Acknowledgment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default CriticalResultViewer;
