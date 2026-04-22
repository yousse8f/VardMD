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
import { Textarea } from "../ui/textarea";
import { 
  ArrowLeft, 
  Bell, 
  AlertTriangle, 
  Plus, 
  Edit, 
  Trash2, 
  Save,
  Mail,
  MessageSquare,
  Phone,
  Clock,
  Activity,
  Heart,
  Thermometer,
  Users,
  Shield,
  CheckCircle,
  XCircle,
  Settings,
  Volume2,
  Smartphone
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface AlertsNotificationsProps {
  onBack: () => void;
}

export function AlertsNotifications({ onBack }: AlertsNotificationsProps) {
  const [activeTab, setActiveTab] = useState("clinical");
  const [hasChanges, setHasChanges] = useState(false);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [showChannelModal, setShowChannelModal] = useState(false);
  const [editingAlert, setEditingAlert] = useState<any>(null);
  const [editingChannel, setEditingChannel] = useState<any>(null);

  // Mock clinical alerts data
  const [clinicalAlerts, setClinicalAlerts] = useState([
    {
      id: "ALERT001",
      name: "Critical Vital Signs",
      type: "Vital Signs",
      condition: "Blood pressure > 180/110 or < 90/60",
      priority: "Critical",
      recipients: ["Primary Doctor", "Charge Nurse", "Supervisor"],
      isActive: true,
      triggerCount: 12,
      channels: ["SMS", "Email", "Push"]
    },
    {
      id: "ALERT002", 
      name: "High Temperature",
      type: "Vital Signs",
      condition: "Temperature > 38.5°C",
      priority: "High",
      recipients: ["Primary Doctor", "Nurse"],
      isActive: true,
      triggerCount: 45,
      channels: ["Push", "Email"]
    },
    {
      id: "ALERT003",
      name: "Low Oxygen Saturation",
      type: "Vital Signs", 
      condition: "SpO2 < 92%",
      priority: "High",
      recipients: ["Primary Doctor", "Respiratory Therapist"],
      isActive: true,
      triggerCount: 23,
      channels: ["SMS", "Push"]
    },
    {
      id: "ALERT004",
      name: "Drug Interaction Warning",
      type: "Medication",
      condition: "Contraindicated drug combination",
      priority: "Critical",
      recipients: ["Prescribing Doctor", "Pharmacist"],
      isActive: true,
      triggerCount: 8,
      channels: ["System", "Email"]
    },
    {
      id: "ALERT005",
      name: "Allergy Alert",
      type: "Medication",
      condition: "Prescribed medication matches patient allergy",
      priority: "Critical", 
      recipients: ["Prescribing Doctor", "Pharmacist", "Nurse"],
      isActive: true,
      triggerCount: 15,
      channels: ["System", "SMS", "Email"]
    },
    {
      id: "ALERT006",
      name: "Lab Critical Values",
      type: "Laboratory",
      condition: "Lab results outside critical range",
      priority: "Critical",
      recipients: ["Ordering Doctor", "Lab Manager"],
      isActive: true,
      triggerCount: 34,
      channels: ["Phone", "SMS", "Email"]
    }
  ]);

  // Mock system notifications data
  const [systemNotifications, setSystemNotifications] = useState([
    {
      id: "SYS001",
      name: "Appointment Reminders",
      type: "Scheduling",
      description: "Send patient appointment reminders",
      timing: "24 hours before",
      recipients: ["Patients"],
      isActive: true,
      channels: ["SMS", "Email"]
    },
    {
      id: "SYS002",
      name: "Lab Results Available",
      type: "Laboratory",
      description: "Notify when lab results are ready",
      timing: "Immediate",
      recipients: ["Patients", "Doctors"],
      isActive: true,
      channels: ["Push", "Email"]
    },
    {
      id: "SYS003",
      name: "Prescription Ready",
      type: "Pharmacy",
      description: "Notify when prescription is ready for pickup",
      timing: "Immediate",
      recipients: ["Patients"],
      isActive: true,
      channels: ["SMS", "Push"]
    },
    {
      id: "SYS004",
      name: "System Maintenance",
      type: "System",
      description: "Notify about scheduled maintenance",
      timing: "48 hours before",
      recipients: ["All Staff"],
      isActive: true,
      channels: ["Email", "System"]
    },
    {
      id: "SYS005",
      name: "Billing Notifications",
      type: "Financial",
      description: "Payment reminders and billing alerts",
      timing: "Variable",
      recipients: ["Patients", "Billing Staff"],
      isActive: true,
      channels: ["SMS", "Email"]
    }
  ]);

  // Mock notification channels data
  const [notificationChannels, setNotificationChannels] = useState([
    {
      id: "CH001",
      name: "SMS Gateway",
      type: "SMS",
      provider: "Twilio Nigeria",
      endpoint: "https://api.twilio.com/2010-04-01/",
      isActive: true,
      lastTest: "2024-01-15 10:30",
      status: "Connected",
      config: {
        senderId: "LAGOMED",
        country: "NG"
      }
    },
    {
      id: "CH002",
      name: "Email Service", 
      type: "Email",
      provider: "SendGrid",
      endpoint: "https://api.sendgrid.com/v3/",
      isActive: true,
      lastTest: "2024-01-15 09:15",
      status: "Connected",
      config: {
        fromEmail: "noreply@lagomed.ng",
        fromName: "Lagos Medical Centre"
      }
    },
    {
      id: "CH003",
      name: "Push Notifications",
      type: "Push",
      provider: "Firebase",
      endpoint: "https://fcm.googleapis.com/fcm/",
      isActive: true,
      lastTest: "2024-01-15 08:45",
      status: "Connected",
      config: {
        projectId: "lagomed-app"
      }
    },
    {
      id: "CH004",
      name: "Voice Calls",
      type: "Phone",
      provider: "Twilio Voice",
      endpoint: "https://api.twilio.com/voice/",
      isActive: false,
      lastTest: "2024-01-10 14:20",
      status: "Disconnected",
      config: {
        country: "NG",
        language: "en-NG"
      }
    }
  ]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Critical":
        return "bg-red-50 text-red-700";
      case "High":
        return "bg-orange-50 text-orange-700";
      case "Medium":
        return "bg-yellow-50 text-yellow-700";
      case "Low":
        return "bg-blue-50 text-blue-700";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  const getChannelIcon = (type: string) => {
    switch (type) {
      case "SMS":
        return <MessageSquare className="h-4 w-4" />;
      case "Email":
        return <Mail className="h-4 w-4" />;
      case "Push":
        return <Smartphone className="h-4 w-4" />;
      case "Phone":
        return <Phone className="h-4 w-4" />;
      case "System":
        return <Settings className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Connected":
        return "bg-green-50 text-green-700";
      case "Disconnected":
        return "bg-red-50 text-red-700";
      case "Testing":
        return "bg-yellow-50 text-yellow-700";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  const handleSaveAlert = () => {
    toast.success("Alert configuration saved successfully");
    setShowAlertModal(false);
    setEditingAlert(null);
    setHasChanges(true);
  };

  const handleSaveChannel = () => {
    toast.success("Notification channel saved successfully");
    setShowChannelModal(false);
    setEditingChannel(null);
    setHasChanges(true);
  };

  const handleDeleteAlert = (alertId: string) => {
    setClinicalAlerts(clinicalAlerts.filter(a => a.id !== alertId));
    toast.success("Alert removed successfully");
    setHasChanges(true);
  };

  const handleDeleteNotification = (notificationId: string) => {
    setSystemNotifications(systemNotifications.filter(n => n.id !== notificationId));
    toast.success("Notification removed successfully");
    setHasChanges(true);
  };

  const handleDeleteChannel = (channelId: string) => {
    setNotificationChannels(notificationChannels.filter(c => c.id !== channelId));
    toast.success("Channel removed successfully");
    setHasChanges(true);
  };

  const handleSaveAll = () => {
    toast.success("All alert and notification settings saved successfully");
    setHasChanges(false);
  };

  const handleTestChannel = (channelId: string) => {
    const channel = notificationChannels.find(c => c.id === channelId);
    toast.success(`Test message sent via ${channel?.name}`);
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
                <h3 className="font-medium">Alerts & Notifications</h3>
                <p className="text-sm text-gray-500">Configure clinical alerts and notification channels for Lagos Medical Centre</p>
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

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{clinicalAlerts.filter(a => a.isActive).length}</div>
                <div className="text-sm text-gray-500">Active Clinical Alerts</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Bell className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{systemNotifications.filter(n => n.isActive).length}</div>
                <div className="text-sm text-gray-500">System Notifications</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{notificationChannels.filter(c => c.isActive).length}</div>
                <div className="text-sm text-gray-500">Active Channels</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Activity className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {clinicalAlerts.reduce((sum, alert) => sum + alert.triggerCount, 0)}
                </div>
                <div className="text-sm text-gray-500">Alerts This Month</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts & Notifications Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="clinical" className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Clinical Alerts
          </TabsTrigger>
          <TabsTrigger value="system" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            System Notifications
          </TabsTrigger>
          <TabsTrigger value="channels" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Channels
          </TabsTrigger>
        </TabsList>

        {/* Clinical Alerts Tab */}
        <TabsContent value="clinical" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Clinical Alert Rules</CardTitle>
                  <CardDescription>
                    Configure automatic alerts for critical clinical conditions
                  </CardDescription>
                </div>
                <Button onClick={() => setShowAlertModal(true)} className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Alert Rule
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Alert</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Condition</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Triggers</TableHead>
                    <TableHead>Channels</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {clinicalAlerts.map((alert) => (
                    <TableRow key={alert.id}>
                      <TableCell>
                        <div className="font-medium">{alert.name}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{alert.type}</Badge>
                      </TableCell>
                      <TableCell className="text-sm max-w-xs">
                        <div className="truncate" title={alert.condition}>
                          {alert.condition}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getPriorityColor(alert.priority)}>
                          {alert.priority}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">
                        <div className="space-y-1">
                          {alert.recipients.slice(0, 2).map((recipient, index) => (
                            <div key={index}>{recipient}</div>
                          ))}
                          {alert.recipients.length > 2 && (
                            <div className="text-gray-500">+{alert.recipients.length - 2} more</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm font-medium">{alert.triggerCount}</div>
                        <div className="text-xs text-gray-500">this month</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {alert.channels.slice(0, 3).map((channel, index) => (
                            <div key={index} className="p-1 bg-gray-100 rounded">
                              {getChannelIcon(channel)}
                            </div>
                          ))}
                          {alert.channels.length > 3 && (
                            <div className="text-xs text-gray-500">+{alert.channels.length - 3}</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        {alert.isActive ? (
                          <Badge variant="default" className="bg-green-50 text-green-700">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Active
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="bg-red-50 text-red-700">
                            <XCircle className="h-3 w-3 mr-1" />
                            Inactive
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              setEditingAlert(alert);
                              setShowAlertModal(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDeleteAlert(alert.id)}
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

        {/* System Notifications Tab */}
        <TabsContent value="system" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>System Notifications</CardTitle>
                  <CardDescription>
                    Configure automated system notifications and reminders
                  </CardDescription>
                </div>
                <Button className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Notification
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Notification</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Timing</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Channels</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {systemNotifications.map((notification) => (
                    <TableRow key={notification.id}>
                      <TableCell>
                        <div className="font-medium">{notification.name}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{notification.type}</Badge>
                      </TableCell>
                      <TableCell className="text-sm max-w-xs">
                        <div className="truncate" title={notification.description}>
                          {notification.description}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{notification.timing}</TableCell>
                      <TableCell className="text-sm">
                        {notification.recipients.join(", ")}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {notification.channels.map((channel, index) => (
                            <div key={index} className="p-1 bg-gray-100 rounded">
                              {getChannelIcon(channel)}
                            </div>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        {notification.isActive ? (
                          <Badge variant="default" className="bg-green-50 text-green-700">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Active
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="bg-red-50 text-red-700">
                            <XCircle className="h-3 w-3 mr-1" />
                            Inactive
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDeleteNotification(notification.id)}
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

        {/* Channels Tab */}
        <TabsContent value="channels" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Notification Channels</CardTitle>
                  <CardDescription>
                    Configure and test notification delivery channels
                  </CardDescription>
                </div>
                <Button onClick={() => setShowChannelModal(true)} className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Channel
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Channel</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Endpoint</TableHead>
                    <TableHead>Last Test</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {notificationChannels.map((channel) => (
                    <TableRow key={channel.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-100 rounded">
                            {getChannelIcon(channel.type)}
                          </div>
                          <div className="font-medium">{channel.name}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{channel.type}</Badge>
                      </TableCell>
                      <TableCell className="text-sm">{channel.provider}</TableCell>
                      <TableCell className="text-sm max-w-xs">
                        <div className="truncate" title={channel.endpoint}>
                          {channel.endpoint}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{channel.lastTest}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getStatusColor(channel.status)}>
                          {channel.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleTestChannel(channel.id)}
                          >
                            Test
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              setEditingChannel(channel);
                              setShowChannelModal(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDeleteChannel(channel.id)}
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

          {/* Channel Configuration Guide */}
          <Card>
            <CardHeader>
              <CardTitle>Configuration Guide</CardTitle>
              <CardDescription>Quick setup guide for Nigerian providers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="h-5 w-5 text-blue-600" />
                    <h4 className="font-medium">SMS Gateway (Nigeria)</h4>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>Provider: Twilio Nigeria, SMSLive247, or BulkSMSNigeria</div>
                    <div>Sender ID: Register custom sender ID with NCC</div>
                    <div>Format: +234XXXXXXXXXX for Nigerian numbers</div>
                  </div>
                </div>
                
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Mail className="h-5 w-5 text-green-600" />
                    <h4 className="font-medium">Email Service</h4>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>Provider: SendGrid, Mailgun, or Office 365</div>
                    <div>Domain: Use @lagomed.ng verified domain</div>
                    <div>SPF/DKIM: Configure for deliverability</div>
                  </div>
                </div>
                
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Smartphone className="h-5 w-5 text-purple-600" />
                    <h4 className="font-medium">Push Notifications</h4>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>Provider: Firebase Cloud Messaging (FCM)</div>
                    <div>Platform: Android & iOS mobile apps</div>
                    <div>Rich notifications with actions</div>
                  </div>
                </div>
                
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Phone className="h-5 w-5 text-orange-600" />
                    <h4 className="font-medium">Voice Calls</h4>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>Provider: Twilio Voice, Plivo, or local telcos</div>
                    <div>Language: English, Hausa, Yoruba, Igbo</div>
                    <div>Emergency escalation calls</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add/Edit Alert Modal */}
      {showAlertModal && (
        <Dialog open={showAlertModal} onOpenChange={setShowAlertModal}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingAlert ? 'Edit Alert Rule' : 'Add New Alert Rule'}
              </DialogTitle>
              <DialogDescription>
                Configure clinical alert conditions and recipients
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Alert Name</Label>
                  <Input placeholder="e.g., Critical Blood Glucose" defaultValue={editingAlert?.name} />
                </div>
                <div>
                  <Label>Alert Type</Label>
                  <Select defaultValue={editingAlert?.type}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Vital Signs">Vital Signs</SelectItem>
                      <SelectItem value="Medication">Medication</SelectItem>
                      <SelectItem value="Laboratory">Laboratory</SelectItem>
                      <SelectItem value="Imaging">Imaging</SelectItem>
                      <SelectItem value="System">System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Condition</Label>
                <Textarea 
                  placeholder="Describe the condition that triggers this alert"
                  defaultValue={editingAlert?.condition}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Priority Level</Label>
                  <Select defaultValue={editingAlert?.priority}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Critical">Critical</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Notification Delay</Label>
                  <Select defaultValue="immediate">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="immediate">Immediate</SelectItem>
                      <SelectItem value="5min">5 minutes</SelectItem>
                      <SelectItem value="15min">15 minutes</SelectItem>
                      <SelectItem value="30min">30 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Recipients</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {["Primary Doctor", "Charge Nurse", "Supervisor", "Pharmacist", "Lab Manager", "Attending Physician"].map(recipient => (
                    <div key={recipient} className="flex items-center space-x-2">
                      <input 
                        type="checkbox" 
                        id={recipient}
                        defaultChecked={editingAlert?.recipients?.includes(recipient)}
                      />
                      <Label htmlFor={recipient} className="text-sm">{recipient}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Notification Channels</Label>
                <div className="grid grid-cols-4 gap-2 mt-2">
                  {["SMS", "Email", "Push", "Phone", "System"].map(channel => (
                    <div key={channel} className="flex items-center space-x-2">
                      <input 
                        type="checkbox" 
                        id={channel}
                        defaultChecked={editingAlert?.channels?.includes(channel)}
                      />
                      <Label htmlFor={channel} className="text-sm">{channel}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch id="alert-active" defaultChecked={editingAlert?.isActive} />
                <Label htmlFor="alert-active">Alert is active</Label>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowAlertModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveAlert}>
                  {editingAlert ? 'Update' : 'Create'} Alert
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Add/Edit Channel Modal */}
      {showChannelModal && (
        <Dialog open={showChannelModal} onOpenChange={setShowChannelModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingChannel ? 'Edit Channel' : 'Add New Channel'}
              </DialogTitle>
              <DialogDescription>
                Configure notification delivery channel
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Channel Name</Label>
                <Input placeholder="e.g., Primary SMS Gateway" defaultValue={editingChannel?.name} />
              </div>
              
              <div>
                <Label>Channel Type</Label>
                <Select defaultValue={editingChannel?.type}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SMS">SMS</SelectItem>
                    <SelectItem value="Email">Email</SelectItem>
                    <SelectItem value="Push">Push Notifications</SelectItem>
                    <SelectItem value="Phone">Voice Calls</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Provider</Label>
                <Input placeholder="e.g., Twilio Nigeria" defaultValue={editingChannel?.provider} />
              </div>

              <div>
                <Label>API Endpoint</Label>
                <Input placeholder="https://api.provider.com/" defaultValue={editingChannel?.endpoint} />
              </div>

              <div>
                <Label>Configuration</Label>
                <Textarea 
                  placeholder="API keys, sender IDs, and other configuration (JSON format)"
                  defaultValue={editingChannel?.config ? JSON.stringify(editingChannel.config, null, 2) : ""}
                />
              </div>

              <div className="flex items-center space-x-2">
                <Switch id="channel-active" defaultChecked={editingChannel?.isActive} />
                <Label htmlFor="channel-active">Channel is active</Label>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowChannelModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveChannel}>
                  {editingChannel ? 'Update' : 'Create'} Channel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}