import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Separator } from "../ui/separator";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { 
  User, 
  Bell, 
  Shield, 
  Stethoscope, 
  Settings,
  Eye,
  EyeOff,
  Save,
  Trash2,
  Plus,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Languages,
  Clock,
  Key,
  Smartphone,
  CreditCard,
  Users,
  FileText,
  AlertTriangle,
  CheckCircle,
  Globe,
  Zap,
  BookOpen,
  Award,
  Building,
  Activity,
  Briefcase
} from "lucide-react";
import { SessionManager } from "../auth/SessionManager";
import { MFASetup } from "../auth/MFASetup";
import { ProviderKYC } from "./ProviderKYC";
import { toast } from "sonner@2.0.3";

export function ProviderSettings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Mock provider data with Nigerian healthcare context
  const [providerData, setProviderData] = useState({
    // Personal Information
    title: "Dr.",
    firstName: "Adunni",
    lastName: "Ogbonna", 
    middleName: "Folake",
    email: "dr.adunni.ogbonna@luth.edu.ng",
    phone: "+234-803-456-7890",
    alternatePhone: "+234-805-123-4567",
    dateOfBirth: "1985-03-22",
    gender: "female",
    
    // Professional Information
    specialty: "cardiology",
    subSpecialty: "interventional-cardiology",
    licenseNumber: "MDCN/2015/08947",
    licenseExpiry: "2026-12-31",
    qualification: "MBBS, MD (Cardiology), FWACP",
    yearsOfExperience: 12,
    consultationFee: 25000,
    followupFee: 15000,
    
    // Hospital/Practice Information
    hospital: "Lagos University Teaching Hospital",
    department: "Cardiology Department",
    unit: "Cardiac Catheterization Lab",
    employeeId: "LUTH/CARD/001",
    workSchedule: "monday-friday",
    consultationHours: {
      start: "08:00",
      end: "17:00"
    },
    
    // Contact Information
    address: {
      street: "23 Kofo Abayomi Street",
      city: "Victoria Island",
      state: "Lagos",
      postalCode: "101241",
      country: "Nigeria"
    },
    
    // Emergency Contact
    emergencyContact: {
      name: "Dr. Kemi Ogbonna",
      relationship: "Spouse",
      phone: "+234-806-789-0123"
    },
    
    // Clinical Preferences
    clinicalSettings: {
      defaultConsultationDuration: 30,
      allowEmergencyConsultations: true,
      acceptNewPatients: true,
      requireReferrals: false,
      maxDailyPatients: 20,
      prescriptionSettings: {
        requireDigitalSignature: true,
        allowGenericSubstitution: true,
        includeDosageInstructions: true
      }
    },
    
    // Notification Preferences
    notifications: {
      emailNotifications: true,
      smsNotifications: true,
      appointmentReminders: true,
      emergencyAlerts: true,
      labResultAlerts: true,
      prescriptionAlerts: true,
      systemUpdates: false,
      marketingEmails: false,
      patientMessages: true,
      scheduleChanges: true
    },
    
    // Privacy Settings
    privacy: {
      profileVisibility: "hospital-only",
      shareResearch: false,
      allowDirectBooking: true,
      showQualifications: true,
      showExperience: true,
      showConsultationFees: true
    },
    
    // System Preferences
    preferences: {
      language: "en",
      timezone: "Africa/Lagos",
      dateFormat: "DD/MM/YYYY",
      timeFormat: "24-hour",
      currency: "NGN",
      theme: "system"
    }
  });

  const handleSave = () => {
    setIsEditing(false);
    toast.success("Provider profile updated successfully");
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form data
  };

  const handleMFAEnabled = (method: string) => {
    toast.success(`MFA enabled with ${method}`);
  };

  const handleMFADisabled = (method: string) => {
    toast.success(`MFA disabled for ${method}`);
  };

  const handleSessionRevoked = (sessionId: string) => {
    toast.success(`Session ${sessionId} has been revoked`);
  };

  const specialties = [
    { value: "cardiology", label: "Cardiology" },
    { value: "dermatology", label: "Dermatology" },
    { value: "endocrinology", label: "Endocrinology" },
    { value: "gastroenterology", label: "Gastroenterology" },
    { value: "internal-medicine", label: "Internal Medicine" },
    { value: "neurology", label: "Neurology" },
    { value: "obstetrics-gynecology", label: "Obstetrics & Gynecology" },
    { value: "oncology", label: "Oncology" },
    { value: "ophthalmology", label: "Ophthalmology" },
    { value: "orthopedics", label: "Orthopedics" },
    { value: "pediatrics", label: "Pediatrics" },
    { value: "psychiatry", label: "Psychiatry" },
    { value: "radiology", label: "Radiology" },
    { value: "surgery", label: "Surgery" },
    { value: "urology", label: "Urology" }
  ];

  const nigerianStates = [
    "Lagos", "Abuja", "Kano", "Rivers", "Ogun", "Kaduna", "Oyo", "Delta",
    "Anambra", "Imo", "Abia", "Enugu", "Edo", "Cross River", "Akwa Ibom",
    "Bayelsa", "Borno", "Yobe", "Adamawa", "Gombe", "Taraba", "Plateau",
    "Nasarawa", "Benue", "Kogi", "Kwara", "Niger", "Kebbi", "Sokoto",
    "Zamfara", "Katsina", "Jigawa", "Bauchi", "Osun", "Ondo", "Ekiti"
  ];

  return (
    <div className="container max-w-5xl mx-auto p-6">
      <div className="mb-8">
        <h1>Provider Settings</h1>
        <p className="text-muted-foreground">Manage your professional profile, clinical settings, and preferences</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-8">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="clinical">Clinical</TabsTrigger>
          <TabsTrigger value="kyc">KYC</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="mfa">Multi-Factor Auth</TabsTrigger>
          <TabsTrigger value="sessions">Sessions</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Professional Profile</CardTitle>
                  <CardDescription>Update your professional information and credentials</CardDescription>
                </div>
                {!isEditing ? (
                  <Button onClick={() => setIsEditing(true)}>
                    <Settings className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                ) : (
                  <div className="space-x-2">
                    <Button variant="outline" onClick={handleCancel}>Cancel</Button>
                    <Button onClick={handleSave}>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Provider Images Management */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Provider Images & Verification</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Profile Picture */}
                  <div className="space-y-3">
                    <Label>Profile Picture</Label>
                    <div className="flex flex-col items-center space-y-3">
                      <Avatar className="h-24 w-24">
                        <AvatarImage src="/api/placeholder/96/96" />
                        <AvatarFallback className="text-lg">AO</AvatarFallback>
                      </Avatar>
                      <div className="flex items-center space-x-2">
                        <Badge variant="default" className="bg-primary/10 text-primary">
                          <Stethoscope className="h-3 w-3 mr-1" />
                          Provider
                        </Badge>
                        <Badge variant="outline" className="bg-green-100 text-green-800">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      </div>
                      {isEditing && (
                        <div className="flex flex-col space-y-2 w-full">
                          <Button variant="outline" size="sm">
                            <Plus className="h-4 w-4 mr-2" />
                            Upload New
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-4 w-4 mr-2" />
                            Remove
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* License Card Image */}
                  <div className="space-y-3">
                    <Label>MDCN License Card</Label>
                    <div className="flex flex-col items-center space-y-3">
                      <div className="h-24 w-32 bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-border">
                        <div className="text-center">
                          <Award className="h-8 w-8 mx-auto text-muted-foreground mb-1" />
                          <p className="text-xs text-muted-foreground">License Card</p>
                        </div>
                      </div>
                      <Badge variant="secondary">Required</Badge>
                      {isEditing && (
                        <div className="flex flex-col space-y-2 w-full">
                          <Button variant="outline" size="sm">
                            <Plus className="h-4 w-4 mr-2" />
                            Upload License
                          </Button>
                          <Button variant="outline" size="sm" disabled>
                            <Eye className="h-4 w-4 mr-2" />
                            Preview
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Hospital ID Image */}
                  <div className="space-y-3">
                    <Label>Hospital ID Card</Label>
                    <div className="flex flex-col items-center space-y-3">
                      <div className="h-24 w-32 bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-border">
                        <div className="text-center">
                          <Building className="h-8 w-8 mx-auto text-muted-foreground mb-1" />
                          <p className="text-xs text-muted-foreground">Hospital ID</p>
                        </div>
                      </div>
                      <Badge variant="outline">Optional</Badge>
                      {isEditing && (
                        <div className="flex flex-col space-y-2 w-full">
                          <Button variant="outline" size="sm">
                            <Plus className="h-4 w-4 mr-2" />
                            Upload ID
                          </Button>
                          <Button variant="outline" size="sm" disabled>
                            <Eye className="h-4 w-4 mr-2" />
                            Preview
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Additional Credentials */}
                  <div className="space-y-3 md:col-span-3">
                    <Label>Additional Credentials (Optional)</Label>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      {['Certificate 1', 'Certificate 2', 'Professional Photo', 'Consultation Setup'].map((label, index) => (
                        <div key={index} className="space-y-2">
                          <div className="h-20 w-full bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-border">
                            <div className="text-center">
                              <FileText className="h-6 w-6 mx-auto text-muted-foreground mb-1" />
                              <p className="text-xs text-muted-foreground">{label}</p>
                            </div>
                          </div>
                          {isEditing && (
                            <Button variant="outline" size="sm" className="w-full">
                              <Plus className="h-3 w-3 mr-1" />
                              Upload
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Select 
                      value={providerData.title} 
                      disabled={!isEditing}
                      onValueChange={(value) => setProviderData({...providerData, title: value})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Dr.">Dr.</SelectItem>
                        <SelectItem value="Prof.">Prof.</SelectItem>
                        <SelectItem value="Mr.">Mr.</SelectItem>
                        <SelectItem value="Mrs.">Mrs.</SelectItem>
                        <SelectItem value="Ms.">Ms.</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={providerData.firstName}
                      disabled={!isEditing}
                      onChange={(e) => setProviderData({...providerData, firstName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={providerData.lastName}
                      disabled={!isEditing}
                      onChange={(e) => setProviderData({...providerData, lastName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="middleName">Middle Name</Label>
                    <Input
                      id="middleName"
                      value={providerData.middleName}
                      disabled={!isEditing}
                      onChange={(e) => setProviderData({...providerData, middleName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        value={providerData.email}
                        disabled={!isEditing}
                        className="pl-10"
                        onChange={(e) => setProviderData({...providerData, email: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Primary Phone</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="phone"
                        value={providerData.phone}
                        disabled={!isEditing}
                        className="pl-10"
                        onChange={(e) => setProviderData({...providerData, phone: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Professional Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Professional Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="specialty">Primary Specialty</Label>
                    <Select 
                      value={providerData.specialty} 
                      disabled={!isEditing}
                      onValueChange={(value) => setProviderData({...providerData, specialty: value})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {specialties.map(spec => (
                          <SelectItem key={spec.value} value={spec.value}>
                            {spec.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="licenseNumber">MDCN License Number</Label>
                    <div className="relative">
                      <Award className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="licenseNumber"
                        value={providerData.licenseNumber}
                        disabled={!isEditing}
                        className="pl-10"
                        onChange={(e) => setProviderData({...providerData, licenseNumber: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="qualification">Qualifications</Label>
                    <Input
                      id="qualification"
                      value={providerData.qualification}
                      disabled={!isEditing}
                      placeholder="e.g., MBBS, MD, FWACP"
                      onChange={(e) => setProviderData({...providerData, qualification: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="yearsOfExperience">Years of Experience</Label>
                    <Input
                      id="yearsOfExperience"
                      type="number"
                      value={providerData.yearsOfExperience}
                      disabled={!isEditing}
                      onChange={(e) => setProviderData({...providerData, yearsOfExperience: parseInt(e.target.value)})}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Hospital Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Hospital/Practice Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="hospital">Hospital/Clinic</Label>
                    <div className="relative">
                      <Building className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="hospital"
                        value={providerData.hospital}
                        disabled={!isEditing}
                        className="pl-10"
                        onChange={(e) => setProviderData({...providerData, hospital: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="department">Department</Label>
                    <Input
                      id="department"
                      value={providerData.department}
                      disabled={!isEditing}
                      onChange={(e) => setProviderData({...providerData, department: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="unit">Unit/Division</Label>
                    <Input
                      id="unit"
                      value={providerData.unit}
                      disabled={!isEditing}
                      onChange={(e) => setProviderData({...providerData, unit: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="employeeId">Employee ID</Label>
                    <Input
                      id="employeeId"
                      value={providerData.employeeId}
                      disabled={!isEditing}
                      onChange={(e) => setProviderData({...providerData, employeeId: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Contact Address */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Contact Address</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="street">Street Address</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="street"
                        value={providerData.address.street}
                        disabled={!isEditing}
                        className="pl-10"
                        onChange={(e) => setProviderData({
                          ...providerData, 
                          address: {...providerData.address, street: e.target.value}
                        })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={providerData.address.city}
                      disabled={!isEditing}
                      onChange={(e) => setProviderData({
                        ...providerData, 
                        address: {...providerData.address, city: e.target.value}
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Select 
                      value={providerData.address.state} 
                      disabled={!isEditing}
                      onValueChange={(value) => setProviderData({
                        ...providerData, 
                        address: {...providerData.address, state: value}
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {nigerianStates.map(state => (
                          <SelectItem key={state} value={state}>{state}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Consultation Fees */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Consultation Fees</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="consultationFee">Initial Consultation (₦)</Label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="consultationFee"
                        type="number"
                        value={providerData.consultationFee}
                        disabled={!isEditing}
                        className="pl-10"
                        onChange={(e) => setProviderData({...providerData, consultationFee: parseInt(e.target.value)})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="followupFee">Follow-up Consultation (₦)</Label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="followupFee"
                        type="number"
                        value={providerData.followupFee}
                        disabled={!isEditing}
                        className="pl-10"
                        onChange={(e) => setProviderData({...providerData, followupFee: parseInt(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="kyc" className="space-y-6">
          <ProviderKYC />
        </TabsContent>

        <TabsContent value="clinical" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Stethoscope className="h-5 w-5" />
                Clinical Settings
              </CardTitle>
              <CardDescription>Configure your clinical practice preferences and workflow settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Consultation Settings */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Consultation Preferences</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="consultationDuration">Default Consultation Duration (minutes)</Label>
                      <Select 
                        value={providerData.clinicalSettings.defaultConsultationDuration.toString()}
                        onValueChange={(value) => setProviderData({
                          ...providerData,
                          clinicalSettings: {
                            ...providerData.clinicalSettings,
                            defaultConsultationDuration: parseInt(value)
                          }
                        })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 minutes</SelectItem>
                          <SelectItem value="30">30 minutes</SelectItem>
                          <SelectItem value="45">45 minutes</SelectItem>
                          <SelectItem value="60">60 minutes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="maxDailyPatients">Maximum Daily Patients</Label>
                      <Input
                        id="maxDailyPatients"
                        type="number"
                        value={providerData.clinicalSettings.maxDailyPatients}
                        onChange={(e) => setProviderData({
                          ...providerData,
                          clinicalSettings: {
                            ...providerData.clinicalSettings,
                            maxDailyPatients: parseInt(e.target.value)
                          }
                        })}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Accept New Patients</p>
                        <p className="text-sm text-muted-foreground">Allow new patient bookings</p>
                      </div>
                      <Switch 
                        checked={providerData.clinicalSettings.acceptNewPatients}
                        onCheckedChange={(checked) => setProviderData({
                          ...providerData,
                          clinicalSettings: {
                            ...providerData.clinicalSettings,
                            acceptNewPatients: checked
                          }
                        })}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Emergency Consultations</p>
                        <p className="text-sm text-muted-foreground">Available for urgent cases</p>
                      </div>
                      <Switch 
                        checked={providerData.clinicalSettings.allowEmergencyConsultations}
                        onCheckedChange={(checked) => setProviderData({
                          ...providerData,
                          clinicalSettings: {
                            ...providerData.clinicalSettings,
                            allowEmergencyConsultations: checked
                          }
                        })}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Require Referrals</p>
                        <p className="text-sm text-muted-foreground">Patients must have referral letters</p>
                      </div>
                      <Switch 
                        checked={providerData.clinicalSettings.requireReferrals}
                        onCheckedChange={(checked) => setProviderData({
                          ...providerData,
                          clinicalSettings: {
                            ...providerData.clinicalSettings,
                            requireReferrals: checked
                          }
                        })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Prescription Settings */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Prescription Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Digital Signature Required</p>
                      <p className="text-sm text-muted-foreground">Require digital signature on prescriptions</p>
                    </div>
                    <Switch 
                      checked={providerData.clinicalSettings.prescriptionSettings.requireDigitalSignature}
                      onCheckedChange={(checked) => setProviderData({
                        ...providerData,
                        clinicalSettings: {
                          ...providerData.clinicalSettings,
                          prescriptionSettings: {
                            ...providerData.clinicalSettings.prescriptionSettings,
                            requireDigitalSignature: checked
                          }
                        }
                      })}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Allow Generic Substitution</p>
                      <p className="text-sm text-muted-foreground">Pharmacist can substitute with generic drugs</p>
                    </div>
                    <Switch 
                      checked={providerData.clinicalSettings.prescriptionSettings.allowGenericSubstitution}
                      onCheckedChange={(checked) => setProviderData({
                        ...providerData,
                        clinicalSettings: {
                          ...providerData.clinicalSettings,
                          prescriptionSettings: {
                            ...providerData.clinicalSettings.prescriptionSettings,
                            allowGenericSubstitution: checked
                          }
                        }
                      })}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Include Dosage Instructions</p>
                      <p className="text-sm text-muted-foreground">Automatically include detailed dosage instructions</p>
                    </div>
                    <Switch 
                      checked={providerData.clinicalSettings.prescriptionSettings.includeDosageInstructions}
                      onCheckedChange={(checked) => setProviderData({
                        ...providerData,
                        clinicalSettings: {
                          ...providerData.clinicalSettings,
                          prescriptionSettings: {
                            ...providerData.clinicalSettings.prescriptionSettings,
                            includeDosageInstructions: checked
                          }
                        }
                      })}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Working Hours */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Working Hours</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="workSchedule">Work Days</Label>
                    <Select 
                      value={providerData.workSchedule}
                      onValueChange={(value) => setProviderData({...providerData, workSchedule: value})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monday-friday">Monday - Friday</SelectItem>
                        <SelectItem value="monday-saturday">Monday - Saturday</SelectItem>
                        <SelectItem value="all-week">All Week</SelectItem>
                        <SelectItem value="custom">Custom Schedule</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="startTime">Start Time</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="startTime"
                        type="time"
                        value={providerData.consultationHours.start}
                        className="pl-10"
                        onChange={(e) => setProviderData({
                          ...providerData,
                          consultationHours: {
                            ...providerData.consultationHours,
                            start: e.target.value
                          }
                        })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endTime">End Time</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="endTime"
                        type="time"
                        value={providerData.consultationHours.end}
                        className="pl-10"
                        onChange={(e) => setProviderData({
                          ...providerData,
                          consultationHours: {
                            ...providerData.consultationHours,
                            end: e.target.value
                          }
                        })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button>
                  <Save className="h-4 w-4 mr-2" />
                  Save Clinical Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Password & Security
              </CardTitle>
              <CardDescription>Manage your password and account security settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Change Password */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Change Password</h3>
                <div className="space-y-4 max-w-md">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <div className="relative">
                      <Key className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="currentPassword"
                        type={showPassword ? "text" : "password"}
                        className="pl-10 pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword">New Password</Label>
                    <div className="relative">
                      <Key className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="newPassword"
                        type={showPassword ? "text" : "password"}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                    <div className="relative">
                      <Key className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="confirmPassword"
                        type={showPassword ? "text" : "password"}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Button>Update Password</Button>
                </div>
              </div>

              <Separator />

              {/* Professional Security */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Professional Security</h3>
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-blue-900">Enhanced Security for Healthcare Providers</h4>
                      <p className="text-sm text-blue-800">
                        As a healthcare provider, your account has additional security measures to protect patient data and comply with medical regulations.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Award className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="font-medium">License Verification</p>
                        <p className="text-sm text-muted-foreground">MDCN Verified</p>
                      </div>
                    </div>
                    <p className="text-sm">License: {providerData.licenseNumber}</p>
                    <p className="text-xs text-muted-foreground">Expires: {new Date(providerData.licenseExpiry).toLocaleDateString('en-NG')}</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Building className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="font-medium">Hospital Affiliation</p>
                        <p className="text-sm text-muted-foreground">Verified</p>
                      </div>
                    </div>
                    <p className="text-sm">{providerData.hospital}</p>
                    <p className="text-xs text-muted-foreground">Employee ID: {providerData.employeeId}</p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Account Recovery */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Account Recovery</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Mail className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="font-medium">Recovery Email</p>
                        <p className="text-sm text-muted-foreground">Verified</p>
                      </div>
                    </div>
                    <p className="text-sm">{providerData.email}</p>
                    <Button variant="outline" size="sm" className="mt-2">
                      Update Email
                    </Button>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Phone className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="font-medium">Recovery Phone</p>
                        <p className="text-sm text-muted-foreground">Verified</p>
                      </div>
                    </div>
                    <p className="text-sm">{providerData.phone}</p>
                    <Button variant="outline" size="sm" className="mt-2">
                      Update Phone
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mfa" className="space-y-6">
          <MFASetup
            userId="PROV-001"
            userEmail={providerData.email}
            userPhone={providerData.phone}
            onMFAEnabled={handleMFAEnabled}
            onMFADisabled={handleMFADisabled}
          />
        </TabsContent>

        <TabsContent value="sessions" className="space-y-6">
          <SessionManager
            userId="PROV-001"
            onSessionRevoked={handleSessionRevoked}
          />
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Preferences
              </CardTitle>
              <CardDescription>Configure how you want to receive notifications about patients, appointments, and system updates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Communication Channels</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Email Notifications</h4>
                    <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                  </div>
                  <Switch 
                    checked={providerData.notifications.emailNotifications}
                    onCheckedChange={(checked) => setProviderData({
                      ...providerData,
                      notifications: {...providerData.notifications, emailNotifications: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">SMS Notifications</h4>
                    <p className="text-sm text-muted-foreground">Receive notifications via text message</p>
                  </div>
                  <Switch 
                    checked={providerData.notifications.smsNotifications}
                    onCheckedChange={(checked) => setProviderData({
                      ...providerData,
                      notifications: {...providerData.notifications, smsNotifications: checked}
                    })}
                  />
                </div>

                <Separator />

                <h3 className="text-lg font-medium">Patient-Related Notifications</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Appointment Reminders</h4>
                    <p className="text-sm text-muted-foreground">Notifications about upcoming appointments</p>
                  </div>
                  <Switch 
                    checked={providerData.notifications.appointmentReminders}
                    onCheckedChange={(checked) => setProviderData({
                      ...providerData,
                      notifications: {...providerData.notifications, appointmentReminders: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Patient Messages</h4>
                    <p className="text-sm text-muted-foreground">New messages from patients</p>
                  </div>
                  <Switch 
                    checked={providerData.notifications.patientMessages}
                    onCheckedChange={(checked) => setProviderData({
                      ...providerData,
                      notifications: {...providerData.notifications, patientMessages: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Emergency Alerts</h4>
                    <p className="text-sm text-muted-foreground">Urgent patient care alerts</p>
                  </div>
                  <Switch 
                    checked={providerData.notifications.emergencyAlerts}
                    onCheckedChange={(checked) => setProviderData({
                      ...providerData,
                      notifications: {...providerData.notifications, emergencyAlerts: checked}
                    })}
                  />
                </div>

                <Separator />

                <h3 className="text-lg font-medium">Clinical Notifications</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Lab Result Alerts</h4>
                    <p className="text-sm text-muted-foreground">Notifications when lab results are available</p>
                  </div>
                  <Switch 
                    checked={providerData.notifications.labResultAlerts}
                    onCheckedChange={(checked) => setProviderData({
                      ...providerData,
                      notifications: {...providerData.notifications, labResultAlerts: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Prescription Alerts</h4>
                    <p className="text-sm text-muted-foreground">Updates on prescription status and pharmacy notifications</p>
                  </div>
                  <Switch 
                    checked={providerData.notifications.prescriptionAlerts}
                    onCheckedChange={(checked) => setProviderData({
                      ...providerData,
                      notifications: {...providerData.notifications, prescriptionAlerts: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Schedule Changes</h4>
                    <p className="text-sm text-muted-foreground">Notifications about appointment cancellations or rescheduling</p>
                  </div>
                  <Switch 
                    checked={providerData.notifications.scheduleChanges}
                    onCheckedChange={(checked) => setProviderData({
                      ...providerData,
                      notifications: {...providerData.notifications, scheduleChanges: checked}
                    })}
                  />
                </div>

                <Separator />

                <h3 className="text-lg font-medium">System Notifications</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">System Updates</h4>
                    <p className="text-sm text-muted-foreground">Updates about system maintenance and new features</p>
                  </div>
                  <Switch 
                    checked={providerData.notifications.systemUpdates}
                    onCheckedChange={(checked) => setProviderData({
                      ...providerData,
                      notifications: {...providerData.notifications, systemUpdates: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Marketing Communications</h4>
                    <p className="text-sm text-muted-foreground">Updates about new services and promotions</p>
                  </div>
                  <Switch 
                    checked={providerData.notifications.marketingEmails}
                    onCheckedChange={(checked) => setProviderData({
                      ...providerData,
                      notifications: {...providerData.notifications, marketingEmails: checked}
                    })}
                  />
                </div>
              </div>

              <div className="pt-4">
                <Button>
                  <Save className="h-4 w-4 mr-2" />
                  Save Notification Preferences
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Privacy & Profile Settings
              </CardTitle>
              <CardDescription>Control your professional profile visibility and data sharing preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Profile Visibility</h3>
                
                <div className="space-y-2">
                  <Label>Profile Visibility</Label>
                  <Select 
                    value={providerData.privacy.profileVisibility}
                    onValueChange={(value) => setProviderData({
                      ...providerData,
                      privacy: {...providerData.privacy, profileVisibility: value}
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public - Visible to all patients and providers</SelectItem>
                      <SelectItem value="hospital-only">Hospital Only - Visible within hospital network</SelectItem>
                      <SelectItem value="referred-patients">Referred Patients Only - Only assigned/referred patients</SelectItem>
                      <SelectItem value="private">Private - Hidden from public directories</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <h3 className="text-lg font-medium">Information Display</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Show Qualifications</h4>
                    <p className="text-sm text-muted-foreground">Display your medical qualifications and certifications</p>
                  </div>
                  <Switch 
                    checked={providerData.privacy.showQualifications}
                    onCheckedChange={(checked) => setProviderData({
                      ...providerData,
                      privacy: {...providerData.privacy, showQualifications: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Show Experience</h4>
                    <p className="text-sm text-muted-foreground">Display years of experience and specializations</p>
                  </div>
                  <Switch 
                    checked={providerData.privacy.showExperience}
                    onCheckedChange={(checked) => setProviderData({
                      ...providerData,
                      privacy: {...providerData.privacy, showExperience: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Show Consultation Fees</h4>
                    <p className="text-sm text-muted-foreground">Display consultation fees to patients</p>
                  </div>
                  <Switch 
                    checked={providerData.privacy.showConsultationFees}
                    onCheckedChange={(checked) => setProviderData({
                      ...providerData,
                      privacy: {...providerData.privacy, showConsultationFees: checked}
                    })}
                  />
                </div>

                <Separator />

                <h3 className="text-lg font-medium">Booking & Availability</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Allow Direct Booking</h4>
                    <p className="text-sm text-muted-foreground">Patients can book appointments directly without referral</p>
                  </div>
                  <Switch 
                    checked={providerData.privacy.allowDirectBooking}
                    onCheckedChange={(checked) => setProviderData({
                      ...providerData,
                      privacy: {...providerData.privacy, allowDirectBooking: checked}
                    })}
                  />
                </div>

                <Separator />

                <h3 className="text-lg font-medium">Research & Analytics</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Medical Research Participation</h4>
                    <p className="text-sm text-muted-foreground">Allow anonymized data to be used for medical research</p>
                  </div>
                  <Switch 
                    checked={providerData.privacy.shareResearch}
                    onCheckedChange={(checked) => setProviderData({
                      ...providerData,
                      privacy: {...providerData.privacy, shareResearch: checked}
                    })}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-lg font-medium text-red-600">Data Management</h3>
                <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-red-900">Professional Data Considerations</h4>
                      <p className="text-sm text-red-800">
                        As a healthcare provider, your data is subject to medical record retention laws and professional regulations. Data deletion requests will be reviewed in compliance with Nigerian medical regulations.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    Download My Professional Data
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Request Account Deletion Review
                  </Button>
                </div>
              </div>

              <div className="pt-4">
                <Button>
                  <Save className="h-4 w-4 mr-2" />
                  Save Privacy Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}