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
  Microscope,
  Scan,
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
  Monitor,
  Activity,
  Building,
  Award,
  TestTube,
  Camera,
  Printer,
  Database,
  Gauge,
  Wrench,
  Thermometer,
  Timer
} from "lucide-react";
import { SessionManager } from "../auth/SessionManager";
import { MFASetup } from "../auth/MFASetup";
import { toast } from "sonner@2.0.3";

export function LabImagingSettings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Mock lab/imaging technician data with Nigerian healthcare context
  const [technicianData, setTechnicianData] = useState({
    // Personal Information
    title: "Mr.",
    firstName: "Ibrahim",
    lastName: "Yusuf", 
    middleName: "Adamu",
    email: "ibrahim.yusuf@luth.edu.ng",
    phone: "+234-807-234-5678",
    alternatePhone: "+234-809-876-5432",
    dateOfBirth: "1988-11-15",
    gender: "male",
    
    // Professional Information
    department: "laboratory",
    specialization: "clinical-chemistry",
    certifications: ["MLSCN", "AIMLS", "Clinical Chemistry Certification"],
    licenseNumber: "MLSCN/2018/15674",
    licenseExpiry: "2026-06-30",
    yearsOfExperience: 8,
    
    // Hospital/Lab Information
    facility: "Lagos University Teaching Hospital",
    departmentName: "Clinical Laboratory Services",
    unit: "Biochemistry Unit",
    employeeId: "LUTH/LAB/047",
    shift: "morning",
    workSchedule: "monday-saturday",
    workHours: {
      start: "07:00",
      end: "15:00"
    },
    
    // Contact Information
    address: {
      street: "45 Mushin Road",
      city: "Mushin",
      state: "Lagos",
      postalCode: "102214",
      country: "Nigeria"
    },
    
    // Equipment & Technical Settings
    equipmentSettings: {
      autoValidationEnabled: false,
      qualityControlFrequency: "daily",
      calibrationReminders: true,
      maintenanceAlerts: true,
      temperatureMonitoring: true,
      sampleTrackingEnabled: true,
      barcodeScanning: true,
      imageQualityThreshold: 85,
      reportTemplatePreference: "standard",
      digitalSignatureRequired: true
    },
    
    // Lab/Imaging Workflow
    workflowSettings: {
      defaultTurnaroundTime: 24,
      urgentProcessingTime: 2,
      maxDailyTests: 150,
      allowCriticalValueCalls: true,
      requireSecondValidation: true,
      autoReleaseRoutineResults: false,
      patientNotificationEnabled: true,
      providerNotificationEnabled: true
    },
    
    // Notification Preferences
    notifications: {
      emailNotifications: true,
      smsNotifications: true,
      equipmentAlerts: true,
      qualityControlAlerts: true,
      criticalResults: true,
      maintenanceReminders: true,
      calibrationDue: true,
      systemUpdates: true,
      sampleReceived: false,
      reportReady: true,
      emergencyTests: true
    },
    
    // Privacy Settings
    privacy: {
      profileVisibility: "facility-only",
      shareQualityData: true,
      allowPerformanceMetrics: true,
      showCertifications: true,
      dataRetentionPreference: "regulatory-minimum"
    },
    
    // System Preferences
    preferences: {
      language: "en",
      timezone: "Africa/Lagos",
      dateFormat: "DD/MM/YYYY",
      timeFormat: "24-hour",
      currency: "NGN",
      theme: "system",
      defaultView: "queue",
      autoSaveFrequency: 5
    }
  });

  const handleSave = () => {
    setIsEditing(false);
    toast.success("Lab/Imaging settings updated successfully");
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

  const departments = [
    { value: "laboratory", label: "Laboratory Services" },
    { value: "radiology", label: "Radiology/Imaging" },
    { value: "pathology", label: "Pathology" },
    { value: "nuclear-medicine", label: "Nuclear Medicine" },
    { value: "ultrasound", label: "Ultrasound" },
    { value: "ct-scan", label: "CT Scan" },
    { value: "mri", label: "MRI" },
    { value: "mammography", label: "Mammography" }
  ];

  const specializations = [
    { value: "clinical-chemistry", label: "Clinical Chemistry" },
    { value: "hematology", label: "Hematology" },
    { value: "microbiology", label: "Microbiology" },
    { value: "immunology", label: "Immunology" },
    { value: "molecular-diagnostics", label: "Molecular Diagnostics" },
    { value: "histopathology", label: "Histopathology" },
    { value: "cytology", label: "Cytology" },
    { value: "diagnostic-imaging", label: "Diagnostic Imaging" },
    { value: "interventional-radiology", label: "Interventional Radiology" }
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
        <h1>Lab & Imaging Settings</h1>
        <p className="text-muted-foreground">Manage your laboratory/imaging profile, equipment settings, and workflow preferences</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="equipment">Equipment</TabsTrigger>
          <TabsTrigger value="workflow">Workflow</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="mfa">Multi-Factor Auth</TabsTrigger>
          <TabsTrigger value="sessions">Sessions</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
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
              {/* Profile Picture */}
              <div className="flex items-center space-x-4">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="/api/placeholder/96/96" />
                  <AvatarFallback className="text-lg">IY</AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Badge variant="default" className="bg-purple-100 text-purple-800">
                      {technicianData.department === 'laboratory' ? (
                        <TestTube className="h-3 w-3 mr-1" />
                      ) : (
                        <Scan className="h-3 w-3 mr-1" />
                      )}
                      {technicianData.department === 'laboratory' ? 'Lab Technician' : 'Imaging Technician'}
                    </Badge>
                    <Badge variant="outline" className="bg-green-100 text-green-800">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Licensed (MLSCN)
                    </Badge>
                  </div>
                  {isEditing && (
                    <div className="space-x-2">
                      <Button variant="outline" size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Upload Photo
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Select 
                      value={technicianData.title} 
                      disabled={!isEditing}
                      onValueChange={(value) => setTechnicianData({...technicianData, title: value})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Mr.">Mr.</SelectItem>
                        <SelectItem value="Mrs.">Mrs.</SelectItem>
                        <SelectItem value="Ms.">Ms.</SelectItem>
                        <SelectItem value="Dr.">Dr.</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={technicianData.firstName}
                      disabled={!isEditing}
                      onChange={(e) => setTechnicianData({...technicianData, firstName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={technicianData.lastName}
                      disabled={!isEditing}
                      onChange={(e) => setTechnicianData({...technicianData, lastName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        value={technicianData.email}
                        disabled={!isEditing}
                        className="pl-10"
                        onChange={(e) => setTechnicianData({...technicianData, email: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Primary Phone</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="phone"
                        value={technicianData.phone}
                        disabled={!isEditing}
                        className="pl-10"
                        onChange={(e) => setTechnicianData({...technicianData, phone: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={technicianData.dateOfBirth}
                        disabled={!isEditing}
                        className="pl-10"
                        onChange={(e) => setTechnicianData({...technicianData, dateOfBirth: e.target.value})}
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
                    <Label htmlFor="department">Department</Label>
                    <Select 
                      value={technicianData.department} 
                      disabled={!isEditing}
                      onValueChange={(value) => setTechnicianData({...technicianData, department: value})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map(dept => (
                          <SelectItem key={dept.value} value={dept.value}>
                            {dept.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="specialization">Specialization</Label>
                    <Select 
                      value={technicianData.specialization} 
                      disabled={!isEditing}
                      onValueChange={(value) => setTechnicianData({...technicianData, specialization: value})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {specializations.map(spec => (
                          <SelectItem key={spec.value} value={spec.value}>
                            {spec.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="licenseNumber">MLSCN License Number</Label>
                    <div className="relative">
                      <Award className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="licenseNumber"
                        value={technicianData.licenseNumber}
                        disabled={!isEditing}
                        className="pl-10"
                        onChange={(e) => setTechnicianData({...technicianData, licenseNumber: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="yearsOfExperience">Years of Experience</Label>
                    <Input
                      id="yearsOfExperience"
                      type="number"
                      value={technicianData.yearsOfExperience}
                      disabled={!isEditing}
                      onChange={(e) => setTechnicianData({...technicianData, yearsOfExperience: parseInt(e.target.value)})}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="certifications">Certifications</Label>
                  <div className="flex flex-wrap gap-2">
                    {technicianData.certifications.map((cert, index) => (
                      <Badge key={index} variant="outline" className="bg-blue-50 text-blue-800">
                        <Award className="h-3 w-3 mr-1" />
                        {cert}
                      </Badge>
                    ))}
                    {isEditing && (
                      <Button variant="outline" size="sm">
                        <Plus className="h-3 w-3 mr-1" />
                        Add Certification
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              <Separator />

              {/* Facility Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Facility Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="facility">Hospital/Clinic</Label>
                    <div className="relative">
                      <Building className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="facility"
                        value={technicianData.facility}
                        disabled={!isEditing}
                        className="pl-10"
                        onChange={(e) => setTechnicianData({...technicianData, facility: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="departmentName">Department Name</Label>
                    <Input
                      id="departmentName"
                      value={technicianData.departmentName}
                      disabled={!isEditing}
                      onChange={(e) => setTechnicianData({...technicianData, departmentName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="unit">Unit/Section</Label>
                    <Input
                      id="unit"
                      value={technicianData.unit}
                      disabled={!isEditing}
                      onChange={(e) => setTechnicianData({...technicianData, unit: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="employeeId">Employee ID</Label>
                    <Input
                      id="employeeId"
                      value={technicianData.employeeId}
                      disabled={!isEditing}
                      onChange={(e) => setTechnicianData({...technicianData, employeeId: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Work Schedule */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Work Schedule</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="shift">Shift</Label>
                    <Select 
                      value={technicianData.shift}
                      disabled={!isEditing}
                      onValueChange={(value) => setTechnicianData({...technicianData, shift: value})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">Morning Shift</SelectItem>
                        <SelectItem value="afternoon">Afternoon Shift</SelectItem>
                        <SelectItem value="night">Night Shift</SelectItem>
                        <SelectItem value="rotating">Rotating</SelectItem>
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
                        value={technicianData.workHours.start}
                        disabled={!isEditing}
                        className="pl-10"
                        onChange={(e) => setTechnicianData({
                          ...technicianData,
                          workHours: {
                            ...technicianData.workHours,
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
                        value={technicianData.workHours.end}
                        disabled={!isEditing}
                        className="pl-10"
                        onChange={(e) => setTechnicianData({
                          ...technicianData,
                          workHours: {
                            ...technicianData.workHours,
                            end: e.target.value
                          }
                        })}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="equipment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="h-5 w-5" />
                Equipment & Technical Settings
              </CardTitle>
              <CardDescription>Configure equipment settings, quality control, and technical parameters</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Quality Control Settings */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Quality Control & Calibration</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="qcFrequency">QC Testing Frequency</Label>
                      <Select 
                        value={technicianData.equipmentSettings.qualityControlFrequency}
                        onValueChange={(value) => setTechnicianData({
                          ...technicianData,
                          equipmentSettings: {
                            ...technicianData.equipmentSettings,
                            qualityControlFrequency: value
                          }
                        })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="every-use">Before Every Use</SelectItem>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="imageQuality">Image Quality Threshold (%)</Label>
                      <div className="relative">
                        <Gauge className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="imageQuality"
                          type="number"
                          min="1"
                          max="100"
                          value={technicianData.equipmentSettings.imageQualityThreshold}
                          className="pl-10"
                          onChange={(e) => setTechnicianData({
                            ...technicianData,
                            equipmentSettings: {
                              ...technicianData.equipmentSettings,
                              imageQualityThreshold: parseInt(e.target.value)
                            }
                          })}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Calibration Reminders</p>
                        <p className="text-sm text-muted-foreground">Automated calibration due alerts</p>
                      </div>
                      <Switch 
                        checked={technicianData.equipmentSettings.calibrationReminders}
                        onCheckedChange={(checked) => setTechnicianData({
                          ...technicianData,
                          equipmentSettings: {
                            ...technicianData.equipmentSettings,
                            calibrationReminders: checked
                          }
                        })}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Maintenance Alerts</p>
                        <p className="text-sm text-muted-foreground">Equipment maintenance notifications</p>
                      </div>
                      <Switch 
                        checked={technicianData.equipmentSettings.maintenanceAlerts}
                        onCheckedChange={(checked) => setTechnicianData({
                          ...technicianData,
                          equipmentSettings: {
                            ...technicianData.equipmentSettings,
                            maintenanceAlerts: checked
                          }
                        })}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Temperature Monitoring</p>
                        <p className="text-sm text-muted-foreground">Continuous temperature tracking</p>
                      </div>
                      <Switch 
                        checked={technicianData.equipmentSettings.temperatureMonitoring}
                        onCheckedChange={(checked) => setTechnicianData({
                          ...technicianData,
                          equipmentSettings: {
                            ...technicianData.equipmentSettings,
                            temperatureMonitoring: checked
                          }
                        })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Sample & Data Management */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Sample & Data Management</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Sample Tracking System</p>
                      <p className="text-sm text-muted-foreground">RFID/Barcode sample identification</p>
                    </div>
                    <Switch 
                      checked={technicianData.equipmentSettings.sampleTrackingEnabled}
                      onCheckedChange={(checked) => setTechnicianData({
                        ...technicianData,
                        equipmentSettings: {
                          ...technicianData.equipmentSettings,
                          sampleTrackingEnabled: checked
                        }
                      })}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Barcode Scanning</p>
                      <p className="text-sm text-muted-foreground">Automated barcode reading for samples</p>
                    </div>
                    <Switch 
                      checked={technicianData.equipmentSettings.barcodeScanning}
                      onCheckedChange={(checked) => setTechnicianData({
                        ...technicianData,
                        equipmentSettings: {
                          ...technicianData.equipmentSettings,
                          barcodeScanning: checked
                        }
                      })}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Auto-Validation</p>
                      <p className="text-sm text-muted-foreground">Automatic result validation for routine tests</p>
                    </div>
                    <Switch 
                      checked={technicianData.equipmentSettings.autoValidationEnabled}
                      onCheckedChange={(checked) => setTechnicianData({
                        ...technicianData,
                        equipmentSettings: {
                          ...technicianData.equipmentSettings,
                          autoValidationEnabled: checked
                        }
                      })}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Digital Signature Required</p>
                      <p className="text-sm text-muted-foreground">Require digital signature on results</p>
                    </div>
                    <Switch 
                      checked={technicianData.equipmentSettings.digitalSignatureRequired}
                      onCheckedChange={(checked) => setTechnicianData({
                        ...technicianData,
                        equipmentSettings: {
                          ...technicianData.equipmentSettings,
                          digitalSignatureRequired: checked
                        }
                      })}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Report Templates */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Report Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="reportTemplate">Default Report Template</Label>
                    <Select 
                      value={technicianData.equipmentSettings.reportTemplatePreference}
                      onValueChange={(value) => setTechnicianData({
                        ...technicianData,
                        equipmentSettings: {
                          ...technicianData.equipmentSettings,
                          reportTemplatePreference: value
                        }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">Standard Template</SelectItem>
                        <SelectItem value="detailed">Detailed Template</SelectItem>
                        <SelectItem value="summary">Summary Template</SelectItem>
                        <SelectItem value="custom">Custom Template</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button>
                  <Save className="h-4 w-4 mr-2" />
                  Save Equipment Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workflow" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Workflow & Processing Settings
              </CardTitle>
              <CardDescription>Configure testing workflows, turnaround times, and processing parameters</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Processing Times */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Processing Times</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="defaultTAT">Default Turnaround Time (hours)</Label>
                    <div className="relative">
                      <Timer className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="defaultTAT"
                        type="number"
                        min="1"
                        value={technicianData.workflowSettings.defaultTurnaroundTime}
                        className="pl-10"
                        onChange={(e) => setTechnicianData({
                          ...technicianData,
                          workflowSettings: {
                            ...technicianData.workflowSettings,
                            defaultTurnaroundTime: parseInt(e.target.value)
                          }
                        })}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="urgentTAT">Urgent Processing Time (hours)</Label>
                    <div className="relative">
                      <Timer className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="urgentTAT"
                        type="number"
                        min="0.5"
                        step="0.5"
                        value={technicianData.workflowSettings.urgentProcessingTime}
                        className="pl-10"
                        onChange={(e) => setTechnicianData({
                          ...technicianData,
                          workflowSettings: {
                            ...technicianData.workflowSettings,
                            urgentProcessingTime: parseFloat(e.target.value)
                          }
                        })}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="maxDailyTests">Max Daily Tests</Label>
                    <div className="relative">
                      <TestTube className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="maxDailyTests"
                        type="number"
                        min="1"
                        value={technicianData.workflowSettings.maxDailyTests}
                        className="pl-10"
                        onChange={(e) => setTechnicianData({
                          ...technicianData,
                          workflowSettings: {
                            ...technicianData.workflowSettings,
                            maxDailyTests: parseInt(e.target.value)
                          }
                        })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Validation & Approval */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Result Validation & Approval</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Require Second Validation</p>
                      <p className="text-sm text-muted-foreground">Critical results require supervisor validation</p>
                    </div>
                    <Switch 
                      checked={technicianData.workflowSettings.requireSecondValidation}
                      onCheckedChange={(checked) => setTechnicianData({
                        ...technicianData,
                        workflowSettings: {
                          ...technicianData.workflowSettings,
                          requireSecondValidation: checked
                        }
                      })}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Auto-Release Routine Results</p>
                      <p className="text-sm text-muted-foreground">Automatically release normal range results</p>
                    </div>
                    <Switch 
                      checked={technicianData.workflowSettings.autoReleaseRoutineResults}
                      onCheckedChange={(checked) => setTechnicianData({
                        ...technicianData,
                        workflowSettings: {
                          ...technicianData.workflowSettings,
                          autoReleaseRoutineResults: checked
                        }
                      })}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Critical Value Calls</p>
                      <p className="text-sm text-muted-foreground">Allow phone calls for critical results</p>
                    </div>
                    <Switch 
                      checked={technicianData.workflowSettings.allowCriticalValueCalls}
                      onCheckedChange={(checked) => setTechnicianData({
                        ...technicianData,
                        workflowSettings: {
                          ...technicianData.workflowSettings,
                          allowCriticalValueCalls: checked
                        }
                      })}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Notification Settings */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Result Notification Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Patient Notifications</p>
                        <p className="text-sm text-muted-foreground">Notify patients when results are ready</p>
                      </div>
                      <Switch 
                        checked={technicianData.workflowSettings.patientNotificationEnabled}
                        onCheckedChange={(checked) => setTechnicianData({
                          ...technicianData,
                          workflowSettings: {
                            ...technicianData.workflowSettings,
                            patientNotificationEnabled: checked
                          }
                        })}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Provider Notifications</p>
                        <p className="text-sm text-muted-foreground">Notify healthcare providers</p>
                      </div>
                      <Switch 
                        checked={technicianData.workflowSettings.providerNotificationEnabled}
                        onCheckedChange={(checked) => setTechnicianData({
                          ...technicianData,
                          workflowSettings: {
                            ...technicianData.workflowSettings,
                            providerNotificationEnabled: checked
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
                  Save Workflow Settings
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
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-5 w-5 text-purple-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-purple-900">Enhanced Security for Lab/Imaging Staff</h4>
                      <p className="text-sm text-purple-800">
                        As a laboratory/imaging technician, your account has additional security measures to protect sensitive medical data and ensure compliance with healthcare regulations.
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
                        <p className="text-sm text-muted-foreground">MLSCN Verified</p>
                      </div>
                    </div>
                    <p className="text-sm">License: {technicianData.licenseNumber}</p>
                    <p className="text-xs text-muted-foreground">Expires: {new Date(technicianData.licenseExpiry).toLocaleDateString('en-NG')}</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Building className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="font-medium">Facility Affiliation</p>
                        <p className="text-sm text-muted-foreground">Verified</p>
                      </div>
                    </div>
                    <p className="text-sm">{technicianData.facility}</p>
                    <p className="text-xs text-muted-foreground">Employee ID: {technicianData.employeeId}</p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Equipment Access Control */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Equipment Access Control</h3>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <Monitor className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-blue-900">Authorized Equipment Access</h4>
                      <p className="text-sm text-blue-800 mb-3">
                        Your account is authorized to operate the following equipment categories:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="bg-white">
                          <TestTube className="h-3 w-3 mr-1" />
                          Clinical Chemistry Analyzers
                        </Badge>
                        <Badge variant="outline" className="bg-white">
                          <Microscope className="h-3 w-3 mr-1" />
                          Microscopy Equipment
                        </Badge>
                        <Badge variant="outline" className="bg-white">
                          <Thermometer className="h-3 w-3 mr-1" />
                          Temperature Control Systems
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mfa" className="space-y-6">
          <MFASetup
            userId="LAB-001"
            userEmail={technicianData.email}
            userPhone={technicianData.phone}
            onMFAEnabled={handleMFAEnabled}
            onMFADisabled={handleMFADisabled}
          />
        </TabsContent>

        <TabsContent value="sessions" className="space-y-6">
          <SessionManager
            userId="LAB-001"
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
              <CardDescription>Configure how you want to receive notifications about tests, equipment, and system updates</CardDescription>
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
                    checked={technicianData.notifications.emailNotifications}
                    onCheckedChange={(checked) => setTechnicianData({
                      ...technicianData,
                      notifications: {...technicianData.notifications, emailNotifications: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">SMS Notifications</h4>
                    <p className="text-sm text-muted-foreground">Receive notifications via text message</p>
                  </div>
                  <Switch 
                    checked={technicianData.notifications.smsNotifications}
                    onCheckedChange={(checked) => setTechnicianData({
                      ...technicianData,
                      notifications: {...technicianData.notifications, smsNotifications: checked}
                    })}
                  />
                </div>

                <Separator />

                <h3 className="text-lg font-medium">Equipment & Quality Control</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Equipment Alerts</h4>
                    <p className="text-sm text-muted-foreground">Notifications about equipment status and issues</p>
                  </div>
                  <Switch 
                    checked={technicianData.notifications.equipmentAlerts}
                    onCheckedChange={(checked) => setTechnicianData({
                      ...technicianData,
                      notifications: {...technicianData.notifications, equipmentAlerts: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Quality Control Alerts</h4>
                    <p className="text-sm text-muted-foreground">QC out of range and calibration reminders</p>
                  </div>
                  <Switch 
                    checked={technicianData.notifications.qualityControlAlerts}
                    onCheckedChange={(checked) => setTechnicianData({
                      ...technicianData,
                      notifications: {...technicianData.notifications, qualityControlAlerts: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Maintenance Reminders</h4>
                    <p className="text-sm text-muted-foreground">Equipment maintenance and service due dates</p>
                  </div>
                  <Switch 
                    checked={technicianData.notifications.maintenanceReminders}
                    onCheckedChange={(checked) => setTechnicianData({
                      ...technicianData,
                      notifications: {...technicianData.notifications, maintenanceReminders: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Calibration Due</h4>
                    <p className="text-sm text-muted-foreground">Equipment calibration due notifications</p>
                  </div>
                  <Switch 
                    checked={technicianData.notifications.calibrationDue}
                    onCheckedChange={(checked) => setTechnicianData({
                      ...technicianData,
                      notifications: {...technicianData.notifications, calibrationDue: checked}
                    })}
                  />
                </div>

                <Separator />

                <h3 className="text-lg font-medium">Test & Result Notifications</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Critical Results</h4>
                    <p className="text-sm text-muted-foreground">Urgent notifications for critical test results</p>
                  </div>
                  <Switch 
                    checked={technicianData.notifications.criticalResults}
                    onCheckedChange={(checked) => setTechnicianData({
                      ...technicianData,
                      notifications: {...technicianData.notifications, criticalResults: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Emergency Tests</h4>
                    <p className="text-sm text-muted-foreground">Notifications for STAT/emergency test orders</p>
                  </div>
                  <Switch 
                    checked={technicianData.notifications.emergencyTests}
                    onCheckedChange={(checked) => setTechnicianData({
                      ...technicianData,
                      notifications: {...technicianData.notifications, emergencyTests: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Sample Received</h4>
                    <p className="text-sm text-muted-foreground">Notifications when new samples are received</p>
                  </div>
                  <Switch 
                    checked={technicianData.notifications.sampleReceived}
                    onCheckedChange={(checked) => setTechnicianData({
                      ...technicianData,
                      notifications: {...technicianData.notifications, sampleReceived: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Report Ready</h4>
                    <p className="text-sm text-muted-foreground">Notifications when reports are ready for review</p>
                  </div>
                  <Switch 
                    checked={technicianData.notifications.reportReady}
                    onCheckedChange={(checked) => setTechnicianData({
                      ...technicianData,
                      notifications: {...technicianData.notifications, reportReady: checked}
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
                    checked={technicianData.notifications.systemUpdates}
                    onCheckedChange={(checked) => setTechnicianData({
                      ...technicianData,
                      notifications: {...technicianData.notifications, systemUpdates: checked}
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
      </Tabs>
    </div>
  );
}