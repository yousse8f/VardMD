import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { Alert, AlertDescription } from "../../ui/alert";
import { 
  ArrowLeft, 
  Heart, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Activity, 
  Shield, 
  Users, 
  Eye, 
  Edit, 
  Link2, 
  Unlink,
  CheckCircle,
  AlertTriangle,
  Clock,
  FileText,
  Settings,
  MessageSquare,
  CreditCard,
  UserMinus,
  UserPlus
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Patient {
  id: string;
  name: string;
  mrn: string;
  dateOfBirth: string;
  gender: string;
  lastVisit: string;
  accessLevel: 'read-only' | 'read-messaging' | 'full-proxy';
  linkedDate: string;
}

interface ActivityLog {
  id: string;
  timestamp: string;
  action: string;
  details: string;
  ipAddress: string;
  userAgent: string;
}

interface Caregiver {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  relationshipToPatient: string;
  linkedPatients: { id: string; name: string; mrn: string }[];
  tenant: { id: string; name: string };
  status: 'active' | 'suspended' | 'invited' | 'inactive';
  createdAt: string;
  lastActivity: string;
  accessLevel: 'read-only' | 'read-messaging' | 'full-proxy';
}

interface CaregiverDetailProps {
  caregiver: Caregiver;
  onBack: () => void;
}

export function CaregiverDetail({ caregiver, onBack }: CaregiverDetailProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock detailed patient data
  const linkedPatientsDetail: Patient[] = [
    {
      id: 'PAT-001',
      name: 'Chioma Okonkwo',
      mrn: 'MRN-001234',
      dateOfBirth: '2010-03-15',
      gender: 'Female',
      lastVisit: '2025-09-08',
      accessLevel: 'full-proxy',
      linkedDate: '2025-08-15'
    },
    {
      id: 'PAT-002',
      name: 'Emeka Okonkwo', 
      mrn: 'MRN-001235',
      dateOfBirth: '2008-07-22',
      gender: 'Male',
      lastVisit: '2025-09-05',
      accessLevel: 'full-proxy',
      linkedDate: '2025-08-15'
    }
  ];

  // Mock activity logs
  const activityLogs: ActivityLog[] = [
    {
      id: 'LOG-001',
      timestamp: '2025-09-10 14:30',
      action: 'Viewed Patient Records',
      details: 'Accessed medical records for Chioma Okonkwo',
      ipAddress: '197.210.85.123',
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)'
    },
    {
      id: 'LOG-002',
      timestamp: '2025-09-10 14:25',
      action: 'Booked Consultation',
      details: 'Scheduled appointment with Dr. Adebayo for Emeka Okonkwo',
      ipAddress: '197.210.85.123',
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)'
    },
    {
      id: 'LOG-003',
      timestamp: '2025-09-09 16:45',
      action: 'Downloaded Lab Results',
      details: 'Downloaded blood test results for Chioma Okonkwo',
      ipAddress: '197.210.85.123',
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)'
    },
    {
      id: 'LOG-004',
      timestamp: '2025-09-09 10:15',
      action: 'Paid Invoice',
      details: 'Completed payment for consultation #INV-2025-0156',
      ipAddress: '197.210.85.123',
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)'
    },
    {
      id: 'LOG-005',
      timestamp: '2025-09-08 18:30',
      action: 'Sent Message',
      details: 'Sent message to Dr. Hassan regarding medication dosage',
      ipAddress: '197.210.85.123',
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)'
    }
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { label: 'Active', variant: 'default' as const, icon: CheckCircle },
      suspended: { label: 'Suspended', variant: 'destructive' as const, icon: AlertTriangle },
      invited: { label: 'Invited', variant: 'secondary' as const, icon: Clock },
      inactive: { label: 'Inactive', variant: 'outline' as const, icon: UserMinus }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className="flex items-center space-x-1">
        <Icon className="h-3 w-3" />
        <span>{config.label}</span>
      </Badge>
    );
  };

  const getAccessLevelBadge = (level: string) => {
    const levelConfig = {
      'read-only': { label: 'Read Only', variant: 'outline' as const, color: 'text-gray-600' },
      'read-messaging': { label: 'Read + Messaging', variant: 'secondary' as const, color: 'text-blue-600' },
      'full-proxy': { label: 'Full Proxy', variant: 'default' as const, color: 'text-green-600' }
    };
    
    const config = levelConfig[level as keyof typeof levelConfig];
    return (
      <Badge variant={config.variant} className="text-xs">
        {config.label}
      </Badge>
    );
  };

  const handleSuspendCaregiver = async () => {
    if (confirm('Are you sure you want to suspend this caregiver? They will lose access to all patient records immediately.')) {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1500));
        toast.success('Caregiver suspended successfully');
      } catch (error) {
        toast.error('Failed to suspend caregiver');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleActivateCaregiver = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Caregiver activated successfully');
    } catch (error) {
      toast.error('Failed to activate caregiver');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUnlinkPatient = async (patientId: string, patientName: string) => {
    if (confirm(`Are you sure you want to unlink ${patientName} from this caregiver?`)) {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        toast.success(`${patientName} unlinked successfully`);
      } catch (error) {
        toast.error('Failed to unlink patient');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleUpdatePermissions = async (patientId: string, newLevel: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Permissions updated successfully');
    } catch (error) {
      toast.error('Failed to update permissions');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onBack} className="p-2">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold">
                {caregiver.firstName} {caregiver.lastName}
              </h1>
              <p className="text-muted-foreground">
                Caregiver ID: {caregiver.id} • {caregiver.relationshipToPatient}
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {caregiver.status === 'active' ? (
            <Button 
              variant="outline" 
              onClick={handleSuspendCaregiver}
              disabled={isLoading}
              className="text-orange-600 hover:text-orange-700"
            >
              <UserMinus className="h-4 w-4 mr-2" />
              Suspend
            </Button>
          ) : (
            <Button 
              variant="outline" 
              onClick={handleActivateCaregiver}
              disabled={isLoading}
              className="text-green-600 hover:text-green-700"
            >
              <UserPlus className="h-4 w-4 mr-2" />
              Activate
            </Button>
          )}
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Details
          </Button>
        </div>
      </div>

      {/* Status Alert */}
      {caregiver.status === 'suspended' && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            This caregiver is currently suspended and cannot access patient records or perform any actions.
          </AlertDescription>
        </Alert>
      )}

      {caregiver.status === 'invited' && (
        <Alert>
          <Clock className="h-4 w-4" />
          <AlertDescription>
            This caregiver has been invited but hasn't completed their registration yet. 
            Invitation sent on {new Date(caregiver.createdAt).toLocaleDateString()}.
          </AlertDescription>
        </Alert>
      )}

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{caregiver.email}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{caregiver.phone}</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{caregiver.tenant.name}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Account Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Status</span>
              {getStatusBadge(caregiver.status)}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Access Level</span>
              {getAccessLevelBadge(caregiver.accessLevel)}
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Joined {new Date(caregiver.createdAt).toLocaleDateString()}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Activity Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Linked Patients</span>
              <Badge variant="secondary">{caregiver.linkedPatients.length}</Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Activity className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">
                Last active: {caregiver.lastActivity === 'Never' ? 'Never' : 
                new Date(caregiver.lastActivity).toLocaleDateString()}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Information */}
      <Card>
        <CardHeader>
          <CardTitle>Caregiver Details</CardTitle>
          <CardDescription>
            Comprehensive information and activity for this caregiver
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="patients">Linked Patients</TabsTrigger>
              <TabsTrigger value="permissions">Permissions</TabsTrigger>
              <TabsTrigger value="activity">Activity Logs</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-medium">Personal Information</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Full Name</span>
                      <span className="text-sm font-medium">{caregiver.firstName} {caregiver.lastName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Relationship</span>
                      <Badge variant="outline">{caregiver.relationshipToPatient}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Email</span>
                      <span className="text-sm">{caregiver.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Phone</span>
                      <span className="text-sm">{caregiver.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium">Account Information</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Tenant</span>
                      <span className="text-sm font-medium">{caregiver.tenant.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Account Created</span>
                      <span className="text-sm">{new Date(caregiver.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Last Activity</span>
                      <span className="text-sm">
                        {caregiver.lastActivity === 'Never' ? 'Never' : 
                         new Date(caregiver.lastActivity).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Status</span>
                      {getStatusBadge(caregiver.status)}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="patients" className="space-y-4 mt-6">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Linked Patients ({linkedPatientsDetail.length})</h3>
                <Button size="sm">
                  <Link2 className="h-4 w-4 mr-2" />
                  Link New Patient
                </Button>
              </div>
              
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Date of Birth</TableHead>
                      <TableHead>Gender</TableHead>
                      <TableHead>Access Level</TableHead>
                      <TableHead>Linked Date</TableHead>
                      <TableHead>Last Visit</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {linkedPatientsDetail.map((patient) => (
                      <TableRow key={patient.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{patient.name}</p>
                            <p className="text-sm text-muted-foreground">{patient.mrn}</p>
                          </div>
                        </TableCell>
                        <TableCell>{new Date(patient.dateOfBirth).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{patient.gender}</Badge>
                        </TableCell>
                        <TableCell>
                          {getAccessLevelBadge(patient.accessLevel)}
                        </TableCell>
                        <TableCell>{new Date(patient.linkedDate).toLocaleDateString()}</TableCell>
                        <TableCell>{new Date(patient.lastVisit).toLocaleDateString()}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end space-x-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleUnlinkPatient(patient.id, patient.name)}
                            >
                              <Unlink className="h-3 w-3 mr-1" />
                              Unlink
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="permissions" className="space-y-4 mt-6">
              <div className="space-y-4">
                <h3 className="font-medium">Access Permissions</h3>
                <p className="text-sm text-muted-foreground">
                  Configure what this caregiver can access for each linked patient.
                </p>
                
                <div className="space-y-4">
                  {linkedPatientsDetail.map((patient) => (
                    <Card key={patient.id}>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">{patient.name}</CardTitle>
                        <CardDescription>{patient.mrn}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <h4 className="text-sm font-medium">Medical Records</h4>
                            <div className="space-y-1">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-sm">View Encounters</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-sm">View Lab Results</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-sm">View Prescriptions</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-sm">View Imaging</span>
                              </label>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <h4 className="text-sm font-medium">Actions</h4>
                            <div className="space-y-1">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-sm">Book Consultations</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-sm">Send Messages</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-sm">Manage Billing</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="rounded" />
                                <span className="text-sm">Cancel Appointments</span>
                              </label>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <h4 className="text-sm font-medium">Notifications</h4>
                            <div className="space-y-1">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-sm">Appointment Reminders</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-sm">Lab Results</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-sm">Billing Updates</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="rounded" />
                                <span className="text-sm">Emergency Alerts</span>
                              </label>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-4 pt-4 border-t">
                          <Button size="sm" className="mr-2">
                            <Settings className="h-3 w-3 mr-1" />
                            Update Permissions
                          </Button>
                          <Button size="sm" variant="outline">
                            Reset to Default
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="activity" className="space-y-4 mt-6">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Activity Logs</h3>
                <Button size="sm" variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Export Logs
                </Button>
              </div>
              
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Details</TableHead>
                      <TableHead>IP Address</TableHead>
                      <TableHead>Device</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {activityLogs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Activity className="h-3 w-3 text-muted-foreground" />
                            <span className="text-sm">
                              {new Date(log.timestamp).toLocaleString()}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{log.action}</Badge>
                        </TableCell>
                        <TableCell className="text-sm">{log.details}</TableCell>
                        <TableCell className="text-sm font-mono">{log.ipAddress}</TableCell>
                        <TableCell className="text-sm">
                          {log.userAgent.includes('iPhone') ? '📱 Mobile' : '💻 Desktop'}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}