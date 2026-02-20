import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Alert, AlertDescription } from "../ui/alert";
import {
  Settings,
  Plus,
  Edit,
  Trash2,
  Play,
  Pause,
  Clock,
  Bell,
  AlertTriangle,
  FileText,
  Archive,
  Users,
  Activity,
  Info,
  CheckCircle,
  XCircle,
  TrendingUp
} from "lucide-react";
import { toast } from "sonner@2.0.3";

type TriggerType = 'time-based' | 'event-based' | 'user-action' | 'threshold';
type ActionType = 'notification' | 'alert' | 'assign-task' | 'lock-unlock' | 'archive' | 'escalate';
type RuleStatus = 'active' | 'paused' | 'draft';

interface AutomationRule {
  id: string;
  name: string;
  description: string;
  triggerType: TriggerType;
  trigger: {
    type: string;
    condition: string;
    value?: string;
  };
  actions: {
    type: ActionType;
    target: string;
    parameters: Record<string, any>;
  }[];
  scope: string[];
  status: RuleStatus;
  createdBy: string;
  createdAt: string;
  lastModified: string;
  executionCount: number;
}

const mockRules: AutomationRule[] = [
  {
    id: 'RULE001',
    name: 'Task Due Reminder',
    description: 'Send notification 30 minutes before task is due',
    triggerType: 'time-based',
    trigger: {
      type: 'before_due_time',
      condition: 'task_due_in',
      value: '30' // minutes
    },
    actions: [
      {
        type: 'notification',
        target: 'assigned_user',
        parameters: {
          message: 'Task {{task_name}} is due in 30 minutes',
          priority: 'medium'
        }
      }
    ],
    scope: ['Nurses', 'Doctors'],
    status: 'active',
    createdBy: 'Admin',
    createdAt: '2025-10-01T08:00:00',
    lastModified: '2025-10-15T10:30:00',
    executionCount: 245
  },
  {
    id: 'RULE002',
    name: 'Critical Lab Result Alert',
    description: 'Raise red alert when lab marks result as critical',
    triggerType: 'event-based',
    trigger: {
      type: 'result_marked_critical',
      condition: 'is_critical',
      value: 'true'
    },
    actions: [
      {
        type: 'alert',
        target: 'doctor,admin',
        parameters: {
          alertLevel: 'critical',
          sound: true,
          message: '🔴 Critical Result: {{patient_name}} - {{test_name}}',
          autoEscalate: true
        }
      },
      {
        type: 'notification',
        target: 'ordering_doctor',
        parameters: {
          message: 'Critical lab result for {{patient_name}}',
          priority: 'urgent'
        }
      }
    ],
    scope: ['Lab', 'Doctor', 'Admin'],
    status: 'active',
    createdBy: 'EMR Admin',
    createdAt: '2025-09-15T12:00:00',
    lastModified: '2025-10-10T14:20:00',
    executionCount: 12
  },
  {
    id: 'RULE003',
    name: 'Auto Archive Inactive Chats',
    description: 'Archive consultation chats after 30 days of inactivity',
    triggerType: 'time-based',
    trigger: {
      type: 'inactive_duration',
      condition: 'last_message_older_than',
      value: '30' // days
    },
    actions: [
      {
        type: 'archive',
        target: 'chat',
        parameters: {
          preserveMetadata: true,
          notifyUsers: false
        }
      }
    ],
    scope: ['All Roles'],
    status: 'active',
    createdBy: 'Admin',
    createdAt: '2025-08-20T09:00:00',
    lastModified: '2025-08-20T09:00:00',
    executionCount: 1847
  },
  {
    id: 'RULE004',
    name: 'Emergency Auto-Assignment',
    description: 'Auto-assign new emergency cases to on-call doctor',
    triggerType: 'event-based',
    trigger: {
      type: 'new_emergency_admission',
      condition: 'triage_level',
      value: 'critical,urgent'
    },
    actions: [
      {
        type: 'assign-task',
        target: 'on_call_doctor',
        parameters: {
          taskType: 'emergency_consultation',
          priority: 'high',
          notifyImmediately: true
        }
      },
      {
        type: 'alert',
        target: 'emergency_team',
        parameters: {
          alertLevel: 'high',
          sound: true
        }
      }
    ],
    scope: ['Doctors', 'Nurses', 'Admin'],
    status: 'active',
    createdBy: 'EMR Admin',
    createdAt: '2025-09-01T10:00:00',
    lastModified: '2025-10-05T16:45:00',
    executionCount: 34
  },
  {
    id: 'RULE005',
    name: 'Past Due Task Escalation',
    description: 'Escalate tasks that are overdue by more than 1 hour',
    triggerType: 'threshold',
    trigger: {
      type: 'task_overdue',
      condition: 'minutes_past_due',
      value: '60'
    },
    actions: [
      {
        type: 'escalate',
        target: 'supervisor',
        parameters: {
          notifyUser: true,
          notifySupervisor: true,
          message: 'Task {{task_name}} is overdue by {{minutes}} minutes'
        }
      }
    ],
    scope: ['All Roles'],
    status: 'active',
    createdBy: 'Admin',
    createdAt: '2025-10-12T11:00:00',
    lastModified: '2025-10-12T11:00:00',
    executionCount: 8
  }
];

const ruleTemplates = [
  {
    id: 'TPL001',
    name: 'Appointment Reminder',
    description: 'Send reminder notification before appointments',
    triggerType: 'time-based' as TriggerType,
    category: 'Scheduling'
  },
  {
    id: 'TPL002',
    name: 'Medication Expiry Alert',
    description: 'Alert when medications are nearing expiry',
    triggerType: 'time-based' as TriggerType,
    category: 'Pharmacy'
  },
  {
    id: 'TPL003',
    name: 'High Priority Lab Result',
    description: 'Notify doctor of abnormal lab results',
    triggerType: 'event-based' as TriggerType,
    category: 'Laboratory'
  },
  {
    id: 'TPL004',
    name: 'Bed Availability Alert',
    description: 'Notify admissions when bed becomes available',
    triggerType: 'event-based' as TriggerType,
    category: 'Ward Management'
  }
];

export function RulesAutomation() {
  const [rules, setRules] = useState<AutomationRule[]>(mockRules);
  const [selectedRule, setSelectedRule] = useState<AutomationRule | null>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [activeTab, setActiveTab] = useState('active-rules');

  const getRuleStatusBadge = (status: RuleStatus) => {
    const configs = {
      active: { variant: 'default' as const, className: 'bg-emerald-500 hover:bg-emerald-600 text-white', icon: CheckCircle },
      paused: { variant: 'secondary' as const, className: 'bg-amber-500 hover:bg-amber-600 text-white', icon: Pause },
      draft: { variant: 'outline' as const, className: '', icon: FileText }
    };
    
    const config = configs[status];
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className={config.className}>
        <Icon className="h-3 w-3 mr-1" />
        {status.toUpperCase()}
      </Badge>
    );
  };

  const getTriggerIcon = (type: TriggerType) => {
    const icons = {
      'time-based': Clock,
      'event-based': Activity,
      'user-action': Users,
      'threshold': AlertTriangle
    };
    return icons[type] || Clock;
  };

  const getActionIcon = (type: ActionType) => {
    const icons = {
      'notification': Bell,
      'alert': AlertTriangle,
      'assign-task': Users,
      'lock-unlock': Settings,
      'archive': Archive,
      'escalate': TrendingUp
    };
    return icons[type] || Bell;
  };

  const handleToggleRule = (ruleId: string) => {
    setRules(rules.map(rule =>
      rule.id === ruleId
        ? { ...rule, status: rule.status === 'active' ? 'paused' : 'active' as RuleStatus }
        : rule
    ));
    const rule = rules.find(r => r.id === ruleId);
    toast.success(`Rule "${rule?.name}" ${rule?.status === 'active' ? 'paused' : 'activated'}`);
  };

  const handleDeleteRule = (ruleId: string) => {
    const rule = rules.find(r => r.id === ruleId);
    setRules(rules.filter(r => r.id !== ruleId));
    toast.success(`Rule "${rule?.name}" deleted`);
  };

  const activeRules = rules.filter(r => r.status === 'active');
  const pausedRules = rules.filter(r => r.status === 'paused');
  const draftRules = rules.filter(r => r.status === 'draft');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <Settings className="h-6 w-6 text-primary" />
            Rules & Automation
          </h2>
          <p className="text-muted-foreground mt-1">
            Configure automatic workflows and alerts for your EMR system
          </p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Create Rule
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/50 dark:to-emerald-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm text-emerald-600 dark:text-emerald-400">Active Rules</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{activeRules.length}</p>
            <p className="text-sm text-muted-foreground mt-1">Currently running</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Pause className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span className="text-sm text-amber-600 dark:text-amber-400">Paused</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{pausedRules.length}</p>
            <p className="text-sm text-muted-foreground mt-1">Temporarily disabled</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm text-blue-600 dark:text-blue-400">Draft</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{draftRules.length}</p>
            <p className="text-sm text-muted-foreground mt-1">In development</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/50 dark:to-purple-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm text-purple-600 dark:text-purple-400">Total Executions</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {rules.reduce((sum, rule) => sum + rule.executionCount, 0)}
            </p>
            <p className="text-sm text-muted-foreground mt-1">All time</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full md:w-[600px] grid-cols-3">
          <TabsTrigger value="active-rules">Active Rules ({activeRules.length})</TabsTrigger>
          <TabsTrigger value="templates">Templates ({ruleTemplates.length})</TabsTrigger>
          <TabsTrigger value="audit">Audit Log</TabsTrigger>
        </TabsList>

        {/* Active Rules Tab */}
        <TabsContent value="active-rules" className="space-y-4">
          {rules.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Settings className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No rules configured</h3>
                <p className="text-muted-foreground mb-4">
                  Create your first automation rule to get started
                </p>
                <Button onClick={() => setShowCreateDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Rule
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {rules.map((rule) => {
                const TriggerIcon = getTriggerIcon(rule.triggerType);
                
                return (
                  <Card key={rule.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <CardTitle className="text-lg">{rule.name}</CardTitle>
                            {getRuleStatusBadge(rule.status)}
                          </div>
                          <CardDescription>{rule.description}</CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleToggleRule(rule.id)}
                          >
                            {rule.status === 'active' ? (
                              <><Pause className="h-3 w-3 mr-1" /> Pause</>
                            ) : (
                              <><Play className="h-3 w-3 mr-1" /> Activate</>
                            )}
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-destructive hover:bg-destructive/10"
                            onClick={() => handleDeleteRule(rule.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Trigger */}
                      <div className="flex items-start gap-3">
                        <div className="h-8 w-8 rounded-lg bg-blue-100 dark:bg-blue-950/30 flex items-center justify-center flex-shrink-0">
                          <TriggerIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold">Trigger</p>
                          <p className="text-sm text-muted-foreground">
                            {rule.trigger.type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                            {rule.trigger.value && `: ${rule.trigger.value}`}
                          </p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-start gap-3">
                        <div className="h-8 w-8 rounded-lg bg-purple-100 dark:bg-purple-950/30 flex items-center justify-center flex-shrink-0">
                          <Bell className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold">Actions ({rule.actions.length})</p>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {rule.actions.map((action, idx) => {
                              const ActionIcon = getActionIcon(action.type);
                              return (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  <ActionIcon className="h-3 w-3 mr-1" />
                                  {action.type.replace(/-/g, ' ')}
                                </Badge>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Scope */}
                      <div className="flex items-center justify-between text-sm pt-3 border-t">
                        <span className="text-muted-foreground">
                          Scope: {rule.scope.join(', ')}
                        </span>
                        <span className="text-muted-foreground">
                          Executed: {rule.executionCount} times
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>

        {/* Templates Tab */}
        <TabsContent value="templates" className="space-y-4">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              Use these pre-built templates to quickly create common automation rules
            </AlertDescription>
          </Alert>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ruleTemplates.map((template) => {
              const Icon = getTriggerIcon(template.triggerType);
              
              return (
                <Card key={template.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-950/30 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-base">{template.name}</CardTitle>
                        <CardDescription className="mt-1">{template.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{template.category}</Badge>
                      <Button size="sm" variant="outline">
                        <Plus className="h-3 w-3 mr-1" />
                        Use Template
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Audit Log Tab */}
        <TabsContent value="audit" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Rule Execution History</CardTitle>
              <CardDescription>Track when and how rules have been executed</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center py-8">
                Audit log functionality coming soon
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create Rule Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Automation Rule</DialogTitle>
            <DialogDescription>
              Configure a new rule to automate workflows in your EMR system
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Rule Name</Label>
              <Input placeholder="e.g., Task Due Reminder" />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea placeholder="Describe what this rule does..." />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Trigger Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select trigger" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="time-based">Time-based</SelectItem>
                    <SelectItem value="event-based">Event-based</SelectItem>
                    <SelectItem value="user-action">User Action</SelectItem>
                    <SelectItem value="threshold">Threshold</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Action Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select action" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="notification">Send Notification</SelectItem>
                    <SelectItem value="alert">Create Alert</SelectItem>
                    <SelectItem value="assign-task">Assign Task</SelectItem>
                    <SelectItem value="archive">Archive Data</SelectItem>
                    <SelectItem value="escalate">Escalate</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                Cancel
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Create Rule
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
