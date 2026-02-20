import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Checkbox } from "../../ui/checkbox";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { 
  Building, 
  MapPin, 
  Phone, 
  Mail, 
  User,
  CreditCard,
  Settings,
  ArrowLeft,
  Save,
  AlertCircle,
  CheckCircle
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface AddTenantProps {
  onBack: () => void;
}

const subscriptionPlans = [
  { id: 'telemed-basic', name: 'Telemedicine Basic', price: 15000, features: ['Video consultations', '50 patients/month', 'Basic reporting'] },
  { id: 'telemed-pro', name: 'Telemedicine Pro', price: 35000, features: ['Video consultations', '200 patients/month', 'Advanced reporting', 'API access'] },
  { id: 'emr-basic', name: 'EMR Basic', price: 45000, features: ['Electronic records', '100 patients/month', 'Basic templates'] },
  { id: 'emr-enterprise', name: 'EMR Enterprise', price: 85000, features: ['Full EMR suite', 'Unlimited patients', 'Custom templates', 'Multi-location'] }
];

const nigerianStates = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 
  'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 
  'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 
  'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
];

export function AddTenant({ onBack }: AddTenantProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Organization Details
    organizationName: '',
    organizationType: '',
    registrationNumber: '',
    taxId: '',
    
    // Contact Information
    primaryContactName: '',
    primaryContactTitle: '',
    primaryContactEmail: '',
    primaryContactPhone: '',
    
    // Address
    address: '',
    city: '',
    state: '',
    postalCode: '',
    
    // Subscription
    subscriptionPlan: '',
    billingCycle: 'monthly',
    
    // Additional Features
    additionalFeatures: [] as string[],
    
    // Setup
    customBranding: false,
    dataImport: false,
    training: false,
    
    // Notes
    setupNotes: ''
  });
  
  const handleInputChange = (field: string, value: string | boolean | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFeatureToggle = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      additionalFeatures: prev.additionalFeatures.includes(feature)
        ? prev.additionalFeatures.filter(f => f !== feature)
        : [...prev.additionalFeatures, feature]
    }));
  };

  const handleSubmit = () => {
    // Validate required fields
    const requiredFields = ['organizationName', 'organizationType', 'primaryContactName', 'primaryContactEmail', 'subscriptionPlan'];
    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]);
    
    if (missingFields.length > 0) {
      toast.error(`Please fill in all required fields: ${missingFields.join(', ')}`);
      return;
    }

    // Simulate API call
    toast.success(`Tenant "${formData.organizationName}" created successfully!`);
    onBack();
  };

  const selectedPlan = subscriptionPlans.find(plan => plan.id === formData.subscriptionPlan);
  const totalPrice = selectedPlan ? selectedPlan.price + (formData.additionalFeatures.length * 5000) : 0;

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Building className="h-5 w-5 mr-2" />
          Organization Details
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="orgName">Organization Name *</Label>
            <Input
              id="orgName"
              value={formData.organizationName}
              onChange={(e) => handleInputChange('organizationName', e.target.value)}
              placeholder="Lagos General Hospital"
            />
          </div>
          <div>
            <Label htmlFor="orgType">Organization Type *</Label>
            <Select value={formData.organizationType} onValueChange={(value) => handleInputChange('organizationType', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hospital">Hospital</SelectItem>
                <SelectItem value="clinic">Clinic</SelectItem>
                <SelectItem value="medical-center">Medical Center</SelectItem>
                <SelectItem value="diagnostic-center">Diagnostic Center</SelectItem>
                <SelectItem value="pharmacy">Pharmacy</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="regNumber">CAC Registration Number</Label>
            <Input
              id="regNumber"
              value={formData.registrationNumber}
              onChange={(e) => handleInputChange('registrationNumber', e.target.value)}
              placeholder="RC-123456"
            />
          </div>
          <div>
            <Label htmlFor="taxId">Tax Identification Number</Label>
            <Input
              id="taxId"
              value={formData.taxId}
              onChange={(e) => handleInputChange('taxId', e.target.value)}
              placeholder="12345678-0001"
            />
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <User className="h-5 w-5 mr-2" />
          Primary Contact
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="contactName">Full Name *</Label>
            <Input
              id="contactName"
              value={formData.primaryContactName}
              onChange={(e) => handleInputChange('primaryContactName', e.target.value)}
              placeholder="Dr. Adebayo Ogundimu"
            />
          </div>
          <div>
            <Label htmlFor="contactTitle">Job Title</Label>
            <Input
              id="contactTitle"
              value={formData.primaryContactTitle}
              onChange={(e) => handleInputChange('primaryContactTitle', e.target.value)}
              placeholder="Chief Medical Director"
            />
          </div>
          <div>
            <Label htmlFor="contactEmail">Email Address *</Label>
            <Input
              id="contactEmail"
              type="email"
              value={formData.primaryContactEmail}
              onChange={(e) => handleInputChange('primaryContactEmail', e.target.value)}
              placeholder="adebayo@lagosgeneral.com.ng"
            />
          </div>
          <div>
            <Label htmlFor="contactPhone">Phone Number</Label>
            <Input
              id="contactPhone"
              value={formData.primaryContactPhone}
              onChange={(e) => handleInputChange('primaryContactPhone', e.target.value)}
              placeholder="+234 803 123 4567"
            />
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <MapPin className="h-5 w-5 mr-2" />
          Address Information
        </h3>
        <div className="space-y-4">
          <div>
            <Label htmlFor="address">Street Address</Label>
            <Textarea
              id="address"
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              placeholder="No. 123, Broad Street, Lagos Island"
              rows={2}
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                placeholder="Lagos"
              />
            </div>
            <div>
              <Label htmlFor="state">State</Label>
              <Select value={formData.state} onValueChange={(value) => handleInputChange('state', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  {nigerianStates.map(state => (
                    <SelectItem key={state} value={state.toLowerCase()}>{state}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="postalCode">Postal Code</Label>
              <Input
                id="postalCode"
                value={formData.postalCode}
                onChange={(e) => handleInputChange('postalCode', e.target.value)}
                placeholder="101001"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <CreditCard className="h-5 w-5 mr-2" />
          Subscription Plan *
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {subscriptionPlans.map(plan => (
            <Card 
              key={plan.id} 
              className={`cursor-pointer transition-all ${formData.subscriptionPlan === plan.id ? 'ring-2 ring-primary' : ''}`}
              onClick={() => handleInputChange('subscriptionPlan', plan.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{plan.name}</CardTitle>
                  <Badge variant="outline">₦{plan.price.toLocaleString()}/mo</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-medium mb-3">Billing Cycle</h4>
        <Select value={formData.billingCycle} onValueChange={(value) => handleInputChange('billingCycle', value)}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="monthly">Monthly</SelectItem>
            <SelectItem value="quarterly">Quarterly (5% discount)</SelectItem>
            <SelectItem value="yearly">Yearly (10% discount)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <div>
        <h4 className="font-medium mb-3">Additional Features (₦5,000 each/month)</h4>
        <div className="grid grid-cols-2 gap-3">
          {['SMS Notifications', 'WhatsApp Integration', 'Custom Reports', 'API Access', 'Multi-language Support', 'Advanced Analytics'].map(feature => (
            <div key={feature} className="flex items-center space-x-2">
              <Checkbox 
                id={feature}
                checked={formData.additionalFeatures.includes(feature)}
                onCheckedChange={() => handleFeatureToggle(feature)}
              />
              <Label htmlFor={feature} className="text-sm">{feature}</Label>
            </div>
          ))}
        </div>
      </div>

      {selectedPlan && (
        <Card className="bg-gray-50">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Base Plan:</span>
                <span>₦{selectedPlan.price.toLocaleString()}/month</span>
              </div>
              <div className="flex justify-between">
                <span>Additional Features ({formData.additionalFeatures.length}):</span>
                <span>₦{(formData.additionalFeatures.length * 5000).toLocaleString()}/month</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold">
                <span>Total Monthly:</span>
                <span>₦{totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Settings className="h-5 w-5 mr-2" />
          Setup Options
        </h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="customBranding"
              checked={formData.customBranding}
              onCheckedChange={(checked) => handleInputChange('customBranding', checked)}
            />
            <Label htmlFor="customBranding">Custom Branding & Logo</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="dataImport"
              checked={formData.dataImport}
              onCheckedChange={(checked) => handleInputChange('dataImport', checked)}
            />
            <Label htmlFor="dataImport">Data Import Assistance</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="training"
              checked={formData.training}
              onCheckedChange={(checked) => handleInputChange('training', checked)}
            />
            <Label htmlFor="training">Staff Training Session</Label>
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="setupNotes">Setup Notes & Special Requirements</Label>
        <Textarea
          id="setupNotes"
          value={formData.setupNotes}
          onChange={(e) => handleInputChange('setupNotes', e.target.value)}
          placeholder="Any special requirements, integrations needed, or additional notes..."
          rows={4}
        />
      </div>

      <Card className="bg-blue-50">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900">Tenant Setup Process</h4>
              <ul className="text-sm text-blue-800 mt-2 space-y-1">
                <li>• Account will be provisioned within 2-4 hours</li>
                <li>• Primary contact will receive setup instructions via email</li>
                <li>• Technical onboarding call will be scheduled</li>
                <li>• Data migration support available if needed</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Add New Tenant</h1>
            <p className="text-muted-foreground">Create a new tenant account with subscription</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            {[1, 2, 3].map(num => (
              <div
                key={num}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step >= num ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
                }`}
              >
                {num}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Card>
        <CardContent className="p-8">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={() => setStep(Math.max(1, step - 1))}
          disabled={step === 1}
        >
          Previous
        </Button>
        
        <div className="flex space-x-2">
          {step < 3 ? (
            <Button onClick={() => setStep(step + 1)}>
              Next
            </Button>
          ) : (
            <Button onClick={handleSubmit}>
              <Save className="h-4 w-4 mr-2" />
              Create Tenant
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}