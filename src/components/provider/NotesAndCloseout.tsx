import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Separator } from "../ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { 
  FileText, 
  Save, 
  Check, 
  Clock, 
  User, 
  Calendar, 
  Download, 
  Send, 
  Eye,
  Activity,
  Heart,
  Thermometer,
  Weight,
  Pill,
  TestTube,
  UserCheck,
  AlertCircle,
  CheckCircle,
  Upload,
  X,
  File,
  Image as ImageIcon,
  Paperclip,
  Edit
} from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "../../lib/api/client";

interface NotesAndCloseoutProps {
  consultationId: string | null;
  onScheduleFollowup: () => void;
}

interface SOAPNote {
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  vitals: {
    bloodPressure: string;
    heartRate: string;
    temperature: string;
    weight: string;
    height: string;
    respiratoryRate: string;
    oxygenSaturation: string;
  };
}

interface EncounterSummary {
  patient: string;
  date: string;
  duration: string;
  type: string;
  provider: string;
  orders: Array<{
    type: string;
    name: string;
  }>;
  prescriptions: Array<{
    medication: string;
    dosage: string;
    frequency: string;
  }>;
  followUp?: {
    date: string;
    reason: string;
  };
}

export function NotesAndCloseout({ consultationId, onScheduleFollowup }: NotesAndCloseoutProps) {
  const [soapNote, setSOAPNote] = useState<SOAPNote>({
    subjective: "",
    objective: "",
    assessment: "",
    plan: "",
    vitals: {
      bloodPressure: "",
      heartRate: "",
      temperature: "",
      weight: "",
      height: "",
      respiratoryRate: "",
      oxygenSaturation: ""
    }
  });

  const [isDraft, setIsDraft] = useState(true);
  const [isFinalized, setIsFinalized] = useState(false);
  const [showSummaryDialog, setShowSummaryDialog] = useState(false);
  const [activeTab, setActiveTab] = useState("soap");
  const [attachments, setAttachments] = useState<Array<{
    id: string;
    name: string;
    size: string;
    type: string;
    uploadDate: string;
  }>>([]);

  // Load existing SOAP notes when consultationId changes
  useEffect(() => {
    const loadNotes = async () => {
      if (!consultationId) {
        // Reset to empty state when no consultation is selected
        setSOAPNote({
          subjective: "",
          objective: "",
          assessment: "",
          plan: "",
          vitals: {
            bloodPressure: "",
            heartRate: "",
            temperature: "",
            weight: "",
            height: "",
            respiratoryRate: "",
            oxygenSaturation: ""
          }
        });
        setIsDraft(true);
        setIsFinalized(false);
        return;
      }

      try {
        const consultation = await apiRequest<{ consultation: any }>(`/consultation/${consultationId}`);
        if (consultation?.consultation?.consultationNotes) {
          const notes = consultation.consultation.consultationNotes;
          setSOAPNote({
            subjective: notes.subjective || "",
            objective: notes.objective || "",
            assessment: notes.assessment || "",
            plan: notes.plan || "",
            vitals: notes.vitals || {
              bloodPressure: "",
              heartRate: "",
              temperature: "",
              weight: "",
              height: "",
              respiratoryRate: "",
              oxygenSaturation: ""
            }
          });
          // If notes exist, they're likely finalized or at least saved
          setIsDraft(false);
          setIsFinalized(!!notes.assessment && !!notes.plan);
        }
      } catch (error: any) {
        // Notes might not exist yet, which is fine
        console.log("No existing notes found or error loading:", error);
      }
    };

    loadNotes();
  }, [consultationId]);

  // Mock data for the encounter
  const encounterSummary: EncounterSummary = {
    patient: "Adebayo Ogundimu",
    date: "January 4, 2025",
    duration: "25 minutes",
    type: "Follow-up Consultation",
    provider: "Dr. Amaka Okafor",
    orders: [
      { type: "Lab", name: "Lipid Panel" },
      { type: "Lab", name: "HbA1c" }
    ],
    prescriptions: [
      { medication: "Lisinopril", dosage: "10mg", frequency: "Once daily" },
      { medication: "Metformin", dosage: "500mg", frequency: "Twice daily" }
    ]
  };

  const handleSOAPChange = (field: keyof SOAPNote, value: string) => {
    setSOAPNote(prev => ({
      ...prev,
      [field]: value
    }));
    setIsDraft(true);
  };

  const handleVitalChange = (vital: keyof SOAPNote['vitals'], value: string) => {
    setSOAPNote(prev => ({
      ...prev,
      vitals: {
        ...prev.vitals,
        [vital]: value
      }
    }));
    setIsDraft(true);
  };

  const handleSaveDraft = async () => {
    if (!consultationId) {
      toast.error("No consultation selected");
      return;
    }

    try {
      await apiRequest(`/consultation/${consultationId}/notes`, {
        method: "PUT",
        body: JSON.stringify({
          subjective: soapNote.subjective,
          objective: soapNote.objective,
          assessment: soapNote.assessment,
          plan: soapNote.plan,
          vitals: soapNote.vitals,
        }),
      });
      setIsDraft(false);
      toast.success("Note saved as draft");
    } catch (error: any) {
      console.error("Error saving draft:", error);
      toast.error(error?.message || "Failed to save draft");
    }
  };

  const handleFinalizeNote = async () => {
    if (!consultationId) {
      toast.error("No consultation selected");
      return;
    }

    if (!soapNote.subjective || !soapNote.objective || !soapNote.assessment || !soapNote.plan) {
      toast.error("Please complete all SOAP sections before finalizing");
      return;
    }

    try {
      await apiRequest(`/consultation/${consultationId}/notes`, {
        method: "PUT",
        body: JSON.stringify({
          subjective: soapNote.subjective,
          objective: soapNote.objective,
          assessment: soapNote.assessment,
          plan: soapNote.plan,
          vitals: soapNote.vitals,
        }),
      });
      setIsFinalized(true);
      setIsDraft(false);
      toast.success("Encounter note finalized");
    } catch (error: any) {
      console.error("Error finalizing note:", error);
      toast.error(error?.message || "Failed to finalize note");
    }
  };

  const handleEditNote = () => {
    setIsFinalized(false);
    setIsDraft(true);
    toast.info("Note unlocked for editing");
  };

  const handleCloseEncounter = () => {
    if (!isFinalized) {
      toast.error("Please finalize the SOAP note before closing the encounter");
      return;
    }
    
    setShowSummaryDialog(true);
    toast.success("Consultation completed successfully");
  };

  const generateEncounterSummary = () => {
    // This would generate a PDF or structured summary in a real implementation
    toast.success("Encounter summary generated and sent to patient");
    setShowSummaryDialog(false);
  };

  if (!consultationId) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-96">
          <div className="text-center">
            <FileText className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl mb-2">No Active Consultation</h3>
            <p className="text-gray-600">Select a consultation to document notes and close-out.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Clinical Documentation & Close-out
            </CardTitle>
            <div className="flex items-center gap-2">
              {isDraft && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Draft
                </Badge>
              )}
              {isFinalized && (
                <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  Finalized
                </Badge>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <User className="w-4 h-4" />
              {encounterSummary.patient}
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {encounterSummary.date}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {encounterSummary.duration}
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="soap">SOAP Note</TabsTrigger>
              <TabsTrigger value="vitals">Vital Signs</TabsTrigger>
              <TabsTrigger value="summary">Encounter Summary</TabsTrigger>
              <TabsTrigger value="attachments">Attachments</TabsTrigger>
            </TabsList>

            <TabsContent value="soap" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Subjective */}
                <div className="space-y-3">
                  <Label htmlFor="subjective" className="text-base font-medium">
                    Subjective (S) - Chief Complaint & History
                  </Label>
                  <Textarea
                    id="subjective"
                    placeholder="Patient's chief complaint, history of present illness, review of systems..."
                    value={soapNote.subjective}
                    onChange={(e) => handleSOAPChange('subjective', e.target.value)}
                    className="min-h-[120px]"
                    disabled={isFinalized}
                  />
                </div>

                {/* Objective */}
                <div className="space-y-3">
                  <Label htmlFor="objective" className="text-base font-medium">
                    Objective (O) - Physical Exam & Findings
                  </Label>
                  <Textarea
                    id="objective"
                    placeholder="Physical examination findings, vital signs, diagnostic test results..."
                    value={soapNote.objective}
                    onChange={(e) => handleSOAPChange('objective', e.target.value)}
                    className="min-h-[120px]"
                    disabled={isFinalized}
                  />
                </div>

                {/* Assessment */}
                <div className="space-y-3">
                  <Label htmlFor="assessment" className="text-base font-medium">
                    Assessment (A) - Clinical Impression
                  </Label>
                  <Textarea
                    id="assessment"
                    placeholder="Primary and differential diagnoses, clinical reasoning..."
                    value={soapNote.assessment}
                    onChange={(e) => handleSOAPChange('assessment', e.target.value)}
                    className="min-h-[120px]"
                    disabled={isFinalized}
                  />
                </div>

                {/* Plan */}
                <div className="space-y-3">
                  <Label htmlFor="plan" className="text-base font-medium">
                    Plan (P) - Treatment & Follow-up
                  </Label>
                  <Textarea
                    id="plan"
                    placeholder="Treatment plan, medications, patient education, follow-up instructions..."
                    value={soapNote.plan}
                    onChange={(e) => handleSOAPChange('plan', e.target.value)}
                    className="min-h-[120px]"
                    disabled={isFinalized}
                  />
                </div>
              </div>

              <Separator />

              <div className="flex justify-between items-center">
                <div className="flex gap-2">
                  {!isFinalized && (
                    <>
                      <Button variant="outline" onClick={handleSaveDraft}>
                        <Save className="w-4 h-4 mr-2" />
                        Save Draft
                      </Button>
                      <Button onClick={handleFinalizeNote}>
                        <Check className="w-4 h-4 mr-2" />
                        Finalize Note
                      </Button>
                    </>
                  )}
                </div>
                
                {isFinalized && (
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={handleEditNote}>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Note
                    </Button>
                    <Button variant="outline" onClick={onScheduleFollowup}>
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Follow-up
                    </Button>
                    <Button onClick={handleCloseEncounter}>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Close Encounter
                    </Button>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="vitals" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="bp" className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-red-500" />
                    Blood Pressure
                  </Label>
                  <Input
                    id="bp"
                    placeholder="120/80 mmHg"
                    value={soapNote.vitals.bloodPressure}
                    onChange={(e) => handleVitalChange('bloodPressure', e.target.value)}
                    disabled={isFinalized}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hr" className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-blue-500" />
                    Heart Rate
                  </Label>
                  <Input
                    id="hr"
                    placeholder="72 bpm"
                    value={soapNote.vitals.heartRate}
                    onChange={(e) => handleVitalChange('heartRate', e.target.value)}
                    disabled={isFinalized}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="temp" className="flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-orange-500" />
                    Temperature
                  </Label>
                  <Input
                    id="temp"
                    placeholder="36.5°C"
                    value={soapNote.vitals.temperature}
                    onChange={(e) => handleVitalChange('temperature', e.target.value)}
                    disabled={isFinalized}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weight" className="flex items-center gap-2">
                    <Weight className="w-4 h-4 text-green-500" />
                    Weight
                  </Label>
                  <Input
                    id="weight"
                    placeholder="70 kg"
                    value={soapNote.vitals.weight}
                    onChange={(e) => handleVitalChange('weight', e.target.value)}
                    disabled={isFinalized}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="height" className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-purple-500" />
                    Height
                  </Label>
                  <Input
                    id="height"
                    placeholder="170 cm"
                    value={soapNote.vitals.height}
                    onChange={(e) => handleVitalChange('height', e.target.value)}
                    disabled={isFinalized}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rr" className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-indigo-500" />
                    Respiratory Rate
                  </Label>
                  <Input
                    id="rr"
                    placeholder="16/min"
                    value={soapNote.vitals.respiratoryRate}
                    onChange={(e) => handleVitalChange('respiratoryRate', e.target.value)}
                    disabled={isFinalized}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="spo2" className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-cyan-500" />
                    Oxygen Saturation
                  </Label>
                  <Input
                    id="spo2"
                    placeholder="98%"
                    value={soapNote.vitals.oxygenSaturation}
                    onChange={(e) => handleVitalChange('oxygenSaturation', e.target.value)}
                    disabled={isFinalized}
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="summary" className="space-y-6">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <TestTube className="w-4 h-4" />
                        Orders Placed
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {encounterSummary.orders.length > 0 ? (
                        <div className="space-y-2">
                          {encounterSummary.orders.map((order, index) => (
                            <div key={index} className="flex items-center gap-2 text-sm">
                              <Badge variant="outline">{order.type}</Badge>
                              <span>{order.name}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">No orders placed</p>
                      )}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Pill className="w-4 h-4" />
                        Prescriptions
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {encounterSummary.prescriptions.length > 0 ? (
                        <div className="space-y-2">
                          {encounterSummary.prescriptions.map((rx, index) => (
                            <div key={index} className="text-sm">
                              <p className="font-medium">{rx.medication} {rx.dosage}</p>
                              <p className="text-gray-500">{rx.frequency}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">No prescriptions issued</p>
                      )}
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Encounter Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <Label className="text-xs text-gray-500">Patient</Label>
                        <p>{encounterSummary.patient}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-gray-500">Date & Duration</Label>
                        <p>{encounterSummary.date} • {encounterSummary.duration}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-gray-500">Type</Label>
                        <p>{encounterSummary.type}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {isFinalized && (
                  <div className="flex gap-3">
                    <Button variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Download Summary
                    </Button>
                    <Button variant="outline">
                      <Send className="w-4 h-4 mr-2" />
                      Send to Patient
                    </Button>
                    <Button variant="outline">
                      <Eye className="w-4 h-4 mr-2" />
                      Preview Summary
                    </Button>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="attachments" className="space-y-6">
              {/* Upload Area */}
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  multiple
                  onChange={(e) => {
                    const files = e.target.files;
                    if (files) {
                      Array.from(files).forEach(file => {
                        const newAttachment = {
                          id: Date.now().toString() + Math.random(),
                          name: file.name,
                          size: (file.size / 1024).toFixed(2) + ' KB',
                          type: file.type || 'application/octet-stream',
                          uploadDate: new Date().toLocaleDateString('en-NG')
                        };
                        setAttachments(prev => [...prev, newAttachment]);
                      });
                      toast.success(`${files.length} file(s) uploaded successfully`);
                    }
                  }}
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                  <p className="text-sm font-medium mb-1">Click to upload or drag and drop</p>
                  <p className="text-xs text-muted-foreground">
                    PDF, DOC, DOCX, JPG, PNG up to 10MB
                  </p>
                </label>
              </div>

              {/* Uploaded Files List */}
              {attachments.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Uploaded Files ({attachments.length})</h4>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => {
                        setAttachments([]);
                        toast.success("All attachments removed");
                      }}
                    >
                      Clear All
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {attachments.map((file) => {
                      const getFileIcon = (type: string) => {
                        if (type.startsWith('image/')) return <ImageIcon className="w-5 h-5 text-blue-500" />;
                        if (type.includes('pdf')) return <File className="w-5 h-5 text-red-500" />;
                        return <Paperclip className="w-5 h-5 text-gray-500" />;
                      };

                      return (
                        <div
                          key={file.id}
                          className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border"
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            {getFileIcon(file.type)}
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">{file.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {file.size} • Uploaded {file.uploadDate}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                toast.success(`Downloading ${file.name}`);
                              }}
                            >
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setAttachments(prev => prev.filter(f => f.id !== file.id));
                                toast.success(`${file.name} removed`);
                              }}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="bg-muted/30 p-4 rounded-lg">
                <h4 className="font-medium mb-3 text-sm">Quick Upload Options</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <Button variant="outline" size="sm" className="justify-start" disabled={isFinalized}>
                    <ImageIcon className="w-4 h-4 mr-2" />
                    Add Image
                  </Button>
                  <Button variant="outline" size="sm" className="justify-start" disabled={isFinalized}>
                    <File className="w-4 h-4 mr-2" />
                    Add Document
                  </Button>
                  <Button variant="outline" size="sm" className="justify-start" disabled={isFinalized}>
                    <TestTube className="w-4 h-4 mr-2" />
                    Lab Results
                  </Button>
                  <Button variant="outline" size="sm" className="justify-start" disabled={isFinalized}>
                    <Paperclip className="w-4 h-4 mr-2" />
                    Other Files
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Encounter Summary Dialog */}
      <Dialog open={showSummaryDialog} onOpenChange={setShowSummaryDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              Consultation Completed
            </DialogTitle>
            <DialogDescription>
              The consultation has been successfully completed. Review the summary and next steps before closing.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <h4 className="font-medium text-green-800">Encounter Successfully Closed</h4>
              </div>
              <p className="text-sm text-green-700">
                The consultation has been completed and all documentation has been finalized.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium">Next Steps:</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Send className="w-4 h-4 text-blue-600" />
                  <span>Encounter summary will be sent to patient portal</span>
                </div>
                <div className="flex items-center gap-2">
                  <TestTube className="w-4 h-4 text-purple-600" />
                  <span>Lab orders have been transmitted to laboratory</span>
                </div>
                <div className="flex items-center gap-2">
                  <Pill className="w-4 h-4 text-green-600" />
                  <span>Prescriptions have been sent to pharmacy</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-orange-600" />
                  <span>Follow-up reminders will be sent to patient</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={generateEncounterSummary} className="flex-1">
                <Send className="w-4 h-4 mr-2" />
                Send Summary to Patient
              </Button>
              <Button variant="outline" onClick={() => setShowSummaryDialog(false)}>
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}