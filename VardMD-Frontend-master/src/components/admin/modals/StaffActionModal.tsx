import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { toast } from "sonner@2.0.3";
import { 
  User, 
  Edit, 
  Trash2, 
  UserX, 
  UserCheck, 
  Clock, 
  Mail, 
  Phone, 
  Calendar,
  AlertTriangle,
  FileText,
  Shield
} from "lucide-react";

interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  specialization?: string;
  license?: string;
  status: 'active' | 'pending' | 'suspended' | 'inactive';
  department?: string;
  shift?: string;
  joinedDate: string;
  yearsExperience?: number;
  documents?: number;
  rxDispensed?: number;
  ordersProcessed?: number;
  patients?: number;
}

interface StaffActionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  staff: StaffMember | null;
  onStaffUpdated?: (staff: StaffMember) => void;
  onStaffDeleted?: (staffId: string) => void;
}

type ActionType = 'view' | 'edit' | 'suspend' | 'activate' | 'delete' | 'contact';

export function StaffActionModal({ open, onOpenChange, staff, onStaffUpdated, onStaffDeleted }: StaffActionModalProps) {
  const [activeAction, setActiveAction] = useState<ActionType>('view');
  const [editData, setEditData] = useState<Partial<StaffMember>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [suspensionReason, setSuspensionReason] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  if (!staff) return null;

  const handleEdit = () => {
    setEditData({
      name: staff.name,
      email: staff.email,
      phone: staff.phone,
      role: staff.role,
      specialization: staff.specialization,
      license: staff.license,
      department: staff.department,
      shift: staff.shift
    });
    setActiveAction('edit');
  };

  const handleSaveEdit = async () => {
    setIsLoading(true);
    
    setTimeout(() => {
      const updatedStaff = { ...staff, ...editData };
      onStaffUpdated?.(updatedStaff);
      toast.success(`${staff.name}'s information has been updated`);
      setIsLoading(false);
      setActiveAction('view');
    }, 1000);
  };

  const handleSuspend = async () => {
    if (!suspensionReason.trim()) {
      toast.error("Please provide a reason for suspension");
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      const updatedStaff = { ...staff, status: 'suspended' as const };
      onStaffUpdated?.(updatedStaff);
      toast.success(`${staff.name} has been suspended`);
      setIsLoading(false);
      setSuspensionReason("");
      onOpenChange(false);
    }, 1000);
  };

  const handleActivate = async () => {
    setIsLoading(true);
    
    setTimeout(() => {
      const updatedStaff = { ...staff, status: 'active' as const };
      onStaffUpdated?.(updatedStaff);
      toast.success(`${staff.name} has been activated`);
      setIsLoading(false);
      onOpenChange(false);
    }, 1000);
  };

  const handleDelete = async () => {
    setIsLoading(true);
    
    setTimeout(() => {
      onStaffDeleted?.(staff.id);
      toast.success(`${staff.name} has been removed from the system`);
      setIsLoading(false);
      onOpenChange(false);
    }, 1000);
  };

  const handleSendMessage = async () => {
    if (!contactMessage.trim()) {
      toast.error("Please enter a message");
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      toast.success(`Message sent to ${staff.name}`);
      setIsLoading(false);
      setContactMessage("");
      setActiveAction('view');
    }, 1000);
  };

  const renderActionContent = () => {
    switch (activeAction) {
      case 'edit':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="editName">Full Name</Label>
                <Input
                  id="editName"
                  value={editData.name || ''}
                  onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editEmail">Email</Label>
                <Input
                  id="editEmail"
                  type="email"
                  value={editData.email || ''}
                  onChange={(e) => setEditData(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editPhone">Phone</Label>
                <Input
                  id="editPhone"
                  value={editData.phone || ''}
                  onChange={(e) => setEditData(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editRole">Role</Label>
                <Input
                  id="editRole"
                  value={editData.role || ''}
                  onChange={(e) => setEditData(prev => ({ ...prev, role: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editSpecialization">Specialization</Label>
                <Input
                  id="editSpecialization"
                  value={editData.specialization || ''}
                  onChange={(e) => setEditData(prev => ({ ...prev, specialization: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editLicense">License</Label>
                <Input
                  id="editLicense"
                  value={editData.license || ''}
                  onChange={(e) => setEditData(prev => ({ ...prev, license: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editDepartment">Department</Label>
                <Input
                  id="editDepartment"
                  value={editData.department || ''}
                  onChange={(e) => setEditData(prev => ({ ...prev, department: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editShift">Shift</Label>
                <Select value={editData.shift || ''} onValueChange={(value) => setEditData(prev => ({ ...prev, shift: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select shift" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Day">Day Shift</SelectItem>
                    <SelectItem value="Evening">Evening Shift</SelectItem>
                    <SelectItem value="Night">Night Shift</SelectItem>
                    <SelectItem value="Rotating">Rotating</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 'suspend':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-2 p-4 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                This will temporarily suspend {staff.name}'s access to the system.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="suspensionReason">Reason for Suspension *</Label>
              <Textarea
                id="suspensionReason"
                placeholder="Please provide a detailed reason for the suspension..."
                value={suspensionReason}
                onChange={(e) => setSuspensionReason(e.target.value)}
                rows={4}
              />
            </div>
          </div>
        );

      case 'activate':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-2 p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
              <UserCheck className="h-5 w-5 text-green-600" />
              <p className="text-sm text-green-800 dark:text-green-200">
                This will restore {staff.name}'s access to the system.
              </p>
            </div>
          </div>
        );

      case 'delete':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-2 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <p className="text-sm text-red-800 dark:text-red-200">
                <strong>Warning:</strong> This action cannot be undone. {staff.name} will be permanently removed from the system.
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              All associated data, schedules, and assignments will be affected. Consider suspending instead if this is temporary.
            </p>
          </div>
        );

      case 'contact':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="contactMessage">Message</Label>
              <Textarea
                id="contactMessage"
                placeholder="Type your message to send to this staff member..."
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                rows={5}
              />
            </div>
            <div className="text-sm text-muted-foreground">
              <p>This message will be sent to: {staff.email}</p>
              {staff.phone && <p>SMS backup: {staff.phone}</p>}
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            {/* Staff Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Personal Information</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div><span className="font-medium">Name:</span> {staff.name}</div>
                  <div><span className="font-medium">Email:</span> {staff.email}</div>
                  {staff.phone && <div><span className="font-medium">Phone:</span> {staff.phone}</div>}
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Professional Details</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div><span className="font-medium">Role:</span> {staff.role}</div>
                  {staff.specialization && <div><span className="font-medium">Specialization:</span> {staff.specialization}</div>}
                  {staff.license && <div><span className="font-medium">License:</span> {staff.license}</div>}
                  {staff.department && <div><span className="font-medium">Department:</span> {staff.department}</div>}
                </div>
              </div>
            </div>

            <Separator />

            {/* Employment Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Employment</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div><span className="font-medium">Status:</span> <Badge variant={staff.status === 'active' ? 'default' : 'secondary'}>{staff.status}</Badge></div>
                  <div><span className="font-medium">Joined:</span> {staff.joinedDate}</div>
                  {staff.shift && <div><span className="font-medium">Shift:</span> {staff.shift}</div>}
                  {staff.yearsExperience && <div><span className="font-medium">Experience:</span> {staff.yearsExperience} years</div>}
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Performance</span>
                </div>
                <div className="space-y-2 text-sm">
                  {staff.documents && <div><span className="font-medium">Documents:</span> {staff.documents} uploaded</div>}
                  {staff.rxDispensed && <div><span className="font-medium">Prescriptions:</span> {staff.rxDispensed} dispensed</div>}
                  {staff.ordersProcessed && <div><span className="font-medium">Orders:</span> {staff.ordersProcessed} processed</div>}
                  {staff.patients !== undefined && <div><span className="font-medium">Patients:</span> {staff.patients} assigned</div>}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  const renderActionButtons = () => {
    switch (activeAction) {
      case 'edit':
        return (
          <>
            <Button variant="outline" onClick={() => setActiveAction('view')} disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleSaveEdit} disabled={isLoading}>
              {isLoading ? "Saving..." : "Save Changes"}
            </Button>
          </>
        );

      case 'suspend':
        return (
          <>
            <Button variant="outline" onClick={() => setActiveAction('view')} disabled={isLoading}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleSuspend} disabled={isLoading}>
              {isLoading ? "Suspending..." : "Suspend Staff"}
            </Button>
          </>
        );

      case 'activate':
        return (
          <>
            <Button variant="outline" onClick={() => setActiveAction('view')} disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleActivate} disabled={isLoading}>
              {isLoading ? "Activating..." : "Activate Staff"}
            </Button>
          </>
        );

      case 'delete':
        return (
          <>
            <Button variant="outline" onClick={() => setActiveAction('view')} disabled={isLoading}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete} disabled={isLoading}>
              {isLoading ? "Deleting..." : "Delete Permanently"}
            </Button>
          </>
        );

      case 'contact':
        return (
          <>
            <Button variant="outline" onClick={() => setActiveAction('view')} disabled={isLoading}>
              Cancel
            </Button>
            <Button onClick={handleSendMessage} disabled={isLoading}>
              {isLoading ? "Sending..." : "Send Message"}
            </Button>
          </>
        );

      default:
        return (
          <>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Close
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setActiveAction('contact')}>
                <Mail className="h-4 w-4 mr-1" />
                Contact
              </Button>
              <Button variant="outline" size="sm" onClick={handleEdit}>
                <Edit className="h-4 w-4 mr-1" />
                Edit
              </Button>
              {staff.status === 'active' ? (
                <Button variant="outline" size="sm" onClick={() => setActiveAction('suspend')}>
                  <UserX className="h-4 w-4 mr-1" />
                  Suspend
                </Button>
              ) : (
                <Button variant="outline" size="sm" onClick={() => setActiveAction('activate')}>
                  <UserCheck className="h-4 w-4 mr-1" />
                  Activate
                </Button>
              )}
              <Button variant="destructive" size="sm" onClick={() => setActiveAction('delete')}>
                <Trash2 className="h-4 w-4 mr-1" />
                Delete
              </Button>
            </div>
          </>
        );
    }
  };

  const getActionTitle = () => {
    switch (activeAction) {
      case 'edit': return `Edit ${staff.name}`;
      case 'suspend': return `Suspend ${staff.name}`;
      case 'activate': return `Activate ${staff.name}`;
      case 'delete': return `Delete ${staff.name}`;
      case 'contact': return `Contact ${staff.name}`;
      default: return staff.name;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{getActionTitle()}</DialogTitle>
          <DialogDescription>
            {activeAction === 'view' 
              ? "View and manage staff member details and permissions"
              : `${activeAction.charAt(0).toUpperCase() + activeAction.slice(1)} staff member`
            }
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          {renderActionContent()}
        </div>

        <DialogFooter>
          {renderActionButtons()}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}