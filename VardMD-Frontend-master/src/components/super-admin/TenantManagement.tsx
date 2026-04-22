import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  Building, 
  Users, 
  Calendar, 
  MapPin,
  Phone,
  Mail,
  Activity,
  Pause,
  Play,
  Settings,
  FileText,
  CreditCard,
  Shield
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

import { TenantManageSettings } from "./tenant/TenantManageSettings";
import { TenantBillingDetails } from "./tenant/TenantBillingDetails";
import { TenantAuditLogs } from "./tenant/TenantAuditLogs";

// Mock tenant data with Nigerian context
const tenantData = [
  {
    id: 'TNT-001',
    name: 'Lagos University Teaching Hospital',
    domain: 'luth.emr.ng',
    status: 'active',
    plan: 'Enterprise',
    users: 1250,
    patients: 8900,
    renewalDate: '2025-12-15',
    location: 'Idi-Araba, Lagos',
    contact: 'Dr. Adebayo Ogundimu',
    email: 'admin@luth.edu.ng',
    phone: '+234-1-5851625',
    created: '2024-01-15'
  },
  {
    id: 'TNT-002',
    name: 'Eko Hospital Plc',
    domain: 'eko.emr.ng',
    status: 'active',
    plan: 'Professional',
    users: 890,
    patients: 6500,
    renewalDate: '2025-11-30',
    location: 'Ikeja, Lagos',
    contact: 'Dr. Funmi Adeyemi',
    email: 'admin@ekohospital.com',
    phone: '+234-1-2806200',
    created: '2024-02-01'
  },
  {
    id: 'TNT-003',
    name: 'The Medical Centre',
    domain: 'tmc.emr.ng',
    status: 'trial',
    plan: 'Professional',
    users: 75,
    patients: 520,
    renewalDate: '2025-09-14',
    location: 'Victoria Island, Lagos',
    contact: 'Dr. Kemi Ogunjimi',
    email: 'admin@themedicalcentre.ng',
    phone: '+234-1-2610000',
    created: '2025-08-15'
  },
  {
    id: 'TNT-004',
    name: 'Reddington Hospital',
    domain: 'reddington.emr.ng',
    status: 'active',
    plan: 'Enterprise',
    users: 680,
    patients: 4800,
    renewalDate: '2026-01-20',
    location: 'Victoria Island, Lagos',
    contact: 'Dr. Tunde Lawal',
    email: 'admin@reddingtonhospital.com',
    phone: '+234-1-4610000',
    created: '2023-11-10'
  },
  {
    id: 'TNT-005',
    name: 'First Cardiology Consultants',
    domain: 'firstcardio.emr.ng',
    status: 'suspended',
    plan: 'Basic',
    users: 45,
    patients: 680,
    renewalDate: '2025-10-05',
    location: 'Ikoyi, Lagos',
    contact: 'Prof. Yemi Adeola',
    email: 'admin@firstcardiology.ng',
    phone: '+234-1-2715432',
    created: '2024-03-20'
  },
  {
    id: 'TNT-006',
    name: 'Havana Specialist Hospital',
    domain: 'havana.emr.ng',
    status: 'active',
    plan: 'Professional',
    users: 320,
    patients: 2400,
    renewalDate: '2025-10-30',
    location: 'Surulere, Lagos',
    contact: 'Dr. Ibrahim Yakubu',
    email: 'admin@havanaho spital.com',
    phone: '+234-1-8975000',
    created: '2024-05-12'
  }
];

const statusColors = {
  active: 'bg-green-100 text-green-800',
  trial: 'bg-blue-100 text-blue-800',
  suspended: 'bg-red-100 text-red-800',
  expired: 'bg-gray-100 text-gray-800'
};

const planColors = {
  'Basic': 'bg-gray-100 text-gray-800',
  'Professional': 'bg-blue-100 text-blue-800',
  'Enterprise': 'bg-purple-100 text-purple-800'
};

interface TenantManagementProps {
  onSuspendTenant?: () => void;
  onAddTenant?: () => void;
}

export function TenantManagement({ onSuspendTenant, onAddTenant }: TenantManagementProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [planFilter, setPlanFilter] = useState('all');
  const [selectedTenant, setSelectedTenant] = useState<any>(null);

  const [showManageSettings, setShowManageSettings] = useState(false);
  const [showBillingDetails, setShowBillingDetails] = useState(false);
  const [showAuditLogs, setShowAuditLogs] = useState(false);
  const [selectedTenantForAction, setSelectedTenantForAction] = useState<any>(null);

  const filteredTenants = tenantData.filter(tenant => {
    const matchesSearch = tenant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tenant.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tenant.contact.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || tenant.status === statusFilter;
    const matchesPlan = planFilter === 'all' || tenant.plan === planFilter;
    
    return matchesSearch && matchesStatus && matchesPlan;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <Activity className="h-4 w-4 text-green-500" />;
      case 'suspended':
        return <Pause className="h-4 w-4 text-red-500" />;
      case 'trial':
        return <Calendar className="h-4 w-4 text-blue-500" />;
      default:
        return <Activity className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Tenant Management</h1>
          <p className="text-gray-600">Manage all hospital and clinic tenants</p>
        </div>
        <Button className="flex items-center space-x-2" onClick={onAddTenant}>
          <Plus className="h-4 w-4" />
          <span>Add New Tenant</span>
        </Button>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search tenants, domains, or contacts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="trial">Trial</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                </SelectContent>
              </Select>

              <Select value={planFilter} onValueChange={setPlanFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Plan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Plans</SelectItem>
                  <SelectItem value="Basic">Basic</SelectItem>
                  <SelectItem value="Professional">Professional</SelectItem>
                  <SelectItem value="Enterprise">Enterprise</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tenant Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Tenants</p>
                <p className="text-2xl font-semibold">260</p>
              </div>
              <Building className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-2xl font-semibold text-green-600">245</p>
              </div>
              <Activity className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">On Trial</p>
                <p className="text-2xl font-semibold text-blue-600">10</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Suspended</p>
                <p className="text-2xl font-semibold text-red-600">5</p>
              </div>
              <Pause className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tenants Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Tenants ({filteredTenants.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tenant</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Users</TableHead>
                  <TableHead>Patients</TableHead>
                  <TableHead>Renewal</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTenants.map((tenant) => (
                  <TableRow key={tenant.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(tenant.status)}
                          <div>
                            <p className="font-medium">{tenant.name}</p>
                            <p className="text-sm text-gray-500">{tenant.domain}</p>
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColors[tenant.status as keyof typeof statusColors]}>
                        {tenant.status.charAt(0).toUpperCase() + tenant.status.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={planColors[tenant.plan as keyof typeof planColors]}>
                        {tenant.plan}
                      </Badge>
                    </TableCell>
                    <TableCell>{tenant.users.toLocaleString()}</TableCell>
                    <TableCell>{tenant.patients.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>{new Date(tenant.renewalDate).toLocaleDateString()}</p>
                        <p className="text-muted-foreground/70">
                          {Math.ceil((new Date(tenant.renewalDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => setSelectedTenant(tenant)}>
                            <FileText className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => {
                            setSelectedTenantForAction(tenant);
                            setShowManageSettings(true);
                          }}>
                            <Settings className="h-4 w-4 mr-2" />
                            Manage Settings
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => {
                            setSelectedTenantForAction(tenant);
                            setShowBillingDetails(true);
                          }}>
                            <CreditCard className="h-4 w-4 mr-2" />
                            Billing Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => {
                            setSelectedTenantForAction(tenant);
                            setShowAuditLogs(true);
                          }}>
                            <Shield className="h-4 w-4 mr-2" />
                            Audit Logs
                          </DropdownMenuItem>
                          {tenant.status === 'active' ? (
                            <DropdownMenuItem className="text-red-600" onClick={onSuspendTenant}>
                              <Pause className="h-4 w-4 mr-2" />
                              Suspend Tenant
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem className="text-green-600">
                              <Play className="h-4 w-4 mr-2" />
                              Reactivate Tenant
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Tenant Details Modal */}
      <Dialog open={!!selectedTenant} onOpenChange={() => setSelectedTenant(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Building className="h-5 w-5" />
              <span>Tenant Profile: {selectedTenant?.name}</span>
            </DialogTitle>
            <DialogDescription>
              View and manage detailed information for this tenant including subscription, usage, and contact details.
            </DialogDescription>
          </DialogHeader>
          
          {selectedTenant && (
            <div className="space-y-6">
              {/* Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Plan & Status</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge className={planColors[selectedTenant.plan as keyof typeof planColors]}>
                            {selectedTenant.plan}
                          </Badge>
                          <Badge className={statusColors[selectedTenant.status as keyof typeof statusColors]}>
                            {selectedTenant.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Total Users</p>
                        <p className="text-xl font-semibold">{selectedTenant.users.toLocaleString()}</p>
                      </div>
                      <Users className="h-6 w-6 text-blue-500" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Active Patients</p>
                        <p className="text-xl font-semibold">{selectedTenant.patients.toLocaleString()}</p>
                      </div>
                      <FileText className="h-6 w-6 text-green-500" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* General Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>General Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Building className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm font-medium">Domain</p>
                        <p className="text-sm text-gray-600">{selectedTenant.domain}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm font-medium">Location</p>
                        <p className="text-sm text-gray-600">{selectedTenant.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm font-medium">Created</p>
                        <p className="text-sm text-gray-600">{new Date(selectedTenant.created).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Users className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm font-medium">Contact Person</p>
                        <p className="text-sm text-gray-600">{selectedTenant.contact}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm font-medium">Email</p>
                        <p className="text-sm text-gray-600">{selectedTenant.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm font-medium">Phone</p>
                        <p className="text-sm text-gray-600">{selectedTenant.phone}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-2 pt-4 border-t">
                <Button variant="outline">
                  <Shield className="h-4 w-4 mr-2" />
                  View Audit Logs
                </Button>
                <Button variant="outline">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Billing Details
                </Button>
                <Button>
                  <Settings className="h-4 w-4 mr-2" />
                  Manage Settings
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>



      {/* Manage Settings Dialog */}
      <Dialog open={showManageSettings} onOpenChange={setShowManageSettings}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Manage Tenant Settings</DialogTitle>
            <DialogDescription>
              Configure settings for {selectedTenantForAction?.name}
            </DialogDescription>
          </DialogHeader>
          <TenantManageSettings 
            tenant={selectedTenantForAction} 
            onClose={() => setShowManageSettings(false)} 
          />
        </DialogContent>
      </Dialog>

      {/* Billing Details Dialog */}
      <Dialog open={showBillingDetails} onOpenChange={setShowBillingDetails}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Billing Details</DialogTitle>
            <DialogDescription>
              View and manage billing information for {selectedTenantForAction?.name}
            </DialogDescription>
          </DialogHeader>
          <TenantBillingDetails 
            tenant={selectedTenantForAction} 
            onClose={() => setShowBillingDetails(false)} 
          />
        </DialogContent>
      </Dialog>

      {/* Audit Logs Dialog */}
      <Dialog open={showAuditLogs} onOpenChange={setShowAuditLogs}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Tenant Audit Logs</DialogTitle>
            <DialogDescription>
              Security and activity logs for {selectedTenantForAction?.name}
            </DialogDescription>
          </DialogHeader>
          <TenantAuditLogs 
            tenant={selectedTenantForAction} 
            onClose={() => setShowAuditLogs(false)} 
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}