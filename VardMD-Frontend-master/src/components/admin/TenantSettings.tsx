import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Switch } from "../ui/switch";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { 
  Building2, 
  Upload, 
  Palette, 
  Shield, 
  Users, 
  Mail, 
  Phone, 
  Globe,
  Save,
  History,
  Eye,
  EyeOff
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function OrganizationSettings() {
  const [isLoading, setIsLoading] = useState(false);
  
  // Mock data - in real app this would come from API
  const [orgProfile, setOrgProfile] = useState({
    name: "Lagomed Healthcare",
    domain: "lagomed.telemed.ng",
    email: "admin@lagomed.ng",
    phone: "+234 801 234 5678",
    address: "15 Victoria Island, Lagos, Nigeria",
    timezone: "Africa/Lagos",
    logoUrl: ""
  });

  const [brandingSettings, setBrandingSettings] = useState({
    primaryColor: "#1F4880",
    secondaryColor: "#2563eb",
    fontFamily: "Quicksand",
    darkMode: false
  });

  const [securitySettings, setSecuritySettings] = useState({
    enforce2FA: true,
    sessionTimeout: 30,
    passwordMinLength: 8,
    passwordRequireSpecial: true,
    passwordExpiration: 90,
    allowedIPs: ""
  });

  const [auditTrail] = useState([
    {
      id: 1,
      user: "Admin Tunde Adeyemi",
      action: "Updated organization contact email",
      timestamp: "2025-08-28 14:30:00",
      details: "Changed from old@lagomed.ng to admin@lagomed.ng"
    },
    {
      id: 2,
      user: "Admin Tunde Adeyemi", 
      action: "Modified password policy",
      timestamp: "2025-08-25 09:15:00",
      details: "Increased minimum length from 6 to 8 characters"
    },
    {
      id: 3,
      user: "Admin Tunde Adeyemi",
      action: "Updated organization branding",
      timestamp: "2025-08-20 16:45:00",
      details: "Changed primary color scheme"
    }
  ]);

  const handleSaveProfile = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    toast.success("Organization profile updated successfully");
  };

  const handleSaveBranding = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    toast.success("Branding settings updated successfully");
  };

  const handleSaveSecurity = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    toast.success("Security settings updated successfully");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Organization Settings</h1>
        <p className="text-gray-600">Manage your organization's configuration and preferences</p>
      </div>

      <div className="space-y-6">
        {/* Organization Profile */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Organization Profile</CardTitle>
              <CardDescription>Basic information about your healthcare organization</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="org-name">Organization Name</Label>
                  <Input
                    id="org-name"
                    value={orgProfile.name}
                    onChange={(e) => setOrgProfile({...orgProfile, name: e.target.value})}
                    placeholder="Enter organization name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="domain">Domain</Label>
                  <Input
                    id="domain"
                    value={orgProfile.domain}
                    onChange={(e) => setOrgProfile({...orgProfile, domain: e.target.value})}
                    placeholder="yourorg.telemed.ng"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Contact Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      className="pl-10"
                      value={orgProfile.email}
                      onChange={(e) => setOrgProfile({...orgProfile, email: e.target.value})}
                      placeholder="admin@yourorg.ng"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="phone"
                      className="pl-10"
                      value={orgProfile.phone}
                      onChange={(e) => setOrgProfile({...orgProfile, phone: e.target.value})}
                      placeholder="+234 xxx xxx xxxx"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={orgProfile.address}
                  onChange={(e) => setOrgProfile({...orgProfile, address: e.target.value})}
                  placeholder="Enter full address"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="timezone">Timezone</Label>
                <Select value={orgProfile.timezone} onValueChange={(value) => setOrgProfile({...orgProfile, timezone: value})}>
                  <SelectTrigger>
                    <Globe className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Africa/Lagos">Africa/Lagos (WAT)</SelectItem>
                    <SelectItem value="Africa/Abuja">Africa/Abuja (WAT)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Organization Logo</Label>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                    {orgProfile.logoUrl ? (
                      <img src={orgProfile.logoUrl} alt="Logo" className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <Building2 className="h-8 w-8 text-gray-400" />
                    )}
                  </div>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Upload className="h-4 w-4" />
                    Upload Logo
                  </Button>
                </div>
                <p className="text-sm text-gray-500">Recommended: 200x200px, PNG or JPG format</p>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveProfile} disabled={isLoading}>
                  <Save className="h-4 w-4 mr-2" />
                  {isLoading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Branding & Customization */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Branding & Customization</CardTitle>
              <CardDescription>Customize the look and feel of your portal</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="primary-color">Primary Color</Label>
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-10 h-10 rounded border"
                      style={{ backgroundColor: brandingSettings.primaryColor }}
                    />
                    <Input
                      id="primary-color"
                      type="color"
                      value={brandingSettings.primaryColor}
                      onChange={(e) => setBrandingSettings({...brandingSettings, primaryColor: e.target.value})}
                      className="w-20"
                    />
                    <Input
                      value={brandingSettings.primaryColor}
                      onChange={(e) => setBrandingSettings({...brandingSettings, primaryColor: e.target.value})}
                      placeholder="#1F4880"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="secondary-color">Secondary Color</Label>
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-10 h-10 rounded border"
                      style={{ backgroundColor: brandingSettings.secondaryColor }}
                    />
                    <Input
                      id="secondary-color"
                      type="color"
                      value={brandingSettings.secondaryColor}
                      onChange={(e) => setBrandingSettings({...brandingSettings, secondaryColor: e.target.value})}
                      className="w-20"
                    />
                    <Input
                      value={brandingSettings.secondaryColor}
                      onChange={(e) => setBrandingSettings({...brandingSettings, secondaryColor: e.target.value})}
                      placeholder="#2563eb"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="font-family">Font Family</Label>
                <Select value={brandingSettings.fontFamily} onValueChange={(value) => setBrandingSettings({...brandingSettings, fontFamily: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Quicksand">Quicksand (Current)</SelectItem>
                    <SelectItem value="Inter">Inter</SelectItem>
                    <SelectItem value="Roboto">Roboto</SelectItem>
                    <SelectItem value="Open Sans">Open Sans</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Dark Mode Support</Label>
                  <p className="text-sm text-muted-foreground">Enable dark mode theme option</p>
                </div>
                <Switch
                  checked={brandingSettings.darkMode}
                  onCheckedChange={(checked) => setBrandingSettings({...brandingSettings, darkMode: checked})}
                />
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveBranding} disabled={isLoading}>
                  <Save className="h-4 w-4 mr-2" />
                  {isLoading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Security Settings */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Security Policies</CardTitle>
              <CardDescription>Configure security requirements for your organization</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Enforce Two-Factor Authentication</Label>
                  <p className="text-sm text-muted-foreground">Require 2FA for all staff members</p>
                </div>
                <Switch
                  checked={securitySettings.enforce2FA}
                  onCheckedChange={(checked) => setSecuritySettings({...securitySettings, enforce2FA: checked})}
                />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
                <Select 
                  value={securitySettings.sessionTimeout.toString()} 
                  onValueChange={(value) => setSecuritySettings({...securitySettings, sessionTimeout: parseInt(value)})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">1 hour</SelectItem>
                    <SelectItem value="120">2 hours</SelectItem>
                    <SelectItem value="240">4 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Password Policy</h4>
                
                <div className="space-y-2">
                  <Label htmlFor="pwd-length">Minimum Password Length</Label>
                  <Select 
                    value={securitySettings.passwordMinLength.toString()} 
                    onValueChange={(value) => setSecuritySettings({...securitySettings, passwordMinLength: parseInt(value)})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="6">6 characters</SelectItem>
                      <SelectItem value="8">8 characters</SelectItem>
                      <SelectItem value="10">10 characters</SelectItem>
                      <SelectItem value="12">12 characters</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Require Special Characters</Label>
                    <p className="text-sm text-muted-foreground">Passwords must contain special characters</p>
                  </div>
                  <Switch
                    checked={securitySettings.passwordRequireSpecial}
                    onCheckedChange={(checked) => setSecuritySettings({...securitySettings, passwordRequireSpecial: checked})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pwd-expiration">Password Expiration (days)</Label>
                  <Select 
                    value={securitySettings.passwordExpiration.toString()} 
                    onValueChange={(value) => setSecuritySettings({...securitySettings, passwordExpiration: parseInt(value)})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 days</SelectItem>
                      <SelectItem value="60">60 days</SelectItem>
                      <SelectItem value="90">90 days</SelectItem>
                      <SelectItem value="180">6 months</SelectItem>
                      <SelectItem value="365">1 year</SelectItem>
                      <SelectItem value="0">Never</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="allowed-ips">Allowed IP Ranges (Optional)</Label>
                <Textarea
                  id="allowed-ips"
                  value={securitySettings.allowedIPs}
                  onChange={(e) => setSecuritySettings({...securitySettings, allowedIPs: e.target.value})}
                  placeholder="192.168.1.0/24&#10;10.0.0.0/8"
                  rows={3}
                />
                <p className="text-sm text-muted-foreground">Leave empty to allow access from any IP. One range per line.</p>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveSecurity} disabled={isLoading}>
                  <Save className="h-4 w-4 mr-2" />
                  {isLoading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Audit Trail */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Settings Audit Trail</CardTitle>
              <CardDescription>Track all changes made to organization settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {auditTrail.map((entry) => (
                  <div key={entry.id} className="flex items-start space-x-3 p-4 border rounded-lg">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-gray-900">{entry.action}</p>
                        <Badge variant="outline">{new Date(entry.timestamp).toLocaleDateString('en-NG')}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">by {entry.user}</p>
                      <p className="text-sm text-gray-500 mt-1">{entry.details}</p>
                      <p className="text-xs text-gray-400 mt-2">{entry.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}