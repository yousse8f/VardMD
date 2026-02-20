import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Switch } from "../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  ArrowLeft,
  Building2, 
  Globe,
  Palette,
  Clock,
  Upload,
  Save,
  RotateCcw,
  Eye,
  Phone,
  Mail,
  MapPin,
  Users,
  Stethoscope,
  Settings
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface GeneralSettingsProps {
  onBack: () => void;
}

export function GeneralSettings({ onBack }: GeneralSettingsProps) {
  const [activeTab, setActiveTab] = useState("profile");
  const [hasChanges, setHasChanges] = useState(false);
  
  // Organization Profile State
  const [orgProfile, setOrgProfile] = useState({
    name: "Lagos General Hospital",
    address: "Plot 123, Victoria Island\nLagos State, Nigeria",
    country: "Nigeria",
    state: "Lagos",
    city: "Lagos",
    email: "admin@lagosgeneral.ng",
    phone: "+234 901 234 5678",
    website: "https://lagosgeneral.ng",
    specialty: "General Hospital",
    establishedYear: "1985",
    licenseNumber: "LGH-2025-0001",
    logoUrl: ""
  });

  // Consultation Defaults State
  const [consultationDefaults, setConsultationDefaults] = useState({
    defaultMode: "in-person",
    consultationDuration: 30,
    gracePeriod: 15,
    autoFollowup: true,
    followupDays: 7,
    enableTelemed: true,
    enableInPerson: true,
    enableWard: true,
    workingHours: {
      start: "08:00",
      end: "18:00",
      days: ["monday", "tuesday", "wednesday", "thursday", "friday"]
    }
  });

  // Branding State
  const [branding, setBranding] = useState({
    primaryColor: "#1F4880",
    secondaryColor: "#10B981",
    accentColor: "#F59E0B",
    darkMode: false,
    fontFamily: "Quicksand",
    logoPosition: "left",
    showBrandingOnReports: true,
    customCSS: ""
  });

  // System Settings State
  const [systemSettings, setSystemSettings] = useState({
    timezone: "Africa/Lagos",
    language: "en-NG",
    dateFormat: "dd/MM/yyyy",
    timeFormat: "24h",
    currency: "NGN",
    fiscalYearStart: "January",
    weekStart: "monday",
    autoBackup: true,
    backupFrequency: "daily",
    maintenanceWindow: "02:00-04:00"
  });

  const nigerianStates = [
    "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", 
    "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", 
    "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", 
    "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", 
    "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara", "FCT"
  ];

  const hospitalSpecialties = [
    "General Hospital",
    "Specialized Hospital", 
    "Teaching Hospital",
    "Federal Medical Centre",
    "Specialist Hospital",
    "Orthopedic Hospital",
    "Psychiatric Hospital",
    "Maternity Hospital",
    "Pediatric Hospital",
    "Eye Hospital",
    "Dental Hospital",
    "Cancer Centre"
  ];

  const handleSave = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success("Settings saved successfully");
      setHasChanges(false);
    } catch (error) {
      toast.error("Failed to save settings. Please try again.");
    }
  };

  const handleReset = () => {
    // Reset to original values
    toast.info("Settings reset to last saved state");
    setHasChanges(false);
  };

  const handlePreview = () => {
    toast.info("Preview functionality would show how the portal looks with current settings");
  };

  const markAsChanged = () => {
    if (!hasChanges) setHasChanges(true);
  };

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <div className="h-6 w-px bg-gray-300" />
              <div>
                <h3 className="font-medium">General Settings</h3>
                <p className="text-sm text-gray-500">Hospital profile, branding, and system preferences</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {hasChanges && (
                <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                  Unsaved Changes
                </Badge>
              )}
              <Button variant="outline" onClick={handlePreview} className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Preview
              </Button>
              <Button variant="outline" onClick={handleReset} disabled={!hasChanges}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
              <Button onClick={handleSave} disabled={!hasChanges} className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Settings Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            Hospital Profile
          </TabsTrigger>
          <TabsTrigger value="consultation" className="flex items-center gap-2">
            <Stethoscope className="h-4 w-4" />
            Consultations
          </TabsTrigger>
          <TabsTrigger value="branding" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            Branding
          </TabsTrigger>
          <TabsTrigger value="system" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            System
          </TabsTrigger>
        </TabsList>

        {/* Hospital Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>Your hospital's core identity and contact details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="hospital-name">Hospital Name *</Label>
                  <Input 
                    id="hospital-name"
                    value={orgProfile.name}
                    onChange={(e) => {
                      setOrgProfile({...orgProfile, name: e.target.value});
                      markAsChanged();
                    }}
                    placeholder="Enter hospital name"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="established-year">Established Year</Label>
                    <Input 
                      id="established-year"
                      value={orgProfile.establishedYear}
                      onChange={(e) => {
                        setOrgProfile({...orgProfile, establishedYear: e.target.value});
                        markAsChanged();
                      }}
                      placeholder="e.g., 1985"
                    />
                  </div>
                  <div>
                    <Label htmlFor="license-number">License Number</Label>
                    <Input 
                      id="license-number"
                      value={orgProfile.licenseNumber}
                      onChange={(e) => {
                        setOrgProfile({...orgProfile, licenseNumber: e.target.value});
                        markAsChanged();
                      }}
                      placeholder="Hospital license number"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="specialty">Hospital Type</Label>
                  <Select 
                    value={orgProfile.specialty} 
                    onValueChange={(value) => {
                      setOrgProfile({...orgProfile, specialty: value});
                      markAsChanged();
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select hospital type" />
                    </SelectTrigger>
                    <SelectContent>
                      {hospitalSpecialties.map((specialty) => (
                        <SelectItem key={specialty} value={specialty}>{specialty}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="address">Address *</Label>
                  <Textarea 
                    id="address"
                    value={orgProfile.address}
                    onChange={(e) => {
                      setOrgProfile({...orgProfile, address: e.target.value});
                      markAsChanged();
                    }}
                    placeholder="Enter full hospital address"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Select 
                      value={orgProfile.country} 
                      onValueChange={(value) => {
                        setOrgProfile({...orgProfile, country: value});
                        markAsChanged();
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Nigeria">Nigeria</SelectItem>
                        <SelectItem value="Ghana">Ghana</SelectItem>
                        <SelectItem value="Kenya">Kenya</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Select 
                      value={orgProfile.state} 
                      onValueChange={(value) => {
                        setOrgProfile({...orgProfile, state: value});
                        markAsChanged();
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {nigerianStates.map((state) => (
                          <SelectItem key={state} value={state}>{state}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input 
                      id="city"
                      value={orgProfile.city}
                      onChange={(e) => {
                        setOrgProfile({...orgProfile, city: e.target.value});
                        markAsChanged();
                      }}
                      placeholder="City"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>How patients and staff can reach your hospital</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="email">Primary Email *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input 
                      id="email"
                      type="email"
                      className="pl-10"
                      value={orgProfile.email}
                      onChange={(e) => {
                        setOrgProfile({...orgProfile, email: e.target.value});
                        markAsChanged();
                      }}
                      placeholder="admin@hospital.ng"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone">Primary Phone *</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input 
                      id="phone"
                      type="tel"
                      className="pl-10"
                      value={orgProfile.phone}
                      onChange={(e) => {
                        setOrgProfile({...orgProfile, phone: e.target.value});
                        markAsChanged();
                      }}
                      placeholder="+234 901 234 5678"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="website">Website</Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input 
                      id="website"
                      type="url"
                      className="pl-10"
                      value={orgProfile.website}
                      onChange={(e) => {
                        setOrgProfile({...orgProfile, website: e.target.value});
                        markAsChanged();
                      }}
                      placeholder="https://hospital.ng"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="logo">Hospital Logo</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">
                      Drop your logo here or click to browse
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Recommended: 200x80px, PNG or SVG format
                    </p>
                    <Button variant="outline" size="sm" className="mt-2">
                      Choose File
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Consultation Defaults Tab */}
        <TabsContent value="consultation" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Consultation Modes</CardTitle>
                <CardDescription>Configure available consultation types and defaults</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Default Consultation Mode</Label>
                  <Select 
                    value={consultationDefaults.defaultMode} 
                    onValueChange={(value) => {
                      setConsultationDefaults({...consultationDefaults, defaultMode: value});
                      markAsChanged();
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="telemedicine">Telemedicine</SelectItem>
                      <SelectItem value="in-person">In-Person</SelectItem>
                      <SelectItem value="ward">Ward Visit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="enable-telemed">Enable Telemedicine</Label>
                      <p className="text-sm text-gray-500">Allow video consultations</p>
                    </div>
                    <Switch 
                      id="enable-telemed"
                      checked={consultationDefaults.enableTelemed}
                      onCheckedChange={(checked) => {
                        setConsultationDefaults({...consultationDefaults, enableTelemed: checked});
                        markAsChanged();
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="enable-inperson">Enable In-Person</Label>
                      <p className="text-sm text-gray-500">Allow physical consultations</p>
                    </div>
                    <Switch 
                      id="enable-inperson"
                      checked={consultationDefaults.enableInPerson}
                      onCheckedChange={(checked) => {
                        setConsultationDefaults({...consultationDefaults, enableInPerson: checked});
                        markAsChanged();
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="enable-ward">Enable Ward Visits</Label>
                      <p className="text-sm text-gray-500">Allow bedside consultations</p>
                    </div>
                    <Switch 
                      id="enable-ward"
                      checked={consultationDefaults.enableWard}
                      onCheckedChange={(checked) => {
                        setConsultationDefaults({...consultationDefaults, enableWard: checked});
                        markAsChanged();
                      }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Timing & Follow-up</CardTitle>
                <CardDescription>Set default consultation durations and follow-up rules</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="consultation-duration">Default Duration (minutes)</Label>
                    <Input 
                      id="consultation-duration"
                      type="number"
                      value={consultationDefaults.consultationDuration}
                      onChange={(e) => {
                        setConsultationDefaults({...consultationDefaults, consultationDuration: parseInt(e.target.value)});
                        markAsChanged();
                      }}
                      min="15"
                      max="120"
                      step="15"
                    />
                  </div>
                  <div>
                    <Label htmlFor="grace-period">Grace Period (minutes)</Label>
                    <Input 
                      id="grace-period"
                      type="number"
                      value={consultationDefaults.gracePeriod}
                      onChange={(e) => {
                        setConsultationDefaults({...consultationDefaults, gracePeriod: parseInt(e.target.value)});
                        markAsChanged();
                      }}
                      min="5"
                      max="60"
                      step="5"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auto-followup">Enable Auto Follow-up</Label>
                    <p className="text-sm text-gray-500">Automatically schedule follow-up appointments</p>
                  </div>
                  <Switch 
                    id="auto-followup"
                    checked={consultationDefaults.autoFollowup}
                    onCheckedChange={(checked) => {
                      setConsultationDefaults({...consultationDefaults, autoFollowup: checked});
                      markAsChanged();
                    }}
                  />
                </div>

                {consultationDefaults.autoFollowup && (
                  <div>
                    <Label htmlFor="followup-days">Default Follow-up (days)</Label>
                    <Input 
                      id="followup-days"
                      type="number"
                      value={consultationDefaults.followupDays}
                      onChange={(e) => {
                        setConsultationDefaults({...consultationDefaults, followupDays: parseInt(e.target.value)});
                        markAsChanged();
                      }}
                      min="1"
                      max="90"
                    />
                  </div>
                )}

                <div>
                  <Label>Working Hours</Label>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <div>
                      <Label htmlFor="work-start" className="text-sm">Start Time</Label>
                      <Input 
                        id="work-start"
                        type="time"
                        value={consultationDefaults.workingHours.start}
                        onChange={(e) => {
                          setConsultationDefaults({
                            ...consultationDefaults, 
                            workingHours: {...consultationDefaults.workingHours, start: e.target.value}
                          });
                          markAsChanged();
                        }}
                      />
                    </div>
                    <div>
                      <Label htmlFor="work-end" className="text-sm">End Time</Label>
                      <Input 
                        id="work-end"
                        type="time"
                        value={consultationDefaults.workingHours.end}
                        onChange={(e) => {
                          setConsultationDefaults({
                            ...consultationDefaults, 
                            workingHours: {...consultationDefaults.workingHours, end: e.target.value}
                          });
                          markAsChanged();
                        }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Branding Tab */}
        <TabsContent value="branding" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Color Scheme</CardTitle>
                <CardDescription>Customize your hospital's brand colors</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label htmlFor="primary-color">Primary Color</Label>
                    <div className="flex items-center gap-3">
                      <Input 
                        id="primary-color"
                        type="color"
                        value={branding.primaryColor}
                        onChange={(e) => {
                          setBranding({...branding, primaryColor: e.target.value});
                          markAsChanged();
                        }}
                        className="w-20 h-10 p-1"
                      />
                      <Input 
                        value={branding.primaryColor}
                        onChange={(e) => {
                          setBranding({...branding, primaryColor: e.target.value});
                          markAsChanged();
                        }}
                        className="flex-1"
                        placeholder="#1F4880"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="secondary-color">Secondary Color</Label>
                    <div className="flex items-center gap-3">
                      <Input 
                        id="secondary-color"
                        type="color"
                        value={branding.secondaryColor}
                        onChange={(e) => {
                          setBranding({...branding, secondaryColor: e.target.value});
                          markAsChanged();
                        }}
                        className="w-20 h-10 p-1"
                      />
                      <Input 
                        value={branding.secondaryColor}
                        onChange={(e) => {
                          setBranding({...branding, secondaryColor: e.target.value});
                          markAsChanged();
                        }}
                        className="flex-1"
                        placeholder="#10B981"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="accent-color">Accent Color</Label>
                    <div className="flex items-center gap-3">
                      <Input 
                        id="accent-color"
                        type="color"
                        value={branding.accentColor}
                        onChange={(e) => {
                          setBranding({...branding, accentColor: e.target.value});
                          markAsChanged();
                        }}
                        className="w-20 h-10 p-1"
                      />
                      <Input 
                        value={branding.accentColor}
                        onChange={(e) => {
                          setBranding({...branding, accentColor: e.target.value});
                          markAsChanged();
                        }}
                        className="flex-1"
                        placeholder="#F59E0B"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <Label>Font Family</Label>
                  <Select 
                    value={branding.fontFamily} 
                    onValueChange={(value) => {
                      setBranding({...branding, fontFamily: value});
                      markAsChanged();
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Quicksand">Quicksand (Default)</SelectItem>
                      <SelectItem value="Inter">Inter</SelectItem>
                      <SelectItem value="Montserrat">Montserrat</SelectItem>
                      <SelectItem value="Lato">Lato</SelectItem>
                      <SelectItem value="Open Sans">Open Sans</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="dark-mode">Dark Mode</Label>
                    <p className="text-sm text-gray-500">Enable dark theme</p>
                  </div>
                  <Switch 
                    id="dark-mode"
                    checked={branding.darkMode}
                    onCheckedChange={(checked) => {
                      setBranding({...branding, darkMode: checked});
                      markAsChanged();
                    }}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Brand Preview</CardTitle>
                <CardDescription>See how your branding will appear</CardDescription>
              </CardHeader>
              <CardContent>
                <div 
                  className="border rounded-lg p-6 space-y-4"
                  style={{ 
                    backgroundColor: branding.darkMode ? '#1f2937' : '#ffffff',
                    color: branding.darkMode ? '#ffffff' : '#000000',
                    fontFamily: branding.fontFamily
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: branding.primaryColor }}
                    >
                      <Building2 className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold" style={{ color: branding.primaryColor }}>
                        {orgProfile.name}
                      </h3>
                      <p className="text-sm opacity-75">EMR Portal</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <button 
                      className="w-full p-2 rounded text-white font-medium"
                      style={{ backgroundColor: branding.primaryColor }}
                    >
                      Primary Button
                    </button>
                    <button 
                      className="w-full p-2 rounded font-medium border"
                      style={{ 
                        borderColor: branding.secondaryColor,
                        color: branding.secondaryColor 
                      }}
                    >
                      Secondary Button
                    </button>
                    <div 
                      className="p-2 rounded text-sm"
                      style={{ 
                        backgroundColor: branding.accentColor + '20',
                        color: branding.accentColor 
                      }}
                    >
                      Accent notification
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* System Tab */}
        <TabsContent value="system" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Regional Settings</CardTitle>
                <CardDescription>Configure timezone, language, and formatting preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Timezone</Label>
                  <Select 
                    value={systemSettings.timezone} 
                    onValueChange={(value) => {
                      setSystemSettings({...systemSettings, timezone: value});
                      markAsChanged();
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Africa/Lagos">West Africa Time (Lagos)</SelectItem>
                      <SelectItem value="Africa/Abuja">West Africa Time (Abuja)</SelectItem>
                      <SelectItem value="Africa/Cairo">Egypt Standard Time</SelectItem>
                      <SelectItem value="Africa/Nairobi">East Africa Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Language & Locale</Label>
                  <Select 
                    value={systemSettings.language} 
                    onValueChange={(value) => {
                      setSystemSettings({...systemSettings, language: value});
                      markAsChanged();
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en-NG">English (Nigeria)</SelectItem>
                      <SelectItem value="en-US">English (US)</SelectItem>
                      <SelectItem value="en-GB">English (UK)</SelectItem>
                      <SelectItem value="fr-FR">French</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Date Format</Label>
                    <Select 
                      value={systemSettings.dateFormat} 
                      onValueChange={(value) => {
                        setSystemSettings({...systemSettings, dateFormat: value});
                        markAsChanged();
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dd/MM/yyyy">DD/MM/YYYY</SelectItem>
                        <SelectItem value="MM/dd/yyyy">MM/DD/YYYY</SelectItem>
                        <SelectItem value="yyyy-MM-dd">YYYY-MM-DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Time Format</Label>
                    <Select 
                      value={systemSettings.timeFormat} 
                      onValueChange={(value) => {
                        setSystemSettings({...systemSettings, timeFormat: value});
                        markAsChanged();
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="24h">24 Hour</SelectItem>
                        <SelectItem value="12h">12 Hour (AM/PM)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>Currency</Label>
                  <Select 
                    value={systemSettings.currency} 
                    onValueChange={(value) => {
                      setSystemSettings({...systemSettings, currency: value});
                      markAsChanged();
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="NGN">Nigerian Naira (₦)</SelectItem>
                      <SelectItem value="USD">US Dollar ($)</SelectItem>
                      <SelectItem value="EUR">Euro (€)</SelectItem>
                      <SelectItem value="GBP">British Pound (£)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Maintenance</CardTitle>
                <CardDescription>Configure backup and maintenance settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auto-backup">Automatic Backup</Label>
                    <p className="text-sm text-gray-500">Enable scheduled backups</p>
                  </div>
                  <Switch 
                    id="auto-backup"
                    checked={systemSettings.autoBackup}
                    onCheckedChange={(checked) => {
                      setSystemSettings({...systemSettings, autoBackup: checked});
                      markAsChanged();
                    }}
                  />
                </div>

                {systemSettings.autoBackup && (
                  <div>
                    <Label>Backup Frequency</Label>
                    <Select 
                      value={systemSettings.backupFrequency} 
                      onValueChange={(value) => {
                        setSystemSettings({...systemSettings, backupFrequency: value});
                        markAsChanged();
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Every Hour</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div>
                  <Label>Maintenance Window</Label>
                  <Input 
                    value={systemSettings.maintenanceWindow}
                    onChange={(e) => {
                      setSystemSettings({...systemSettings, maintenanceWindow: e.target.value});
                      markAsChanged();
                    }}
                    placeholder="e.g., 02:00-04:00"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Time window for system maintenance (24-hour format)
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Fiscal Year Start</Label>
                    <Select 
                      value={systemSettings.fiscalYearStart} 
                      onValueChange={(value) => {
                        setSystemSettings({...systemSettings, fiscalYearStart: value});
                        markAsChanged();
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="January">January</SelectItem>
                        <SelectItem value="April">April</SelectItem>
                        <SelectItem value="July">July</SelectItem>
                        <SelectItem value="October">October</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Week Starts On</Label>
                    <Select 
                      value={systemSettings.weekStart} 
                      onValueChange={(value) => {
                        setSystemSettings({...systemSettings, weekStart: value});
                        markAsChanged();
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sunday">Sunday</SelectItem>
                        <SelectItem value="monday">Monday</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}