import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../../ui/alert-dialog";
import { 
  AlertTriangle, 
  Clock,
  Shield,
  FileText,
  User,
  Building,
  CreditCard,
  Calendar,
  Mail,
  Phone,
  ArrowLeft
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface TenantSuspensionProps {
  tenantId: string;
  tenantName: string;
  onBack: () => void;
}

const suspensionReasons = [
  { value: 'payment-overdue', label: 'Overdue Payment', severity: 'high' },
  { value: 'compliance-violation', label: 'Compliance Violation', severity: 'critical' },
  { value: 'terms-violation', label: 'Terms of Service Violation', severity: 'high' },
  { value: 'security-breach', label: 'Security Breach', severity: 'critical' },
  { value: 'requested-suspension', label: 'Requested by Tenant', severity: 'low' },
  { value: 'maintenance', label: 'Maintenance & Updates', severity: 'low' },
  { value: 'other', label: 'Other (Specify)', severity: 'medium' }
];

const tenantInfo = {
  id: 'TEN-001',
  name: 'Lagos General Hospital',
  contact: 'Dr. Adebayo Ogundimu',
  email: 'adebayo@lagosgeneral.com.ng',
  phone: '+234 803 123 4567',
  status: 'active',
  subscriptions: ['EMR Enterprise', 'Telemedicine Pro'],
  lastPayment: '2024-12-15',
  nextBilling: '2025-01-15',
  totalValue: 120000,
  activeUsers: 45,
  lastActivity: '2025-01-02T10:30:00Z'
};

export function TenantSuspension({ tenantId, tenantName, onBack }: TenantSuspensionProps) {
  const [suspensionData, setSuspensionData] = useState({
    reason: '',
    severity: 'medium',
    effectiveDate: new Date().toISOString().split('T')[0],
    duration: '',
    customReason: '',
    internalNotes: '',
    notifyTenant: true,
    notificationMessage: '',
    allowDataAccess: false,
    allowBilling: true
  });

  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleInputChange = (field: string, value: string | boolean) => {
    setSuspensionData(prev => ({ ...prev, [field]: value }));
    
    // Auto-set severity based on reason
    if (field === 'reason') {
      const reason = suspensionReasons.find(r => r.value === value);
      if (reason) {
        setSuspensionData(prev => ({ ...prev, severity: reason.severity }));
      }
    }
  };

  const handleSuspension = () => {
    if (!suspensionData.reason) {
      toast.error("Please select a suspension reason");
      return;
    }
    
    if (suspensionData.reason === 'other' && !suspensionData.customReason) {
      toast.error("Please specify the custom reason");
      return;
    }
    
    // Simulate API call
    toast.success(`Tenant "${tenantName}" has been suspended successfully`);
    onBack();
  };

  const selectedReason = suspensionReasons.find(r => r.value === suspensionData.reason);

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Tenant Management
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-red-600">Suspend Tenant</h1>
            <p className="text-muted-foreground">Temporarily suspend tenant access and services</p>
          </div>
        </div>
        
        <Badge variant="destructive" className="text-sm">
          <AlertTriangle className="h-4 w-4 mr-1" />
          High Risk Action
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tenant Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Building className="h-5 w-5 mr-2" />
              Tenant Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm text-muted-foreground">Tenant ID</Label>
              <p className="font-mono">{tenantInfo.id}</p>
            </div>
            
            <div>
              <Label className="text-sm text-muted-foreground">Organization</Label>
              <p className="font-medium">{tenantInfo.name}</p>
            </div>
            
            <div>
              <Label className="text-sm text-muted-foreground">Primary Contact</Label>
              <div className="space-y-1">
                <p className="font-medium">{tenantInfo.contact}</p>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Mail className="h-3 w-3 mr-1" />
                  {tenantInfo.email}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Phone className="h-3 w-3 mr-1" />
                  {tenantInfo.phone}
                </div>
              </div>
            </div>
            
            <Separator />
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                <Badge variant="default">Active</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Active Users</span>
                <span className="font-medium">{tenantInfo.activeUsers}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Monthly Value</span>
                <span className="font-medium">₦{tenantInfo.totalValue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Next Billing</span>
                <span className="font-medium">{tenantInfo.nextBilling}</span>
              </div>
            </div>
            
            <div>
              <Label className="text-sm text-muted-foreground">Subscriptions</Label>
              <div className="flex flex-wrap gap-1 mt-1">
                {tenantInfo.subscriptions.map(sub => (
                  <Badge key={sub} variant="outline" className="text-xs">{sub}</Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Suspension Configuration */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="h-5 w-5 mr-2" />
              Suspension Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="reason">Suspension Reason *</Label>
                <Select value={suspensionData.reason} onValueChange={(value) => handleInputChange('reason', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select reason" />
                  </SelectTrigger>
                  <SelectContent>
                    {suspensionReasons.map(reason => (
                      <SelectItem key={reason.value} value={reason.value}>
                        <div className="flex items-center justify-between w-full">
                          <span>{reason.label}</span>
                          <Badge 
                            variant={reason.severity === 'critical' ? 'destructive' : reason.severity === 'high' ? 'secondary' : 'outline'}
                            className="ml-2 text-xs"
                          >
                            {reason.severity}
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="effectiveDate">Effective Date</Label>
                <Input
                  id="effectiveDate"
                  type="date"
                  value={suspensionData.effectiveDate}
                  onChange={(e) => handleInputChange('effectiveDate', e.target.value)}
                />
              </div>
            </div>

            {suspensionData.reason === 'other' && (
              <div>
                <Label htmlFor="customReason">Custom Reason *</Label>
                <Input
                  id="customReason"
                  value={suspensionData.customReason}
                  onChange={(e) => handleInputChange('customReason', e.target.value)}
                  placeholder="Specify the suspension reason"
                />
              </div>
            )}

            <div>
              <Label htmlFor="duration">Suspension Duration</Label>
              <Select value={suspensionData.duration} onValueChange={(value) => handleInputChange('duration', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select duration (leave empty for indefinite)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-day">1 Day</SelectItem>
                  <SelectItem value="3-days">3 Days</SelectItem>
                  <SelectItem value="1-week">1 Week</SelectItem>
                  <SelectItem value="2-weeks">2 Weeks</SelectItem>
                  <SelectItem value="1-month">1 Month</SelectItem>
                  <SelectItem value="indefinite">Indefinite</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="internalNotes">Internal Notes</Label>
              <Textarea
                id="internalNotes"
                value={suspensionData.internalNotes}
                onChange={(e) => handleInputChange('internalNotes', e.target.value)}
                placeholder="Add internal notes about this suspension..."
                rows={3}
              />
            </div>

            <Separator />

            <div className="space-y-4">
              <h4 className="font-medium">Suspension Settings</h4>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Notify Tenant</Label>
                    <p className="text-xs text-muted-foreground">Send notification email to primary contact</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={suspensionData.notifyTenant}
                    onChange={(e) => handleInputChange('notifyTenant', e.target.checked)}
                    className="rounded"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Allow Data Access</Label>
                    <p className="text-xs text-muted-foreground">Tenant can view but not modify data</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={suspensionData.allowDataAccess}
                    onChange={(e) => handleInputChange('allowDataAccess', e.target.checked)}
                    className="rounded"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Continue Billing</Label>
                    <p className="text-xs text-muted-foreground">Keep charging for subscription during suspension</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={suspensionData.allowBilling}
                    onChange={(e) => handleInputChange('allowBilling', e.target.checked)}
                    className="rounded"
                  />
                </div>
              </div>
            </div>

            {suspensionData.notifyTenant && (
              <div>
                <Label htmlFor="notificationMessage">Custom Notification Message</Label>
                <Textarea
                  id="notificationMessage"
                  value={suspensionData.notificationMessage}
                  onChange={(e) => handleInputChange('notificationMessage', e.target.value)}
                  placeholder="Optional custom message to include in the notification email..."
                  rows={3}
                />
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Impact Warning */}
      {selectedReason && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="pt-6">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-yellow-900">Suspension Impact Assessment</h4>
                <ul className="text-sm text-yellow-800 mt-2 space-y-1">
                  <li>• All {tenantInfo.activeUsers} active users will lose access immediately</li>
                  <li>• Patient data will be preserved but inaccessible</li>
                  <li>• Scheduled appointments and consultations will be affected</li>
                  <li>• Integration APIs will be disabled</li>
                  {!suspensionData.allowBilling && <li>• Billing will be paused during suspension</li>}
                  {suspensionData.allowDataAccess && <li>• Read-only data access will be maintained</li>}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          Cancel
        </Button>
        
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" disabled={!suspensionData.reason}>
              <Shield className="h-4 w-4 mr-2" />
              Suspend Tenant
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle className="flex items-center text-red-600">
                <AlertTriangle className="h-5 w-5 mr-2" />
                Confirm Tenant Suspension
              </AlertDialogTitle>
              <AlertDialogDescription className="space-y-2">
                <p>You are about to suspend <strong>{tenantName}</strong>.</p>
                <p className="text-sm">
                  <strong>Reason:</strong> {selectedReason?.label}
                  {suspensionData.customReason && ` - ${suspensionData.customReason}`}
                </p>
                <p className="text-sm">
                  <strong>Effective:</strong> {suspensionData.effectiveDate}
                  {suspensionData.duration && ` for ${suspensionData.duration}`}
                </p>
                <p className="text-red-600 font-medium text-sm">
                  This action will immediately restrict tenant access and services.
                </p>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleSuspension} className="bg-red-600 hover:bg-red-700">
                Confirm Suspension
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}