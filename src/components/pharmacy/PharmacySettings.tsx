import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { 
  Settings, 
  Building2, 
  Users, 
  Bell, 
  Shield, 
  Package, 
  CreditCard,
  Clock,
  Smartphone,
  Mail,
  Phone,
  AlertTriangle,
  CheckCircle,
  Save,
  RotateCcw
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function PharmacySettings() {
  const [generalSettings, setGeneralSettings] = useState({
    pharmacyName: "VardMD Pharmacy - Lagos",
    pharmacyLicense: "PCN-LG-2024-001",
    address: "123 Victoria Island, Lagos State",
    phone: "+234 901 234 5678",
    email: "pharmacy@vardmd.ng",
    operatingHours: {
      weekdays: { open: "08:00", close: "20:00" },
      weekends: { open: "09:00", close: "18:00" }
    },
    timezone: "Africa/Lagos"
  });

  const [prescriptionSettings, setPrescriptionSettings] = useState({
    autoValidation: false,
    requirePharmacistApproval: true,
    controlledSubstanceTracking: true,
    prescriptionExpiry: "30", // days
    refillReminders: true,
    patientCounseling: true,
    drugInteractionChecks: true,
    allergyChecks: true
  });

  const [inventorySettings, setInventorySettings] = useState({
    lowStockThreshold: "10", // percentage
    autoReorderEnabled: false,
    reorderPoint: "25", // units
    expiryAlertDays: "30", // days before expiry
    batchTracking: true,
    serialNumberTracking: false,
    stockMovementAlerts: true
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    lowStockAlerts: true,
    expiryAlerts: true,
    prescriptionAlerts: true,
    systemMaintenanceAlerts: true,
    auditAlerts: true
  });

  const [complianceSettings, setComplianceSettings] = useState({
    auditLogging: true,
    dataRetentionPeriod: "7", // years
    backupFrequency: "daily",
    encryptionEnabled: true,
    accessLogging: true,
    complianceReporting: true,
    pcnReporting: true, // Pharmacists Council of Nigeria
    fmohReporting: true // Federal Ministry of Health
  });

  const [integrationSettings, setIntegrationSettings] = useState({
    hmoIntegrations: {
      hygeia: true,
      axaMansard: true,
      nhis: true,
      aiico: false,
      relianceHmo: false
    },
    paymentGateways: {
      paystack: true,
      flutterwave: false,
      interswitch: false
    },
    labIntegrations: true,
    hospitalEmrIntegration: true,
    telemedicineIntegration: true
  });

  const handleSaveGeneral = () => {
    // Save general settings
    toast.success("General settings saved successfully");
  };

  const handleSavePrescription = () => {
    // Save prescription settings
    toast.success("Prescription settings updated");
  };

  const handleSaveInventory = () => {
    // Save inventory settings
    toast.success("Inventory settings updated");
  };

  const handleSaveNotifications = () => {
    // Save notification settings
    toast.success("Notification preferences updated");
  };

  const handleSaveCompliance = () => {
    // Save compliance settings
    toast.success("Compliance settings updated");
  };

  const handleSaveIntegrations = () => {
    // Save integration settings
    toast.success("Integration settings updated");
  };

  const handleReset = (section: string) => {
    toast.info(`${section} settings reset to defaults`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold">Pharmacy Settings</h1>
          <p className="text-muted-foreground">
            Configure your pharmacy operations, compliance, and integrations
          </p>
        </div>
        <Badge variant="secondary" className="flex items-center space-x-1">
          <CheckCircle className="h-3 w-3" />
          <span>All systems operational</span>
        </Badge>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building2 className="h-5 w-5" />
                <span>Pharmacy Information</span>
              </CardTitle>
              <CardDescription>Basic pharmacy details and contact information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="pharmacy-name">Pharmacy Name</Label>
                  <Input
                    id="pharmacy-name"
                    value={generalSettings.pharmacyName}
                    onChange={(e) => setGeneralSettings(prev => ({ ...prev, pharmacyName: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="pharmacy-license">PCN License Number</Label>
                  <Input
                    id="pharmacy-license"
                    value={generalSettings.pharmacyLicense}
                    onChange={(e) => setGeneralSettings(prev => ({ ...prev, pharmacyLicense: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={generalSettings.phone}
                    onChange={(e) => setGeneralSettings(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={generalSettings.email}
                    onChange={(e) => setGeneralSettings(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="address">Pharmacy Address</Label>
                <Textarea
                  id="address"
                  value={generalSettings.address}
                  onChange={(e) => setGeneralSettings(prev => ({ ...prev, address: e.target.value }))}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => handleReset('General')}>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
                <Button onClick={handleSaveGeneral}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>Operating Hours</span>
              </CardTitle>
              <CardDescription>Set your pharmacy's operating schedule</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Weekdays (Mon - Fri)</h4>
                  <div className="flex items-center space-x-2">
                    <Input
                      type="time"
                      value={generalSettings.operatingHours.weekdays.open}
                      onChange={(e) => setGeneralSettings(prev => ({
                        ...prev,
                        operatingHours: {
                          ...prev.operatingHours,
                          weekdays: { ...prev.operatingHours.weekdays, open: e.target.value }
                        }
                      }))}
                    />
                    <span>to</span>
                    <Input
                      type="time"
                      value={generalSettings.operatingHours.weekdays.close}
                      onChange={(e) => setGeneralSettings(prev => ({
                        ...prev,
                        operatingHours: {
                          ...prev.operatingHours,
                          weekdays: { ...prev.operatingHours.weekdays, close: e.target.value }
                        }
                      }))}
                    />
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Weekends (Sat - Sun)</h4>
                  <div className="flex items-center space-x-2">
                    <Input
                      type="time"
                      value={generalSettings.operatingHours.weekends.open}
                      onChange={(e) => setGeneralSettings(prev => ({
                        ...prev,
                        operatingHours: {
                          ...prev.operatingHours,
                          weekends: { ...prev.operatingHours.weekends, open: e.target.value }
                        }
                      }))}
                    />
                    <span>to</span>
                    <Input
                      type="time"
                      value={generalSettings.operatingHours.weekends.close}
                      onChange={(e) => setGeneralSettings(prev => ({
                        ...prev,
                        operatingHours: {
                          ...prev.operatingHours,
                          weekends: { ...prev.operatingHours.weekends, close: e.target.value }
                        }
                      }))}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Prescription Settings */}
        <TabsContent value="prescriptions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Prescription Processing Settings</CardTitle>
              <CardDescription>Configure how prescriptions are handled and validated</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Require Pharmacist Approval</Label>
                  <p className="text-sm text-muted-foreground">All prescriptions must be approved by a licensed pharmacist</p>
                </div>
                <Switch
                  checked={prescriptionSettings.requirePharmacistApproval}
                  onCheckedChange={(checked) => setPrescriptionSettings(prev => ({ ...prev, requirePharmacistApproval: checked }))}
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Drug Interaction Checks</Label>
                  <p className="text-sm text-muted-foreground">Automatically check for drug-drug interactions</p>
                </div>
                <Switch
                  checked={prescriptionSettings.drugInteractionChecks}
                  onCheckedChange={(checked) => setPrescriptionSettings(prev => ({ ...prev, drugInteractionChecks: checked }))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Allergy Checks</Label>
                  <p className="text-sm text-muted-foreground">Cross-check prescriptions against patient allergies</p>
                </div>
                <Switch
                  checked={prescriptionSettings.allergyChecks}
                  onCheckedChange={(checked) => setPrescriptionSettings(prev => ({ ...prev, allergyChecks: checked }))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Controlled Substance Tracking</Label>
                  <p className="text-sm text-muted-foreground">Enhanced tracking for controlled medications</p>
                </div>
                <Switch
                  checked={prescriptionSettings.controlledSubstanceTracking}
                  onCheckedChange={(checked) => setPrescriptionSettings(prev => ({ ...prev, controlledSubstanceTracking: checked }))}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="prescription-expiry">Prescription Validity (days)</Label>
                  <Input
                    id="prescription-expiry"
                    type="number"
                    value={prescriptionSettings.prescriptionExpiry}
                    onChange={(e) => setPrescriptionSettings(prev => ({ ...prev, prescriptionExpiry: e.target.value }))}
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => handleReset('Prescription')}>
                  Reset
                </Button>
                <Button onClick={handleSavePrescription}>
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Inventory Settings */}
        <TabsContent value="inventory" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Package className="h-5 w-5" />
                <span>Inventory Management</span>
              </CardTitle>
              <CardDescription>Configure stock levels, alerts, and tracking</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="low-stock-threshold">Low Stock Threshold (%)</Label>
                  <Input
                    id="low-stock-threshold"
                    type="number"
                    value={inventorySettings.lowStockThreshold}
                    onChange={(e) => setInventorySettings(prev => ({ ...prev, lowStockThreshold: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="reorder-point">Auto Reorder Point</Label>
                  <Input
                    id="reorder-point"
                    type="number"
                    value={inventorySettings.reorderPoint}
                    onChange={(e) => setInventorySettings(prev => ({ ...prev, reorderPoint: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="expiry-alert-days">Expiry Alert (days)</Label>
                  <Input
                    id="expiry-alert-days"
                    type="number"
                    value={inventorySettings.expiryAlertDays}
                    onChange={(e) => setInventorySettings(prev => ({ ...prev, expiryAlertDays: e.target.value }))}
                  />
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Auto Reorder</Label>
                    <p className="text-sm text-muted-foreground">Automatically create purchase orders when stock is low</p>
                  </div>
                  <Switch
                    checked={inventorySettings.autoReorderEnabled}
                    onCheckedChange={(checked) => setInventorySettings(prev => ({ ...prev, autoReorderEnabled: checked }))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Batch Tracking</Label>
                    <p className="text-sm text-muted-foreground">Track inventory by batch numbers</p>
                  </div>
                  <Switch
                    checked={inventorySettings.batchTracking}
                    onCheckedChange={(checked) => setInventorySettings(prev => ({ ...prev, batchTracking: checked }))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Stock Movement Alerts</Label>
                    <p className="text-sm text-muted-foreground">Get notified of significant stock changes</p>
                  </div>
                  <Switch
                    checked={inventorySettings.stockMovementAlerts}
                    onCheckedChange={(checked) => setInventorySettings(prev => ({ ...prev, stockMovementAlerts: checked }))}
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => handleReset('Inventory')}>
                  Reset
                </Button>
                <Button onClick={handleSaveInventory}>
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>Notification Preferences</span>
              </CardTitle>
              <CardDescription>Configure how and when you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">Notification Channels</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <Label>Email Notifications</Label>
                    </div>
                    <Switch
                      checked={notificationSettings.emailNotifications}
                      onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, emailNotifications: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Smartphone className="h-4 w-4 text-muted-foreground" />
                      <Label>SMS Notifications</Label>
                    </div>
                    <Switch
                      checked={notificationSettings.smsNotifications}
                      onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, smsNotifications: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Bell className="h-4 w-4 text-muted-foreground" />
                      <Label>Push Notifications</Label>
                    </div>
                    <Switch
                      checked={notificationSettings.pushNotifications}
                      onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, pushNotifications: checked }))}
                    />
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <h4 className="font-medium">Alert Types</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Low Stock Alerts</Label>
                    <Switch
                      checked={notificationSettings.lowStockAlerts}
                      onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, lowStockAlerts: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Expiry Alerts</Label>
                    <Switch
                      checked={notificationSettings.expiryAlerts}
                      onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, expiryAlerts: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Prescription Alerts</Label>
                    <Switch
                      checked={notificationSettings.prescriptionAlerts}
                      onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, prescriptionAlerts: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Audit Alerts</Label>
                    <Switch
                      checked={notificationSettings.auditAlerts}
                      onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, auditAlerts: checked }))}
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => handleReset('Notifications')}>
                  Reset
                </Button>
                <Button onClick={handleSaveNotifications}>
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Compliance */}
        <TabsContent value="compliance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Compliance & Security</span>
              </CardTitle>
              <CardDescription>Configure regulatory compliance and security settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Audit Logging</Label>
                    <p className="text-sm text-muted-foreground">Log all system activities for compliance</p>
                  </div>
                  <Switch
                    checked={complianceSettings.auditLogging}
                    onCheckedChange={(checked) => setComplianceSettings(prev => ({ ...prev, auditLogging: checked }))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>PCN Reporting</Label>
                    <p className="text-sm text-muted-foreground">Automated reporting to Pharmacists Council of Nigeria</p>
                  </div>
                  <Switch
                    checked={complianceSettings.pcnReporting}
                    onCheckedChange={(checked) => setComplianceSettings(prev => ({ ...prev, pcnReporting: checked }))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>FMOH Reporting</Label>
                    <p className="text-sm text-muted-foreground">Reports to Federal Ministry of Health</p>
                  </div>
                  <Switch
                    checked={complianceSettings.fmohReporting}
                    onCheckedChange={(checked) => setComplianceSettings(prev => ({ ...prev, fmohReporting: checked }))}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="data-retention">Data Retention Period (years)</Label>
                  <Select
                    value={complianceSettings.dataRetentionPeriod}
                    onValueChange={(value) => setComplianceSettings(prev => ({ ...prev, dataRetentionPeriod: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5 years</SelectItem>
                      <SelectItem value="7">7 years</SelectItem>
                      <SelectItem value="10">10 years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="backup-frequency">Backup Frequency</Label>
                  <Select
                    value={complianceSettings.backupFrequency}
                    onValueChange={(value) => setComplianceSettings(prev => ({ ...prev, backupFrequency: value }))}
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
              
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => handleReset('Compliance')}>
                  Reset
                </Button>
                <Button onClick={handleSaveCompliance}>
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Integrations */}
        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>System Integrations</CardTitle>
              <CardDescription>Manage connections with external systems and services</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">HMO Integrations</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <Label>Hygeia HMO</Label>
                    <Switch
                      checked={integrationSettings.hmoIntegrations.hygeia}
                      onCheckedChange={(checked) => setIntegrationSettings(prev => ({
                        ...prev,
                        hmoIntegrations: { ...prev.hmoIntegrations, hygeia: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>AXA Mansard</Label>
                    <Switch
                      checked={integrationSettings.hmoIntegrations.axaMansard}
                      onCheckedChange={(checked) => setIntegrationSettings(prev => ({
                        ...prev,
                        hmoIntegrations: { ...prev.hmoIntegrations, axaMansard: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>NHIS</Label>
                    <Switch
                      checked={integrationSettings.hmoIntegrations.nhis}
                      onCheckedChange={(checked) => setIntegrationSettings(prev => ({
                        ...prev,
                        hmoIntegrations: { ...prev.hmoIntegrations, nhis: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>AIICO</Label>
                    <Switch
                      checked={integrationSettings.hmoIntegrations.aiico}
                      onCheckedChange={(checked) => setIntegrationSettings(prev => ({
                        ...prev,
                        hmoIntegrations: { ...prev.hmoIntegrations, aiico: checked }
                      }))}
                    />
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <h4 className="font-medium">Payment Gateways</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <Label>Paystack</Label>
                    <Switch
                      checked={integrationSettings.paymentGateways.paystack}
                      onCheckedChange={(checked) => setIntegrationSettings(prev => ({
                        ...prev,
                        paymentGateways: { ...prev.paymentGateways, paystack: checked }
                      }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Flutterwave</Label>
                    <Switch
                      checked={integrationSettings.paymentGateways.flutterwave}
                      onCheckedChange={(checked) => setIntegrationSettings(prev => ({
                        ...prev,
                        paymentGateways: { ...prev.paymentGateways, flutterwave: checked }
                      }))}
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => handleReset('Integrations')}>
                  Reset
                </Button>
                <Button onClick={handleSaveIntegrations}>
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}