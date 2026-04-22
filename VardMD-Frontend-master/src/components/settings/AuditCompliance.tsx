import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Textarea } from "../ui/textarea";
import { Switch } from "../ui/switch";
import { 
  ArrowLeft, 
  FileText, 
  Shield, 
  Search, 
  Download, 
  Filter,
  Eye,
  AlertTriangle,
  CheckCircle,
  Save,
  Database,
  Clock,
  User,
  Settings,
  Plus,
  Edit,
  Trash2,
  Calendar,
  Monitor,
  Lock,
  Activity,
  Bell,
  TrendingUp
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface AuditComplianceProps {
  onBack: () => void;
}

export function AuditCompliance({ onBack }: AuditComplianceProps) {
  const [activeTab, setActiveTab] = useState("audit-logs");
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("7-days");
  const [hasChanges, setHasChanges] = useState(false);
  const [showLogModal, setShowLogModal] = useState(false);
  const [showRuleModal, setShowRuleModal] = useState(false);
  const [selectedLog, setSelectedLog] = useState<any>(null);
  const [editingRule, setEditingRule] = useState<any>(null);

  // Mock audit logs data
  const auditLogs = [
    {
      id: "AL-001",
      timestamp: "2025-08-29T14:30:00Z",
      user: "Dr. Emeka Ogundimu",
      role: "Doctor",
      action: "Update Patient Record",
      entity: "Patient",
      entityId: "PAT-001234",
      ipAddress: "192.168.1.45",
      device: "Web Browser",
      status: "Success",
      details: "Updated patient allergies list",
      changes: {
        field: "allergies",
        oldValue: "Penicillin",
        newValue: "Penicillin, Sulfa drugs",
        reason: "Patient reported new allergy during consultation"
      },
      sessionId: "SES-789012",
      location: "Victoria Island Clinic",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    },
    {
      id: "AL-002",
      timestamp: "2025-08-29T14:25:00Z",
      user: "Nurse Grace Okoro",
      role: "Nurse",
      action: "Record Vitals",
      entity: "Vitals",
      entityId: "VIT-567890",
      ipAddress: "192.168.1.23",
      device: "Mobile App",
      status: "Success",
      details: "Recorded BP: 120/80, HR: 72",
      changes: {
        field: "vital_signs",
        newValue: "BP: 120/80, HR: 72, Temp: 36.8°C, SpO2: 98%",
        reason: "Routine vitals check during ward round"
      },
      sessionId: "SES-345678",
      location: "Ward 3A",
      userAgent: "LagosmedApp/2.1.0 (iOS)"
    },
    {
      id: "AL-003",
      timestamp: "2025-08-29T14:20:00Z",
      user: "Pharm. Kemi Adeleke",
      role: "Pharmacist",
      action: "Dispense Medication",
      entity: "Prescription",
      entityId: "RX-112233",
      ipAddress: "192.168.1.67",
      device: "Web Browser",
      status: "Success",
      details: "Dispensed Amoxicillin 500mg x21",
      changes: {
        field: "prescription_status",
        oldValue: "Pending",
        newValue: "Dispensed",
        reason: "Patient collected medication with valid ID"
      },
      sessionId: "SES-456789",
      location: "Hospital Pharmacy",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    },
    {
      id: "AL-004",
      timestamp: "2025-08-29T14:15:00Z",
      user: "Admin Yemi Adebayo",
      role: "Admin",
      action: "Failed Login Attempt",
      entity: "User",
      entityId: "USR-998877",
      ipAddress: "192.168.1.99",
      device: "Web Browser",
      status: "Failed",
      details: "Invalid password - 3rd attempt",
      changes: {
        field: "login_attempts",
        oldValue: "2",
        newValue: "3",
        reason: "Incorrect password entered"
      },
      sessionId: "SES-000000",
      location: "Administration Office",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    },
    {
      id: "AL-005",
      timestamp: "2025-08-29T14:10:00Z",
      user: "Dr. Fatima Abdullahi",
      role: "Doctor",
      action: "Create Prescription",
      entity: "Prescription",
      entityId: "RX-445566",
      ipAddress: "192.168.1.78",
      device: "Web Browser",
      status: "Success",
      details: "Prescribed antibiotics for respiratory infection",
      changes: {
        field: "new_prescription",
        newValue: "Azithromycin 500mg x5 days, Salbutamol inhaler",
        reason: "Treatment for bacterial respiratory infection"
      },
      sessionId: "SES-567890",
      location: "Consultation Room 2",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    },
    {
      id: "AL-006",
      timestamp: "2025-08-29T14:05:00Z",
      user: "Lab Tech David Okafor",
      role: "Lab Technician",
      action: "Upload Lab Results",
      entity: "Lab Result",
      entityId: "LAB-778899",
      ipAddress: "192.168.1.55",
      device: "Web Browser",
      status: "Success",
      details: "Uploaded CBC results with critical values",
      changes: {
        field: "lab_results",
        newValue: "WBC: 15,000 (High), RBC: 4.2, Hemoglobin: 12.5",
        reason: "Results reviewed and verified by lab supervisor"
      },
      sessionId: "SES-678901",
      location: "Clinical Laboratory",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    }
  ];

  // Mock compliance rules
  const [complianceRules, setComplianceRules] = useState([
    {
      id: "CR-001",
      name: "Mandatory Vitals Before Consult",
      category: "Clinical",
      status: "Active",
      enforcement: "Hard Stop",
      lastUpdated: "2025-08-28",
      violations: 2
    },
    {
      id: "CR-002",
      name: "Max Claim Without Approval",
      category: "Billing",
      status: "Active", 
      enforcement: "Soft Alert",
      lastUpdated: "2025-08-29",
      violations: 0
    },
    {
      id: "CR-003",
      name: "Auto-Logout After 15 Min",
      category: "Security",
      status: "Active",
      enforcement: "Hard Stop",
      lastUpdated: "2025-08-20",
      violations: 15
    },
    {
      id: "CR-004",
      name: "Restrict VIP Record Access",
      category: "Privacy",
      status: "Active",
      enforcement: "Hard Stop",
      lastUpdated: "2025-08-25",
      violations: 1
    }
  ]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-NG', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Success':
        return <Badge variant="default" className="bg-green-100 text-green-800">Success</Badge>;
      case 'Failed':
        return <Badge variant="destructive" className="bg-red-100 text-red-800">Failed</Badge>;
      case 'Warning':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Warning</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getEnforcementBadge = (enforcement: string) => {
    switch (enforcement) {
      case 'Hard Stop':
        return <Badge variant="destructive">Hard Stop</Badge>;
      case 'Soft Alert':
        return <Badge variant="secondary">Soft Alert</Badge>;
      case 'Alert Only':
        return <Badge variant="outline">Alert Only</Badge>;
      default:
        return <Badge variant="outline">{enforcement}</Badge>;
    }
  };

  const handleExportLogs = () => {
    toast.success("Audit logs exported successfully");
  };

  const handleSaveCompliance = () => {
    toast.success("Compliance rules updated successfully");
    setHasChanges(false);
  };

  const handleViewLogDetails = (log: any) => {
    setSelectedLog(log);
    setShowLogModal(true);
  };

  const handleAddRule = () => {
    setEditingRule(null);
    setShowRuleModal(true);
  };

  const handleEditRule = (rule: any) => {
    setEditingRule(rule);
    setShowRuleModal(true);
  };

  const handleSaveRule = () => {
    toast.success("Compliance rule saved successfully");
    setShowRuleModal(false);
    setEditingRule(null);
    setHasChanges(true);
  };

  const handleDeleteRule = (ruleId: string) => {
    setComplianceRules(complianceRules.filter(r => r.id !== ruleId));
    toast.success("Compliance rule removed successfully");
    setHasChanges(true);
  };

  const handleSaveAll = () => {
    toast.success("All audit and compliance settings saved successfully");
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
                <h3 className="font-medium">Audit & Compliance</h3>
                <p className="text-sm text-gray-500">Review audit logs and manage compliance rules</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {hasChanges && (
                <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                  Unsaved Changes
                </Badge>
              )}
              <Button variant="outline" onClick={handleExportLogs} className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export Logs
              </Button>
              <Button onClick={handleSaveAll} disabled={!hasChanges} className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Save All Changes
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Audit & Compliance Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="audit-logs" className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            Audit Logs
          </TabsTrigger>
          <TabsTrigger value="compliance-rules" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Compliance Rules
          </TabsTrigger>
        </TabsList>

        {/* Audit Logs Tab */}
        <TabsContent value="audit-logs" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col lg:flex-row gap-4 items-start justify-between">
                <div className="flex-1 max-w-md">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search by user, action, or entity..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Select value={dateRange} onValueChange={setDateRange}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-day">Last 24 hours</SelectItem>
                      <SelectItem value="7-days">Last 7 days</SelectItem>
                      <SelectItem value="30-days">Last 30 days</SelectItem>
                      <SelectItem value="90-days">Last 90 days</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="User Role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Roles</SelectItem>
                      <SelectItem value="doctor">Doctor</SelectItem>
                      <SelectItem value="nurse">Nurse</SelectItem>
                      <SelectItem value="pharmacist">Pharmacist</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="success">Success</SelectItem>
                      <SelectItem value="failed">Failed</SelectItem>
                      <SelectItem value="warning">Warning</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Audit Logs Table */}
          <Card>
            <CardHeader>
              <CardTitle>Audit Trail</CardTitle>
              <CardDescription>
                Complete log of all system activities and user actions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Entity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Device/IP</TableHead>
                    <TableHead className="text-right">Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auditLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell>
                        <div className="text-sm">
                          <div>{formatDate(log.timestamp)}</div>
                          <div className="text-xs text-gray-500">{log.id}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-gray-400" />
                          <div>
                            <div className="font-medium">{log.user}</div>
                            <div className="text-xs text-gray-500">{log.role}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{log.action}</div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{log.entity}</div>
                          <div className="text-xs text-gray-500">{log.entityId}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(log.status)}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{log.device}</div>
                          <div className="text-xs text-gray-500">{log.ipAddress}</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleViewLogDetails(log)}
                          title="View details"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Compliance Rules Tab */}
        <TabsContent value="compliance-rules" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Compliance Rules Management</CardTitle>
                  <CardDescription>
                    Set and enforce rules for data access, billing, and clinical operations
                  </CardDescription>
                </div>
                <Button onClick={handleAddRule} className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Rule
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rule Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Enforcement</TableHead>
                    <TableHead>Violations</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {complianceRules.map((rule) => (
                    <TableRow key={rule.id}>
                      <TableCell className="font-medium">{rule.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{rule.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="default" className="bg-green-100 text-green-800">
                          {rule.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{getEnforcementBadge(rule.enforcement)}</TableCell>
                      <TableCell>
                        {rule.violations > 0 ? (
                          <div className="flex items-center gap-1">
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                            <span className="text-red-600">{rule.violations}</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-green-600">0</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>{rule.lastUpdated}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleEditRule(rule)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDeleteRule(rule.id)}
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

          {/* Compliance Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Rules</CardTitle>
                <Shield className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{complianceRules.length}</div>
                <p className="text-xs text-muted-foreground">
                  All categories
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Violations</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {complianceRules.reduce((sum, rule) => sum + rule.violations, 0)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Require attention
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Compliance Score</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">85%</div>
                <p className="text-xs text-muted-foreground">
                  Good compliance
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Audit Log Details Modal */}
      {showLogModal && selectedLog && (
        <Dialog open={showLogModal} onOpenChange={setShowLogModal}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Audit Log Details</DialogTitle>
              <DialogDescription>
                Complete information for audit log entry {selectedLog.id}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500">Timestamp</Label>
                  <div className="mt-1">{formatDate(selectedLog.timestamp)}</div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Status</Label>
                  <div className="mt-1">{getStatusBadge(selectedLog.status)}</div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">User</Label>
                  <div className="mt-1">
                    <div className="font-medium">{selectedLog.user}</div>
                    <div className="text-sm text-gray-500">{selectedLog.role}</div>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Action</Label>
                  <div className="mt-1 font-medium">{selectedLog.action}</div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Entity</Label>
                  <div className="mt-1">
                    <div className="font-medium">{selectedLog.entity}</div>
                    <div className="text-sm text-gray-500">{selectedLog.entityId}</div>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Location</Label>
                  <div className="mt-1">{selectedLog.location}</div>
                </div>
              </div>

              {/* Technical Details */}
              <div className="border-t pt-4">
                <h4 className="font-medium mb-3">Technical Details</h4>
                <div className="grid grid-cols-1 gap-3">
                  <div>
                    <Label className="text-sm font-medium text-gray-500">IP Address</Label>
                    <div className="mt-1 font-mono text-sm">{selectedLog.ipAddress}</div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Device/User Agent</Label>
                    <div className="mt-1 text-sm break-all">{selectedLog.userAgent}</div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Session ID</Label>
                    <div className="mt-1 font-mono text-sm">{selectedLog.sessionId}</div>
                  </div>
                </div>
              </div>

              {/* Changes Made */}
              {selectedLog.changes && (
                <div className="border-t pt-4">
                  <h4 className="font-medium mb-3">Changes Made</h4>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm font-medium text-gray-500">Field Modified</Label>
                      <div className="mt-1 font-mono text-sm">{selectedLog.changes.field}</div>
                    </div>
                    {selectedLog.changes.oldValue && (
                      <div>
                        <Label className="text-sm font-medium text-gray-500">Previous Value</Label>
                        <div className="mt-1 p-2 bg-red-50 border border-red-200 rounded text-sm">
                          {selectedLog.changes.oldValue}
                        </div>
                      </div>
                    )}
                    {selectedLog.changes.newValue && (
                      <div>
                        <Label className="text-sm font-medium text-gray-500">New Value</Label>
                        <div className="mt-1 p-2 bg-green-50 border border-green-200 rounded text-sm">
                          {selectedLog.changes.newValue}
                        </div>
                      </div>
                    )}
                    {selectedLog.changes.reason && (
                      <div>
                        <Label className="text-sm font-medium text-gray-500">Reason</Label>
                        <div className="mt-1 text-sm">{selectedLog.changes.reason}</div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Additional Details */}
              <div className="border-t pt-4">
                <h4 className="font-medium mb-3">Additional Details</h4>
                <div className="p-3 bg-gray-50 rounded text-sm">
                  {selectedLog.details}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowLogModal(false)}>
                  Close
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export This Log
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Add/Edit Compliance Rule Modal */}
      {showRuleModal && (
        <Dialog open={showRuleModal} onOpenChange={setShowRuleModal}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingRule ? 'Edit Compliance Rule' : 'Add New Compliance Rule'}
              </DialogTitle>
              <DialogDescription>
                Configure rule conditions and enforcement policies
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Rule Name</Label>
                  <Input 
                    placeholder="e.g., Mandatory Drug Allergy Check" 
                    defaultValue={editingRule?.name} 
                  />
                </div>
                <div>
                  <Label>Category</Label>
                  <Select defaultValue={editingRule?.category}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Clinical">Clinical</SelectItem>
                      <SelectItem value="Security">Security</SelectItem>
                      <SelectItem value="Privacy">Privacy</SelectItem>
                      <SelectItem value="Billing">Billing</SelectItem>
                      <SelectItem value="Administrative">Administrative</SelectItem>
                      <SelectItem value="Regulatory">Regulatory</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Rule Description</Label>
                <Textarea 
                  placeholder="Describe what this rule enforces and when it applies"
                  defaultValue={editingRule?.description}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Enforcement Level</Label>
                  <Select defaultValue={editingRule?.enforcement}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select enforcement" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Hard Stop">Hard Stop - Block action</SelectItem>
                      <SelectItem value="Soft Alert">Soft Alert - Warning with override</SelectItem>
                      <SelectItem value="Alert Only">Alert Only - Notification only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Priority Level</Label>
                  <Select defaultValue="Medium">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Critical">Critical</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Rule Conditions</Label>
                <Textarea 
                  placeholder="Define the specific conditions when this rule should be triggered (e.g., 'When prescribing medication AND patient has allergies AND no allergy check performed')"
                  rows={3}
                />
              </div>

              <div>
                <Label>Applicable User Roles</Label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {["Doctor", "Nurse", "Pharmacist", "Lab Tech", "Admin", "Radiologist"].map(role => (
                    <div key={role} className="flex items-center space-x-2">
                      <input type="checkbox" id={role} defaultChecked />
                      <Label htmlFor={role} className="text-sm">{role}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Notification Recipients</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {["User performing action", "Supervisor", "Department head", "Compliance officer", "System admin"].map(recipient => (
                    <div key={recipient} className="flex items-center space-x-2">
                      <input type="checkbox" id={recipient} />
                      <Label htmlFor={recipient} className="text-sm">{recipient}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Effective Date</Label>
                  <Input type="date" defaultValue="2024-01-01" />
                </div>
                <div>
                  <Label>Expiry Date (Optional)</Label>
                  <Input type="date" />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Switch id="rule-active" defaultChecked={editingRule?.status === "Active"} />
                  <Label htmlFor="rule-active">Rule is active</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="audit-violations" defaultChecked />
                  <Label htmlFor="audit-violations">Log rule violations</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="notify-violations" defaultChecked />
                  <Label htmlFor="notify-violations">Send notifications on violations</Label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowRuleModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveRule}>
                  {editingRule ? 'Update' : 'Create'} Rule
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}