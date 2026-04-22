import { useState, useEffect } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Alert, AlertDescription } from "../ui/alert";
import { Card } from "../ui/card";
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Bell, 
  Info, 
  Sparkles,
  TrendingUp
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export type FlagType = "normal" | "abnormal" | "critical" | "borderline" | "inconclusive";

export interface TestResult {
  testName: string;
  value: string | number;
  unit: string;
  referenceRange: string;
  flag?: FlagType;
  flagSource?: "ai" | "human" | "both";
  aiConfidence?: number;
  aiReason?: string;
  humanReason?: string;
}

interface AIResultFlaggingProps {
  testName: string;
  value: string | number;
  unit: string;
  referenceRange: string;
  patientAge?: number;
  patientGender?: "male" | "female";
  patientHistory?: string[];
  onFlagChange: (flag: FlagType, source: "ai" | "human" | "both", reason: string) => void;
  initialFlag?: FlagType;
  initialReason?: string;
}

// Nigerian-specific critical ranges with comprehensive test coverage
const NIGERIAN_CRITICAL_RANGES: Record<string, {
  unit: string;
  criticalLow?: number;
  criticalHigh?: number;
  abnormalLow?: number;
  abnormalHigh?: number;
  normalLow: number;
  normalHigh: number;
}> = {
  // Electrolytes
  "potassium": { unit: "mmol/L", criticalLow: 2.5, criticalHigh: 6.0, normalLow: 3.5, normalHigh: 5.1 },
  "sodium": { unit: "mmol/L", criticalLow: 120, criticalHigh: 160, normalLow: 135, normalHigh: 145 },
  "calcium": { unit: "mmol/L", criticalLow: 1.5, criticalHigh: 3.5, normalLow: 2.15, normalHigh: 2.55 },
  "magnesium": { unit: "mmol/L", criticalLow: 0.5, criticalHigh: 3.0, normalLow: 0.7, normalHigh: 1.0 },
  
  // Blood Glucose
  "glucose": { unit: "mg/dL", criticalLow: 50, criticalHigh: 400, abnormalLow: 70, abnormalHigh: 200, normalLow: 70, normalHigh: 140 },
  "hba1c": { unit: "%", criticalHigh: 10, abnormalHigh: 7, normalLow: 4, normalHigh: 5.7 },
  
  // Hematology
  "hemoglobin": { unit: "g/dL", criticalLow: 7, criticalHigh: 20, abnormalLow: 10, abnormalHigh: 18, normalLow: 12, normalHigh: 16 },
  "wbc": { unit: "×10³/μL", criticalLow: 2, criticalHigh: 30, abnormalLow: 3.5, abnormalHigh: 15, normalLow: 4.5, normalHigh: 11 },
  "platelets": { unit: "×10³/μL", criticalLow: 50, criticalHigh: 1000, abnormalLow: 100, abnormalHigh: 500, normalLow: 150, normalHigh: 400 },
  "rbc": { unit: "×10⁶/μL", criticalLow: 2.5, criticalHigh: 7, normalLow: 4.2, normalHigh: 5.4 },
  "hematocrit": { unit: "%", criticalLow: 20, criticalHigh: 60, normalLow: 36, normalHigh: 46 },
  
  // Liver Function
  "bilirubin": { unit: "mg/dL", criticalHigh: 15, abnormalHigh: 3, normalLow: 0.2, normalHigh: 1.2 },
  "alt": { unit: "U/L", criticalHigh: 500, abnormalHigh: 100, normalLow: 7, normalHigh: 56 },
  "ast": { unit: "U/L", criticalHigh: 500, abnormalHigh: 100, normalLow: 10, normalHigh: 40 },
  "alp": { unit: "U/L", criticalHigh: 500, abnormalHigh: 200, normalLow: 30, normalHigh: 120 },
  "albumin": { unit: "g/dL", criticalLow: 2.0, normalLow: 3.5, normalHigh: 5.5 },
  
  // Kidney Function
  "creatinine": { unit: "mg/dL", criticalHigh: 5, abnormalHigh: 2, normalLow: 0.6, normalHigh: 1.2 },
  "urea": { unit: "mg/dL", criticalHigh: 100, abnormalHigh: 50, normalLow: 15, normalHigh: 45 },
  "egfr": { unit: "mL/min/1.73m²", criticalLow: 15, abnormalLow: 60, normalLow: 90, normalHigh: 120 },
  
  // Cardiac Markers
  "troponin": { unit: "ng/mL", criticalHigh: 0.4, abnormalHigh: 0.1, normalLow: 0, normalHigh: 0.04 },
  "ck_mb": { unit: "U/L", criticalHigh: 25, abnormalHigh: 10, normalLow: 0, normalHigh: 5 },
  "bnp": { unit: "pg/mL", criticalHigh: 400, abnormalHigh: 100, normalLow: 0, normalHigh: 100 },
  
  // Coagulation
  "pt_inr": { unit: "INR", criticalHigh: 5, abnormalHigh: 3, normalLow: 0.8, normalHigh: 1.2 },
  "aptt": { unit: "seconds", criticalHigh: 120, abnormalHigh: 50, normalLow: 25, normalHigh: 35 },
  
  // Thyroid
  "tsh": { unit: "mIU/L", criticalLow: 0.1, criticalHigh: 20, abnormalLow: 0.3, abnormalHigh: 10, normalLow: 0.4, normalHigh: 4.0 },
  "t3": { unit: "ng/dL", normalLow: 80, normalHigh: 200 },
  "t4": { unit: "μg/dL", normalLow: 5, normalHigh: 12 },
  
  // Others
  "cholesterol": { unit: "mg/dL", abnormalHigh: 240, normalLow: 125, normalHigh: 200 },
  "ldl": { unit: "mg/dL", abnormalHigh: 160, normalLow: 50, normalHigh: 100 },
  "hdl": { unit: "mg/dL", abnormalLow: 35, normalLow: 40, normalHigh: 60 },
  "triglycerides": { unit: "mg/dL", criticalHigh: 500, abnormalHigh: 200, normalLow: 50, normalHigh: 150 },
  "lactate": { unit: "mmol/L", criticalHigh: 4, abnormalHigh: 2.2, normalLow: 0.5, normalHigh: 2.2 },
};

// AI detector logic with confidence scoring
function detectCriticalResult(
  testName: string,
  value: number,
  patientAge?: number,
  patientGender?: "male" | "female",
  patientHistory?: string[]
): { flag: FlagType; confidence: number; reason: string } {
  const normalizedTest = testName.toLowerCase().replace(/\s+/g, "_");
  const testConfig = NIGERIAN_CRITICAL_RANGES[normalizedTest];

  if (!testConfig) {
    return { flag: "pending_review", confidence: 0, reason: "Test not in reference database. Manual review required." };
  }

  // Base detection
  let flag: FlagType = "normal";
  let confidence = 85;
  let reason = "";

  // Critical range check
  if (testConfig.criticalLow && value < testConfig.criticalLow) {
    flag = "critical";
    confidence = 95;
    reason = `Value ${value} is critically low (< ${testConfig.criticalLow} ${testConfig.unit})`;
  } else if (testConfig.criticalHigh && value > testConfig.criticalHigh) {
    flag = "critical";
    confidence = 95;
    reason = `Value ${value} is critically high (> ${testConfig.criticalHigh} ${testConfig.unit})`;
  }
  // Abnormal range check
  else if (testConfig.abnormalLow && value < testConfig.abnormalLow) {
    flag = "abnormal";
    confidence = 90;
    reason = `Value ${value} is below normal range (${testConfig.normalLow}-${testConfig.normalHigh} ${testConfig.unit})`;
  } else if (testConfig.abnormalHigh && value > testConfig.abnormalHigh) {
    flag = "abnormal";
    confidence = 90;
    reason = `Value ${value} is above normal range (${testConfig.normalLow}-${testConfig.normalHigh} ${testConfig.unit})`;
  }
  // Normal range check
  else if (value < testConfig.normalLow || value > testConfig.normalHigh) {
    flag = "abnormal";
    confidence = 88;
    reason = `Value ${value} is slightly out of normal range (${testConfig.normalLow}-${testConfig.normalHigh} ${testConfig.unit})`;
  } else {
    flag = "normal";
    confidence = 92;
    reason = `Value ${value} is within normal range (${testConfig.normalLow}-${testConfig.normalHigh} ${testConfig.unit})`;
  }

  // Context-aware adjustments
  if (patientHistory && flag !== "normal") {
    // Check for relevant conditions
    const hasDialysis = patientHistory.some(h => h.toLowerCase().includes("dialysis"));
    const hasDiabetes = patientHistory.some(h => h.toLowerCase().includes("diabetes"));
    const hasHypertension = patientHistory.some(h => h.toLowerCase().includes("hypertension"));

    if (hasDialysis && normalizedTest === "potassium") {
      confidence -= 10;
      reason += ". Patient on dialysis - expected variation.";
    }

    if (hasDiabetes && normalizedTest === "glucose") {
      if (value < 200) {
        confidence -= 5;
        reason += ". Patient has diabetes - values may be elevated.";
      }
    }
  }

  // Age-adjusted ranges (pediatric considerations)
  if (patientAge && patientAge < 18) {
    confidence -= 5;
    reason += " Note: Pediatric patient - may require age-adjusted reference range.";
  }

  return { flag, confidence, reason };
}

export function AIResultFlagging({
  testName,
  value,
  unit,
  referenceRange,
  patientAge,
  patientGender,
  patientHistory,
  onFlagChange,
  initialFlag,
  initialReason
}: AIResultFlaggingProps) {
  const numericValue = typeof value === 'number' ? value : parseFloat(value);
  const aiSuggestion = isNaN(numericValue) 
    ? { flag: "pending_review" as FlagType, confidence: 0, reason: "Non-numeric value requires manual review" }
    : detectCriticalResult(testName, numericValue, patientAge, patientGender, patientHistory);

  const [selectedFlag, setSelectedFlag] = useState<FlagType>(initialFlag || aiSuggestion.flag);
  const [reason, setReason] = useState(initialReason || aiSuggestion.reason);
  const [showAISuggestion, setShowAISuggestion] = useState(true);

  useEffect(() => {
    // Auto-apply AI suggestion if it's critical
    if (aiSuggestion.flag === "critical" && !initialFlag) {
      setSelectedFlag(aiSuggestion.flag);
      setReason(aiSuggestion.reason);
      onFlagChange(aiSuggestion.flag, "ai", aiSuggestion.reason);
    }
  }, []);

  const handleFlagChange = (newFlag: FlagType) => {
    setSelectedFlag(newFlag);
    const source = newFlag === aiSuggestion.flag ? "ai" : "human";
    onFlagChange(newFlag, source, reason);

    if (newFlag === "critical") {
      playAlertSound();
      toast.error("🚨 Critical Result Flagged", {
        description: "Alert notifications will be sent to ordering physician and department head",
        duration: 6000,
      });
    }
  };

  const handleReasonChange = (newReason: string) => {
    setReason(newReason);
    const source = selectedFlag === aiSuggestion.flag && newReason === aiSuggestion.reason ? "ai" : "both";
    onFlagChange(selectedFlag, source, newReason);
  };

  const getFlagConfig = (flag: FlagType) => {
    const configs = {
      normal: {
        color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-300",
        icon: CheckCircle,
        label: "🟢 Normal",
        description: "Within normal range"
      },
      abnormal: {
        color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 border-orange-300",
        icon: AlertTriangle,
        label: "🟠 Abnormal",
        description: "Outside normal range"
      },
      critical: {
        color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-300 animate-pulse",
        icon: AlertTriangle,
        label: "🔴 Critical",
        description: "Life-threatening result"
      },
      borderline: {
        color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border-yellow-300",
        icon: Clock,
        label: "🟡 Borderline",
        description: "At the edge of normal range"
      },
      inconclusive: {
        color: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200 border-gray-300",
        icon: XCircle,
        label: "⚪ Inconclusive",
        description: "Unable to determine definitive result"
      }
    };
    return configs[flag];
  };

  return (
    <Card className="p-4 border-2 border-blue-200 dark:border-blue-800 bg-blue-50/30 dark:bg-blue-950/20">
      <div className="space-y-4">
        {/* Test Details */}
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Test</p>
            <p><strong>{testName}</strong></p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Result</p>
            <p className="text-right"><strong>{value} {unit}</strong></p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Reference Range</p>
            <p className="text-right text-green-600 dark:text-green-400">{referenceRange}</p>
          </div>
        </div>

        {/* AI Suggestion Banner */}
        {showAISuggestion && aiSuggestion.confidence > 0 && (
          <Alert className="border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/20">
            <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <AlertDescription>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-blue-900 dark:text-blue-200">
                    System suggestion: {getFlagConfig(aiSuggestion.flag).label}
                  </p>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                    {aiSuggestion.reason}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline" className="text-xs bg-white dark:bg-gray-950">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      Confidence: {aiSuggestion.confidence}%
                    </Badge>
                    {selectedFlag === aiSuggestion.flag && (
                      <Badge variant="outline" className="text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Suggestion accepted
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-blue-600 dark:text-blue-400 mt-2">
                    💡 This is a suggestion only. Please review and select the appropriate flag below.
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAISuggestion(false)}
                  className="text-blue-600 dark:text-blue-400"
                >
                  Dismiss
                </Button>
              </div>
            </AlertDescription>
          </Alert>
        )}

        {/* Flag Selection */}
        <div className="space-y-2">
          <Label htmlFor="flag-select" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Result Flag *
          </Label>
          <Select value={selectedFlag} onValueChange={handleFlagChange}>
            <SelectTrigger id="flag-select" className={getFlagConfig(selectedFlag).color}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(['normal', 'abnormal', 'critical', 'borderline', 'inconclusive'] as FlagType[]).map((flagType) => {
                const config = getFlagConfig(flagType);
                const Icon = config.icon;
                return (
                  <SelectItem key={flagType} value={flagType} className="cursor-pointer">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      <div>
                        <p>{config.label}</p>
                        <p className="text-xs text-muted-foreground">{config.description}</p>
                      </div>
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>

        {/* Reason/Notes */}
        <div className="space-y-2">
          <Label htmlFor="flag-reason">
            {selectedFlag === "critical" || selectedFlag === "error" ? "Reason (Required)" : "Notes (Optional)"}
          </Label>
          <Textarea
            id="flag-reason"
            value={reason}
            onChange={(e) => handleReasonChange(e.target.value)}
            placeholder={
              selectedFlag === "critical" 
                ? "Explain why this result is critical..."
                : "Add any additional observations or context..."
            }
            rows={3}
            required={selectedFlag === "critical" || selectedFlag === "error"}
          />
        </div>

        {/* Critical Alert Notice */}
        {selectedFlag === "critical" && (
          <Alert className="border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/20">
            <Bell className="h-4 w-4 text-red-600 dark:text-red-400 animate-pulse" />
            <AlertDescription>
              <p className="font-semibold text-red-900 dark:text-red-200">
                🔴 CRITICAL ALERT - Immediate Action Required
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-sm text-red-800 dark:text-red-300">
                <li>Instant notification sent to ordering physician</li>
                <li>Alert sent to department head/admin</li>
                <li>Visual & audible alert on clinician dashboard</li>
                <li>Logged in audit trail for compliance</li>
                <li>Requires physician acknowledgment before closing</li>
              </ul>
            </AlertDescription>
          </Alert>
        )}

        {/* Info Box */}
        <Alert className="border-blue-200 dark:border-blue-800">
          <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <AlertDescription className="text-sm">
            <strong>Flag Guidelines:</strong> 🔴 Critical flags trigger immediate alerts to doctors and nurses. 
            🟠 Abnormal and 🟡 Borderline flags notify the ordering physician. 
            🟢 Normal and ⚪ Inconclusive flags are documented in the patient's record.
          </AlertDescription>
        </Alert>
      </div>
    </Card>
  );
}

function playAlertSound() {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    const playBeep = (frequency: number, startTime: number, duration: number) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.3, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

      oscillator.start(startTime);
      oscillator.stop(startTime + duration);
    };

    const now = audioContext.currentTime;
    playBeep(1000, now, 0.15);
    playBeep(1200, now + 0.2, 0.15);
    playBeep(1400, now + 0.4, 0.2);
  } catch (error) {
    console.error('Failed to play alert sound:', error);
  }
}

export default AIResultFlagging;
