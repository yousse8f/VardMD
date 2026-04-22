import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Switch } from "../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { 
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  Save,
  Activity,
  Heart,
  Thermometer,
  Wind,
  Gauge,
  FileText,
  Pill,
  Scissors,
  AlertTriangle,
  CheckCircle,
  Settings
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface ClinicalSettingsProps {
  onBack: () => void;
}

export function ClinicalSettings({ onBack }: ClinicalSettingsProps) {
  const [activeTab, setActiveTab] = useState("vitals");
  const [hasChanges, setHasChanges] = useState(false);
  const [showVitalModal, setShowVitalModal] = useState(false);
  const [editingVital, setEditingVital] = useState<any>(null);

  // Mock vitals configuration data
  const [vitalsConfig, setVitalsConfig] = useState([
    {
      id: "BP",
      name: "Blood Pressure",
      code: "BP",
      unit: "mmHg",
      minNormal: "90/60",
      maxNormal: "140/90",
      frequency: "Per Visit",
      required: true,
      active: true,
      alertThreshold: "160/100"
    },
    {
      id: "HR",
      name: "Heart Rate",
      code: "HR", 
      unit: "bpm",
      minNormal: "60",
      maxNormal: "100",
      frequency: "Every 4 hrs",
      required: true,
      active: true,
      alertThreshold: "120"
    },
    {
      id: "TEMP",
      name: "Temperature",
      code: "TEMP",
      unit: "°C",
      minNormal: "36.5",
      maxNormal: "37.5",
      frequency: "Per Visit", 
      required: true,
      active: true,
      alertThreshold: "38.0"
    },
    {
      id: "SPO2",
      name: "Oxygen Saturation",
      code: "SPO2",
      unit: "%",
      minNormal: "95",
      maxNormal: "100",
      frequency: "Per Visit",
      required: true,
      active: true,
      alertThreshold: "92"
    },
    {
      id: "RR",
      name: "Respiratory Rate",
      code: "RR",
      unit: "breaths/min",
      minNormal: "12",
      maxNormal: "20",
      frequency: "Every 4 hrs",
      required: false,
      active: true,
      alertThreshold: "24"
    }
  ]);

  // Mock procedures data
  const [procedures, setProcedures] = useState([
    {
      id: "PROC001",
      name: "Appendectomy",
      code: "APPEND",
      duration: "90 minutes",
      resources: "OR, Anesthesiologist",
      category: "Surgery",
      active: true
    },
    {
      id: "PROC002", 
      name: "Blood Test",
      code: "BLOOD",
      duration: "15 minutes",
      resources: "Lab Tech",
      category: "Laboratory",
      active: true
    },
    {
      id: "PROC003",
      name: "X-Ray Chest",
      code: "XRAY_CHEST",
      duration: "10 minutes", 
      resources: "Radiology Tech",
      category: "Imaging",
      active: true
    }
  ]);

  // Mock medication defaults
  const [medicationDefaults, setMedicationDefaults] = useState({
    defaultSource: "local",
    genericSubstitution: true,
    controlledSubstances: "approval_required",
    maxRefills: 5,
    drugInteractionAlerts: true,
    allergyChecks: true,
    dosageValidation: true,
    pregnancyWarnings: true
  });

  const getVitalIcon = (code: string) => {
    switch (code) {
      case 'BP':
        return <Heart className="h-4 w-4 text-red-500" />;
      case 'HR':
        return <Activity className="h-4 w-4 text-blue-500" />;
      case 'TEMP':
        return <Thermometer className="h-4 w-4 text-orange-500" />;
      case 'SPO2':
        return <Wind className="h-4 w-4 text-green-500" />;
      case 'RR':
        return <Gauge className="h-4 w-4 text-purple-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const handleSaveVital = () => {
    // Logic to save vital configuration
    toast.success("Vital signs configuration saved");
    setShowVitalModal(false);
    setEditingVital(null);
    setHasChanges(true);
  };

  const handleDeleteVital = (vitalId: string) => {
    setVitalsConfig(vitalsConfig.filter(v => v.id !== vitalId));
    toast.success("Vital sign removed");
    setHasChanges(true);
  };

  const handleSaveAll = () => {
    toast.success("Clinical settings saved successfully");
    setHasChanges(false);
  };

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <div className="h-6 w-px bg-gray-300" />
              <div>
                <h3 className="font-medium">Clinical Settings</h3>
                <p className="text-sm text-gray-500">Configure clinical workflows and standards</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {hasChanges && (
                <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                  Unsaved Changes
                </Badge>
              )}
              <Button onClick={handleSaveAll} disabled={!hasChanges} className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Save All Changes
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Clinical Settings Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="vitals" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Vitals Config
          </TabsTrigger>
          <TabsTrigger value="procedures" className="flex items-center gap-2">
            <Scissors className="h-4 w-4" />
            Procedures
          </TabsTrigger>
          <TabsTrigger value="medications" className="flex items-center gap-2">
            <Pill className="h-4 w-4" />
            Medications
          </TabsTrigger>
          <TabsTrigger value="templates" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Templates
          </TabsTrigger>
        </TabsList>

        {/* Vitals Configuration Tab */}
        <TabsContent value="vitals" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Vital Signs Configuration</CardTitle>
                  <CardDescription>
                    Configure which vitals to track, normal ranges, and alert thresholds
                  </CardDescription>
                </div>
                <Button onClick={() => setShowVitalModal(true)} className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Vital Sign
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vital Sign</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead>Normal Range</TableHead>
                    <TableHead>Alert Threshold</TableHead>
                    <TableHead>Frequency</TableHead>
                    <TableHead>Required</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vitalsConfig.map((vital) => (
                    <TableRow key={vital.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getVitalIcon(vital.code)}
                          <div>
                            <div className="font-medium">{vital.name}</div>
                            <div className="text-sm text-gray-500">{vital.code}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{vital.unit}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{vital.minNormal} - {vital.maxNormal}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-red-50 text-red-700">
                          &gt; {vital.alertThreshold}
                        </Badge>
                      </TableCell>
                      <TableCell>{vital.frequency}</TableCell>
                      <TableCell>
                        {vital.required ? (
                          <Badge variant="default" className="bg-blue-50 text-blue-700">Required</Badge>
                        ) : (
                          <Badge variant="outline">Optional</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {vital.active ? (
                          <Badge variant="default" className="bg-green-50 text-green-700">Active</Badge>
                        ) : (
                          <Badge variant="secondary">Inactive</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              setEditingVital(vital);
                              setShowVitalModal(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDeleteVital(vital.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Procedures Tab */}
        <TabsContent value="procedures" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Procedure & Surgery Catalog</CardTitle>
                  <CardDescription>
                    Manage available procedures, surgeries, and their requirements
                  </CardDescription>
                </div>
                <Button className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Procedure
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Procedure</TableHead>
                    <TableHead>Code</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Resources</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {procedures.map((procedure) => (
                    <TableRow key={procedure.id}>
                      <TableCell className="font-medium">{procedure.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{procedure.code}</Badge>
                      </TableCell>
                      <TableCell>{procedure.duration}</TableCell>
                      <TableCell className="text-sm">{procedure.resources}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{procedure.category}</Badge>
                      </TableCell>
                      <TableCell>
                        {procedure.active ? (
                          <Badge variant="default" className="bg-green-50 text-green-700">Active</Badge>
                        ) : (
                          <Badge variant="secondary">Inactive</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Medications Tab */}
        <TabsContent value="medications" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Medication Defaults</CardTitle>
                <CardDescription>Configure default medication and pharmacy settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Default Medication List Source</Label>
                  <Select 
                    value={medicationDefaults.defaultSource} 
                    onValueChange={(value) => {
                      setMedicationDefaults({...medicationDefaults, defaultSource: value});
                      setHasChanges(true);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="local">Local Formulary</SelectItem>
                      <SelectItem value="who">WHO Essential Medicines</SelectItem>
                      <SelectItem value="custom">Custom Import</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Enable Generic Substitution</Label>
                    <p className="text-sm text-gray-500">Allow pharmacists to substitute with generics</p>
                  </div>
                  <Switch 
                    checked={medicationDefaults.genericSubstitution}
                    onCheckedChange={(checked) => {
                      setMedicationDefaults({...medicationDefaults, genericSubstitution: checked});
                      setHasChanges(true);
                    }}
                  />
                </div>

                <div>
                  <Label>Controlled Substances Workflow</Label>
                  <Select 
                    value={medicationDefaults.controlledSubstances} 
                    onValueChange={(value) => {
                      setMedicationDefaults({...medicationDefaults, controlledSubstances: value});
                      setHasChanges(true);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="approval_required">Approval Required</SelectItem>
                      <SelectItem value="direct_dispense">Direct Dispense</SelectItem>
                      <SelectItem value="supervisor_approval">Supervisor Approval</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Maximum Refills Allowed</Label>
                  <Input 
                    type="number"
                    value={medicationDefaults.maxRefills}
                    onChange={(e) => {
                      setMedicationDefaults({...medicationDefaults, maxRefills: parseInt(e.target.value)});
                      setHasChanges(true);
                    }}
                    min="0"
                    max="12"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Safety & Alerts</CardTitle>
                <CardDescription>Configure medication safety checks and alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Drug Interaction Alerts</Label>
                      <p className="text-sm text-gray-500">Check for drug-drug interactions</p>
                    </div>
                    <Switch 
                      checked={medicationDefaults.drugInteractionAlerts}
                      onCheckedChange={(checked) => {
                        setMedicationDefaults({...medicationDefaults, drugInteractionAlerts: checked});
                        setHasChanges(true);
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Allergy Checks</Label>
                      <p className="text-sm text-gray-500">Verify against patient allergies</p>
                    </div>
                    <Switch 
                      checked={medicationDefaults.allergyChecks}
                      onCheckedChange={(checked) => {
                        setMedicationDefaults({...medicationDefaults, allergyChecks: checked});
                        setHasChanges(true);
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Dosage Validation</Label>
                      <p className="text-sm text-gray-500">Validate dosages against age/weight</p>
                    </div>
                    <Switch 
                      checked={medicationDefaults.dosageValidation}
                      onCheckedChange={(checked) => {
                        setMedicationDefaults({...medicationDefaults, dosageValidation: checked});
                        setHasChanges(true);
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Pregnancy Warnings</Label>
                      <p className="text-sm text-gray-500">Alert for pregnancy contraindications</p>
                    </div>
                    <Switch 
                      checked={medicationDefaults.pregnancyWarnings}
                      onCheckedChange={(checked) => {
                        setMedicationDefaults({...medicationDefaults, pregnancyWarnings: checked});
                        setHasChanges(true);
                      }}
                    />
                  </div>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-blue-900">Safety Notice</h4>
                      <p className="text-sm text-blue-700 mt-1">
                        Disabling safety checks may increase medication errors. Ensure proper training and protocols are in place.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Templates Tab */}
        <TabsContent value="templates" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Assessment Templates */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Assessment Templates</CardTitle>
                    <CardDescription>Clinical assessment and examination templates</CardDescription>
                  </div>
                  <Button size="sm" className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Add Template
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "General Physical Exam", specialty: "General", status: "Active", usage: 89 },
                    { name: "Cardiovascular Assessment", specialty: "Cardiology", status: "Active", usage: 67 },
                    { name: "Neurological Exam", specialty: "Neurology", status: "Active", usage: 45 },
                    { name: "Pediatric Assessment", specialty: "Pediatrics", status: "Draft", usage: 23 },
                    { name: "Mental Health Screening", specialty: "Psychiatry", status: "Active", usage: 78 }
                  ].map((template, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{template.name}</div>
                        <div className="text-sm text-gray-500 flex items-center gap-2">
                          <span>{template.specialty}</span>
                          <span>•</span>
                          <span>{template.usage}% usage</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={template.status === "Active" ? "default" : "secondary"} className={template.status === "Active" ? "bg-green-50 text-green-700" : ""}>
                          {template.status}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Documentation Templates */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Documentation Templates</CardTitle>
                    <CardDescription>Clinical notes and discharge summaries</CardDescription>
                  </div>
                  <Button size="sm" className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Add Template
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "SOAP Note Template", type: "Progress Note", status: "Active", usage: 95 },
                    { name: "Discharge Summary", type: "Discharge", status: "Active", usage: 88 },
                    { name: "Consultation Note", type: "Consultation", status: "Active", usage: 76 },
                    { name: "Emergency Room Note", type: "Emergency", status: "Active", usage: 69 },
                    { name: "Operative Report", type: "Surgery", status: "Draft", usage: 34 }
                  ].map((template, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{template.name}</div>
                        <div className="text-sm text-gray-500 flex items-center gap-2">
                          <span>{template.type}</span>
                          <span>•</span>
                          <span>{template.usage}% usage</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={template.status === "Active" ? "default" : "secondary"} className={template.status === "Active" ? "bg-green-50 text-green-700" : ""}>
                          {template.status}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Order Sets */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Order Sets</CardTitle>
                    <CardDescription>Standardized order templates for common conditions</CardDescription>
                  </div>
                  <Button size="sm" className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Add Order Set
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Hypertension Workup", category: "Cardiology", orders: 8, usage: 82 },
                    { name: "Diabetes Management", category: "Endocrinology", orders: 12, usage: 74 },
                    { name: "Post-Op Care", category: "Surgery", orders: 15, usage: 68 },
                    { name: "Pneumonia Protocol", category: "Pulmonology", orders: 10, usage: 55 },
                    { name: "Chest Pain Workup", category: "Emergency", orders: 9, usage: 71 }
                  ].map((orderSet, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{orderSet.name}</div>
                        <div className="text-sm text-gray-500 flex items-center gap-2">
                          <span>{orderSet.category}</span>
                          <span>•</span>
                          <span>{orderSet.orders} orders</span>
                          <span>•</span>
                          <span>{orderSet.usage}% usage</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{orderSet.orders} orders</Badge>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Form Templates */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Form Templates</CardTitle>
                    <CardDescription>Patient intake and screening forms</CardDescription>
                  </div>
                  <Button size="sm" className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Add Form
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Patient Intake Form", category: "Registration", fields: 25, usage: 98 },
                    { name: "Pre-Surgical Checklist", category: "Surgery", fields: 18, usage: 85 },
                    { name: "Mental Health Screening", category: "Psychiatry", fields: 32, usage: 72 },
                    { name: "Allergy Assessment", category: "General", fields: 12, usage: 89 },
                    { name: "Pain Assessment Scale", category: "Pain Management", fields: 8, usage: 77 }
                  ].map((form, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{form.name}</div>
                        <div className="text-sm text-gray-500 flex items-center gap-2">
                          <span>{form.category}</span>
                          <span>•</span>
                          <span>{form.fields} fields</span>
                          <span>•</span>
                          <span>{form.usage}% usage</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{form.fields} fields</Badge>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Template Usage Analytics */}
          <Card>
            <CardHeader>
              <CardTitle>Template Usage Analytics</CardTitle>
              <CardDescription>Monitor template adoption and effectiveness</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">156</div>
                  <div className="text-sm text-blue-700">Total Templates</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">142</div>
                  <div className="text-sm text-green-700">Active Templates</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">76%</div>
                  <div className="text-sm text-orange-700">Avg Usage Rate</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">2,348</div>
                  <div className="text-sm text-purple-700">Monthly Uses</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add/Edit Vital Modal */}
      {showVitalModal && (
        <Dialog open={showVitalModal} onOpenChange={setShowVitalModal}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingVital ? 'Edit Vital Sign' : 'Add New Vital Sign'}
              </DialogTitle>
              <DialogDescription>
                Configure vital sign parameters and alert thresholds
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Vital Sign Name</Label>
                <Input placeholder="e.g., Blood Glucose" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Code</Label>
                  <Input placeholder="e.g., BG" />
                </div>
                <div>
                  <Label>Unit</Label>
                  <Input placeholder="e.g., mg/dL" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Min Normal</Label>
                  <Input placeholder="70" />
                </div>
                <div>
                  <Label>Max Normal</Label>
                  <Input placeholder="140" />
                </div>
              </div>
              <div>
                <Label>Alert Threshold</Label>
                <Input placeholder="200" />
              </div>
              <div>
                <Label>Frequency</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="per-visit">Per Visit</SelectItem>
                    <SelectItem value="hourly">Every Hour</SelectItem>
                    <SelectItem value="4-hours">Every 4 Hours</SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="required" />
                <Label htmlFor="required">Required field</Label>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowVitalModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveVital}>
                  {editingVital ? 'Update' : 'Add'} Vital Sign
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}