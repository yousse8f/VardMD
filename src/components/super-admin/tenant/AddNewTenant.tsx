import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Switch } from "../../ui/switch";
import { Separator } from "../../ui/separator";
import { toast } from "sonner@2.0.3";
import { 
  Building, 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  CreditCard, 
  Settings, 
  CheckCircle,
  ArrowLeft,
  Save,
  AlertCircle
} from "lucide-react";

interface AddNewTenantProps {
  onClose: () => void;
  onSave?: (tenantData: any) => void;
}

export function AddNewTenant({ onClose, onSave }: AddNewTenantProps) {
  const [formData, setFormData] = useState({
    // Basic Information
    organizationName: "",
    organizationType: "",
    domain: "",
    subdomain: "",
    
    // Contact Information
    contactPerson: "",
    contactTitle: "",
    email: "",
    phone: "",
    alternatePhone: "",
    
    // Address Information
    address1: "",
    address2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "Nigeria",
    
    // Subscription & Plan
    subscriptionPlan: "",
    billingCycle: "",
    contractStartDate: "",
    contractEndDate: "",
    
    // Configuration
    maxUsers: "",
    maxPatients: "",
    enableEMR: true,
    enableBilling: true,
    enableLab: true,
    enablePharmacy: true,
    enableTelemedicine: true,
    
    // Compliance & Security
    hipaaRequired: false,
    gdprRequired: false,
    ndprRequired: true,
    iso27001Required: false,
    
    // Notes
    notes: ""
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const steps = [
    { id: 1, title: "Basic Information", icon: Building },
    { id: 2, title: "Contact Details", icon: User },
    { id: 3, title: "Address Information", icon: MapPin },
    { id: 4, title: "Subscription Plan", icon: CreditCard },
    { id: 5, title: "Configuration", icon: Settings },
    { id: 6, title: "Review & Create", icon: CheckCircle }
  ];

  const nigeriStates = [
    "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta",
    "Ebonyi", "Edo", "Ekiti", "Enugu", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi",
    "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers",
    "Sokoto", "Taraba", "Yobe", "Zamfara", "FCT"
  ];

  const organizationTypes = [
    "Teaching Hospital",
    "General Hospital", 
    "Specialist Hospital",
    "Private Hospital",
    "Medical Centre",
    "Clinic",
    "Diagnostic Centre",
    "Primary Health Centre",
    "Maternity Home",
    "Eye Clinic",
    "Dental Clinic",
    "Psychiatric Hospital",
    "Rehabilitation Centre"
  ];

  const subscriptionPlans = [
    { value: "basic", label: "Basic Plan - ₦50,000/month", features: ["Up to 100 users", "5,000 patients", "Basic EMR"] },
    { value: "professional", label: "Professional Plan - ₦150,000/month", features: ["Up to 500 users", "25,000 patients", "Full EMR", "Billing", "Lab"] },
    { value: "enterprise", label: "Enterprise Plan - ₦350,000/month", features: ["Unlimited users", "Unlimited patients", "All modules", "24/7 support"] },
    { value: "custom", label: "Custom Plan - Contact Sales", features: ["Tailored features", "Custom integration", "Dedicated support"] }
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateSubdomain = (name: string) => {
    return name.toLowerCase()
      .replace(/[^a-z0-9]/g, '')
      .substring(0, 20);
  };

  const handleOrganizationNameChange = (value: string) => {
    handleInputChange('organizationName', value);
    if (!formData.subdomain) {
      handleInputChange('subdomain', generateSubdomain(value));
    }
  };

  const validateStep = (step: number) => {
    switch (step) {
      case 1:
        return formData.organizationName && formData.organizationType && formData.subdomain;
      case 2:
        return formData.contactPerson && formData.email && formData.phone;
      case 3:
        return formData.address1 && formData.city && formData.state;
      case 4:
        return formData.subscriptionPlan && formData.billingCycle;
      case 5:
        return formData.maxUsers && formData.maxPatients;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length));
    } else {
      toast.error("Please complete all required fields before proceeding");
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const tenantData = {
        ...formData,
        id: `TNT-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
        domain: `${formData.subdomain}.emr.ng`,
        status: 'pending',
        created: new Date().toISOString().split('T')[0]
      };

      if (onSave) {
        onSave(tenantData);
      }

      toast.success("Tenant created successfully! Account setup in progress.");
      onClose();
    } catch (error) {
      toast.error("Failed to create tenant. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="organizationName">Organization Name *</Label>
                <Input
                  id="organizationName"
                  value={formData.organizationName}
                  onChange={(e) => handleOrganizationNameChange(e.target.value)}
                  placeholder="e.g., Lagos University Teaching Hospital"
                />
              </div>

              <div>
                <Label htmlFor="organizationType">Organization Type *</Label>
                <Select value={formData.organizationType} onValueChange={(value) => handleInputChange('organizationType', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select organization type" />
                  </SelectTrigger>
                  <SelectContent>
                    {organizationTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="subdomain">Subdomain *</Label>
                <div className="flex items-center space-x-2">
                  <Input
                    id="subdomain"
                    value={formData.subdomain}
                    onChange={(e) => handleInputChange('subdomain', e.target.value.toLowerCase().replace(/[^a-z0-9]/g, ''))}
                    placeholder="hospitalname"
                    className="flex-1"
                  />
                  <span className="text-sm text-muted-foreground">.emr.ng</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  This will be your hospital's access URL: {formData.subdomain}.emr.ng
                </p>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="contactPerson">Primary Contact Person *</Label>
                  <Input
                    id="contactPerson"
                    value={formData.contactPerson}
                    onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                    placeholder="Dr. Adebayo Ogundimu"
                  />
                </div>
                <div>
                  <Label htmlFor="contactTitle">Title/Position</Label>
                  <Input
                    id="contactTitle"
                    value={formData.contactTitle}
                    onChange={(e) => handleInputChange('contactTitle', e.target.value)}
                    placeholder="Chief Medical Director"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="admin@hospital.com"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Primary Phone *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+234-1-1234567"
                  />
                </div>
                <div>
                  <Label htmlFor="alternatePhone">Alternate Phone</Label>
                  <Input
                    id="alternatePhone"
                    value={formData.alternatePhone}
                    onChange={(e) => handleInputChange('alternatePhone', e.target.value)}
                    placeholder="+234-803-1234567"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="address1">Address Line 1 *</Label>
                <Input
                  id="address1"
                  value={formData.address1}
                  onChange={(e) => handleInputChange('address1', e.target.value)}
                  placeholder="123 Medical Centre Drive"
                />
              </div>

              <div>
                <Label htmlFor="address2">Address Line 2</Label>
                <Input
                  id="address2"
                  value={formData.address2}
                  onChange={(e) => handleInputChange('address2', e.target.value)}
                  placeholder="Suite 100"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    placeholder="Lagos"
                  />
                </div>
                <div>
                  <Label htmlFor="state">State *</Label>
                  <Select value={formData.state} onValueChange={(value) => handleInputChange('state', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {nigeriStates.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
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
                    placeholder="100001"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label>Subscription Plan *</Label>
                <div className="space-y-3">
                  {subscriptionPlans.map((plan) => (
                    <Card 
                      key={plan.value} 
                      className={`cursor-pointer transition-colors ${formData.subscriptionPlan === plan.value ? 'border-primary bg-primary/5' : 'border-border'}`}
                      onClick={() => handleInputChange('subscriptionPlan', plan.value)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <div className={`w-4 h-4 rounded-full border-2 mt-1 ${formData.subscriptionPlan === plan.value ? 'bg-primary border-primary' : 'border-border'}`} />
                          <div className="flex-1">
                            <p className="font-medium">{plan.label}</p>
                            <div className="mt-2 space-y-1">
                              {plan.features.map((feature, index) => (
                                <p key={index} className="text-sm text-muted-foreground">• {feature}</p>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="billingCycle">Billing Cycle *</Label>
                <Select value={formData.billingCycle} onValueChange={(value) => handleInputChange('billingCycle', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select billing cycle" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly (10% discount)</SelectItem>
                    <SelectItem value="annually">Annually (20% discount)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="contractStartDate">Contract Start Date</Label>
                  <Input
                    id="contractStartDate"
                    type="date"
                    value={formData.contractStartDate}
                    onChange={(e) => handleInputChange('contractStartDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="contractEndDate">Contract End Date</Label>
                  <Input
                    id="contractEndDate"
                    type="date"
                    value={formData.contractEndDate}
                    onChange={(e) => handleInputChange('contractEndDate', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="maxUsers">Maximum Users *</Label>
                  <Input
                    id="maxUsers"
                    type="number"
                    value={formData.maxUsers}
                    onChange={(e) => handleInputChange('maxUsers', e.target.value)}
                    placeholder="500"
                  />
                </div>
                <div>
                  <Label htmlFor="maxPatients">Maximum Patients *</Label>
                  <Input
                    id="maxPatients"
                    type="number"
                    value={formData.maxPatients}
                    onChange={(e) => handleInputChange('maxPatients', e.target.value)}
                    placeholder="10000"
                  />
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Module Configuration</h3>
                <div className="space-y-4">
                  {[
                    { key: 'enableEMR', label: 'Electronic Medical Records (EMR)', description: 'Patient records, encounters, clinical notes' },
                    { key: 'enableBilling', label: 'Billing & Invoicing', description: 'Patient billing, insurance claims, payments' },
                    { key: 'enableLab', label: 'Laboratory Management', description: 'Lab orders, results, and reporting' },
                    { key: 'enablePharmacy', label: 'Pharmacy Management', description: 'Prescription management and dispensing' },
                    { key: 'enableTelemedicine', label: 'Telemedicine', description: 'Video consultations and remote care' }
                  ].map((module) => (
                    <div key={module.key} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{module.label}</p>
                        <p className="text-sm text-muted-foreground">{module.description}</p>
                      </div>
                      <Switch
                        checked={formData[module.key as keyof typeof formData] as boolean}
                        onCheckedChange={(checked) => handleInputChange(module.key, checked)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Compliance Requirements</h3>
                <div className="space-y-4">
                  {[
                    { key: 'ndprRequired', label: 'NDPR (Nigeria Data Protection Regulation)', description: 'Required for all Nigerian healthcare facilities', disabled: true },
                    { key: 'hipaaRequired', label: 'HIPAA Compliance', description: 'Required for US-based operations' },
                    { key: 'gdprRequired', label: 'GDPR Compliance', description: 'Required for EU patient data' },
                    { key: 'iso27001Required', label: 'ISO 27001 Certification', description: 'Information security management' }
                  ].map((compliance) => (
                    <div key={compliance.key} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{compliance.label}</p>
                        <p className="text-sm text-muted-foreground">{compliance.description}</p>
                      </div>
                      <Switch
                        checked={formData[compliance.key as keyof typeof formData] as boolean}
                        onCheckedChange={(checked) => handleInputChange(compliance.key, checked)}
                        disabled={compliance.disabled}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <h3 className="font-medium text-primary">Review Tenant Information</h3>
              </div>
              <p className="text-sm text-primary/80 mt-2">
                Please review all information before creating the tenant account. 
                Once created, some settings cannot be easily changed.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Organization Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Name:</span>
                    <span className="text-sm font-medium">{formData.organizationName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Type:</span>
                    <span className="text-sm">{formData.organizationType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Domain:</span>
                    <span className="text-sm">{formData.subdomain}.emr.ng</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Contact:</span>
                    <span className="text-sm font-medium">{formData.contactPerson}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Email:</span>
                    <span className="text-sm">{formData.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Phone:</span>
                    <span className="text-sm">{formData.phone}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Subscription Plan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Plan:</span>
                    <span className="text-sm font-medium">{subscriptionPlans.find(p => p.value === formData.subscriptionPlan)?.label}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Billing:</span>
                    <span className="text-sm">{formData.billingCycle}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Max Users:</span>
                    <span className="text-sm">{formData.maxUsers}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Enabled Modules</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {[
                    { key: 'enableEMR', label: 'EMR' },
                    { key: 'enableBilling', label: 'Billing' },
                    { key: 'enableLab', label: 'Laboratory' },
                    { key: 'enablePharmacy', label: 'Pharmacy' },
                    { key: 'enableTelemedicine', label: 'Telemedicine' }
                  ].map((module) => (
                    <div key={module.key} className="flex justify-between">
                      <span className="text-sm text-muted-foreground">{module.label}:</span>
                      <span className={`text-sm ${formData[module.key as keyof typeof formData] ? 'text-green-600' : 'text-red-600'}`}>
                        {formData[module.key as keyof typeof formData] ? 'Enabled' : 'Disabled'}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div>
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                placeholder="Any additional notes or special requirements..."
                rows={3}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={onClose}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Tenants
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">Add New Tenant</h1>
            <p className="text-muted-foreground">Create a new hospital or clinic tenant account</p>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step.id 
                    ? 'bg-primary border-primary text-white' 
                    : 'border-border text-muted-foreground'
                }`}>
                  {currentStep > step.id ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <step.icon className="h-5 w-5" />
                  )}
                </div>
                <div className={`ml-3 ${currentStep === step.id ? 'text-primary' : 'text-muted-foreground'}`}>
                  <p className="text-sm font-medium">{step.title}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-12 h-0.5 mx-6 ${
                    currentStep > step.id ? 'bg-primary' : 'bg-border'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Form Content */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            {(() => {
              const IconComponent = steps[currentStep - 1].icon;
              return <IconComponent className="h-5 w-5" />;
            })()}
            <span>{steps[currentStep - 1].title}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={handlePrev}
          disabled={currentStep === 1}
        >
          Previous
        </Button>
        
        <div className="flex space-x-2">
          {currentStep < steps.length ? (
            <Button onClick={handleNext} disabled={!validateStep(currentStep)}>
              Next Step
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={isLoading}>
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Creating Tenant...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Create Tenant
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}