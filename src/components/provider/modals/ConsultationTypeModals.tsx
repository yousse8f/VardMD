import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Switch } from "../../ui/switch";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { toast } from "sonner@2.0.3";
import { 
  Clock, 
  DollarSign, 
  Users, 
  Settings, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Info,
  Palette,
  Bell,
  Shield
} from "lucide-react";

interface ConsultationType {
  id?: string;
  name: string;
  duration: string;
  rate: string;
  providers?: number;
  description?: string;
  category?: string;
  isActive?: boolean;
  requiresApproval?: boolean;
  allowOnlineBooking?: boolean;
  maxAdvanceBooking?: number;
  cancellationPolicy?: string;
  color?: string;
}

interface AddConsultationTypeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onTypeAdded: (type: ConsultationType) => void;
}

interface EditConsultationTypeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  consultationType: ConsultationType | null;
  onTypeUpdated: (type: ConsultationType) => void;
}

interface ConsultationTypeSettingsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  consultationType: ConsultationType | null;
  onSettingsUpdated: (type: ConsultationType) => void;
}

export function AddConsultationTypeModal({ open, onOpenChange, onTypeAdded }: AddConsultationTypeModalProps) {
  const [formData, setFormData] = useState<ConsultationType>({
    name: '',
    duration: '30',
    rate: '',
    description: '',
    category: 'general',
    isActive: true,
    requiresApproval: false,
    allowOnlineBooking: true,
    maxAdvanceBooking: 30,
    cancellationPolicy: '24-hours',
    color: '#1F4880'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.rate) {
      toast.error("Please fill in all required fields");
      return;
    }

    const newType: ConsultationType = {
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      providers: 0
    };

    onTypeAdded(newType);
    toast.success(`Consultation type "${formData.name}" has been created successfully`);
    
    // Reset form
    setFormData({
      name: '',
      duration: '30',
      rate: '',
      description: '',
      category: 'general',
      isActive: true,
      requiresApproval: false,
      allowOnlineBooking: true,
      maxAdvanceBooking: 30,
      cancellationPolicy: '24-hours',
      color: '#1F4880'
    });
    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Add New Consultation Type
          </DialogTitle>
          <DialogDescription>
            Create a new consultation type that providers can offer to patients.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Consultation Type Name *</Label>
              <Input
                id="name"
                placeholder="e.g., General Consultation"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select 
                value={formData.category} 
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General Consultation</SelectItem>
                  <SelectItem value="specialist">Specialist Consultation</SelectItem>
                  <SelectItem value="followup">Follow-up</SelectItem>
                  <SelectItem value="emergency">Emergency</SelectItem>
                  <SelectItem value="preventive">Preventive Care</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Duration (minutes)</Label>
              <Select 
                value={formData.duration} 
                onValueChange={(value) => setFormData({ ...formData, duration: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="20">20 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="45">45 minutes</SelectItem>
                  <SelectItem value="60">60 minutes</SelectItem>
                  <SelectItem value="90">90 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rate">Consultation Rate (₦) *</Label>
              <Input
                id="rate"
                placeholder="e.g., 5000"
                value={formData.rate}
                onChange={(e) => setFormData({ ...formData, rate: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="color">Display Color</Label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  className="w-10 h-10 border rounded cursor-pointer"
                />
                <Input
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  placeholder="#1F4880"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxAdvanceBooking">Max Advance Booking (days)</Label>
              <Input
                id="maxAdvanceBooking"
                type="number"
                value={formData.maxAdvanceBooking}
                onChange={(e) => setFormData({ ...formData, maxAdvanceBooking: parseInt(e.target.value) })}
                placeholder="30"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Brief description of this consultation type..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Active Status</Label>
                <p className="text-sm text-muted-foreground">Enable this consultation type for booking</p>
              </div>
              <Switch
                checked={formData.isActive}
                onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Requires Approval</Label>
                <p className="text-sm text-muted-foreground">Admin approval needed before booking</p>
              </div>
              <Switch
                checked={formData.requiresApproval}
                onCheckedChange={(checked) => setFormData({ ...formData, requiresApproval: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Allow Online Booking</Label>
                <p className="text-sm text-muted-foreground">Patients can book this type online</p>
              </div>
              <Switch
                checked={formData.allowOnlineBooking}
                onCheckedChange={(checked) => setFormData({ ...formData, allowOnlineBooking: checked })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              <CheckCircle className="mr-2 h-4 w-4" />
              Create Consultation Type
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function EditConsultationTypeModal({ open, onOpenChange, consultationType, onTypeUpdated }: EditConsultationTypeModalProps) {
  const [formData, setFormData] = useState<ConsultationType>({
    name: '',
    duration: '30',
    rate: '',
    description: '',
    category: 'general',
    isActive: true,
    requiresApproval: false,
    allowOnlineBooking: true,
    maxAdvanceBooking: 30,
    cancellationPolicy: '24-hours',
    color: '#1F4880'
  });

  useEffect(() => {
    if (consultationType) {
      setFormData({
        ...consultationType,
        description: consultationType.description || '',
        category: consultationType.category || 'general',
        isActive: consultationType.isActive !== false,
        requiresApproval: consultationType.requiresApproval || false,
        allowOnlineBooking: consultationType.allowOnlineBooking !== false,
        maxAdvanceBooking: consultationType.maxAdvanceBooking || 30,
        cancellationPolicy: consultationType.cancellationPolicy || '24-hours',
        color: consultationType.color || '#1F4880'
      });
    }
  }, [consultationType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.rate) {
      toast.error("Please fill in all required fields");
      return;
    }

    onTypeUpdated(formData);
    toast.success(`Consultation type "${formData.name}" has been updated successfully`);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Edit Consultation Type
          </DialogTitle>
          <DialogDescription>
            Modify the details of this consultation type.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Consultation Type Name *</Label>
              <Input
                id="name"
                placeholder="e.g., General Consultation"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select 
                value={formData.category} 
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General Consultation</SelectItem>
                  <SelectItem value="specialist">Specialist Consultation</SelectItem>
                  <SelectItem value="followup">Follow-up</SelectItem>
                  <SelectItem value="emergency">Emergency</SelectItem>
                  <SelectItem value="preventive">Preventive Care</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Duration (minutes)</Label>
              <Select 
                value={formData.duration} 
                onValueChange={(value) => setFormData({ ...formData, duration: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="20">20 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="45">45 minutes</SelectItem>
                  <SelectItem value="60">60 minutes</SelectItem>
                  <SelectItem value="90">90 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rate">Consultation Rate (₦) *</Label>
              <Input
                id="rate"
                placeholder="e.g., 5000"
                value={formData.rate}
                onChange={(e) => setFormData({ ...formData, rate: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="color">Display Color</Label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  className="w-10 h-10 border rounded cursor-pointer"
                />
                <Input
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  placeholder="#1F4880"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxAdvanceBooking">Max Advance Booking (days)</Label>
              <Input
                id="maxAdvanceBooking"
                type="number"
                value={formData.maxAdvanceBooking}
                onChange={(e) => setFormData({ ...formData, maxAdvanceBooking: parseInt(e.target.value) })}
                placeholder="30"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Brief description of this consultation type..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Active Status</Label>
                <p className="text-sm text-muted-foreground">Enable this consultation type for booking</p>
              </div>
              <Switch
                checked={formData.isActive}
                onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Requires Approval</Label>
                <p className="text-sm text-muted-foreground">Admin approval needed before booking</p>
              </div>
              <Switch
                checked={formData.requiresApproval}
                onCheckedChange={(checked) => setFormData({ ...formData, requiresApproval: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Allow Online Booking</Label>
                <p className="text-sm text-muted-foreground">Patients can book this type online</p>
              </div>
              <Switch
                checked={formData.allowOnlineBooking}
                onCheckedChange={(checked) => setFormData({ ...formData, allowOnlineBooking: checked })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              <CheckCircle className="mr-2 h-4 w-4" />
              Update Consultation Type
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function ConsultationTypeSettingsModal({ open, onOpenChange, consultationType, onSettingsUpdated }: ConsultationTypeSettingsModalProps) {
  const [settings, setSettings] = useState({
    notifications: {
      bookingConfirmation: true,
      reminderNotifications: true,
      cancellationAlerts: true,
      ratingRequests: true
    },
    booking: {
      autoConfirm: true,
      waitingList: true,
      reschedulePolicy: 'flexible',
      refundPolicy: 'partial'
    },
    access: {
      restrictToSpecialists: false,
      requiresVerification: false,
      minimumRating: 4.0,
      experienceRequired: false
    },
    display: {
      showInPublicListing: true,
      featuredType: false,
      customDescription: true,
      showProviderCount: true
    }
  });

  const handleSaveSettings = () => {
    if (consultationType) {
      const updatedType = {
        ...consultationType,
        settings: settings
      };
      onSettingsUpdated(updatedType);
      toast.success(`Settings for "${consultationType.name}" have been updated`);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Consultation Type Settings
          </DialogTitle>
          <DialogDescription>
            Configure advanced settings for "{consultationType?.name}"
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="notifications" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="booking">Booking Rules</TabsTrigger>
            <TabsTrigger value="access">Access Control</TabsTrigger>
            <TabsTrigger value="display">Display</TabsTrigger>
          </TabsList>

          <TabsContent value="notifications" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  Notification Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { key: 'bookingConfirmation', label: 'Booking Confirmation', desc: 'Send confirmation when appointments are booked' },
                  { key: 'reminderNotifications', label: 'Appointment Reminders', desc: 'Send reminders before consultations' },
                  { key: 'cancellationAlerts', label: 'Cancellation Alerts', desc: 'Alert providers when appointments are cancelled' },
                  { key: 'ratingRequests', label: 'Rating Requests', desc: 'Request ratings after consultations' }
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>{item.label}</Label>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    <Switch
                      checked={settings.notifications[item.key as keyof typeof settings.notifications]}
                      onCheckedChange={(checked) => 
                        setSettings({
                          ...settings,
                          notifications: { ...settings.notifications, [item.key]: checked }
                        })
                      }
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="booking" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Booking Rules & Policies
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Auto-Confirm Bookings</Label>
                    <p className="text-sm text-muted-foreground">Automatically confirm new bookings</p>
                  </div>
                  <Switch
                    checked={settings.booking.autoConfirm}
                    onCheckedChange={(checked) => 
                      setSettings({
                        ...settings,
                        booking: { ...settings.booking, autoConfirm: checked }
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable Waiting List</Label>
                    <p className="text-sm text-muted-foreground">Allow patients to join waiting list when fully booked</p>
                  </div>
                  <Switch
                    checked={settings.booking.waitingList}
                    onCheckedChange={(checked) => 
                      setSettings({
                        ...settings,
                        booking: { ...settings.booking, waitingList: checked }
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Reschedule Policy</Label>
                  <Select 
                    value={settings.booking.reschedulePolicy}
                    onValueChange={(value) => 
                      setSettings({
                        ...settings,
                        booking: { ...settings.booking, reschedulePolicy: value }
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="flexible">Flexible - Allow anytime</SelectItem>
                      <SelectItem value="24-hours">24 hours notice required</SelectItem>
                      <SelectItem value="48-hours">48 hours notice required</SelectItem>
                      <SelectItem value="no-reschedule">No rescheduling allowed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Refund Policy</Label>
                  <Select 
                    value={settings.booking.refundPolicy}
                    onValueChange={(value) => 
                      setSettings({
                        ...settings,
                        booking: { ...settings.booking, refundPolicy: value }
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full">Full refund if cancelled 24hrs+ before</SelectItem>
                      <SelectItem value="partial">Partial refund with admin fees</SelectItem>
                      <SelectItem value="credit">Credit only - no cash refunds</SelectItem>
                      <SelectItem value="no-refund">No refunds allowed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="access" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Provider Access Control
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Restrict to Specialists Only</Label>
                    <p className="text-sm text-muted-foreground">Only verified specialists can offer this consultation</p>
                  </div>
                  <Switch
                    checked={settings.access.restrictToSpecialists}
                    onCheckedChange={(checked) => 
                      setSettings({
                        ...settings,
                        access: { ...settings.access, restrictToSpecialists: checked }
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Requires Additional Verification</Label>
                    <p className="text-sm text-muted-foreground">Additional credentials needed to offer this type</p>
                  </div>
                  <Switch
                    checked={settings.access.requiresVerification}
                    onCheckedChange={(checked) => 
                      setSettings({
                        ...settings,
                        access: { ...settings.access, requiresVerification: checked }
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Minimum Provider Rating</Label>
                  <Select 
                    value={settings.access.minimumRating.toString()}
                    onValueChange={(value) => 
                      setSettings({
                        ...settings,
                        access: { ...settings.access, minimumRating: parseFloat(value) }
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3.0">3.0 stars or higher</SelectItem>
                      <SelectItem value="3.5">3.5 stars or higher</SelectItem>
                      <SelectItem value="4.0">4.0 stars or higher</SelectItem>
                      <SelectItem value="4.5">4.5 stars or higher</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Experience Required</Label>
                    <p className="text-sm text-muted-foreground">Minimum experience needed for this consultation type</p>
                  </div>
                  <Switch
                    checked={settings.access.experienceRequired}
                    onCheckedChange={(checked) => 
                      setSettings({
                        ...settings,
                        access: { ...settings.access, experienceRequired: checked }
                      })
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="display" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-4 w-4" />
                  Display & Visibility Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { key: 'showInPublicListing', label: 'Show in Public Listings', desc: 'Display this consultation type in public search results' },
                  { key: 'featuredType', label: 'Featured Consultation Type', desc: 'Highlight this type in search results' },
                  { key: 'customDescription', label: 'Allow Custom Descriptions', desc: 'Providers can add custom descriptions for this type' },
                  { key: 'showProviderCount', label: 'Show Provider Count', desc: 'Display number of available providers' }
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>{item.label}</Label>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    <Switch
                      checked={settings.display[item.key as keyof typeof settings.display]}
                      onCheckedChange={(checked) => 
                        setSettings({
                          ...settings,
                          display: { ...settings.display, [item.key]: checked }
                        })
                      }
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSaveSettings}>
            <CheckCircle className="mr-2 h-4 w-4" />
            Save Settings
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}