import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { Card, CardContent } from "../../ui/card";
import { 
  Building, 
  MapPin, 
  Phone, 
  Mail, 
  Users, 
  Check,
  X,
  Plus
} from "lucide-react";
import { toast } from "sonner";

interface AddTenantPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddTenantPopup({ open, onOpenChange }: AddTenantPopupProps) {
  const [formData, setFormData] = useState({
    organizationName: '',
    organizationType: '',
    primaryContactName: '',
    primaryContactEmail: '',
    primaryContactPhone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    subscriptionPlan: '',
    maxUsers: '',
    specialRequests: ''
  });

  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

  const organizationTypes = [
    'Hospital',
    'Clinic',
    'Health Center',
    'Diagnostic Center',
    'Pharmacy',
    'Telemedicine Practice'
  ];

  const subscriptionPlans = [
    { id: 'basic', name: 'Basic Plan', price: '₦50,000/month', users: '5 users' },
    { id: 'professional', name: 'Professional Plan', price: '₦150,000/month', users: '25 users' },
    { id: 'enterprise', name: 'Enterprise Plan', price: '₦500,000/month', users: 'Unlimited users' },
    { id: 'custom', name: 'Custom Plan', price: 'Custom pricing', users: 'Custom limits' }
  ];

  const availableFeatures = [
    'Telemedicine',
    'EMR System',
    'Patient Portal',
    'Provider Portal',
    'Lab Integration',
    'Pharmacy Integration',
    'Billing & Insurance',
    'Analytics & Reporting',
    'Mobile Apps',
    'API Access'
  ];

  const nigerianStates = [
    'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 
    'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo', 
    'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 
    'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 
    'Sokoto', 'Taraba', 'Yobe', 'Zamfara', 'FCT'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleFeature = (feature: string) => {
    setSelectedFeatures(prev => 
      prev.includes(feature) 
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.organizationName || !formData.primaryContactEmail || !formData.subscriptionPlan) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Create tenant object
    const tenantData = {
      ...formData,
      features: selectedFeatures,
      createdAt: new Date().toISOString(),
      status: 'active'
    };

    console.log('Creating tenant:', tenantData);
    
    toast.success("Tenant created successfully!");
    onOpenChange(false);
    
    // Reset form
    setFormData({
      organizationName: '',
      organizationType: '',
      primaryContactName: '',
      primaryContactEmail: '',
      primaryContactPhone: '',
      address: '',
      city: '',
      state: '',
      postalCode: '',
      subscriptionPlan: '',
      maxUsers: '',
      specialRequests: ''
    });
    setSelectedFeatures([]);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-background">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building className="h-5 w-5 text-primary" />
            Add New Tenant
          </DialogTitle>
          <DialogDescription>
            Create a new healthcare organization tenant on the VardMD platform
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Organization Information */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Building className="h-4 w-4" />
                Organization Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="organizationName">Organization Name *</Label>
                  <Input
                    id="organizationName"
                    value={formData.organizationName}
                    onChange={(e) => handleInputChange('organizationName', e.target.value)}
                    placeholder="Lagos General Hospital"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="organizationType">Organization Type *</Label>
                  <Select value={formData.organizationType} onValueChange={(value) => handleInputChange('organizationType', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {organizationTypes.map((type) => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Users className="h-4 w-4" />
                Primary Contact Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="primaryContactName">Contact Name *</Label>
                  <Input
                    id="primaryContactName"
                    value={formData.primaryContactName}
                    onChange={(e) => handleInputChange('primaryContactName', e.target.value)}
                    placeholder="Dr. Adebayo Johnson"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="primaryContactEmail">Email Address *</Label>
                  <Input
                    id="primaryContactEmail"
                    type="email"
                    value={formData.primaryContactEmail}
                    onChange={(e) => handleInputChange('primaryContactEmail', e.target.value)}
                    placeholder="admin@hospital.com"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="primaryContactPhone">Phone Number</Label>
                  <Input
                    id="primaryContactPhone"
                    value={formData.primaryContactPhone}
                    onChange={(e) => handleInputChange('primaryContactPhone', e.target.value)}
                    placeholder="+234 xxx xxx xxxx"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Address Information */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Address Information
              </h3>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="address">Street Address</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="123 Medical Center Drive"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      placeholder="Lagos"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Select value={formData.state} onValueChange={(value) => handleInputChange('state', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        {nigerianStates.map((state) => (
                          <SelectItem key={state} value={state}>{state}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="postalCode">Postal Code</Label>
                    <Input
                      id="postalCode"
                      value={formData.postalCode}
                      onChange={(e) => handleInputChange('postalCode', e.target.value)}
                      placeholder="100001"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Subscription Plan */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold">Subscription Plan *</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {subscriptionPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      formData.subscriptionPlan === plan.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => handleInputChange('subscriptionPlan', plan.id)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{plan.name}</h4>
                      {formData.subscriptionPlan === plan.id && (
                        <Check className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{plan.price}</p>
                    <p className="text-xs text-muted-foreground">{plan.users}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxUsers">Maximum Users (if custom)</Label>
                <Input
                  id="maxUsers"
                  type="number"
                  value={formData.maxUsers}
                  onChange={(e) => handleInputChange('maxUsers', e.target.value)}
                  placeholder="Enter number of users"
                />
              </div>
            </CardContent>
          </Card>

          {/* Features Selection */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold">Platform Features</h3>
              <p className="text-sm text-muted-foreground">Select the features this tenant will have access to</p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {availableFeatures.map((feature) => (
                  <div
                    key={feature}
                    className={`border rounded-lg p-3 cursor-pointer transition-all ${
                      selectedFeatures.includes(feature)
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => toggleFeature(feature)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{feature}</span>
                      {selectedFeatures.includes(feature) ? (
                        <Check className="h-4 w-4 text-primary" />
                      ) : (
                        <Plus className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Special Requests */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold">Special Requests / Notes</h3>
              <Textarea
                value={formData.specialRequests}
                onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                placeholder="Any special requirements, customizations, or notes..."
                className="min-h-[100px]"
              />
            </CardContent>
          </Card>

          {/* Form Actions */}
          <div className="flex justify-end space-x-4 pt-6 border-t">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Create Tenant
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}