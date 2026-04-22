/**
 * ResultHistoryLog.tsx
 * 
 * Displays the complete history of lab result flags including:
 * - Flag type
 * - Lab staff who entered it
 * - Date and time of upload
 * - Any changes made
 * 
 * Viewable by EMR Admin for audit purposes
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import { 
  FileText, 
  User, 
  Calendar, 
  Flag,
  Clock,
  CheckCircle,
  AlertTriangle
} from "lucide-react";
import type { FlagType } from "../../types";

interface ResultHistoryEntry {
  id: string;
  patientName: string;
  patientMrn: string;
  testName: string;
  parameterName: string;
  resultValue: string;
  unit: string;
  flag: FlagType;
  flaggedBy: string;
  flaggedAt: string;
  notes?: string;
}

interface ResultHistoryLogProps {
  entries?: ResultHistoryEntry[];
}

// Mock data
const mockHistoryEntries: ResultHistoryEntry[] = [
  {
    id: "LOG-001",
    patientName: "Adaeze Nwosu",
    patientMrn: "MRN-234567",
    testName: "Electrolyte Panel",
    parameterName: "Potassium",
    resultValue: "6.8",
    unit: "mmol/L",
    flag: "critical",
    flaggedBy: "Ibrahim Musa",
    flaggedAt: "2025-10-23T14:26:00Z",
    notes: "Severe hyperkalemia - risk of cardiac arrhythmia"
  },
  {
    id: "LOG-002",
    patientName: "Oluwaseun Adebayo",
    patientMrn: "MRN-456789",
    testName: "Complete Blood Count",
    parameterName: "Hemoglobin",
    resultValue: "9.2",
    unit: "g/dL",
    flag: "abnormal",
    flaggedBy: "Fatima Bello",
    flaggedAt: "2025-10-23T13:45:00Z",
    notes: "Below normal range - mild anemia"
  },
  {
    id: "LOG-003",
    patientName: "Chioma Okeke",
    patientMrn: "MRN-789012",
    testName: "Lipid Profile",
    parameterName: "Cholesterol",
    resultValue: "205",
    unit: "mg/dL",
    flag: "borderline",
    flaggedBy: "Ibrahim Musa",
    flaggedAt: "2025-10-23T12:15:00Z",
    notes: "Slightly elevated - recommend dietary counseling"
  },
  {
    id: "LOG-004",
    patientName: "Yusuf Hassan",
    patientMrn: "MRN-345678",
    testName: "Liver Function Test",
    parameterName: "ALT",
    resultValue: "35",
    unit: "U/L",
    flag: "normal",
    flaggedBy: "Fatima Bello",
    flaggedAt: "2025-10-23T11:30:00Z"
  },
  {
    id: "LOG-005",
    patientName: "Grace Udo",
    patientMrn: "MRN-901234",
    testName: "Malaria Test",
    parameterName: "Parasite Detection",
    resultValue: "Unclear",
    unit: "",
    flag: "inconclusive",
    flaggedBy: "Ibrahim Musa",
    flaggedAt: "2025-10-23T10:00:00Z",
    notes: "Sample quality inadequate - repeat test recommended"
  }
];

export function ResultHistoryLog({ entries = mockHistoryEntries }: ResultHistoryLogProps) {
  const getFlagBadge = (flag: FlagType) => {
    const configs = {
      normal: { color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200", label: "🟢 Normal" },
      abnormal: { color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200", label: "🟠 Abnormal" },
      critical: { color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 animate-pulse", label: "🔴 Critical" },
      borderline: { color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200", label: "🟡 Borderline" },
      inconclusive: { color: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200", label: "⚪ Inconclusive" }
    };
    const config = configs[flag];
    return <Badge className={config.color}>{config.label}</Badge>;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-NG', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Result History & Audit Log
          </CardTitle>
          <CardDescription>
            Complete history of lab result flags for compliance and audit purposes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[600px] pr-4">
            <div className="space-y-4">
              {entries.map((entry, index) => (
                <div key={entry.id}>
                  <Card className={`
                    ${entry.flag === 'critical' ? 'border-2 border-red-500 dark:border-red-600' : ''}
                    ${entry.flag === 'abnormal' ? 'border-orange-200 dark:border-orange-800' : ''}
                    ${entry.flag === 'borderline' ? 'border-yellow-200 dark:border-yellow-800' : ''}
                  `}>
                    <CardContent className="p-4">
                      {/* Header Row */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-semibold">{entry.patientName}</h4>
                            <Badge variant="outline" className="text-xs">{entry.patientMrn}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{entry.testName}</p>
                        </div>
                        {getFlagBadge(entry.flag)}
                      </div>

                      {/* Test Result */}
                      <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-3 mb-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Parameter</p>
                            <p className="font-semibold">{entry.parameterName}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Result</p>
                            <p className={`text-lg font-bold ${
                              entry.flag === 'critical' ? 'text-red-600 dark:text-red-400' :
                              entry.flag === 'abnormal' ? 'text-orange-600 dark:text-orange-400' :
                              entry.flag === 'borderline' ? 'text-yellow-600 dark:text-yellow-400' :
                              'text-green-600 dark:text-green-400'
                            }`}>
                              {entry.resultValue} {entry.unit}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Notes */}
                      {entry.notes && (
                        <div className="mb-3 p-2 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded">
                          <p className="text-sm">
                            <strong className="text-blue-900 dark:text-blue-200">Notes:</strong>{' '}
                            <span className="text-blue-800 dark:text-blue-300">{entry.notes}</span>
                          </p>
                        </div>
                      )}

                      {/* Audit Info */}
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <User className="h-4 w-4" />
                          <div>
                            <p className="text-xs">Flagged By</p>
                            <p className="font-medium text-foreground">{entry.flaggedBy}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <div>
                            <p className="text-xs">Date & Time</p>
                            <p className="font-medium text-foreground">{formatDate(entry.flaggedAt)}</p>
                          </div>
                        </div>
                      </div>

                      {/* Critical Alert Indicator */}
                      {entry.flag === 'critical' && (
                        <div className="mt-3 flex items-center gap-2 p-2 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded">
                          <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400 animate-pulse" />
                          <p className="text-xs font-semibold text-red-900 dark:text-red-200">
                            Critical alert sent to Doctor and Nurse
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                  {index < entries.length - 1 && <Separator className="my-4" />}
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Summary Stats */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-3">
            <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
              <CardContent className="p-3 text-center">
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {entries.filter(e => e.flag === 'normal').length}
                </p>
                <p className="text-xs text-muted-foreground">Normal</p>
              </CardContent>
            </Card>
            <Card className="bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800">
              <CardContent className="p-3 text-center">
                <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                  {entries.filter(e => e.flag === 'abnormal').length}
                </p>
                <p className="text-xs text-muted-foreground">Abnormal</p>
              </CardContent>
            </Card>
            <Card className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800">
              <CardContent className="p-3 text-center">
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                  {entries.filter(e => e.flag === 'critical').length}
                </p>
                <p className="text-xs text-muted-foreground">Critical</p>
              </CardContent>
            </Card>
            <Card className="bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800">
              <CardContent className="p-3 text-center">
                <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                  {entries.filter(e => e.flag === 'borderline').length}
                </p>
                <p className="text-xs text-muted-foreground">Borderline</p>
              </CardContent>
            </Card>
            <Card className="bg-gray-50 dark:bg-gray-950/20 border-gray-200 dark:border-gray-800">
              <CardContent className="p-3 text-center">
                <p className="text-2xl font-bold text-gray-600 dark:text-gray-400">
                  {entries.filter(e => e.flag === 'inconclusive').length}
                </p>
                <p className="text-xs text-muted-foreground">Inconclusive</p>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default ResultHistoryLog;
