import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Badge } from "../ui/badge";
import { Copy, Info, User, Stethoscope, FlaskConical, Pill, FileText, Settings, Crown } from "lucide-react";
import { toast } from "sonner";

const testCredentials = [
  {
    portal: "Patient Portal",
    icon: User,
    color: "bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400",
    credentials: [
      { email: "test@patient.com", role: "Patient" }
    ]
  },
  {
    portal: "Provider Portal",
    icon: Stethoscope,
    color: "bg-green-50 text-green-600 dark:bg-green-950 dark:text-green-400",
    credentials: [
      { email: "test@provider.com", role: "Provider" },
      { email: "admin@provider.com", role: "Provider Admin" }
    ]
  },
  {
    portal: "Lab & Imaging Portal",
    icon: FlaskConical,
    color: "bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400",
    credentials: [
      { email: "test@lab.com", role: "Lab Staff" },
      { email: "admin@lab.com", role: "Lab Admin" }
    ]
  },
  {
    portal: "Pharmacy Portal",
    icon: Pill,
    color: "bg-orange-50 text-orange-600 dark:bg-orange-950 dark:text-orange-400",
    credentials: [
      { email: "test@pharmacy.com", role: "Pharmacist" },
      { email: "admin@pharmacy.com", role: "Pharmacy Admin" }
    ]
  },
  {
    portal: "EMR/Hospital Portal",
    icon: FileText,
    color: "bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400",
    credentials: [
      { email: "test@emr.com", role: "EMR User", note: "Tenant ID: hospital-001" },
      { email: "admin@emr.com", role: "EMR Admin", note: "Tenant ID: hospital-001" }
    ]
  },
  {
    portal: "Admin Portal",
    icon: Settings,
    color: "bg-gray-50 text-gray-600 dark:bg-gray-950 dark:text-gray-400",
    credentials: [
      { email: "test@admin.com", role: "Admin", note: "Tenant ID: org-001" }
    ]
  },
  {
    portal: "Super Admin Portal",
    icon: Crown,
    color: "bg-yellow-50 text-yellow-600 dark:bg-yellow-950 dark:text-yellow-400",
    credentials: [
      { email: "test@superadmin.com", role: "Super Admin" }
    ]
  }
];

export function TestCredentialsHelper() {
  const [isOpen, setIsOpen] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`Copied "${text}" to clipboard`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="absolute top-4 right-4 flex items-center space-x-2"
        >
          <Info className="h-4 w-4" />
          <span>Test Credentials</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Info className="h-5 w-5" />
            <span>Test Login Credentials</span>
          </DialogTitle>
          <DialogDescription>
            Use these credentials to test different portals and admin access levels.
            Password for all accounts: <Badge variant="secondary">password123</Badge>
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {testCredentials.map((portal) => {
            const Icon = portal.icon;
            return (
              <Card key={portal.portal}>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${portal.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span>{portal.portal}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {portal.credentials.map((cred, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(cred.email)}
                              className="h-auto p-1 text-left"
                            >
                              <Copy className="h-3 w-3 mr-2" />
                              {cred.email}
                            </Button>
                          </div>
                          <p className="text-sm text-muted-foreground">{cred.role}</p>
                          {cred.note && (
                            <p className="text-xs text-muted-foreground italic">{cred.note}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
          
          <Card className="border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950">
            <CardContent className="pt-4">
              <div className="flex items-start space-x-3">
                <Info className="h-5 w-5 text-amber-600 dark:text-amber-400 mt-0.5" />
                <div className="space-y-2">
                  <h4 className="font-medium text-amber-800 dark:text-amber-200">Important Notes:</h4>
                  <ul className="text-sm text-amber-700 dark:text-amber-300 space-y-1">
                    <li>• MFA verification required - use any 6-digit code (e.g., 123456)</li>
                    <li>• For portals with access level selection, choose your desired level</li>
                    <li>• EMR portals require Tenant ID for signin</li>
                    <li>• Click any email to copy it to clipboard</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}