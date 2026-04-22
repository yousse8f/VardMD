import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Switch } from "../ui/switch";
import { Textarea } from "../ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Alert, AlertDescription } from "../ui/alert";
import { ScrollArea } from "../ui/scroll-area";
import {
  Settings,
  Plus,
  Edit,
  Trash2,
  Save,
  AlertTriangle,
  Bell,
  Mail,
  MessageSquare,
  Smartphone,
  Users,
  TrendingUp,
  CheckCircle,
  Info
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface TestThreshold {
  id: string;
  testName: string;
  category: string;
  unit: string;
  normalLow: number;
  normalHigh: number;
  abnormalLow?: number;
  abnormalHigh?: number;
  criticalLow?: number;
  criticalHigh?: number;
  isActive: boolean;
  ageAdjusted: boolean;
  genderSpecific: boolean;
}

interface NotificationRule {
  id: string;
  name: string;
  condition: string;
  recipients: string[];
  channels: ("email" | "sms" | "push" | "dashboard")[];
  isActive: boolean;
}

interface AIConfig {
  enabled: boolean;
  sensitivity: "strict" | "moderate" | "lenient";
  autoApplyCritical: boolean;
  confidenceThreshold: number;
}

const mockTestThresholds: TestThreshold[] = [
  {
    id: "TH-001",
    testName: "Potassium",
    category: "Electrolytes",
    unit: "mmol/L",
    normalLow: 3.5,
    normalHigh: 5.1,
    abnormalLow: 3.0,
    abnormalHigh: 5.5,
    criticalLow: 2.5,
    criticalHigh: 6.0,
    isActive: true,
    ageAdjusted: false,
    genderSpecific: false
  },
  {
    id: "TH-002",
    testName: "Glucose",
    category: "Biochemistry",
    unit: "mg/dL",
    normalLow: 70,
    normalHigh: 140,
    abnormalLow: 60,
    abnormalHigh: 200,
    criticalLow: 50,
    criticalHigh: 400,
    isActive: true,
    ageAdjusted: true,
    genderSpecific: false
  },
  {
    id: "TH-003",
    testName: "Hemoglobin",
    category: "Hematology",
    unit: "g/dL",
    normalLow: 12.0,
    normalHigh: 16.0,
    abnormalLow: 10.0,
    abnormalHigh: 18.0,
    criticalLow: 7.0,
    criticalHigh: 20.0,
    isActive: true,
    ageAdjusted: true,
    genderSpecific: true
  },
  {
    id: "TH-004",
    testName: "Troponin",
    category: "Cardiac",
    unit: "ng/mL",
    normalLow: 0,
    normalHigh: 0.04,
    abnormalHigh: 0.1,
    criticalHigh: 0.4,
    isActive: true,
    ageAdjusted: false,
    genderSpecific: false
  }
];

const mockNotificationRules: NotificationRule[] = [
  {
    id: "NR-001",
    name: "Critical Potassium Alert",
    condition: "Potassium > 6.0 OR Potassium < 2.5",
    recipients: ["Ordering Physician", "Department Head", "Nephrology On-Call"],
    channels: ["email", "sms", "push", "dashboard"],
    isActive: true
  },
  {
    id: "NR-002",
    name: "Cardiac Marker Emergency",
    condition: "Troponin > 0.4 OR CK-MB > 25",
    recipients: ["Ordering Physician", "Cardiology Team", "Emergency Department"],
    channels: ["sms", "push", "dashboard"],
    isActive: true
  },
  {
    id: "NR-003",
    name: "Severe Hypoglycemia",
    condition: "Glucose < 50",
    recipients: ["Ordering Physician", "Nursing Station", "Endocrinology On-Call"],
    channels: ["sms", "push", "dashboard"],
    isActive: true
  }
];

export function LabResultFlagConfiguration() {
  const [testThresholds, setTestThresholds] = useState<TestThreshold[]>(mockTestThresholds);
  const [notificationRules, setNotificationRules] = useState<NotificationRule[]>(mockNotificationRules);
  const [aiConfig, setAiConfig] = useState<AIConfig>({
    enabled: true,
    sensitivity: "moderate",
    autoApplyCritical: true,
    confidenceThreshold: 85
  });
  const [selectedThreshold, setSelectedThreshold] = useState<TestThreshold | null>(null);
  const [showThresholdDialog, setShowThresholdDialog] = useState(false);
  const [showRuleDialog, setShowRuleDialog] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleSaveThreshold = () => {
    if (!selectedThreshold) return;

    if (isEditing) {
      setTestThresholds(prev => 
        prev.map(t => t.id === selectedThreshold.id ? selectedThreshold : t)
      );
      toast.success("Threshold updated successfully");
    } else {
      setTestThresholds(prev => [...prev, { ...selectedThreshold, id: `TH-${Date.now()}` }]);
      toast.success("Threshold added successfully");
    }

    setShowThresholdDialog(false);
    setSelectedThreshold(null);
    setIsEditing(false);
  };

  const handleEditThreshold = (threshold: TestThreshold) => {
    setSelectedThreshold(threshold);
    setIsEditing(true);
    setShowThresholdDialog(true);
  };

  const handleDeleteThreshold = (id: string) => {
    setTestThresholds(prev => prev.filter(t => t.id !== id));
    toast.success("Threshold deleted successfully");
  };

  const handleToggleThreshold = (id: string) => {
    setTestThresholds(prev =>
      prev.map(t => t.id === id ? { ...t, isActive: !t.isActive } : t)
    );
  };

  const handleSaveAIConfig = () => {
    toast.success("AI configuration saved successfully", {
      description: "Changes will take effect immediately for new results"
    });
  };

  const ThresholdForm = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="test-name">Test Name *</Label>
          <Input
            id="test-name"
            value={selectedThreshold?.testName || ""}
            onChange={(e) => setSelectedThreshold(prev => prev ? { ...prev, testName: e.target.value } : null)}
            placeholder="e.g., Potassium"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Category *</Label>
          <Select
            value={selectedThreshold?.category}
            onValueChange={(value) => setSelectedThreshold(prev => prev ? { ...prev, category: value } : null)}
          >
            <SelectTrigger id="category">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Electrolytes">Electrolytes</SelectItem>
              <SelectItem value="Hematology">Hematology</SelectItem>
              <SelectItem value="Biochemistry">Biochemistry</SelectItem>
              <SelectItem value="Cardiac">Cardiac Markers</SelectItem>
              <SelectItem value="Liver">Liver Function</SelectItem>
              <SelectItem value="Kidney">Kidney Function</SelectItem>
              <SelectItem value="Thyroid">Thyroid</SelectItem>
              <SelectItem value="Coagulation">Coagulation</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="unit">Unit *</Label>
        <Input
          id="unit"
          value={selectedThreshold?.unit || ""}
          onChange={(e) => setSelectedThreshold(prev => prev ? { ...prev, unit: e.target.value } : null)}
          placeholder="e.g., mmol/L, mg/dL, g/dL"
        />
      </div>

      <Separator />
      <p className="font-semibold">Normal Range</p>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="normal-low">Normal Low *</Label>
          <Input
            id="normal-low"
            type="number"
            step="0.01"
            value={selectedThreshold?.normalLow || ""}
            onChange={(e) => setSelectedThreshold(prev => prev ? { ...prev, normalLow: parseFloat(e.target.value) } : null)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="normal-high">Normal High *</Label>
          <Input
            id="normal-high"
            type="number"
            step="0.01"
            value={selectedThreshold?.normalHigh || ""}
            onChange={(e) => setSelectedThreshold(prev => prev ? { ...prev, normalHigh: parseFloat(e.target.value) } : null)}
          />
        </div>
      </div>

      <Separator />
      <p className="font-semibold">Abnormal Range (Optional)</p>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="abnormal-low">Abnormal Low</Label>
          <Input
            id="abnormal-low"
            type="number"
            step="0.01"
            value={selectedThreshold?.abnormalLow || ""}
            onChange={(e) => setSelectedThreshold(prev => prev ? { ...prev, abnormalLow: parseFloat(e.target.value) || undefined } : null)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="abnormal-high">Abnormal High</Label>
          <Input
            id="abnormal-high"
            type="number"
            step="0.01"
            value={selectedThreshold?.abnormalHigh || ""}
            onChange={(e) => setSelectedThreshold(prev => prev ? { ...prev, abnormalHigh: parseFloat(e.target.value) || undefined } : null)}
          />
        </div>
      </div>

      <Separator />
      <p className="font-semibold text-red-600">Critical Range (Optional)</p>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="critical-low">Critical Low</Label>
          <Input
            id="critical-low"
            type="number"
            step="0.01"
            value={selectedThreshold?.criticalLow || ""}
            onChange={(e) => setSelectedThreshold(prev => prev ? { ...prev, criticalLow: parseFloat(e.target.value) || undefined } : null)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="critical-high">Critical High</Label>
          <Input
            id="critical-high"
            type="number"
            step="0.01"
            value={selectedThreshold?.criticalHigh || ""}
            onChange={(e) => setSelectedThreshold(prev => prev ? { ...prev, criticalHigh: parseFloat(e.target.value) || undefined } : null)}
          />
        </div>
      </div>

      <Separator />
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label htmlFor="age-adjusted">Age-Adjusted Ranges</Label>
          <Switch
            id="age-adjusted"
            checked={selectedThreshold?.ageAdjusted}
            onCheckedChange={(checked) => setSelectedThreshold(prev => prev ? { ...prev, ageAdjusted: checked } : null)}
          />
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="gender-specific">Gender-Specific Ranges</Label>
          <Switch
            id="gender-specific"
            checked={selectedThreshold?.genderSpecific}
            onCheckedChange={(checked) => setSelectedThreshold(prev => prev ? { ...prev, genderSpecific: checked } : null)}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Settings className="h-6 w-6 text-primary" />
          Lab Result Flag Configuration
        </h2>
        <p className="text-sm text-muted-foreground">
          Configure thresholds, AI settings, and notification rules for critical result flagging
        </p>
      </div>

      <Tabs defaultValue="thresholds" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="thresholds">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Test Thresholds
          </TabsTrigger>
          <TabsTrigger value="ai-config">
            <TrendingUp className="h-4 w-4 mr-2" />
            AI Configuration
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="h-4 w-4 mr-2" />
            Notification Rules
          </TabsTrigger>
        </TabsList>

        {/* Test Thresholds Tab */}
        <TabsContent value="thresholds" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Manage reference ranges and critical thresholds for lab tests
            </p>
            <Button
              onClick={() => {
                setSelectedThreshold({
                  id: "",
                  testName: "",
                  category: "",
                  unit: "",
                  normalLow: 0,
                  normalHigh: 0,
                  isActive: true,
                  ageAdjusted: false,
                  genderSpecific: false
                });
                setIsEditing(false);
                setShowThresholdDialog(true);
              }}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Test Threshold
            </Button>
          </div>

          <ScrollArea className="h-[600px]">
            <div className="space-y-3">
              {testThresholds.map(threshold => (
                <Card key={threshold.id} className={!threshold.isActive ? "opacity-50" : ""}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold">{threshold.testName}</h4>
                          <Badge variant="outline">{threshold.category}</Badge>
                          {threshold.ageAdjusted && (
                            <Badge variant="secondary" className="text-xs">Age-Adjusted</Badge>
                          )}
                          {threshold.genderSpecific && (
                            <Badge variant="secondary" className="text-xs">Gender-Specific</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">Unit: {threshold.unit}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={threshold.isActive}
                          onCheckedChange={() => handleToggleThreshold(threshold.id)}
                        />
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditThreshold(threshold)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteThreshold(threshold.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Normal Range</p>
                        <p className="font-semibold text-green-700 dark:text-green-300">
                          {threshold.normalLow} - {threshold.normalHigh}
                        </p>
                      </div>
                      <div className="p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Abnormal Range</p>
                        <p className="font-semibold text-yellow-700 dark:text-yellow-300">
                          {threshold.abnormalLow && `< ${threshold.abnormalLow}`}
                          {threshold.abnormalLow && threshold.abnormalHigh && " | "}
                          {threshold.abnormalHigh && `> ${threshold.abnormalHigh}`}
                          {!threshold.abnormalLow && !threshold.abnormalHigh && "Not set"}
                        </p>
                      </div>
                      <div className="p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Critical Range</p>
                        <p className="font-semibold text-red-700 dark:text-red-300">
                          {threshold.criticalLow && `< ${threshold.criticalLow}`}
                          {threshold.criticalLow && threshold.criticalHigh && " | "}
                          {threshold.criticalHigh && `> ${threshold.criticalHigh}`}
                          {!threshold.criticalLow && !threshold.criticalHigh && "Not set"}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        {/* AI Configuration Tab */}
        <TabsContent value="ai-config" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Critical Result Detector</CardTitle>
              <CardDescription>
                Configure AI-powered automatic result flagging and detection sensitivity
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="ai-enabled" className="text-base">Enable AI Detection</Label>
                  <p className="text-sm text-muted-foreground">
                    Use AI to automatically suggest flags for lab results
                  </p>
                </div>
                <Switch
                  id="ai-enabled"
                  checked={aiConfig.enabled}
                  onCheckedChange={(checked) => setAiConfig(prev => ({ ...prev, enabled: checked }))}
                />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="sensitivity">Detection Sensitivity</Label>
                <Select
                  value={aiConfig.sensitivity}
                  onValueChange={(value: "strict" | "moderate" | "lenient") => 
                    setAiConfig(prev => ({ ...prev, sensitivity: value }))
                  }
                  disabled={!aiConfig.enabled}
                >
                  <SelectTrigger id="sensitivity">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="strict">
                      <div>
                        <p className="font-semibold">Strict</p>
                        <p className="text-xs text-muted-foreground">
                          Flag more results as critical (high sensitivity)
                        </p>
                      </div>
                    </SelectItem>
                    <SelectItem value="moderate">
                      <div>
                        <p className="font-semibold">Moderate (Recommended)</p>
                        <p className="text-xs text-muted-foreground">
                          Balanced approach using Nigerian healthcare standards
                        </p>
                      </div>
                    </SelectItem>
                    <SelectItem value="lenient">
                      <div>
                        <p className="font-semibold">Lenient</p>
                        <p className="text-xs text-muted-foreground">
                          Flag only clearly critical results (lower false positives)
                        </p>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confidence">Confidence Threshold: {aiConfig.confidenceThreshold}%</Label>
                <Input
                  id="confidence"
                  type="range"
                  min="70"
                  max="100"
                  step="5"
                  value={aiConfig.confidenceThreshold}
                  onChange={(e) => setAiConfig(prev => ({ ...prev, confidenceThreshold: parseInt(e.target.value) }))}
                  disabled={!aiConfig.enabled}
                />
                <p className="text-xs text-muted-foreground">
                  Minimum AI confidence required to auto-apply suggestions
                </p>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="auto-critical" className="text-base">Auto-Apply Critical Flags</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically apply AI suggestions for critical results (lab tech can override)
                  </p>
                </div>
                <Switch
                  id="auto-critical"
                  checked={aiConfig.autoApplyCritical}
                  onCheckedChange={(checked) => setAiConfig(prev => ({ ...prev, autoApplyCritical: checked }))}
                  disabled={!aiConfig.enabled}
                />
              </div>

              <Alert className="border-blue-200 dark:border-blue-800">
                <Info className="h-4 w-4 text-blue-600" />
                <AlertDescription>
                  <strong>Context-Aware Detection:</strong> The AI considers patient age, gender, medical history, 
                  and comorbidities when making flag suggestions. It uses Nigerian-specific reference ranges and 
                  can adjust for patients on dialysis, with diabetes, or other chronic conditions.
                </AlertDescription>
              </Alert>

              <Button onClick={handleSaveAIConfig} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save AI Configuration
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Rules Tab */}
        <TabsContent value="notifications" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Configure automatic notification rules for critical results
            </p>
            <Button onClick={() => setShowRuleDialog(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Notification Rule
            </Button>
          </div>

          <div className="space-y-3">
            {notificationRules.map(rule => (
              <Card key={rule.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold">{rule.name}</h4>
                        <Badge variant={rule.isActive ? "default" : "secondary"}>
                          {rule.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        Condition: <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">{rule.condition}</code>
                      </p>
                    </div>
                    <Switch checked={rule.isActive} />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Recipients</p>
                      <div className="flex flex-wrap gap-1">
                        {rule.recipients.map((recipient, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            <Users className="h-3 w-3 mr-1" />
                            {recipient}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Notification Channels</p>
                      <div className="flex flex-wrap gap-1">
                        {rule.channels.includes("email") && (
                          <Badge variant="outline" className="text-xs">
                            <Mail className="h-3 w-3 mr-1" />
                            Email
                          </Badge>
                        )}
                        {rule.channels.includes("sms") && (
                          <Badge variant="outline" className="text-xs">
                            <MessageSquare className="h-3 w-3 mr-1" />
                            SMS
                          </Badge>
                        )}
                        {rule.channels.includes("push") && (
                          <Badge variant="outline" className="text-xs">
                            <Smartphone className="h-3 w-3 mr-1" />
                            Push
                          </Badge>
                        )}
                        {rule.channels.includes("dashboard") && (
                          <Badge variant="outline" className="text-xs">
                            <Bell className="h-3 w-3 mr-1" />
                            Dashboard
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Threshold Dialog */}
      <Dialog open={showThresholdDialog} onOpenChange={setShowThresholdDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {isEditing ? "Edit Test Threshold" : "Add New Test Threshold"}
            </DialogTitle>
            <DialogDescription>
              Define reference ranges and critical thresholds for lab tests
            </DialogDescription>
          </DialogHeader>
          <ThresholdForm />
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowThresholdDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveThreshold}>
              <Save className="h-4 w-4 mr-2" />
              Save Threshold
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default LabResultFlagConfiguration;
