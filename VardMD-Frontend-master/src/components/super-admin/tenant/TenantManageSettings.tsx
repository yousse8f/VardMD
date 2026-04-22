import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Switch } from "../../ui/switch";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { 
  ArrowLeft,
  Save,
  RefreshCw,
  Settings,
  Shield,
  Globe,
  Users,
  Database,
  Bell,
  Lock,
  AlertTriangle,
  CheckCircle,
  Mail,
  Phone,
  MapPin,
  Building,
  Calendar,
  CreditCard
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";

interface TenantManageSettingsProps {
  tenant: any;
  onClose: () => void;
}

export function TenantManageSettings({ tenant, onClose }: TenantManageSettingsProps) {
  const [tenantSettings, setTenantSettings] = useState({
    general: {
      name: 'Lagos University Teaching Hospital',
      domain: 'luth.emr.ng',
      contact: 'Dr. Adebayo Ogundimu',
      email: 'admin@luth.edu.ng',
      phone: '+234-1-5851625',
      address: 'Idi-Araba, Lagos State, Nigeria',
      timezone: 'Africa/Lagos',
      language: 'en',
      currency: 'NGN'
    },
    subscription: {
      plan: 'Enterprise',
      status: 'active',
      userLimit: 1500,
      storageLimit: 5000, // GB
      apiLimit: 100000,
      renewalDate: '2025-12-15',
      autoRenewal: true
    },
    security: {
      twoFactorRequired: true,
      passwordExpiry: 90,
      sessionTimeout: 30,
      ipWhitelist: true,
      auditLogging: true,
      dataEncryption: true,
      backupEnabled: true,
      backupFrequency: 'daily'
    },
    features: {
      telemedicine: true,
      emr: true,
      labIntegration: true,
      pharmacyManagement: true,
      billingModule: true,
      reportsAnalytics: true,
      mobileApp: true,
      apiAccess: true
    },
    notifications: {
      systemAlerts: true,
      billingNotifications: true,
      securityAlerts: true,
      maintenanceNotices: true,
      emailNotifications: true,
      smsNotifications: false,
      webhookUrl: ''
    },
    compliance: {
      hipaaCompliant: true,
      gdprCompliant: true,
      ndprCompliant: true,
      dataRetentionPeriod: 7, // years
      privacyPolicy: 'https://luth.edu.ng/privacy',
      termsOfService: 'https://luth.edu.ng/terms'
    }
  });

  const handleSave = () => {
    // Implementation for saving settings
    console.log('Saving tenant settings:', tenantSettings);
  };

  const handleReset = () => {
    // Implementation for resetting to default settings
    console.log('Resetting tenant settings');
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={onClose}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">Tenant Settings</h1>
            <p className="text-gray-600">{tenant?.name || 'Unknown Tenant'} - Configuration Management</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleReset}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Settings Tabs */}
      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="subscription">Subscription</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building className="h-5 w-5" />
                <span>General Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Organization Name</Label>
                  <Input
                    id="name"
                    value={tenantSettings.general.name}
                    onChange={(e) => setTenantSettings(prev => ({
                      ...prev,
                      general: { ...prev.general, name: e.target.value }
                    }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="domain">Domain</Label>
                  <Input
                    id="domain"
                    value={tenantSettings.general.domain}
                    onChange={(e) => setTenantSettings(prev => ({
                      ...prev,
                      general: { ...prev.general, domain: e.target.value }
                    }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact">Primary Contact</Label>
                  <Input
                    id="contact"
                    value={tenantSettings.general.contact}
                    onChange={(e) => setTenantSettings(prev => ({
                      ...prev,
                      general: { ...prev.general, contact: e.target.value }
                    }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={tenantSettings.general.email}
                    onChange={(e) => setTenantSettings(prev => ({
                      ...prev,
                      general: { ...prev.general, email: e.target.value }
                    }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={tenantSettings.general.phone}
                    onChange={(e) => setTenantSettings(prev => ({
                      ...prev,
                      general: { ...prev.general, phone: e.target.value }
                    }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select
                    value={tenantSettings.general.timezone}
                    onValueChange={(value) => setTenantSettings(prev => ({
                      ...prev,
                      general: { ...prev.general, timezone: value }
                    }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Africa/Lagos">Africa/Lagos (WAT)</SelectItem>
                      <SelectItem value="Africa/Accra">Africa/Accra (GMT)</SelectItem>
                      <SelectItem value="Africa/Nairobi">Africa/Nairobi (EAT)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={tenantSettings.general.address}
                  onChange={(e) => setTenantSettings(prev => ({
                    ...prev,
                    general: { ...prev.general, address: e.target.value }
                  }))}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Subscription Settings */}
        <TabsContent value="subscription">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5" />
                <span>Subscription Management</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Current Plan</Label>
                  <Select
                    value={tenantSettings.subscription.plan}
                    onValueChange={(value) => setTenantSettings(prev => ({
                      ...prev,
                      subscription: { ...prev.subscription, plan: value }
                    }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Basic">Basic - ₦25,000/month</SelectItem>
                      <SelectItem value="Professional">Professional - ₦85,000/month</SelectItem>
                      <SelectItem value="Enterprise">Enterprise - ₦125,000/month</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Status</Label>
                  <div className="flex items-center space-x-2">
                    <Badge className="bg-green-100 text-green-800">
                      {tenantSettings.subscription.status}
                    </Badge>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="userLimit">User Limit</Label>
                  <Input
                    id="userLimit"
                    type="number"
                    value={tenantSettings.subscription.userLimit}
                    onChange={(e) => setTenantSettings(prev => ({
                      ...prev,
                      subscription: { ...prev.subscription, userLimit: parseInt(e.target.value) }
                    }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="storageLimit">Storage Limit (GB)</Label>
                  <Input
                    id="storageLimit"
                    type="number"
                    value={tenantSettings.subscription.storageLimit}
                    onChange={(e) => setTenantSettings(prev => ({
                      ...prev,
                      subscription: { ...prev.subscription, storageLimit: parseInt(e.target.value) }
                    }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apiLimit">API Calls Limit</Label>
                  <Input
                    id="apiLimit"
                    type="number"
                    value={tenantSettings.subscription.apiLimit}
                    onChange={(e) => setTenantSettings(prev => ({
                      ...prev,
                      subscription: { ...prev.subscription, apiLimit: parseInt(e.target.value) }
                    }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="renewalDate">Renewal Date</Label>
                  <Input
                    id="renewalDate"
                    type="date"
                    value={tenantSettings.subscription.renewalDate}
                    onChange={(e) => setTenantSettings(prev => ({
                      ...prev,
                      subscription: { ...prev.subscription, renewalDate: e.target.value }
                    }))}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  checked={tenantSettings.subscription.autoRenewal}
                  onCheckedChange={(checked) => setTenantSettings(prev => ({
                    ...prev,
                    subscription: { ...prev.subscription, autoRenewal: checked }
                  }))}
                />
                <Label>Auto-renewal enabled</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Security Configuration</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Two-Factor Authentication</Label>
                      <p className="text-sm text-gray-500">Require 2FA for all users</p>
                    </div>
                    <Switch
                      checked={tenantSettings.security.twoFactorRequired}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        security: { ...prev.security, twoFactorRequired: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>IP Whitelist</Label>
                      <p className="text-sm text-gray-500">Restrict access to specific IPs</p>
                    </div>
                    <Switch
                      checked={tenantSettings.security.ipWhitelist}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        security: { ...prev.security, ipWhitelist: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Audit Logging</Label>
                      <p className="text-sm text-gray-500">Log all user activities</p>
                    </div>
                    <Switch
                      checked={tenantSettings.security.auditLogging}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        security: { ...prev.security, auditLogging: checked }
                      }))}
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="passwordExpiry">Password Expiry (days)</Label>
                    <Input
                      id="passwordExpiry"
                      type="number"
                      value={tenantSettings.security.passwordExpiry}
                      onChange={(e) => setTenantSettings(prev => ({
                        ...prev,
                        security: { ...prev.security, passwordExpiry: parseInt(e.target.value) }
                      }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                    <Input
                      id="sessionTimeout"
                      type="number"
                      value={tenantSettings.security.sessionTimeout}
                      onChange={(e) => setTenantSettings(prev => ({
                        ...prev,
                        security: { ...prev.security, sessionTimeout: parseInt(e.target.value) }
                      }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Backup Frequency</Label>
                    <Select
                      value={tenantSettings.security.backupFrequency}
                      onValueChange={(value) => setTenantSettings(prev => ({
                        ...prev,
                        security: { ...prev.security, backupFrequency: value }
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Hourly</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Features Settings */}
        <TabsContent value="features">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="h-5 w-5" />
                <span>Feature Management</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Telemedicine</Label>
                      <p className="text-sm text-gray-500">Video consultations and remote care</p>
                    </div>
                    <Switch
                      checked={tenantSettings.features.telemedicine}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        features: { ...prev.features, telemedicine: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>EMR System</Label>
                      <p className="text-sm text-gray-500">Electronic medical records</p>
                    </div>
                    <Switch
                      checked={tenantSettings.features.emr}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        features: { ...prev.features, emr: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Lab Integration</Label>
                      <p className="text-sm text-gray-500">Laboratory and imaging results</p>
                    </div>
                    <Switch
                      checked={tenantSettings.features.labIntegration}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        features: { ...prev.features, labIntegration: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Pharmacy Management</Label>
                      <p className="text-sm text-gray-500">Medication and inventory tracking</p>
                    </div>
                    <Switch
                      checked={tenantSettings.features.pharmacyManagement}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        features: { ...prev.features, pharmacyManagement: checked }
                      }))}
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Billing Module</Label>
                      <p className="text-sm text-gray-500">Patient billing and invoicing</p>
                    </div>
                    <Switch
                      checked={tenantSettings.features.billingModule}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        features: { ...prev.features, billingModule: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Reports & Analytics</Label>
                      <p className="text-sm text-gray-500">Business intelligence and reporting</p>
                    </div>
                    <Switch
                      checked={tenantSettings.features.reportsAnalytics}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        features: { ...prev.features, reportsAnalytics: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Mobile App</Label>
                      <p className="text-sm text-gray-500">iOS and Android applications</p>
                    </div>
                    <Switch
                      checked={tenantSettings.features.mobileApp}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        features: { ...prev.features, mobileApp: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>API Access</Label>
                      <p className="text-sm text-gray-500">Third-party integrations</p>
                    </div>
                    <Switch
                      checked={tenantSettings.features.apiAccess}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        features: { ...prev.features, apiAccess: checked }
                      }))}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Settings */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>Notification Preferences</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>System Alerts</Label>
                      <p className="text-sm text-gray-500">Platform maintenance and updates</p>
                    </div>
                    <Switch
                      checked={tenantSettings.notifications.systemAlerts}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, systemAlerts: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Billing Notifications</Label>
                      <p className="text-sm text-gray-500">Invoice and payment reminders</p>
                    </div>
                    <Switch
                      checked={tenantSettings.notifications.billingNotifications}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, billingNotifications: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Security Alerts</Label>
                      <p className="text-sm text-gray-500">Suspicious activity and breaches</p>
                    </div>
                    <Switch
                      checked={tenantSettings.notifications.securityAlerts}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, securityAlerts: checked }
                      }))}
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-gray-500">Receive notifications via email</p>
                    </div>
                    <Switch
                      checked={tenantSettings.notifications.emailNotifications}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, emailNotifications: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>SMS Notifications</Label>
                      <p className="text-sm text-gray-500">Receive notifications via SMS</p>
                    </div>
                    <Switch
                      checked={tenantSettings.notifications.smsNotifications}
                      onCheckedChange={(checked) => setTenantSettings(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, smsNotifications: checked }
                      }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="webhookUrl">Webhook URL</Label>
                    <Input
                      id="webhookUrl"
                      type="url"
                      placeholder="https://your-system.com/webhook"
                      value={tenantSettings.notifications.webhookUrl}
                      onChange={(e) => setTenantSettings(prev => ({
                        ...prev,
                        notifications: { ...prev.notifications, webhookUrl: e.target.value }
                      }))}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Compliance Settings */}
        <TabsContent value="compliance">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lock className="h-5 w-5" />
                <span>Compliance & Privacy</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>HIPAA Compliance</Label>
                      <p className="text-sm text-gray-500">Health Insurance Portability</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Badge className="bg-green-100 text-green-800">Compliant</Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>GDPR Compliance</Label>
                      <p className="text-sm text-gray-500">General Data Protection Regulation</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Badge className="bg-green-100 text-green-800">Compliant</Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>NDPR Compliance</Label>
                      <p className="text-sm text-gray-500">Nigeria Data Protection Regulation</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Badge className="bg-green-100 text-green-800">Compliant</Badge>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="dataRetention">Data Retention Period (years)</Label>
                    <Input
                      id="dataRetention"
                      type="number"
                      value={tenantSettings.compliance.dataRetentionPeriod}
                      onChange={(e) => setTenantSettings(prev => ({
                        ...prev,
                        compliance: { ...prev.compliance, dataRetentionPeriod: parseInt(e.target.value) }
                      }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="privacyPolicy">Privacy Policy URL</Label>
                    <Input
                      id="privacyPolicy"
                      type="url"
                      value={tenantSettings.compliance.privacyPolicy}
                      onChange={(e) => setTenantSettings(prev => ({
                        ...prev,
                        compliance: { ...prev.compliance, privacyPolicy: e.target.value }
                      }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="termsOfService">Terms of Service URL</Label>
                    <Input
                      id="termsOfService"
                      type="url"
                      value={tenantSettings.compliance.termsOfService}
                      onChange={(e) => setTenantSettings(prev => ({
                        ...prev,
                        compliance: { ...prev.compliance, termsOfService: e.target.value }
                      }))}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}