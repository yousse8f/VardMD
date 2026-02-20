import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Badge } from "../../ui/badge";
import { Alert, AlertDescription } from "../../ui/alert";
import { Progress } from "../../ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { 
  ArrowLeft, 
  ArrowRight, 
  Heart, 
  User, 
  Mail, 
  Phone, 
  Building, 
  Users, 
  Shield, 
  CheckCircle, 
  Search,
  Plus,
  Trash2,
  Check,
  X,
  AlertTriangle,
  Send,
  Eye
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface CaregiverOnboardingProps {
  onComplete: () => void;
  onCancel: () => void;
}

interface Patient {
  id: string;
  name: string;
  mrn: string;
  dateOfBirth: string;
  gender: string;
  tenant: string;
}

interface Permission {
  id: string;
  label: string;
  description: string;
  category: 'medical' | 'actions' | 'notifications';
  enabled: boolean;
}

type OnboardingStep = 'personal' | 'tenant' | 'patients' | 'permissions' | 'review';

export function CaregiverOnboarding({ onComplete, onCancel }: CaregiverOnboardingProps) {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('personal');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Form data
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    relationshipToPatient: '',
    tenantId: '',
    selectedPatients: [] as string[],
    permissions: {} as Record<string, boolean>
  });

  const [patientSearch, setPatientSearch] = useState('');

  // Mock data
  const tenants = [
    { id: 'TEN-001', name: 'Lagos General Hospital', location: 'Victoria Island, Lagos' },
    { id: 'TEN-002', name: 'Abuja Medical Center', location: 'Garki, Abuja' },
    { id: 'TEN-003', name: 'Port Harcourt Clinic', location: 'GRA, Port Harcourt' },
    { id: 'TEN-004', name: 'Kano Specialist Hospital', location: 'Nassarawa, Kano' }
  ];

  const mockPatients: Patient[] = [
    {
      id: 'PAT-001',
      name: 'Chioma Okonkwo',
      mrn: 'MRN-001234',
      dateOfBirth: '2010-03-15',
      gender: 'Female',
      tenant: 'Lagos General Hospital'
    },
    {
      id: 'PAT-002',
      name: 'Emeka Okonkwo',
      mrn: 'MRN-001235',
      dateOfBirth: '2008-07-22',
      gender: 'Male', 
      tenant: 'Lagos General Hospital'
    },
    {
      id: 'PAT-003',
      name: 'Ibrahim Hassan',
      mrn: 'MRN-001236',
      dateOfBirth: '1985-09-12',
      gender: 'Male',
      tenant: 'Abuja Medical Center'
    },
    {
      id: 'PAT-004',
      name: 'Grace Akpan',
      mrn: 'MRN-001237',
      dateOfBirth: '2012-01-08',
      gender: 'Female',
      tenant: 'Lagos General Hospital'
    }
  ];

  const permissions: Permission[] = [
    // Medical Records
    { id: 'view_encounters', label: 'View Medical Encounters', description: 'Access consultation notes and diagnoses', category: 'medical', enabled: true },
    { id: 'view_labs', label: 'View Lab Results', description: 'Access laboratory test results', category: 'medical', enabled: true },
    { id: 'view_imaging', label: 'View Imaging Results', description: 'Access X-rays, scans, and other imaging', category: 'medical', enabled: true },
    { id: 'view_prescriptions', label: 'View Prescriptions', description: 'Access medication history and prescriptions', category: 'medical', enabled: true },
    
    // Actions
    { id: 'book_consultations', label: 'Book Consultations', description: 'Schedule appointments on behalf of patient', category: 'actions', enabled: true },
    { id: 'send_messages', label: 'Send Messages', description: 'Communicate with healthcare providers', category: 'actions', enabled: true },
    { id: 'manage_billing', label: 'Manage Billing', description: 'View and pay bills, manage insurance', category: 'actions', enabled: false },
    { id: 'cancel_appointments', label: 'Cancel Appointments', description: 'Cancel scheduled appointments', category: 'actions', enabled: false },
    
    // Notifications
    { id: 'appointment_reminders', label: 'Appointment Reminders', description: 'Receive notifications about upcoming appointments', category: 'notifications', enabled: true },
    { id: 'lab_results_notify', label: 'Lab Results Notifications', description: 'Get notified when new lab results are available', category: 'notifications', enabled: true },
    { id: 'billing_updates', label: 'Billing Updates', description: 'Receive notifications about bills and payments', category: 'notifications', enabled: true },
    { id: 'emergency_alerts', label: 'Emergency Alerts', description: 'Critical health alerts and emergencies', category: 'notifications', enabled: false }
  ];

  const relationshipOptions = [
    'Parent',
    'Spouse',
    'Legal Guardian',
    'Child',
    'Sibling',
    'Grandparent',
    'Power of Attorney',
    'Other Family Member',
    'Caregiver'
  ];

  const steps = [
    { id: 'personal', label: 'Personal Info', completed: false },
    { id: 'tenant', label: 'Assign Tenant', completed: false },
    { id: 'patients', label: 'Link Patients', completed: false },
    { id: 'permissions', label: 'Set Permissions', completed: false },
    { id: 'review', label: 'Review & Send', completed: false }
  ];

  const getCurrentStepIndex = () => {
    return steps.findIndex(step => step.id === currentStep);
  };

  const getProgressPercentage = () => {
    return ((getCurrentStepIndex() + 1) / steps.length) * 100;
  };

  const filteredPatients = mockPatients.filter(patient => {
    if (!formData.tenantId) return false;
    const selectedTenant = tenants.find(t => t.id === formData.tenantId);
    if (patient.tenant !== selectedTenant?.name) return false;
    
    return patient.name.toLowerCase().includes(patientSearch.toLowerCase()) ||
           patient.mrn.toLowerCase().includes(patientSearch.toLowerCase());
  });

  const validateStep = (step: OnboardingStep): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 'personal':
        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        if (!formData.email.includes('@')) newErrors.email = 'Please enter a valid email';
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        if (!formData.relationshipToPatient) newErrors.relationshipToPatient = 'Relationship is required';
        break;
      case 'tenant':
        if (!formData.tenantId) newErrors.tenantId = 'Please select a tenant';
        break;
      case 'patients':
        if (formData.selectedPatients.length === 0) newErrors.patients = 'Please select at least one patient';
        break;
      case 'permissions':
        // Permissions are optional, so no validation needed
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(currentStep)) return;

    const stepOrder: OnboardingStep[] = ['personal', 'tenant', 'patients', 'permissions', 'review'];
    const currentIndex = stepOrder.indexOf(currentStep);
    if (currentIndex < stepOrder.length - 1) {
      setCurrentStep(stepOrder[currentIndex + 1]);
    }
  };

  const handlePrevious = () => {
    const stepOrder: OnboardingStep[] = ['personal', 'tenant', 'patients', 'permissions', 'review'];
    const currentIndex = stepOrder.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(stepOrder[currentIndex - 1]);
    }
  };

  const handlePatientToggle = (patientId: string) => {
    setFormData(prev => ({
      ...prev,
      selectedPatients: prev.selectedPatients.includes(patientId)
        ? prev.selectedPatients.filter(id => id !== patientId)
        : [...prev.selectedPatients, patientId]
    }));
  };

  const handlePermissionToggle = (permissionId: string) => {
    setFormData(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [permissionId]: !prev.permissions[permissionId]
      }
    }));
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      // Simulate API call to create caregiver
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Caregiver invitation sent successfully!');
      onComplete();
    } catch (error) {
      toast.error('Failed to create caregiver');
    } finally {
      setIsLoading(false);
    }
  };

  const renderPersonalInfoStep = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">Personal Information</h2>
        <p className="text-muted-foreground">
          Capture the caregiver's basic information and relationship to the patient.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name *</Label>
          <Input
            id="firstName"
            value={formData.firstName}
            onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
            placeholder="Enter first name"
            className={errors.firstName ? 'border-red-500' : ''}
          />
          {errors.firstName && <p className="text-sm text-red-500">{errors.firstName}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name *</Label>
          <Input
            id="lastName"
            value={formData.lastName}
            onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
            placeholder="Enter last name"
            className={errors.lastName ? 'border-red-500' : ''}
          />
          {errors.lastName && <p className="text-sm text-red-500">{errors.lastName}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address *</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
          placeholder="Enter email address"
          className={errors.email ? 'border-red-500' : ''}
        />
        {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number *</Label>
        <Input
          id="phone"
          value={formData.phone}
          onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
          placeholder="+234 803 123 4567"
          className={errors.phone ? 'border-red-500' : ''}
        />
        {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="relationship">Relationship to Patient *</Label>
        <Select 
          value={formData.relationshipToPatient} 
          onValueChange={(value) => setFormData(prev => ({ ...prev, relationshipToPatient: value }))}
        >
          <SelectTrigger className={errors.relationshipToPatient ? 'border-red-500' : ''}>
            <SelectValue placeholder="Select relationship" />
          </SelectTrigger>
          <SelectContent>
            {relationshipOptions.map(option => (
              <SelectItem key={option} value={option}>{option}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.relationshipToPatient && <p className="text-sm text-red-500">{errors.relationshipToPatient}</p>}
      </div>
    </div>
  );

  const renderTenantStep = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">Assign Tenant</h2>
        <p className="text-muted-foreground">
          Select the healthcare facility where this caregiver will have access.
        </p>
      </div>

      <div className="space-y-4">
        {tenants.map(tenant => (
          <Card 
            key={tenant.id} 
            className={`cursor-pointer transition-colors ${
              formData.tenantId === tenant.id ? 'ring-2 ring-primary bg-primary/5' : 'hover:bg-muted/50'
            }`}
            onClick={() => setFormData(prev => ({ ...prev, tenantId: tenant.id }))}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Building className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">{tenant.name}</h3>
                    <p className="text-sm text-muted-foreground">{tenant.location}</p>
                  </div>
                </div>
                {formData.tenantId === tenant.id && (
                  <CheckCircle className="h-5 w-5 text-primary" />
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {errors.tenantId && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{errors.tenantId}</AlertDescription>
        </Alert>
      )}
    </div>
  );

  const renderPatientsStep = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">Link Patients</h2>
        <p className="text-muted-foreground">
          Select the patients this caregiver will have access to within the chosen tenant.
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search patients by name or MRN..."
            value={patientSearch}
            onChange={(e) => setPatientSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12"></TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>MRN</TableHead>
                <TableHead>Date of Birth</TableHead>
                <TableHead>Gender</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPatients.map(patient => (
                <TableRow 
                  key={patient.id}
                  className={`cursor-pointer ${
                    formData.selectedPatients.includes(patient.id) ? 'bg-primary/5' : 'hover:bg-muted/50'
                  }`}
                  onClick={() => handlePatientToggle(patient.id)}
                >
                  <TableCell>
                    <Checkbox 
                      checked={formData.selectedPatients.includes(patient.id)}
                      onChange={() => handlePatientToggle(patient.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-secondary" />
                      </div>
                      <span className="font-medium">{patient.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono">{patient.mrn}</TableCell>
                  <TableCell>{new Date(patient.dateOfBirth).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{patient.gender}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {formData.selectedPatients.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-medium text-green-800 mb-2">
              Selected Patients ({formData.selectedPatients.length})
            </h4>
            <div className="flex flex-wrap gap-2">
              {formData.selectedPatients.map(patientId => {
                const patient = mockPatients.find(p => p.id === patientId);
                return patient ? (
                  <Badge key={patientId} variant="secondary" className="flex items-center space-x-1">
                    <span>{patient.name}</span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePatientToggle(patientId);
                      }}
                      className="ml-1 hover:bg-red-200 rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ) : null;
              })}
            </div>
          </div>
        )}
      </div>

      {errors.patients && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{errors.patients}</AlertDescription>
        </Alert>
      )}
    </div>
  );

  const renderPermissionsStep = () => {
    const groupedPermissions = permissions.reduce((acc, permission) => {
      if (!acc[permission.category]) {
        acc[permission.category] = [];
      }
      acc[permission.category].push(permission);
      return acc;
    }, {} as Record<string, Permission[]>);

    const categoryTitles = {
      medical: 'Medical Records Access',
      actions: 'Actions & Management',
      notifications: 'Notifications & Alerts'
    };

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold mb-2">Define Permissions</h2>
          <p className="text-muted-foreground">
            Configure what this caregiver can access and do for their linked patients.
          </p>
        </div>

        <div className="space-y-6">
          {Object.entries(groupedPermissions).map(([category, perms]) => (
            <Card key={category}>
              <CardHeader>
                <CardTitle className="text-base">
                  {categoryTitles[category as keyof typeof categoryTitles]}
                </CardTitle>
                <CardDescription>
                  {category === 'medical' && 'Control access to patient medical information'}
                  {category === 'actions' && 'Define what actions the caregiver can perform'}
                  {category === 'notifications' && 'Choose which notifications to receive'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {perms.map(permission => (
                    <div key={permission.id} className="flex items-start space-x-3">
                      <Checkbox
                        id={permission.id}
                        checked={formData.permissions[permission.id] ?? permission.enabled}
                        onCheckedChange={() => handlePermissionToggle(permission.id)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <Label htmlFor={permission.id} className="font-medium cursor-pointer">
                          {permission.label}
                        </Label>
                        <p className="text-sm text-muted-foreground mt-1">
                          {permission.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-2">
            <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-800">Permission Templates</h4>
              <p className="text-sm text-blue-600 mt-1">
                Use these presets to quickly configure common permission levels:
              </p>
              <div className="flex space-x-2 mt-3">
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => {
                    const minimalPerms = { view_encounters: true, view_labs: true, appointment_reminders: true };
                    setFormData(prev => ({ ...prev, permissions: minimalPerms }));
                  }}
                >
                  Minimal Access
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => {
                    const standardPerms = permissions.filter(p => p.enabled).reduce((acc, p) => {
                      acc[p.id] = true;
                      return acc;
                    }, {} as Record<string, boolean>);
                    setFormData(prev => ({ ...prev, permissions: standardPerms }));
                  }}
                >
                  Standard Access
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => {
                    const fullPerms = permissions.reduce((acc, p) => {
                      acc[p.id] = true;
                      return acc;
                    }, {} as Record<string, boolean>);
                    setFormData(prev => ({ ...prev, permissions: fullPerms }));
                  }}
                >
                  Full Access
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderReviewStep = () => {
    const selectedTenant = tenants.find(t => t.id === formData.tenantId);
    const selectedPatients = mockPatients.filter(p => formData.selectedPatients.includes(p.id));
    const enabledPermissions = permissions.filter(p => formData.permissions[p.id] ?? p.enabled);

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold mb-2">Review & Send Invitation</h2>
          <p className="text-muted-foreground">
            Review all information before sending the caregiver invitation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Name</span>
                <span className="text-sm font-medium">{formData.firstName} {formData.lastName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Email</span>
                <span className="text-sm">{formData.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Phone</span>
                <span className="text-sm">{formData.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Relationship</span>
                <Badge variant="outline">{formData.relationshipToPatient}</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Tenant Assignment</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedTenant && (
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Building className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{selectedTenant.name}</p>
                    <p className="text-sm text-muted-foreground">{selectedTenant.location}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Linked Patients ({selectedPatients.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {selectedPatients.map(patient => (
                <div key={patient.id} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-secondary" />
                    </div>
                    <div>
                      <p className="font-medium">{patient.name}</p>
                      <p className="text-sm text-muted-foreground">{patient.mrn}</p>
                    </div>
                  </div>
                  <Badge variant="outline">{patient.gender}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Permissions Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <h4 className="text-sm font-medium mb-2">Medical Records Access</h4>
                <div className="flex flex-wrap gap-1">
                  {enabledPermissions.filter(p => p.category === 'medical').map(permission => (
                    <Badge key={permission.id} variant="secondary" className="text-xs">
                      {permission.label}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-medium mb-2">Allowed Actions</h4>
                <div className="flex flex-wrap gap-1">
                  {enabledPermissions.filter(p => p.category === 'actions').map(permission => (
                    <Badge key={permission.id} variant="secondary" className="text-xs">
                      {permission.label}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-medium mb-2">Notifications</h4>
                <div className="flex flex-wrap gap-1">
                  {enabledPermissions.filter(p => p.category === 'notifications').map(permission => (
                    <Badge key={permission.id} variant="secondary" className="text-xs">
                      {permission.label}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Alert>
          <Send className="h-4 w-4" />
          <AlertDescription>
            An invitation email will be sent to {formData.email} with setup instructions. 
            The caregiver will need to complete their registration to gain access.
          </AlertDescription>
        </Alert>
      </div>
    );
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onCancel} className="p-2">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Heart className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold">Add New Caregiver</h1>
              <p className="text-muted-foreground">Set up a new caregiver with patient access</p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Step {getCurrentStepIndex() + 1} of {steps.length}</span>
          <span className="text-sm text-muted-foreground">{Math.round(getProgressPercentage())}% complete</span>
        </div>
        <Progress value={getProgressPercentage()} className="h-2" />
        
        <div className="flex justify-between mt-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                index <= getCurrentStepIndex() 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted text-muted-foreground'
              }`}>
                {index < getCurrentStepIndex() ? <Check className="h-4 w-4" /> : index + 1}
              </div>
              <span className="text-xs mt-1 text-center">{step.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <Card>
        <CardContent className="p-6">
          {currentStep === 'personal' && renderPersonalInfoStep()}
          {currentStep === 'tenant' && renderTenantStep()}
          {currentStep === 'patients' && renderPatientsStep()}
          {currentStep === 'permissions' && renderPermissionsStep()}
          {currentStep === 'review' && renderReviewStep()}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <Button 
          variant="outline" 
          onClick={handlePrevious}
          disabled={getCurrentStepIndex() === 0}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>
        
        {currentStep === 'review' ? (
          <Button 
            onClick={handleSubmit} 
            disabled={isLoading}
            className="min-w-32"
          >
            {isLoading ? (
              <>Sending Invitation...</>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Send Invitation
              </>
            )}
          </Button>
        ) : (
          <Button 
            onClick={handleNext}
            disabled={isLoading}
          >
            Next
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
}