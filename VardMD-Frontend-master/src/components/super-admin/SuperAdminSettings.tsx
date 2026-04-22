import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Switch } from "../ui/switch";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Settings,
  Shield,
  Bell,
  Database,
  Mail,
  Globe,
  CreditCard,
  Users,
  Key,
  Server,
  AlertTriangle,
  CheckCircle,
  Save,
  RefreshCw
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function SuperAdminSettings() {
  const [platformSettings, setPlatformSettings] = useState({
    platformName: 'VardMD',
    platformVersion: '2.1.0',
    maintenanceMode: false,
    registrationEnabled: true,
    maxTenantsPerPlan: {
      basic: 5,
      pro: 20,
      enterprise: 100
    },
    defaultTrialDays: 14,
    supportEmail: 'support@vardmd.com',
    billingEmail: 'billing@vardmd.com'
  });

  const [securitySettings, setSecuritySettings] = useState({
    passwordMinLength: 8,
    passwordRequireSpecial: true,
    sessionTimeout: 480, // minutes
    maxLoginAttempts: 5,
    twoFactorRequired: false,
    ipWhitelisting: false,
    auditLogRetention: 90, // days
    encryptionLevel: 'AES-256'
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    slackIntegration: false,
    webhookUrl: '',
    criticalAlerts: true,
    billingAlerts: true,
    systemAlerts: true,
    tenantAlerts: true
  });

  const [billingSettings, setBillingSettings] = useState({
    currency: 'NGN',
    taxRate: 7.5,
    invoicePrefix: 'VRD',
    paymentGateway: 'paystack',
    autoRetryPayments: true,
    dunningEnabled: true,
    gracePeriodDays: 7,
    autoSuspendDays: 30
  });

  const [systemHealth, setSystemHealth] = useState({
    dbConnections: 98,
    apiResponseTime: 142, // ms
    uptime: 99.97,
    activeUsers: 2847,
    diskUsage: 68,
    memoryUsage: 45,
    cpuUsage: 32
  });

  const handlePlatformSettingChange = (key: string, value: any) => {
    setPlatformSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSecuritySettingChange = (key: string, value: any) => {
    setSecuritySettings(prev => ({ ...prev, [key]: value }));
  };

  const handleNotificationSettingChange = (key: string, value: any) => {
    setNotificationSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleBillingSettingChange = (key: string, value: any) => {
    setBillingSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSaveSettings = (section: string) => {
    toast.success(`${section} settings saved successfully`);
  };

  const handleTestNotification = () => {
    toast.success("Test notification sent successfully");
  };

  const handleSystemRestart = () => {
    toast.success("System restart scheduled for next maintenance window");
  };

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Super Admin Settings</h1>
          <p className="text-muted-foreground">Platform configuration and system management</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={handleTestNotification}>
            <Bell className="h-4 w-4 mr-2" />
            Test Alerts
          </Button>
          <Button variant="outline" onClick={handleSystemRestart}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Schedule Restart
          </Button>
        </div>
      </div>

      <Tabs defaultValue="platform" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="platform">Platform</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="platform" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Platform Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="platformName">Platform Name</Label>
                  <Input
                    id="platformName"
                    value={platformSettings.platformName}
                    onChange={(e) => handlePlatformSettingChange('platformName', e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="platformVersion">Current Version</Label>
                  <Input
                    id="platformVersion"
                    value={platformSettings.platformVersion}
                    readOnly
                    className="bg-muted/50"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Maintenance Mode</Label>
                    <p className="text-sm text-muted-foreground">Disable all tenant access</p>
                  </div>
                  <Switch
                    checked={platformSettings.maintenanceMode}
                    onCheckedChange={(checked) => handlePlatformSettingChange('maintenanceMode', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Allow New Registrations</Label>
                    <p className="text-sm text-muted-foreground">Enable new tenant signups</p>
                  </div>
                  <Switch
                    checked={platformSettings.registrationEnabled}
                    onCheckedChange={(checked) => handlePlatformSettingChange('registrationEnabled', checked)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="trialDays">Default Trial Period (Days)</Label>
                  <Input
                    id="trialDays"
                    type="number"
                    value={platformSettings.defaultTrialDays}
                    onChange={(e) => handlePlatformSettingChange('defaultTrialDays', parseInt(e.target.value))}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="supportEmail">Support Email</Label>
                    <Input
                      id="supportEmail"
                      type="email"
                      value={platformSettings.supportEmail}
                      onChange={(e) => handlePlatformSettingChange('supportEmail', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="billingEmail">Billing Email</Label>
                    <Input
                      id="billingEmail"
                      type="email"
                      value={platformSettings.billingEmail}
                      onChange={(e) => handlePlatformSettingChange('billingEmail', e.target.value)}
                    />
                  </div>
                </div>
                
                <Button onClick={() => handleSaveSettings('Platform')} className="w-full">
                  <Save className="h-4 w-4 mr-2" />
                  Save Platform Settings
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tenant Limits by Plan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="basicLimit">Basic Plan - Max Tenants</Label>
                  <Input
                    id="basicLimit"
                    type="number"
                    value={platformSettings.maxTenantsPerPlan.basic}
                    onChange={(e) => handlePlatformSettingChange('maxTenantsPerPlan', {
                      ...platformSettings.maxTenantsPerPlan,
                      basic: parseInt(e.target.value)
                    })}
                  />
                </div>
                
                <div>
                  <Label htmlFor="proLimit">Pro Plan - Max Tenants</Label>
                  <Input
                    id="proLimit"
                    type="number"
                    value={platformSettings.maxTenantsPerPlan.pro}
                    onChange={(e) => handlePlatformSettingChange('maxTenantsPerPlan', {
                      ...platformSettings.maxTenantsPerPlan,
                      pro: parseInt(e.target.value)
                    })}
                  />
                </div>
                
                <div>
                  <Label htmlFor="enterpriseLimit">Enterprise Plan - Max Tenants</Label>
                  <Input
                    id="enterpriseLimit"
                    type="number"
                    value={platformSettings.maxTenantsPerPlan.enterprise}
                    onChange={(e) => handlePlatformSettingChange('maxTenantsPerPlan', {
                      ...platformSettings.maxTenantsPerPlan,
                      enterprise: parseInt(e.target.value)
                    })}
                  />
                </div>
                
                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Current Usage</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Basic Plan Tenants:</span>
                      <Badge variant="outline">3/5</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Pro Plan Tenants:</span>
                      <Badge variant="outline">18/20</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Enterprise Plan Tenants:</span>
                      <Badge variant="outline">45/100</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  Security Policies
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="passwordLength">Min Password Length</Label>
                    <Input
                      id="passwordLength"
                      type="number"
                      value={securitySettings.passwordMinLength}
                      onChange={(e) => handleSecuritySettingChange('passwordMinLength', parseInt(e.target.value))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="maxAttempts">Max Login Attempts</Label>
                    <Input
                      id="maxAttempts"
                      type="number"
                      value={securitySettings.maxLoginAttempts}
                      onChange={(e) => handleSecuritySettingChange('maxLoginAttempts', parseInt(e.target.value))}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="sessionTimeout">Session Timeout (Minutes)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    value={securitySettings.sessionTimeout}
                    onChange={(e) => handleSecuritySettingChange('sessionTimeout', parseInt(e.target.value))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Require Special Characters</Label>
                    <p className="text-sm text-muted-foreground">Passwords must contain special characters</p>
                  </div>
                  <Switch
                    checked={securitySettings.passwordRequireSpecial}
                    onCheckedChange={(checked) => handleSecuritySettingChange('passwordRequireSpecial', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Require Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">Mandatory 2FA for all users</p>
                  </div>
                  <Switch
                    checked={securitySettings.twoFactorRequired}
                    onCheckedChange={(checked) => handleSecuritySettingChange('twoFactorRequired', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label>IP Whitelisting</Label>
                    <p className="text-sm text-muted-foreground">Restrict access by IP address</p>
                  </div>
                  <Switch
                    checked={securitySettings.ipWhitelisting}
                    onCheckedChange={(checked) => handleSecuritySettingChange('ipWhitelisting', checked)}
                  />
                </div>
                
                <Button onClick={() => handleSaveSettings('Security')} className="w-full">
                  <Save className="h-4 w-4 mr-2" />
                  Save Security Settings
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Database className="h-5 w-5 mr-2" />
                  Data & Encryption
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="encryptionLevel">Encryption Level</Label>
                  <Select value={securitySettings.encryptionLevel} onValueChange={(value) => handleSecuritySettingChange('encryptionLevel', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="AES-128">AES-128</SelectItem>
                      <SelectItem value="AES-256">AES-256</SelectItem>
                      <SelectItem value="RSA-2048">RSA-2048</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="auditRetention">Audit Log Retention (Days)</Label>
                  <Input
                    id="auditRetention"
                    type="number"
                    value={securitySettings.auditLogRetention}
                    onChange={(e) => handleSecuritySettingChange('auditLogRetention', parseInt(e.target.value))}
                  />
                </div>
                
                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-3">Security Status</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">SSL Certificate</span>
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Firewall Status</span>
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Intrusion Detection</span>
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Backup Encryption</span>
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="h-5 w-5 mr-2" />
                Notification Channels
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Channel Settings</h4>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">Send alerts via email</p>
                    </div>
                    <Switch
                      checked={notificationSettings.emailNotifications}
                      onCheckedChange={(checked) => handleNotificationSettingChange('emailNotifications', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>SMS Notifications</Label>
                      <p className="text-sm text-muted-foreground">Send critical alerts via SMS</p>
                    </div>
                    <Switch
                      checked={notificationSettings.smsNotifications}
                      onCheckedChange={(checked) => handleNotificationSettingChange('smsNotifications', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Slack Integration</Label>
                      <p className="text-sm text-muted-foreground">Post alerts to Slack channel</p>
                    </div>
                    <Switch
                      checked={notificationSettings.slackIntegration}
                      onCheckedChange={(checked) => handleNotificationSettingChange('slackIntegration', checked)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="webhookUrl">Webhook URL</Label>
                    <Input
                      id="webhookUrl"
                      value={notificationSettings.webhookUrl}
                      onChange={(e) => handleNotificationSettingChange('webhookUrl', e.target.value)}
                      placeholder="https://hooks.slack.com/..."
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium">Alert Types</h4>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Critical System Alerts</Label>
                      <p className="text-sm text-muted-foreground">System failures, security breaches</p>
                    </div>
                    <Switch
                      checked={notificationSettings.criticalAlerts}
                      onCheckedChange={(checked) => handleNotificationSettingChange('criticalAlerts', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Billing Alerts</Label>
                      <p className="text-sm text-muted-foreground">Payment failures, overdue invoices</p>
                    </div>
                    <Switch
                      checked={notificationSettings.billingAlerts}
                      onCheckedChange={(checked) => handleNotificationSettingChange('billingAlerts', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>System Health Alerts</Label>
                      <p className="text-sm text-muted-foreground">Performance, capacity warnings</p>
                    </div>
                    <Switch
                      checked={notificationSettings.systemAlerts}
                      onCheckedChange={(checked) => handleNotificationSettingChange('systemAlerts', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Tenant Activity Alerts</Label>
                      <p className="text-sm text-muted-foreground">New signups, cancellations</p>
                    </div>
                    <Switch
                      checked={notificationSettings.tenantAlerts}
                      onCheckedChange={(checked) => handleNotificationSettingChange('tenantAlerts', checked)}
                    />
                  </div>
                </div>
              </div>
              
              <Button onClick={() => handleSaveSettings('Notification')} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save Notification Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Billing Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="currency">Default Currency</Label>
                    <Select value={billingSettings.currency} onValueChange={(value) => handleBillingSettingChange('currency', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="NGN">Nigerian Naira (₦)</SelectItem>
                        <SelectItem value="USD">US Dollar ($)</SelectItem>
                        <SelectItem value="GBP">British Pound (£)</SelectItem>
                        <SelectItem value="EUR">Euro (€)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="taxRate">Tax Rate (%)</Label>
                    <Input
                      id="taxRate"
                      type="number"
                      step="0.1"
                      value={billingSettings.taxRate}
                      onChange={(e) => handleBillingSettingChange('taxRate', parseFloat(e.target.value))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="invoicePrefix">Invoice Number Prefix</Label>
                    <Input
                      id="invoicePrefix"
                      value={billingSettings.invoicePrefix}
                      onChange={(e) => handleBillingSettingChange('invoicePrefix', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="paymentGateway">Payment Gateway</Label>
                    <Select value={billingSettings.paymentGateway} onValueChange={(value) => handleBillingSettingChange('paymentGateway', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="paystack">Paystack</SelectItem>
                        <SelectItem value="flutterwave">Flutterwave</SelectItem>
                        <SelectItem value="stripe">Stripe</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="gracePeriod">Grace Period (Days)</Label>
                    <Input
                      id="gracePeriod"
                      type="number"
                      value={billingSettings.gracePeriodDays}
                      onChange={(e) => handleBillingSettingChange('gracePeriodDays', parseInt(e.target.value))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="autoSuspend">Auto-Suspend After (Days)</Label>
                    <Input
                      id="autoSuspend"
                      type="number"
                      value={billingSettings.autoSuspendDays}
                      onChange={(e) => handleBillingSettingChange('autoSuspendDays', parseInt(e.target.value))}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Auto-Retry Failed Payments</Label>
                      <p className="text-sm text-muted-foreground">Automatically retry failed charges</p>
                    </div>
                    <Switch
                      checked={billingSettings.autoRetryPayments}
                      onCheckedChange={(checked) => handleBillingSettingChange('autoRetryPayments', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Enable Dunning Management</Label>
                      <p className="text-sm text-muted-foreground">Automated collection process</p>
                    </div>
                    <Switch
                      checked={billingSettings.dunningEnabled}
                      onCheckedChange={(checked) => handleBillingSettingChange('dunningEnabled', checked)}
                    />
                  </div>
                </div>
              </div>
              
              <Button onClick={() => handleSaveSettings('Billing')} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save Billing Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Server className="h-5 w-5 mr-2" />
                  System Health
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Database Connections</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-muted rounded-full">
                        <div 
                          className="h-2 bg-green-500 rounded-full" 
                          style={{ width: `${systemHealth.dbConnections}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{systemHealth.dbConnections}%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">System Uptime</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-muted rounded-full">
                        <div 
                          className="h-2 bg-green-500 rounded-full" 
                          style={{ width: `${systemHealth.uptime}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{systemHealth.uptime}%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Disk Usage</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-muted rounded-full">
                        <div 
                          className={`h-2 rounded-full ${systemHealth.diskUsage > 80 ? 'bg-red-500' : systemHealth.diskUsage > 60 ? 'bg-yellow-500' : 'bg-green-500'}`}
                          style={{ width: `${systemHealth.diskUsage}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{systemHealth.diskUsage}%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Memory Usage</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-muted rounded-full">
                        <div 
                          className="h-2 bg-blue-500 rounded-full" 
                          style={{ width: `${systemHealth.memoryUsage}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{systemHealth.memoryUsage}%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">CPU Usage</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-muted rounded-full">
                        <div 
                          className="h-2 bg-purple-500 rounded-full" 
                          style={{ width: `${systemHealth.cpuUsage}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{systemHealth.cpuUsage}%</span>
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">API Response Time</span>
                    <span className="text-sm font-medium">{systemHealth.apiResponseTime}ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Active Users</span>
                    <span className="text-sm font-medium">{systemHealth.activeUsers.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full justify-start">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Clear Application Cache
                </Button>
                
                <Button variant="outline" className="w-full justify-start">
                  <Database className="h-4 w-4 mr-2" />
                  Run Database Maintenance
                </Button>
                
                <Button variant="outline" className="w-full justify-start">
                  <Server className="h-4 w-4 mr-2" />
                  Generate System Report
                </Button>
                
                <Button variant="outline" className="w-full justify-start">
                  <Shield className="h-4 w-4 mr-2" />
                  Security Scan
                </Button>
                
                <Separator />
                
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Dangerous Actions</h4>
                  <Button variant="destructive" className="w-full justify-start">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Force System Restart
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="h-5 w-5 mr-2" />
                External Integrations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Payment Gateways</h4>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Paystack</span>
                      <Badge variant="default">Connected</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">Nigerian payment processing</p>
                    <Button variant="outline" size="sm">Configure</Button>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Flutterwave</span>
                      <Badge variant="outline">Available</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">African payment processing</p>
                    <Button variant="outline" size="sm">Connect</Button>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium">Communication</h4>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">SendGrid</span>
                      <Badge variant="default">Connected</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">Email delivery service</p>
                    <Button variant="outline" size="sm">Configure</Button>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Twilio</span>
                      <Badge variant="outline">Available</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">SMS and voice services</p>
                    <Button variant="outline" size="sm">Connect</Button>
                  </div>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <h4 className="font-medium mb-4">API Keys Management</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium">Platform API Key</span>
                      <p className="text-sm text-muted-foreground">Master key for platform operations</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Key className="h-4 w-4 mr-2" />
                      Regenerate
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium">Webhook Secret</span>
                      <p className="text-sm text-muted-foreground">Secret for webhook validation</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Key className="h-4 w-4 mr-2" />
                      Regenerate
                    </Button>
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