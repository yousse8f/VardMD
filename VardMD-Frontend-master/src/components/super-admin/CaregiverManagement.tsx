import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Alert, AlertDescription } from "../ui/alert";
import { 
  Heart, 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  Trash2, 
  UserMinus,
  UserPlus,
  Mail,
  Phone,
  MapPin,
  Activity,
  Shield,
  Download,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users
} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { toast } from "sonner@2.0.3";
import { CaregiverDetail } from "./caregiver/CaregiverDetail";
import { CaregiverOnboarding } from "./caregiver/CaregiverOnboarding";

type CaregiverStatus = 'active' | 'suspended' | 'invited' | 'inactive';
type CaregiverView = 'list' | 'detail' | 'onboarding';

interface Caregiver {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  relationshipToPatient: string;
  linkedPatients: { id: string; name: string; mrn: string }[];
  tenant: { id: string; name: string };
  status: CaregiverStatus;
  createdAt: string;
  lastActivity: string;
  accessLevel: 'read-only' | 'read-messaging' | 'full-proxy';
}

export function CaregiverManagement() {
  const [currentView, setCurrentView] = useState<CaregiverView>('list');
  const [selectedCaregiver, setSelectedCaregiver] = useState<Caregiver | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [tenantFilter, setTenantFilter] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(false);

  // Mock data - in real app this would come from API
  const mockCaregivers: Caregiver[] = [
    {
      id: 'CG-001',
      firstName: 'Amaka',
      lastName: 'Okonkwo',
      email: 'amaka.okonkwo@gmail.com',
      phone: '+234 803 123 4567',
      relationshipToPatient: 'Mother',
      linkedPatients: [
        { id: 'PAT-001', name: 'Chioma Okonkwo', mrn: 'MRN-001234' },
        { id: 'PAT-002', name: 'Emeka Okonkwo', mrn: 'MRN-001235' }
      ],
      tenant: { id: 'TEN-001', name: 'Lagos General Hospital' },
      status: 'active',
      createdAt: '2025-08-15',
      lastActivity: '2025-09-10 14:30',
      accessLevel: 'full-proxy'
    },
    {
      id: 'CG-002',
      firstName: 'Fatima',
      lastName: 'Hassan',
      email: 'fatima.hassan@yahoo.com',
      phone: '+234 701 987 6543',
      relationshipToPatient: 'Spouse',
      linkedPatients: [
        { id: 'PAT-003', name: 'Ibrahim Hassan', mrn: 'MRN-001236' }
      ],
      tenant: { id: 'TEN-002', name: 'Abuja Medical Center' },
      status: 'active',
      createdAt: '2025-08-20',
      lastActivity: '2025-09-09 10:15',
      accessLevel: 'read-messaging'
    },
    {
      id: 'CG-003',
      firstName: 'Johnson',
      lastName: 'Akpan',
      email: 'johnson.akpan@hotmail.com',
      phone: '+234 805 555 7890',
      relationshipToPatient: 'Legal Guardian',
      linkedPatients: [
        { id: 'PAT-004', name: 'Grace Akpan', mrn: 'MRN-001237' }
      ],
      tenant: { id: 'TEN-001', name: 'Lagos General Hospital' },
      status: 'suspended',
      createdAt: '2025-07-10',
      lastActivity: '2025-09-05 16:45',
      accessLevel: 'read-only'
    },
    {
      id: 'CG-004',
      firstName: 'Blessing',
      lastName: 'Eze',
      email: 'blessing.eze@outlook.com',
      phone: '+234 806 111 2233',
      relationshipToPatient: 'Sister',
      linkedPatients: [
        { id: 'PAT-005', name: 'Joy Eze', mrn: 'MRN-001238' }
      ],
      tenant: { id: 'TEN-003', name: 'Port Harcourt Clinic' },
      status: 'invited',
      createdAt: '2025-09-08',
      lastActivity: 'Never',
      accessLevel: 'read-only'
    }
  ];

  const tenants = [
    { id: 'TEN-001', name: 'Lagos General Hospital' },
    { id: 'TEN-002', name: 'Abuja Medical Center' },
    { id: 'TEN-003', name: 'Port Harcourt Clinic' }
  ];

  const filteredCaregivers = mockCaregivers.filter(caregiver => {
    const matchesSearch = 
      caregiver.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caregiver.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caregiver.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caregiver.phone.includes(searchQuery) ||
      caregiver.linkedPatients.some(patient => 
        patient.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    
    const matchesStatus = statusFilter === 'all' || caregiver.status === statusFilter;
    const matchesTenant = tenantFilter === 'all' || caregiver.tenant.id === tenantFilter;
    
    return matchesSearch && matchesStatus && matchesTenant;
  });

  const getStatusBadge = (status: CaregiverStatus) => {
    const statusConfig = {
      active: { label: 'Active', variant: 'default' as const, icon: CheckCircle },
      suspended: { label: 'Suspended', variant: 'destructive' as const, icon: AlertTriangle },
      invited: { label: 'Invited', variant: 'secondary' as const, icon: Clock },
      inactive: { label: 'Inactive', variant: 'outline' as const, icon: UserMinus }
    };
    
    const config = statusConfig[status];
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
      'read-only': { label: 'Read Only', variant: 'outline' as const },
      'read-messaging': { label: 'Read + Messaging', variant: 'secondary' as const },
      'full-proxy': { label: 'Full Proxy', variant: 'default' as const }
    };
    
    const config = levelConfig[level as keyof typeof levelConfig];
    return (
      <Badge variant={config.variant} className="text-xs">
        {config.label}
      </Badge>
    );
  };

  const handleViewCaregiver = (caregiver: Caregiver) => {
    setSelectedCaregiver(caregiver);
    setCurrentView('detail');
  };

  const handleSuspendCaregiver = async (caregiverId: string) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Caregiver suspended successfully');
    } catch (error) {
      toast.error('Failed to suspend caregiver');
    } finally {
      setIsLoading(false);
    }
  };

  const handleActivateCaregiver = async (caregiverId: string) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Caregiver activated successfully');
    } catch (error) {
      toast.error('Failed to activate caregiver');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteCaregiver = async (caregiverId: string) => {
    if (confirm('Are you sure you want to permanently delete this caregiver? This action cannot be undone.')) {
      setIsLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        toast.success('Caregiver deleted successfully');
      } catch (error) {
        toast.error('Failed to delete caregiver');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const exportCaregivers = async () => {
    setIsLoading(true);
    try {
      // Simulate export
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('Caregiver data exported successfully');
    } catch (error) {
      toast.error('Failed to export data');
    } finally {
      setIsLoading(false);
    }
  };

  const renderCaregiversList = () => (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Caregivers</p>
                <p className="text-2xl font-semibold">
                  {mockCaregivers.filter(c => c.status === 'active').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                <Clock className="h-4 w-4 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Invites</p>
                <p className="text-2xl font-semibold">
                  {mockCaregivers.filter(c => c.status === 'invited').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="h-4 w-4 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Suspended</p>
                <p className="text-2xl font-semibold">
                  {mockCaregivers.filter(c => c.status === 'suspended').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Caregivers</p>
                <p className="text-2xl font-semibold">{mockCaregivers.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Heart className="h-5 w-5 text-primary" />
                <span>Caregiver Management</span>
              </CardTitle>
              <CardDescription>
                Manage caregivers across all tenants with full oversight and control
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline" 
                onClick={exportCaregivers}
                disabled={isLoading}
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button onClick={() => setCurrentView('onboarding')}>
                <Plus className="h-4 w-4 mr-2" />
                Add Caregiver
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, email, phone, or patient..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="invited">Invited</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>

            <Select value={tenantFilter} onValueChange={setTenantFilter}>
              <SelectTrigger className="w-56">
                <SelectValue placeholder="Filter by tenant" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tenants</SelectItem>
                {tenants.map(tenant => (
                  <SelectItem key={tenant.id} value={tenant.id}>
                    {tenant.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button variant="outline" size="icon">
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>

          {/* Caregivers Table */}
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Caregiver</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Relationship</TableHead>
                  <TableHead>Linked Patients</TableHead>
                  <TableHead>Tenant</TableHead>
                  <TableHead>Access Level</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Activity</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCaregivers.map((caregiver) => (
                  <TableRow key={caregiver.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-primary">
                            {caregiver.firstName[0]}{caregiver.lastName[0]}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">{caregiver.firstName} {caregiver.lastName}</p>
                          <p className="text-sm text-muted-foreground">{caregiver.id}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1">
                          <Mail className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{caregiver.email}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{caregiver.phone}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{caregiver.relationshipToPatient}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {caregiver.linkedPatients.map((patient, index) => (
                          <div key={patient.id} className="text-sm">
                            <span className="font-medium">{patient.name}</span>
                            <span className="text-muted-foreground ml-1">({patient.mrn})</span>
                          </div>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">{caregiver.tenant.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getAccessLevelBadge(caregiver.accessLevel)}
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(caregiver.status)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Activity className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">
                          {caregiver.lastActivity === 'Never' ? 'Never' : 
                           new Date(caregiver.lastActivity).toLocaleDateString()}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewCaregiver(caregiver)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Caregiver
                          </DropdownMenuItem>
                          {caregiver.status === 'active' ? (
                            <DropdownMenuItem 
                              onClick={() => handleSuspendCaregiver(caregiver.id)}
                              className="text-orange-600"
                            >
                              <UserMinus className="mr-2 h-4 w-4" />
                              Suspend
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem 
                              onClick={() => handleActivateCaregiver(caregiver.id)}
                              className="text-green-600"
                            >
                              <UserPlus className="mr-2 h-4 w-4" />
                              Activate
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem 
                            onClick={() => handleDeleteCaregiver(caregiver.id)}
                            className="text-red-600"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredCaregivers.length === 0 && (
            <div className="text-center py-8">
              <Heart className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
              <p className="text-muted-foreground">No caregivers found matching your criteria</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  if (currentView === 'detail' && selectedCaregiver) {
    return (
      <CaregiverDetail 
        caregiver={selectedCaregiver}
        onBack={() => setCurrentView('list')}
      />
    );
  }

  if (currentView === 'onboarding') {
    return (
      <CaregiverOnboarding 
        onComplete={() => setCurrentView('list')}
        onCancel={() => setCurrentView('list')}
      />
    );
  }

  return (
    <div className="p-6">
      {renderCaregiversList()}
    </div>
  );
}