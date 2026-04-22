import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { 
  Building, 
  Play,
  Pause,
  Square,
  RotateCcw,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
  Download,
  Search
} from "lucide-react";
import { toast } from "sonner";

interface Tenant {
  id: string;
  name: string;
  domain: string;
  type: 'telemed' | 'emr';
  status: 'active' | 'suspended' | 'terminated';
  createdAt: string;
  lastActivity: string;
  subscriptionPlan: string;
  userCount: number;
  dataSize: string;
}

const mockTenants: Tenant[] = [
  {
    id: 'ten_001',
    name: 'Lagos General Hospital',
    domain: 'lagos-general.vardmd.com',
    type: 'emr',
    status: 'active',
    createdAt: '2023-01-15',
    lastActivity: '2024-01-28',
    subscriptionPlan: 'EMR Enterprise',
    userCount: 150,
    dataSize: '2.4 GB'
  },
  {
    id: 'ten_002',
    name: 'Victoria Medical Center',
    domain: 'victoria-med.vardmd.com',
    type: 'telemed',
    status: 'active',
    createdAt: '2023-03-20',
    lastActivity: '2024-01-27',
    subscriptionPlan: 'Telemedicine Pro',
    userCount: 45,
    dataSize: '890 MB'
  },
  {
    id: 'ten_003',
    name: 'Abuja Clinic Network',
    domain: 'abuja-clinic.vardmd.com',
    type: 'emr',
    status: 'suspended',
    createdAt: '2023-06-10',
    lastActivity: '2024-01-15',
    subscriptionPlan: 'EMR Basic',
    userCount: 28,
    dataSize: '1.2 GB'
  },
  {
    id: 'ten_004',
    name: 'Port Harcourt Health',
    domain: 'ph-health.vardmd.com',
    type: 'telemed',
    status: 'terminated',
    createdAt: '2022-11-05',
    lastActivity: '2023-12-20',
    subscriptionPlan: 'Telemedicine Basic',
    userCount: 12,
    dataSize: '450 MB'
  }
];

interface TenantLifecycleProps {
  onViewReport?: () => void;
}

export function TenantLifecycle({ onViewReport }: TenantLifecycleProps) {
  const [tenants, setTenants] = useState<Tenant[]>(mockTenants);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [showActionDialog, setShowActionDialog] = useState(false);
  const [actionType, setActionType] = useState<'suspend' | 'reactivate' | 'terminate'>('suspend');
  const [actionReason, setActionReason] = useState('');
  const [confirmationText, setConfirmationText] = useState('');
  const [loading, setLoading] = useState(false);

  const filteredTenants = tenants.filter(tenant => {
    const matchesSearch = tenant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tenant.domain.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || tenant.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleTenantAction = async (tenantId: string, action: 'suspend' | 'reactivate' | 'terminate', reason: string) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const updatedTenants = tenants.map(tenant => 
        tenant.id === tenantId 
          ? { 
              ...tenant, 
              status: action === 'reactivate' ? 'active' : action as 'suspended' | 'terminated'
            }
          : tenant
      );
      
      setTenants(updatedTenants);
      setShowActionDialog(false);
      setActionReason('');
      setConfirmationText('');
      
      const actionMessages = {
        suspend: 'Tenant suspended successfully',
        reactivate: 'Tenant reactivated successfully', 
        terminate: 'Tenant terminated successfully'
      };
      
      toast.success(actionMessages[action]);
    } catch (error) {
      toast.error(`Failed to ${action} tenant`);
    } finally {
      setLoading(false);
    }
  };

  const openActionDialog = (tenant: Tenant, action: 'suspend' | 'reactivate' | 'terminate') => {
    setSelectedTenant(tenant);
    setActionType(action);
    setShowActionDialog(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800';
      case 'suspended': return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
      case 'terminated': return 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'suspended': return <Pause className="h-4 w-4" />;
      case 'terminated': return <Square className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getActionButton = (tenant: Tenant) => {
    switch (tenant.status) {
      case 'active':
        return (
          <Button
            variant="outline"
            size="sm"
            onClick={() => openActionDialog(tenant, 'suspend')}
            className="text-yellow-600 dark:text-yellow-400 hover:text-yellow-700 dark:hover:text-yellow-300"
          >
            <Pause className="h-4 w-4 mr-1" />
            Suspend
          </Button>
        );
      case 'suspended':
        return (
          <Button
            variant="outline"
            size="sm"
            onClick={() => openActionDialog(tenant, 'reactivate')}
            className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300"
          >
            <Play className="h-4 w-4 mr-1" />
            Reactivate
          </Button>
        );
      case 'terminated':
        return (
          <Button
            variant="outline"
            size="sm"
            disabled
            className="text-muted-foreground"
          >
            <Square className="h-4 w-4 mr-1" />
            Terminated
          </Button>
        );
      default:
        return null;
    }
  };

  const canTerminate = (tenant: Tenant) => {
    return tenant.status === 'active' || tenant.status === 'suspended';
  };

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tenant Lifecycle Management</h1>
          <p className="text-muted-foreground">Manage tenant states and lifecycle transitions</p>
        </div>
        <Button onClick={onViewReport}>
          <FileText className="h-4 w-4 mr-2" />
          Lifecycle Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Tenants</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {tenants.filter(t => t.status === 'active').length}
            </div>
            <div className="text-xs text-muted-foreground">
              {Math.round((tenants.filter(t => t.status === 'active').length / tenants.length) * 100)}% of total
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Suspended Tenants</CardTitle>
            <Pause className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
              {tenants.filter(t => t.status === 'suspended').length}
            </div>
            <div className="text-xs text-muted-foreground">Temporary suspension</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Terminated Tenants</CardTitle>
            <Square className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {tenants.filter(t => t.status === 'terminated').length}
            </div>
            <div className="text-xs text-muted-foreground">Permanently closed</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Data</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.9 GB</div>
            <div className="text-xs text-muted-foreground">Across all tenants</div>
          </CardContent>
        </Card>
      </div>

      {/* Tenant List */}
      <Card>
        <CardHeader>
          <CardTitle>Tenant Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by tenant name or domain..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="terminated">Terminated</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            {filteredTenants.map((tenant) => (
              <div key={tenant.id} className="border rounded-lg p-4 bg-card">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <h3 className="font-semibold text-lg">{tenant.name}</h3>
                      <Badge className={getStatusColor(tenant.status)}>
                        <div className="flex items-center space-x-1">
                          {getStatusIcon(tenant.status)}
                          <span className="capitalize">{tenant.status}</span>
                        </div>
                      </Badge>
                      <Badge variant="outline">
                        {tenant.type.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="mt-2 text-sm text-muted-foreground">{tenant.domain}</div>
                    <div className="mt-2 grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                      <div>
                        <span className="font-medium">Plan:</span> {tenant.subscriptionPlan}
                      </div>
                      <div>
                        <span className="font-medium">Users:</span> {tenant.userCount}
                      </div>
                      <div>
                        <span className="font-medium">Data Size:</span> {tenant.dataSize}
                      </div>
                      <div>
                        <span className="font-medium">Last Activity:</span> {new Date(tenant.lastActivity).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getActionButton(tenant)}
                    {canTerminate(tenant) && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openActionDialog(tenant, 'terminate')}
                        className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                      >
                        <Square className="h-4 w-4 mr-1" />
                        Terminate
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      Export Data
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Action Confirmation Dialog */}
      <Dialog open={showActionDialog} onOpenChange={setShowActionDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {actionType === 'suspend' ? 'Suspend Tenant' : 
               actionType === 'reactivate' ? 'Reactivate Tenant' : 
               'Terminate Tenant'}
            </DialogTitle>
            <DialogDescription>
              {actionType === 'suspend' ? 'Temporarily suspend this tenant\'s access and billing.' :
               actionType === 'reactivate' ? 'Restore this tenant\'s access and resume billing.' :
               'Permanently terminate this tenant. This action cannot be undone.'}
            </DialogDescription>
          </DialogHeader>
          {selectedTenant && (
            <div className="space-y-6">
              {/* Warning */}
              <div className={`p-4 rounded-lg border-l-4 ${
                actionType === 'terminate' 
                  ? 'bg-red-50 dark:bg-red-900/20 border-l-red-400 dark:border-l-red-600' 
                  : actionType === 'suspend'
                  ? 'bg-yellow-50 dark:bg-yellow-900/20 border-l-yellow-400 dark:border-l-yellow-600'
                  : 'bg-green-50 dark:bg-green-900/20 border-l-green-400 dark:border-l-green-600'
              }`}>
                <div className="flex items-start space-x-3">
                  {actionType === 'terminate' ? (
                    <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                  ) : actionType === 'suspend' ? (
                    <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                  ) : (
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  )}
                  <div>
                    <h4 className={`font-medium ${
                      actionType === 'terminate' ? 'text-red-800 dark:text-red-400' : 
                      actionType === 'suspend' ? 'text-yellow-800 dark:text-yellow-400' : 
                      'text-green-800 dark:text-green-400'
                    }`}>
                      {actionType === 'suspend' ? 'Suspending tenant will:' : 
                       actionType === 'reactivate' ? 'Reactivating tenant will:' : 
                       'DANGER: Terminating tenant will:'}
                    </h4>
                    <ul className={`text-sm mt-1 space-y-1 ${
                      actionType === 'terminate' ? 'text-red-700 dark:text-red-300' : 
                      actionType === 'suspend' ? 'text-yellow-700 dark:text-yellow-300' : 
                      'text-green-700 dark:text-green-300'
                    }`}>
                      {actionType === 'suspend' && (
                        <>
                          <li>• Block all user logins</li>
                          <li>• Pause billing</li>
                          <li>• Stop scheduled jobs</li>
                          <li>• Send notification to tenant admins</li>
                        </>
                      )}
                      {actionType === 'reactivate' && (
                        <>
                          <li>• Restore user access</li>
                          <li>• Resume billing</li>
                          <li>• Restart scheduled jobs</li>
                          <li>• Send reactivation notification</li>
                        </>
                      )}
                      {actionType === 'terminate' && (
                        <>
                          <li>• Permanently disable all access</li>
                          <li>• Stop all billing</li>
                          <li>• Archive all data</li>
                          <li>• THIS ACTION CANNOT BE UNDONE</li>
                        </>
                      )}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Tenant Info */}
              <div className="p-3 bg-muted/50 rounded">
                <div className="font-medium text-foreground">{selectedTenant.name}</div>
                <div className="text-sm text-muted-foreground">{selectedTenant.domain}</div>
                <div className="text-sm text-muted-foreground">{selectedTenant.userCount} users • {selectedTenant.dataSize}</div>
              </div>

              {/* Reason */}
              <div className="space-y-2">
                <Label htmlFor="reason">
                  Reason for {actionType} <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="reason"
                  value={actionReason}
                  onChange={(e) => setActionReason(e.target.value)}
                  placeholder={`Please provide a reason for ${actionType}ing this tenant...`}
                  rows={3}
                />
              </div>

              {/* Confirmation for terminate */}
              {actionType === 'terminate' && (
                <div className="space-y-2">
                  <Label htmlFor="confirmation">
                    Type "{selectedTenant.domain}" to confirm termination <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="confirmation"
                    value={confirmationText}
                    onChange={(e) => setConfirmationText(e.target.value)}
                    placeholder={selectedTenant.domain}
                  />
                </div>
              )}

              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowActionDialog(false)}>
                  Cancel
                </Button>
                <Button
                  variant={actionType === 'terminate' ? 'destructive' : 'default'}
                  onClick={() => handleTenantAction(selectedTenant.id, actionType, actionReason)}
                  disabled={
                    loading || 
                    !actionReason.trim() || 
                    (actionType === 'terminate' && confirmationText !== selectedTenant.domain)
                  }
                >
                  {loading ? 'Processing...' : 
                   actionType === 'suspend' ? 'Confirm Suspension' : 
                   actionType === 'reactivate' ? 'Confirm Reactivation' : 
                   'Confirm Termination'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}