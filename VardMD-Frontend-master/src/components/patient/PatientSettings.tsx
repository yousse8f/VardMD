import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Separator } from "../ui/separator";
import { 
  User, 
  Bell, 
  Shield, 
  CreditCard, 
  Users,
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
  Settings,
  Upload,
  Activity,
  Heart,
  AlertTriangle,
  Pill
} from "lucide-react";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { SessionManager } from "../auth/SessionManager";
import { MFASetup } from "../auth/MFASetup";
import { toast } from "sonner@2.0.3";

export function PatientSettings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Mock patient data with Nigerian context
  const [patientData, setPatientData] = useState({
    firstName: "Adunni",
    lastName: "Ogbonna", 
    email: "adunni.ogbonna@gmail.com",
    phone: "+234-803-123-4567",
    dateOfBirth: "1992-07-15",
    gender: "female",
    bloodType: "O+",
    address: {
      street: "15 Ahmadu Bello Way",
      city: "Victoria Island",
      state: "Lagos",
      postalCode: "101241",
      country: "Nigeria"
    },
    emergencyContact: {
      name: "Dr. Kemi Ogbonna",
      relationship: "Sister",
      phone: "+234-805-987-6543"
    },
    insurance: {
      provider: "AIICO Insurance",
      policyNumber: "POL-2024-012345",
      groupNumber: "GRP-001",
      membershipId: "MBR-789012",
      effectiveDate: "2024-01-01",
      expiryDate: "2024-12-31",
      copayAmount: "5000",
      deductible: "50000",
      coverage: "comprehensive"
    },
    preferences: {
      language: "en",
      timezone: "Africa/Lagos",
      emailNotifications: true,
      smsNotifications: true,
      appointmentReminders: true,
      labResultAlerts: true,
      medicationReminders: true,
      healthTips: false
    },
    privacy: {
      profileVisibility: "limited",
      shareHealthData: false,
      allowResearch: false
    },
    healthDetails: {
      height: "170",
      heightUnit: "cm",
      weight: "68",
      weightUnit: "kg",
      chronicConditions: ["Hypertension"],
      currentMedications: ["Lisinopril 10mg daily"],
      allergies: ["Penicillin", "Peanuts"],
      smokingStatus: "never",
      alcoholConsumption: "occasionally",
      exerciseFrequency: "2-3-times-week",
      disabilities: "",
      surgicalHistory: ["Appendectomy - 2018"],
      familyHistory: ["Hypertension (Father)", "Diabetes (Mother)"],
      immunizations: ["COVID-19 (Booster - Jan 2024)", "Yellow Fever (2020)"],
      organDonor: false,
      preferredPharmacy: "HealthPlus Pharmacy, Victoria Island"
    }
  });

  const handleSave = () => {
    setIsEditing(false);
    toast.success("Profile updated successfully");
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

  return (
    <div className="container max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1>Account Settings</h1>
        <p className="text-muted-foreground">Manage your personal information and preferences</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-8">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="health">Health Details</TabsTrigger>
          <TabsTrigger value="insurance">Insurance</TabsTrigger>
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
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Update your personal details and contact information</CardDescription>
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
                <Avatar className="h-20 w-20">
                  <AvatarImage src="/api/placeholder/80/80" />
                  <AvatarFallback className="text-lg">AO</AvatarFallback>
                </Avatar>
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

              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={patientData.firstName}
                    disabled={!isEditing}
                    onChange={(e) => setPatientData({...patientData, firstName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={patientData.lastName}
                    disabled={!isEditing}
                    onChange={(e) => setPatientData({...patientData, lastName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      value={patientData.email}
                      disabled={!isEditing}
                      className="pl-10"
                      onChange={(e) => setPatientData({...patientData, email: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="phone"
                      value={patientData.phone}
                      disabled={!isEditing}
                      className="pl-10"
                      onChange={(e) => setPatientData({...patientData, phone: e.target.value})}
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
                      value={patientData.dateOfBirth}
                      disabled={!isEditing}
                      className="pl-10"
                      onChange={(e) => setPatientData({...patientData, dateOfBirth: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select 
                    value={patientData.gender} 
                    disabled={!isEditing}
                    onValueChange={(value) => setPatientData({...patientData, gender: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                      <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bloodType">Blood Type</Label>
                  <Select 
                    value={patientData.bloodType} 
                    disabled={!isEditing}
                    onValueChange={(value) => setPatientData({...patientData, bloodType: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A+">A+</SelectItem>
                      <SelectItem value="A-">A-</SelectItem>
                      <SelectItem value="B+">B+</SelectItem>
                      <SelectItem value="B-">B-</SelectItem>
                      <SelectItem value="AB+">AB+</SelectItem>
                      <SelectItem value="AB-">AB-</SelectItem>
                      <SelectItem value="O+">O+</SelectItem>
                      <SelectItem value="O-">O-</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              {/* Address Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Address Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="street">Street Address</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="street"
                        value={patientData.address.street}
                        disabled={!isEditing}
                        className="pl-10"
                        onChange={(e) => setPatientData({
                          ...patientData, 
                          address: {...patientData.address, street: e.target.value}
                        })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={patientData.address.city}
                      disabled={!isEditing}
                      onChange={(e) => setPatientData({
                        ...patientData, 
                        address: {...patientData.address, city: e.target.value}
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Select 
                      value={patientData.address.state} 
                      disabled={!isEditing}
                      onValueChange={(value) => setPatientData({
                        ...patientData, 
                        address: {...patientData.address, state: value}
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Lagos">Lagos</SelectItem>
                        <SelectItem value="Abuja">Abuja</SelectItem>
                        <SelectItem value="Kano">Kano</SelectItem>
                        <SelectItem value="Rivers">Rivers</SelectItem>
                        <SelectItem value="Ogun">Ogun</SelectItem>
                        <SelectItem value="Kaduna">Kaduna</SelectItem>
                        <SelectItem value="Oyo">Oyo</SelectItem>
                        <SelectItem value="Delta">Delta</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="postalCode">Postal Code</Label>
                    <Input
                      id="postalCode"
                      value={patientData.address.postalCode}
                      disabled={!isEditing}
                      onChange={(e) => setPatientData({
                        ...patientData, 
                        address: {...patientData.address, postalCode: e.target.value}
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      value={patientData.address.country}
                      disabled={!isEditing}
                      onChange={(e) => setPatientData({
                        ...patientData, 
                        address: {...patientData.address, country: e.target.value}
                      })}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Emergency Contact */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Emergency Contact</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="emergencyName">Full Name</Label>
                    <Input
                      id="emergencyName"
                      value={patientData.emergencyContact.name}
                      disabled={!isEditing}
                      onChange={(e) => setPatientData({
                        ...patientData, 
                        emergencyContact: {...patientData.emergencyContact, name: e.target.value}
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="relationship">Relationship</Label>
                    <Input
                      id="relationship"
                      value={patientData.emergencyContact.relationship}
                      disabled={!isEditing}
                      onChange={(e) => setPatientData({
                        ...patientData, 
                        emergencyContact: {...patientData.emergencyContact, relationship: e.target.value}
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyPhone">Phone Number</Label>
                    <Input
                      id="emergencyPhone"
                      value={patientData.emergencyContact.phone}
                      disabled={!isEditing}
                      onChange={(e) => setPatientData({
                        ...patientData, 
                        emergencyContact: {...patientData.emergencyContact, phone: e.target.value}
                      })}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Preferences */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Preferences</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="language">Language</Label>
                    <div className="relative">
                      <Languages className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Select 
                        value={patientData.preferences.language} 
                        disabled={!isEditing}
                        onValueChange={(value) => setPatientData({
                          ...patientData, 
                          preferences: {...patientData.preferences, language: value}
                        })}
                      >
                        <SelectTrigger className="pl-10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="ha">Hausa</SelectItem>
                          <SelectItem value="ig">Igbo</SelectItem>
                          <SelectItem value="yo">Yoruba</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone">Timezone</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Select 
                        value={patientData.preferences.timezone} 
                        disabled={!isEditing}
                        onValueChange={(value) => setPatientData({
                          ...patientData, 
                          preferences: {...patientData.preferences, timezone: value}
                        })}
                      >
                        <SelectTrigger className="pl-10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Africa/Lagos">Lagos (WAT)</SelectItem>
                          <SelectItem value="Africa/Abuja">Abuja (WAT)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="health" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Basic Health Details
                  </CardTitle>
                  <CardDescription>Manage your health information and medical history</CardDescription>
                </div>
                {!isEditing ? (
                  <Button onClick={() => setIsEditing(true)}>
                    <Settings className="h-4 w-4 mr-2" />
                    Edit Health Details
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
              {/* Physical Measurements */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  Physical Measurements
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="height">Height</Label>
                    <div className="flex gap-2">
                      <Input
                        id="height"
                        type="number"
                        value={patientData.healthDetails.height}
                        disabled={!isEditing}
                        className="flex-1"
                        onChange={(e) => setPatientData({
                          ...patientData,
                          healthDetails: {...patientData.healthDetails, height: e.target.value}
                        })}
                      />
                      <Select 
                        value={patientData.healthDetails.heightUnit}
                        disabled={!isEditing}
                        onValueChange={(value) => setPatientData({
                          ...patientData,
                          healthDetails: {...patientData.healthDetails, heightUnit: value}
                        })}
                      >
                        <SelectTrigger className="w-24">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cm">cm</SelectItem>
                          <SelectItem value="ft">ft</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight</Label>
                    <div className="flex gap-2">
                      <Input
                        id="weight"
                        type="number"
                        value={patientData.healthDetails.weight}
                        disabled={!isEditing}
                        className="flex-1"
                        onChange={(e) => setPatientData({
                          ...patientData,
                          healthDetails: {...patientData.healthDetails, weight: e.target.value}
                        })}
                      />
                      <Select 
                        value={patientData.healthDetails.weightUnit}
                        disabled={!isEditing}
                        onValueChange={(value) => setPatientData({
                          ...patientData,
                          healthDetails: {...patientData.healthDetails, weightUnit: value}
                        })}
                      >
                        <SelectTrigger className="w-24">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="kg">kg</SelectItem>
                          <SelectItem value="lbs">lbs</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                {patientData.healthDetails.height && patientData.healthDetails.weight && (
                  <div className="p-3 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                    <p className="text-sm text-blue-900 dark:text-blue-100">
                      BMI: {(parseFloat(patientData.healthDetails.weight) / Math.pow(parseFloat(patientData.healthDetails.height) / 100, 2)).toFixed(1)} kg/m²
                    </p>
                  </div>
                )}
              </div>

              <Separator />

              {/* Medical Conditions */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  Chronic Conditions
                </h3>
                <div className="space-y-2">
                  <Label htmlFor="chronicConditions">Current Chronic Conditions</Label>
                  <div className="space-y-2">
                    {patientData.healthDetails.chronicConditions.map((condition, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800">
                          {condition}
                        </Badge>
                        {isEditing && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              const updated = patientData.healthDetails.chronicConditions.filter((_, i) => i !== index);
                              setPatientData({
                                ...patientData,
                                healthDetails: {...patientData.healthDetails, chronicConditions: updated}
                              });
                            }}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    ))}
                    {isEditing && (
                      <Button variant="outline" size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Condition
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              <Separator />

              {/* Medications */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <Pill className="h-5 w-5 text-blue-500" />
                  Current Medications
                </h3>
                <div className="space-y-2">
                  <Label>Medications You're Currently Taking</Label>
                  <div className="space-y-2">
                    {patientData.healthDetails.currentMedications.map((medication, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
                          {medication}
                        </Badge>
                        {isEditing && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              const updated = patientData.healthDetails.currentMedications.filter((_, i) => i !== index);
                              setPatientData({
                                ...patientData,
                                healthDetails: {...patientData.healthDetails, currentMedications: updated}
                              });
                            }}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    ))}
                    {isEditing && (
                      <Button variant="outline" size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Medication
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              <Separator />

              {/* Allergies */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  Allergies
                </h3>
                <div className="space-y-2">
                  <Label>Known Allergies</Label>
                  <div className="space-y-2">
                    {patientData.healthDetails.allergies.map((allergy, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Badge variant="destructive" className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300">
                          {allergy}
                        </Badge>
                        {isEditing && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              const updated = patientData.healthDetails.allergies.filter((_, i) => i !== index);
                              setPatientData({
                                ...patientData,
                                healthDetails: {...patientData.healthDetails, allergies: updated}
                              });
                            }}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    ))}
                    {isEditing && (
                      <Button variant="outline" size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Allergy
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              <Separator />

              {/* Lifestyle */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Lifestyle Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="smokingStatus">Smoking Status</Label>
                    <Select 
                      value={patientData.healthDetails.smokingStatus}
                      disabled={!isEditing}
                      onValueChange={(value) => setPatientData({
                        ...patientData,
                        healthDetails: {...patientData.healthDetails, smokingStatus: value}
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="never">Never Smoked</SelectItem>
                        <SelectItem value="former">Former Smoker</SelectItem>
                        <SelectItem value="current">Current Smoker</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="alcoholConsumption">Alcohol Consumption</Label>
                    <Select 
                      value={patientData.healthDetails.alcoholConsumption}
                      disabled={!isEditing}
                      onValueChange={(value) => setPatientData({
                        ...patientData,
                        healthDetails: {...patientData.healthDetails, alcoholConsumption: value}
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="never">Never</SelectItem>
                        <SelectItem value="occasionally">Occasionally</SelectItem>
                        <SelectItem value="regularly">Regularly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="exerciseFrequency">Exercise Frequency</Label>
                    <Select 
                      value={patientData.healthDetails.exerciseFrequency}
                      disabled={!isEditing}
                      onValueChange={(value) => setPatientData({
                        ...patientData,
                        healthDetails: {...patientData.healthDetails, exerciseFrequency: value}
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sedentary">Sedentary</SelectItem>
                        <SelectItem value="1-2-times-week">1-2 times per week</SelectItem>
                        <SelectItem value="2-3-times-week">2-3 times per week</SelectItem>
                        <SelectItem value="4-5-times-week">4-5 times per week</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="disabilities">Disabilities (if any)</Label>
                    <Input
                      id="disabilities"
                      value={patientData.healthDetails.disabilities}
                      disabled={!isEditing}
                      placeholder="None"
                      onChange={(e) => setPatientData({
                        ...patientData,
                        healthDetails: {...patientData.healthDetails, disabilities: e.target.value}
                      })}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Surgical History */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Surgical History</h3>
                <div className="space-y-2">
                  <Label>Past Surgeries</Label>
                  <div className="space-y-2">
                    {patientData.healthDetails.surgicalHistory.map((surgery, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800">
                          {surgery}
                        </Badge>
                        {isEditing && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              const updated = patientData.healthDetails.surgicalHistory.filter((_, i) => i !== index);
                              setPatientData({
                                ...patientData,
                                healthDetails: {...patientData.healthDetails, surgicalHistory: updated}
                              });
                            }}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    ))}
                    {isEditing && (
                      <Button variant="outline" size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Surgery
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              <Separator />

              {/* Family History */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Family Medical History</h3>
                <div className="space-y-2">
                  <Label>Family Medical Conditions</Label>
                  <div className="space-y-2">
                    {patientData.healthDetails.familyHistory.map((history, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
                          {history}
                        </Badge>
                        {isEditing && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              const updated = patientData.healthDetails.familyHistory.filter((_, i) => i !== index);
                              setPatientData({
                                ...patientData,
                                healthDetails: {...patientData.healthDetails, familyHistory: updated}
                              });
                            }}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    ))}
                    {isEditing && (
                      <Button variant="outline" size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Family History
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              <Separator />

              {/* Immunizations */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Immunization History</h3>
                <div className="space-y-2">
                  <Label>Vaccinations</Label>
                  <div className="space-y-2">
                    {patientData.healthDetails.immunizations.map((immunization, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
                          {immunization}
                        </Badge>
                        {isEditing && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              const updated = patientData.healthDetails.immunizations.filter((_, i) => i !== index);
                              setPatientData({
                                ...patientData,
                                healthDetails: {...patientData.healthDetails, immunizations: updated}
                              });
                            }}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    ))}
                    {isEditing && (
                      <Button variant="outline" size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Immunization
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              <Separator />

              {/* Other Preferences */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Other Preferences</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <Label htmlFor="organDonor">Organ Donor</Label>
                      <p className="text-sm text-muted-foreground">Register as an organ donor</p>
                    </div>
                    <Switch
                      id="organDonor"
                      checked={patientData.healthDetails.organDonor}
                      disabled={!isEditing}
                      onCheckedChange={(checked) => setPatientData({
                        ...patientData,
                        healthDetails: {...patientData.healthDetails, organDonor: checked}
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="preferredPharmacy">Preferred Pharmacy</Label>
                    <Input
                      id="preferredPharmacy"
                      value={patientData.healthDetails.preferredPharmacy}
                      disabled={!isEditing}
                      onChange={(e) => setPatientData({
                        ...patientData,
                        healthDetails: {...patientData.healthDetails, preferredPharmacy: e.target.value}
                      })}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insurance" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Insurance Information
                  </CardTitle>
                  <CardDescription>Manage your health insurance details and coverage</CardDescription>
                </div>
                {!isEditing ? (
                  <Button onClick={() => setIsEditing(true)}>
                    <Settings className="h-4 w-4 mr-2" />
                    Edit Insurance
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
              {/* Primary Insurance */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Primary Insurance</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="insuranceProvider">Insurance Provider</Label>
                    <Select 
                      value={patientData.insurance.provider} 
                      disabled={!isEditing}
                      onValueChange={(value) => setPatientData({
                        ...patientData, 
                        insurance: {...patientData.insurance, provider: value}
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="AIICO Insurance">AIICO Insurance</SelectItem>
                        <SelectItem value="AXA Mansard">AXA Mansard</SelectItem>
                        <SelectItem value="NHIS">National Health Insurance Scheme</SelectItem>
                        <SelectItem value="Hygeia HMO">Hygeia HMO</SelectItem>
                        <SelectItem value="Integrated Healthcare">Integrated Healthcare</SelectItem>
                        <SelectItem value="RedCare">RedCare</SelectItem>
                        <SelectItem value="CareFirst">CareFirst</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="policyNumber">Policy Number</Label>
                    <Input
                      id="policyNumber"
                      value={patientData.insurance.policyNumber}
                      disabled={!isEditing}
                      onChange={(e) => setPatientData({
                        ...patientData, 
                        insurance: {...patientData.insurance, policyNumber: e.target.value}
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="groupNumber">Group Number</Label>
                    <Input
                      id="groupNumber"
                      value={patientData.insurance.groupNumber}
                      disabled={!isEditing}
                      onChange={(e) => setPatientData({
                        ...patientData, 
                        insurance: {...patientData.insurance, groupNumber: e.target.value}
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="membershipId">Membership ID</Label>
                    <Input
                      id="membershipId"
                      value={patientData.insurance.membershipId}
                      disabled={!isEditing}
                      onChange={(e) => setPatientData({
                        ...patientData, 
                        insurance: {...patientData.insurance, membershipId: e.target.value}
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="effectiveDate">Effective Date</Label>
                    <Input
                      id="effectiveDate"
                      type="date"
                      value={patientData.insurance.effectiveDate}
                      disabled={!isEditing}
                      onChange={(e) => setPatientData({
                        ...patientData, 
                        insurance: {...patientData.insurance, effectiveDate: e.target.value}
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expiryDate">Expiry Date</Label>
                    <Input
                      id="expiryDate"
                      type="date"
                      value={patientData.insurance.expiryDate}
                      disabled={!isEditing}
                      onChange={(e) => setPatientData({
                        ...patientData, 
                        insurance: {...patientData.insurance, expiryDate: e.target.value}
                      })}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Coverage Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Coverage Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="coverage">Coverage Type</Label>
                    <Select 
                      value={patientData.insurance.coverage} 
                      disabled={!isEditing}
                      onValueChange={(value) => setPatientData({
                        ...patientData, 
                        insurance: {...patientData.insurance, coverage: value}
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="basic">Basic Coverage</SelectItem>
                        <SelectItem value="comprehensive">Comprehensive Coverage</SelectItem>
                        <SelectItem value="premium">Premium Coverage</SelectItem>
                        <SelectItem value="family">Family Coverage</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="copayAmount">Copay Amount (₦)</Label>
                    <Input
                      id="copayAmount"
                      value={patientData.insurance.copayAmount}
                      disabled={!isEditing}
                      onChange={(e) => setPatientData({
                        ...patientData, 
                        insurance: {...patientData.insurance, copayAmount: e.target.value}
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deductible">Annual Deductible (₦)</Label>
                    <Input
                      id="deductible"
                      value={patientData.insurance.deductible}
                      disabled={!isEditing}
                      onChange={(e) => setPatientData({
                        ...patientData, 
                        insurance: {...patientData.insurance, deductible: e.target.value}
                      })}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Insurance Status */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Insurance Status</h3>
                <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <div>
                      <p className="font-medium text-green-900 dark:text-green-100">Insurance Active</p>
                      <p className="text-sm text-green-700 dark:text-green-300">
                        Your insurance is active and valid until {new Date(patientData.insurance.expiryDate).toLocaleDateString('en-NG')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Quick Actions */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Quick Actions</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Button variant="outline" className="justify-start">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Insurance Card
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <User className="h-4 w-4 mr-2" />
                    Verify Coverage
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <Phone className="h-4 w-4 mr-2" />
                    Contact Insurance
                  </Button>
                </div>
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

              {/* Password Requirements */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Password Requirements</h3>
                <div className="bg-muted p-4 rounded-lg">
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      At least 8 characters long
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      Contains uppercase and lowercase letters
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      Contains at least one number
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      Contains at least one special character
                    </li>
                  </ul>
                </div>
              </div>

              <Separator />

              {/* Account Recovery */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Account Recovery</h3>
                <p className="text-sm text-muted-foreground">
                  These settings help you recover your account if you forget your password or lose access.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Mail className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="font-medium">Recovery Email</p>
                        <p className="text-sm text-muted-foreground">Verified</p>
                      </div>
                    </div>
                    <p className="text-sm">{patientData.email}</p>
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
                    <p className="text-sm">{patientData.phone}</p>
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
            userId="USR-001"
            userEmail={patientData.email}
            userPhone={patientData.phone}
            onMFAEnabled={handleMFAEnabled}
            onMFADisabled={handleMFADisabled}
          />
        </TabsContent>

        <TabsContent value="sessions" className="space-y-6">
          <SessionManager
            userId="USR-001"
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
              <CardDescription>Choose how you want to be notified about your health and appointments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Email Notifications</h4>
                    <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                  </div>
                  <Switch 
                    checked={patientData.preferences.emailNotifications}
                    onCheckedChange={(checked) => setPatientData({
                      ...patientData,
                      preferences: {...patientData.preferences, emailNotifications: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">SMS Notifications</h4>
                    <p className="text-sm text-muted-foreground">Receive notifications via text message</p>
                  </div>
                  <Switch 
                    checked={patientData.preferences.smsNotifications}
                    onCheckedChange={(checked) => setPatientData({
                      ...patientData,
                      preferences: {...patientData.preferences, smsNotifications: checked}
                    })}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Appointment Reminders</h4>
                    <p className="text-sm text-muted-foreground">Get reminded about upcoming appointments</p>
                  </div>
                  <Switch 
                    checked={patientData.preferences.appointmentReminders}
                    onCheckedChange={(checked) => setPatientData({
                      ...patientData,
                      preferences: {...patientData.preferences, appointmentReminders: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Lab Result Alerts</h4>
                    <p className="text-sm text-muted-foreground">Be notified when test results are available</p>
                  </div>
                  <Switch 
                    checked={patientData.preferences.labResultAlerts}
                    onCheckedChange={(checked) => setPatientData({
                      ...patientData,
                      preferences: {...patientData.preferences, labResultAlerts: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Medication Reminders</h4>
                    <p className="text-sm text-muted-foreground">Reminders to take your prescribed medications</p>
                  </div>
                  <Switch 
                    checked={patientData.preferences.medicationReminders}
                    onCheckedChange={(checked) => setPatientData({
                      ...patientData,
                      preferences: {...patientData.preferences, medicationReminders: checked}
                    })}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Health Tips</h4>
                    <p className="text-sm text-muted-foreground">Receive personalized health tips and information</p>
                  </div>
                  <Switch 
                    checked={patientData.preferences.healthTips}
                    onCheckedChange={(checked) => setPatientData({
                      ...patientData,
                      preferences: {...patientData.preferences, healthTips: checked}
                    })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Privacy Settings
              </CardTitle>
              <CardDescription>Control how your information is shared and used</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Profile Visibility</Label>
                  <Select 
                    value={patientData.privacy.profileVisibility}
                    onValueChange={(value) => setPatientData({
                      ...patientData,
                      privacy: {...patientData.privacy, profileVisibility: value}
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public - Visible to all healthcare providers</SelectItem>
                      <SelectItem value="limited">Limited - Only assigned healthcare providers</SelectItem>
                      <SelectItem value="private">Private - Only you and primary care provider</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Share Health Data for Analytics</h4>
                    <p className="text-sm text-muted-foreground">
                      Allow anonymized health data to be used for improving healthcare services
                    </p>
                  </div>
                  <Switch 
                    checked={patientData.privacy.shareHealthData}
                    onCheckedChange={(checked) => setPatientData({
                      ...patientData,
                      privacy: {...patientData.privacy, shareHealthData: checked}
                    })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Allow Medical Research Participation</h4>
                    <p className="text-sm text-muted-foreground">
                      Permit invitation to participate in relevant medical research studies
                    </p>
                  </div>
                  <Switch 
                    checked={patientData.privacy.allowResearch}
                    onCheckedChange={(checked) => setPatientData({
                      ...patientData,
                      privacy: {...patientData.privacy, allowResearch: checked}
                    })}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-lg font-medium text-red-600">Data Management</h3>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    Download My Data
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Request Account Deletion
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}