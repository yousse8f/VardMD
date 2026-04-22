import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { ScrollArea } from "../ui/scroll-area";
import { ArrowLeft, Upload, Save, Send, FileText, AlertTriangle, User, Calendar, FlaskConical, Camera } from "lucide-react";
import { AIResultFlagging, type FlagType } from "./AIResultFlaggingSystem";
import { toast } from "sonner@2.0.3";
import type { LabOrder } from "./LabImagingDashboard";

interface PerformUploadProps {
  order: LabOrder;
  onBack: () => void;
  onComplete: () => void;
}

interface TestParameter {
  name: string;
  unit: string;
  normalRange: string;
  value?: string;
  flag?: FlagType;
  flagSource?: "manual" | "system";
  flagReason?: string;
  flaggedBy?: string;
  flaggedAt?: string;
}

export function PerformUpload({ order, onBack, onComplete }: PerformUploadProps) {
  const [testParameters, setTestParameters] = useState<TestParameter[]>(getInitialTestParameters());
  const [preliminaryNotes, setPreliminaryNotes] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ name: string; size: string; type: string }>>([]);
  const [status, setStatus] = useState<'draft' | 'submitted'>('draft');
  const [showFlagSelection, setShowFlagSelection] = useState(false);
  const [selectedParameter, setSelectedParameter] = useState<number | null>(null);
  const [labPersonnel] = useState("Ibrahim Musa"); // Current lab user - in production, get from auth context

  // Get patient demographics (mock data - in real app, this would come from order)
  const patientAge = 34;
  const patientGender: "male" | "female" = "female";
  const patientHistory = ["Type 2 Diabetes", "Hypertension"];

  // Mock test parameters based on test type
  function getInitialTestParameters(): TestParameter[] {
    switch (order.testName) {
      case "Complete Blood Count (CBC)":
        return [
          { name: "Hemoglobin", unit: "g/dL", normalRange: "12.0-16.0" },
          { name: "Hematocrit", unit: "%", normalRange: "36-46" },
          { name: "WBC", unit: "×10³/μL", normalRange: "4.5-11.0" },
          { name: "Platelets", unit: "×10³/μL", normalRange: "150-400" },
          { name: "RBC", unit: "×10⁶/μL", normalRange: "4.2-5.4" }
        ];
      case "Electrolyte Panel":
        return [
          { name: "Sodium", unit: "mmol/L", normalRange: "135-145" },
          { name: "Potassium", unit: "mmol/L", normalRange: "3.5-5.1" },
          { name: "Chloride", unit: "mmol/L", normalRange: "96-106" },
          { name: "Bicarbonate", unit: "mmol/L", normalRange: "22-28" }
        ];
      case "Lipid Profile":
        return [
          { name: "Cholesterol", unit: "mg/dL", normalRange: "125-200" },
          { name: "HDL", unit: "mg/dL", normalRange: "40-60" },
          { name: "LDL", unit: "mg/dL", normalRange: "50-100" },
          { name: "Triglycerides", unit: "mg/dL", normalRange: "50-150" }
        ];
      case "Liver Function Test":
        return [
          { name: "ALT", unit: "U/L", normalRange: "7-56" },
          { name: "AST", unit: "U/L", normalRange: "10-40" },
          { name: "Bilirubin", unit: "mg/dL", normalRange: "0.2-1.2" },
          { name: "Albumin", unit: "g/dL", normalRange: "3.5-5.5" },
          { name: "ALP", unit: "U/L", normalRange: "30-120" }
        ];
      case "Kidney Function Test":
        return [
          { name: "Creatinine", unit: "mg/dL", normalRange: "0.6-1.2" },
          { name: "Urea", unit: "mg/dL", normalRange: "15-45" },
          { name: "eGFR", unit: "mL/min/1.73m²", normalRange: "90-120" }
        ];
      case "Cardiac Markers":
        return [
          { name: "Troponin", unit: "ng/mL", normalRange: "0-0.04" },
          { name: "CK_MB", unit: "U/L", normalRange: "0-5" },
          { name: "BNP", unit: "pg/mL", normalRange: "0-100" }
        ];
      case "Malaria Parasite Test":
        return [
          { name: "Parasite Detected", unit: "", normalRange: "Negative" },
          { name: "Parasite Type", unit: "", normalRange: "N/A" },
          { name: "Parasite Density", unit: "/μL", normalRange: "0" }
        ];
      default:
        return [];
    }
  }

  const handleValueChange = (index: number, value: string) => {
    setTestParameters(prev => prev.map((param, i) => 
      i === index ? { ...param, value } : param
    ));
  };

  const handleOpenFlagSelection = (index: number) => {
    setSelectedParameter(index);
    setShowFlagSelection(true);
  };

  const handleFlagChange = (index: number, flag: FlagType, source: "ai" | "human" | "both", reason: string) => {
    const timestamp = new Date().toISOString();
    setTestParameters(prev => prev.map((param, i) => 
      i === index ? { 
        ...param, 
        flag, 
        flagSource: 'manual', // All flags are manually selected by lab personnel
        flagReason: reason,
        flaggedBy: labPersonnel,
        flaggedAt: timestamp
      } : param
    ));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newFiles = Array.from(files).map(file => ({
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2) + " MB",
        type: file.type
      }));
      setUploadedFiles(prev => [...prev, ...newFiles]);
      toast.success(`${newFiles.length} file(s) uploaded successfully`);
    }
  };

  const handleRemoveFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    toast.info("File removed");
  };

  const handleSaveDraft = () => {
    setStatus('draft');
    toast.success("Draft saved successfully", {
      description: "You can continue editing later"
    });
    console.log('Saving draft:', { testParameters, preliminaryNotes, uploadedFiles });
  };

  const handleSubmit = () => {
    // Validate that all required fields are filled
    const hasCriticalResults = testParameters.some(param => param.flag === "critical");
    const allParametersEntered = testParameters.every(param => param.value && param.value.trim() !== "");

    if (!allParametersEntered) {
      toast.error("Please enter all test parameters", {
        description: "All result values are required before submission"
      });
      return;
    }

    setStatus('submitted');
    
    if (hasCriticalResults) {
      toast.error("🚨 CRITICAL RESULTS DETECTED", {
        description: "Immediate notifications sent to ordering physician and department head",
        duration: 8000,
      });
    } else {
      toast.success("Results submitted for validation", {
        description: "Senior lab staff will review before release"
      });
    }

    console.log('Submitting for validation:', { testParameters, preliminaryNotes, uploadedFiles });
    
    // Simulate API call delay
    setTimeout(() => {
      onComplete();
    }, 1000);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-NG', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'stat':
        return <Badge variant="destructive" className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-200 dark:border-red-800">
          <AlertTriangle className="h-3 w-3 mr-1" />
          STAT
        </Badge>;
      case 'urgent':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 border-orange-200 dark:border-orange-800">
          <AlertTriangle className="h-3 w-3 mr-1" />
          Urgent
        </Badge>;
      case 'routine':
        return <Badge variant="outline">Routine</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const getFlagBadge = (flag?: FlagType) => {
    if (!flag) return null;
    
    const configs = {
      normal: { color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-300 dark:border-green-700", label: "🟢 Normal" },
      abnormal: { color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 border-orange-300 dark:border-orange-700", label: "🟠 Abnormal" },
      critical: { color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-300 dark:border-red-700 animate-pulse", label: "🔴 CRITICAL" },
      borderline: { color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border-yellow-300 dark:border-yellow-700", label: "🟡 Borderline" },
      inconclusive: { color: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200 border-gray-300 dark:border-gray-700", label: "⚪ Inconclusive" }
    };

    const config = configs[flag];
    return <Badge className={config.color}>{config.label}</Badge>;
  };

  const isLabTest = order.department === 'lab';
  const hasCriticalResults = testParameters.some(param => param.flag === "critical");
  const hasAbnormalResults = testParameters.some(param => param.flag === "abnormal");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="flex items-center space-x-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Queue</span>
        </Button>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleSaveDraft}>
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90">
            <Send className="h-4 w-4 mr-2" />
            Submit for Validation
          </Button>
        </div>
      </div>

      {/* Critical/Abnormal Alert Banner */}
      {(hasCriticalResults || hasAbnormalResults) && (
        <Card className={`p-4 ${hasCriticalResults ? 'bg-red-50 dark:bg-red-950/20 border-2 border-red-500 dark:border-red-600' : 'bg-yellow-50 dark:bg-yellow-950/20 border-2 border-yellow-500 dark:border-yellow-600'}`}>
          <div className="flex items-start gap-3">
            <AlertTriangle className={`h-5 w-5 mt-0.5 ${hasCriticalResults ? 'text-red-600 dark:text-red-400 animate-pulse' : 'text-yellow-600 dark:text-yellow-400'}`} />
            <div className="flex-1">
              <p className={`font-semibold ${hasCriticalResults ? 'text-red-900 dark:text-red-200' : 'text-yellow-900 dark:text-yellow-200'}`}>
                {hasCriticalResults ? '🚨 CRITICAL RESULTS DETECTED' : '⚠️ ABNORMAL RESULTS DETECTED'}
              </p>
              <p className={`text-sm mt-1 ${hasCriticalResults ? 'text-red-800 dark:text-red-300' : 'text-yellow-800 dark:text-yellow-300'}`}>
                {hasCriticalResults 
                  ? 'Critical flags require immediate notification to ordering physician and senior staff upon submission.'
                  : 'Abnormal results will be highlighted in the report for physician review.'}
              </p>
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient Summary */}
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-primary/10 dark:bg-primary/20 rounded-lg">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">Patient Information</h3>
              <p className="text-sm text-muted-foreground">Encounter details</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <Label className="text-sm text-muted-foreground">Patient Name</Label>
              <p className="font-medium">{order.patientName}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Medical Record Number</Label>
              <p className="font-medium">{order.patientMrn}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Age & Gender</Label>
              <p>{patientAge} years, {patientGender === "female" ? "Female" : "Male"}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Address</Label>
              <p className="text-sm">15 Adebayo Street, Ikeja, Lagos</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Medical History</Label>
              <div className="flex flex-wrap gap-1 mt-1">
                {patientHistory.map((condition, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {condition}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Allergies</Label>
              <p className="text-sm text-red-600 dark:text-red-400">Penicillin (documented)</p>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="space-y-3">
            <div>
              <Label className="text-sm text-muted-foreground">Clinical Notes</Label>
              <p className="text-sm">Patient presents with fatigue and suspected iron deficiency. Routine screening requested.</p>
            </div>
          </div>
        </Card>

        {/* Order Details & Results Entry */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              {isLabTest ? (
                <FlaskConical className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              ) : (
                <Camera className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              )}
            </div>
            <div>
              <h3 className="font-semibold">Order Details & Results Entry</h3>
              <p className="text-sm text-muted-foreground">Enter results with AI-assisted flagging</p>
            </div>
          </div>

          {/* Order Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
            <div>
              <Label className="text-sm text-muted-foreground">Order ID</Label>
              <p className="font-medium">{order.orderId}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Test/Procedure</Label>
              <p className="font-medium">{order.testName}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Ordering Provider</Label>
              <p>{order.providerName}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Priority</Label>
              <div className="mt-1">{getPriorityBadge(order.priority)}</div>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Order Date</Label>
              <p>{formatDate(order.createdAt)}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">Department</Label>
              <p className="capitalize">{order.department}</p>
            </div>
          </div>

          {/* Results Entry */}
          <ScrollArea className="h-[600px] pr-4">
            <div className="space-y-6">
              {isLabTest ? (
                /* Laboratory Results Entry with AI Flagging */
                <>
                  <div>
                    <h4 className="font-semibold mb-4 flex items-center gap-2">
                      <FlaskConical className="h-5 w-5 text-primary" />
                      Test Results
                    </h4>
                    <div className="space-y-6">
                      {testParameters.map((param, index) => (
                        <div key={index} className="space-y-3">
                          {/* Parameter Entry Row */}
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                            <div>
                              <Label htmlFor={`param-${index}`} className="font-semibold">
                                {param.name}
                              </Label>
                              <Input
                                id={`param-${index}`}
                                type="number"
                                step="0.01"
                                value={param.value || ""}
                                onChange={(e) => handleValueChange(index, e.target.value)}
                                placeholder="Enter value"
                                className="mt-1"
                              />
                            </div>
                            <div>
                              <Label className="text-sm text-muted-foreground">Unit</Label>
                              <p className="text-sm font-medium mt-2">{param.unit}</p>
                            </div>
                            <div>
                              <Label className="text-sm text-muted-foreground">Normal Range</Label>
                              <p className="text-sm text-green-600 dark:text-green-400 font-medium mt-2">{param.normalRange}</p>
                            </div>
                            <div>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleOpenFlagSelection(index)}
                                disabled={!param.value || param.value.trim() === ""}
                                className="w-full"
                              >
                                {param.flag ? "Update Flag" : "Select Flag"}
                              </Button>
                            </div>
                          </div>

                          {/* Flag Selection Component - Show when parameter is selected */}
                          {showFlagSelection && selectedParameter === index && param.value && (
                            <div className="ml-0 md:ml-4">
                              <AIResultFlagging
                                testName={param.name}
                                value={parseFloat(param.value)}
                                unit={param.unit}
                                referenceRange={param.normalRange}
                                patientAge={patientAge}
                                patientGender={patientGender}
                                patientHistory={patientHistory}
                                onFlagChange={(flag, source, reason) => {
                                  handleFlagChange(index, flag, source, reason);
                                  setShowFlagSelection(false);
                                  setSelectedParameter(null);
                                }}
                                initialFlag={param.flag}
                                initialReason={param.flagReason}
                              />
                            </div>
                          )}

                          {/* Display Current Flag */}
                          {param.flag && !(showFlagSelection && selectedParameter === index) && (
                            <div className="ml-0 md:ml-4 p-3 bg-gray-50 dark:bg-gray-900/50 border rounded-lg">
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  {getFlagBadge(param.flag)}
                                  <Badge variant="outline" className="text-xs">
                                    Flagged by: {param.flaggedBy || labPersonnel}
                                  </Badge>
                                </div>
                              </div>
                              {param.flagReason && (
                                <p className="text-sm text-muted-foreground mt-2">
                                  <strong>Reason:</strong> {param.flagReason}
                                </p>
                              )}
                              {param.flaggedAt && (
                                <p className="text-xs text-muted-foreground mt-1">
                                  <strong>Date & Time:</strong> {new Date(param.flaggedAt).toLocaleString('en-NG', {
                                    day: '2-digit',
                                    month: 'short',
                                    year: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </p>
                              )}
                            </div>
                          )}

                          {index < testParameters.length - 1 && <Separator className="mt-4" />}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                /* Imaging Upload */
                <>
                  <div>
                    <h4 className="font-semibold mb-4 flex items-center gap-2">
                      <Camera className="h-5 w-5 text-primary" />
                      Upload Images/Reports
                    </h4>
                    <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 text-center hover:border-primary transition-colors">
                      <Upload className="h-8 w-8 text-gray-400 dark:text-gray-600 mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Drag and drop files here, or click to browse
                      </p>
                      <input
                        type="file"
                        multiple
                        accept=".jpg,.jpeg,.png,.pdf,.dcm"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="file-upload"
                      />
                      <label htmlFor="file-upload">
                        <Button variant="outline" size="sm" asChild>
                          <span>Choose Files</span>
                        </Button>
                      </label>
                      <p className="text-xs text-muted-foreground mt-2">
                        Supported formats: JPEG, PNG, PDF, DICOM
                      </p>
                    </div>

                    {uploadedFiles.length > 0 && (
                      <div className="mt-4">
                        <Label className="text-sm text-muted-foreground">Uploaded Files ({uploadedFiles.length})</Label>
                        <div className="space-y-2 mt-2">
                          {uploadedFiles.map((file, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg border">
                              <div className="flex items-center space-x-3">
                                <FileText className="h-4 w-4 text-muted-foreground" />
                                <div>
                                  <p className="text-sm font-medium">{file.name}</p>
                                  <p className="text-xs text-muted-foreground">{file.size}</p>
                                </div>
                              </div>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                                onClick={() => handleRemoveFile(index)}
                              >
                                Remove
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* Preliminary Notes */}
              <div>
                <Label htmlFor="notes" className="font-semibold">Preliminary Notes</Label>
                <Textarea
                  id="notes"
                  value={preliminaryNotes}
                  onChange={(e) => setPreliminaryNotes(e.target.value)}
                  placeholder="Enter any observations, technical notes, or preliminary findings..."
                  rows={5}
                  className="mt-2"
                />
              </div>

              {/* Summary */}
              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <h5 className="font-semibold mb-2">Submission Summary</h5>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Results will be sent for senior staff validation</li>
                  <li>• Critical flags trigger immediate physician notification</li>
                  <li>• All changes are logged in the audit trail</li>
                  <li>• Patient will be notified once results are released</li>
                </ul>
              </div>
            </div>
          </ScrollArea>
        </Card>
      </div>
    </div>
  );
}
