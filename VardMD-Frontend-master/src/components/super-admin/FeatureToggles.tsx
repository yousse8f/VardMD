import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Switch } from "../ui/switch";
import { Badge } from "../ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { 
  ToggleLeft, 
  Search, 
  Plus,
  Edit,
  Trash2,
  Settings
} from "lucide-react";
import { toast } from "sonner";

interface Feature {
  id: string;
  name: string;
  description: string;
  category: string;
  enabled: boolean;
  tenantCount: number;
  lastModified: string;
}

const mockFeatures: Feature[] = [
  {
    id: 'feature_telemed',
    name: 'Telemedicine Module',
    description: 'Enable video consultations and remote patient monitoring',
    category: 'Clinical',
    enabled: true,
    tenantCount: 89,
    lastModified: '2024-01-20'
  },
  {
    id: 'feature_pharmacy',
    name: 'Pharmacy Management',
    description: 'Complete pharmacy inventory and prescription management',
    category: 'Clinical',
    enabled: true,
    tenantCount: 45,
    lastModified: '2024-01-18'
  },
  {
    id: 'feature_billing',
    name: 'Advanced Billing',
    description: 'Enhanced billing features with insurance integration',
    category: 'Financial',
    enabled: false,
    tenantCount: 12,
    lastModified: '2024-01-15'
  }
];

export function FeatureToggles() {
  const [features, setFeatures] = useState<Feature[]>(mockFeatures);
  const [showNewFeatureDialog, setShowNewFeatureDialog] = useState(false);
  const [showFeatureSettingsDialog, setShowFeatureSettingsDialog] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);
  
  const handleToggleFeature = async (featureId: string) => {
    const updatedFeatures = features.map(feature => 
      feature.id === featureId 
        ? { ...feature, enabled: !feature.enabled, lastModified: new Date().toISOString().split('T')[0] }
        : feature
    );
    setFeatures(updatedFeatures);
    toast.success('Feature toggle updated successfully');
  };

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Feature Toggles</h1>
          <p className="text-muted-foreground">Manage platform features per tenant</p>
        </div>
        <Button onClick={() => setShowNewFeatureDialog(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Feature
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Platform Features</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {features.map((feature) => (
            <div key={feature.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <h3 className="font-semibold">{feature.name}</h3>
                  <Badge variant="outline">{feature.category}</Badge>
                  <Badge variant={feature.enabled ? "default" : "secondary"}>
                    {feature.enabled ? "Enabled" : "Disabled"}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{feature.description}</p>
                <p className="text-xs text-muted-foreground/70 mt-1">
                  {feature.tenantCount} tenants • Last modified: {new Date(feature.lastModified).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Switch
                  checked={feature.enabled}
                  onCheckedChange={() => handleToggleFeature(feature.id)}
                />
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    setSelectedFeature(feature);
                    setShowFeatureSettingsDialog(true);
                  }}
                >
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* New Feature Dialog */}
      <Dialog open={showNewFeatureDialog} onOpenChange={setShowNewFeatureDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Feature Toggle</DialogTitle>
            <DialogDescription>
              Add a new feature that can be enabled or disabled for tenants.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="featureName">Feature Name</Label>
              <Input 
                id="featureName"
                placeholder="e.g., Advanced Reporting Module"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="featureDescription">Description</Label>
              <Textarea 
                id="featureDescription"
                placeholder="Describe what this feature does and its benefits..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="featureCategory">Category</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select category..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="clinical">Clinical</SelectItem>
                  <SelectItem value="financial">Financial</SelectItem>
                  <SelectItem value="administrative">Administrative</SelectItem>
                  <SelectItem value="technical">Technical</SelectItem>
                  <SelectItem value="integration">Integration</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Switch id="enabledByDefault" />
              <Label htmlFor="enabledByDefault">Enabled by default for new tenants</Label>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="outline" onClick={() => setShowNewFeatureDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                toast.success('New feature toggle created successfully');
                setShowNewFeatureDialog(false);
              }}>
                Create Feature
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Feature Settings Dialog */}
      <Dialog open={showFeatureSettingsDialog} onOpenChange={setShowFeatureSettingsDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Feature Settings: {selectedFeature?.name}</DialogTitle>
            <DialogDescription>
              Configure advanced settings and tenant permissions for this feature.
            </DialogDescription>
          </DialogHeader>
          {selectedFeature && (
            <div className="space-y-6">
              {/* Basic Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Basic Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Feature Name</Label>
                    <Input defaultValue={selectedFeature.name} />
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea defaultValue={selectedFeature.description} rows={2} />
                  </div>
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select defaultValue={selectedFeature.category.toLowerCase()}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="clinical">Clinical</SelectItem>
                        <SelectItem value="financial">Financial</SelectItem>
                        <SelectItem value="administrative">Administrative</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Tenant Permissions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Tenant Permissions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">Lagos University Teaching Hospital</p>
                        <p className="text-sm text-muted-foreground">Enterprise Plan</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">Eko Hospital Plc</p>
                        <p className="text-sm text-muted-foreground">Professional Plan</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">The Medical Centre</p>
                        <p className="text-sm text-muted-foreground">Professional Plan</p>
                      </div>
                      <Switch />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowFeatureSettingsDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={() => {
                  toast.success('Feature settings updated successfully');
                  setShowFeatureSettingsDialog(false);
                }}>
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}