import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Switch } from "../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Textarea } from "../ui/textarea";
import { 
  ArrowLeft, 
  CreditCard, 
  DollarSign, 
  Plus, 
  Edit, 
  Trash2, 
  Save,
  Shield,
  Receipt,
  FileText,
  TrendingUp,
  Percent,
  Calculator,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Building
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { formatNigerianCurrency } from "../../utils/index";

interface BillingInsuranceProps {
  onBack: () => void;
}

export function BillingInsurance({ onBack }: BillingInsuranceProps) {
  const [activeTab, setActiveTab] = useState("billing");
  const [hasChanges, setHasChanges] = useState(false);
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [showPayerModal, setShowPayerModal] = useState(false);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [editingCode, setEditingCode] = useState<any>(null);
  const [editingPayer, setEditingPayer] = useState<any>(null);
  const [editingPlan, setEditingPlan] = useState<any>(null);

  // Mock billing codes data
  const [billingCodes, setBillingCodes] = useState([
    {
      id: "CODE001",
      code: "CON-GEN",
      description: "General Consultation",
      category: "Consultation",
      price: 5000,
      currency: "NGN",
      isActive: true,
      lastUpdated: "2024-01-10",
      usageCount: 245
    },
    {
      id: "CODE002",
      code: "CON-SPEC",
      description: "Specialist Consultation",
      category: "Consultation", 
      price: 8000,
      currency: "NGN",
      isActive: true,
      lastUpdated: "2024-01-10",
      usageCount: 156
    },
    {
      id: "CODE003",
      code: "LAB-CBC",
      description: "Complete Blood Count",
      category: "Laboratory",
      price: 2500,
      currency: "NGN",
      isActive: true,
      lastUpdated: "2024-01-08",
      usageCount: 189
    },
    {
      id: "CODE004",
      code: "IMG-XRAY",
      description: "X-Ray Chest",
      category: "Imaging",
      price: 4000,
      currency: "NGN",
      isActive: true,
      lastUpdated: "2024-01-12",
      usageCount: 78
    },
    {
      id: "CODE005",
      code: "PROC-SURG",
      description: "Minor Surgery",
      category: "Procedure",
      price: 25000,
      currency: "NGN",
      isActive: true,
      lastUpdated: "2024-01-05",
      usageCount: 23
    },
    {
      id: "CODE006",
      code: "PHARM-DISP",
      description: "Pharmacy Dispensing Fee",
      category: "Pharmacy",
      price: 500,
      currency: "NGN",
      isActive: true,
      lastUpdated: "2024-01-10",
      usageCount: 456
    }
  ]);

  // Mock insurance payers data
  const [insurancePayers, setInsurancePayers] = useState([
    {
      id: "PAY001",
      name: "Hygeia HMO",
      type: "HMO",
      code: "HYG",
      contactPerson: "Mrs. Adaora Eze",
      phone: "+234-701-234-5678",
      email: "providers@hygeiahmo.com",
      address: "Victoria Island, Lagos",
      isActive: true,
      claimsProcess: "Electronic",
      paymentTerms: "30 days",
      coverageTypes: ["Outpatient", "Inpatient", "Emergency"],
      enrollees: 2456
    },
    {
      id: "PAY002",
      name: "Total Health Trust",
      type: "HMO",
      code: "THT",
      contactPerson: "Mr. Emeka Okafor",
      phone: "+234-703-456-7890", 
      email: "claims@totalhealthtrust.com",
      address: "Ikeja, Lagos",
      isActive: true,
      claimsProcess: "Electronic",
      paymentTerms: "45 days",
      coverageTypes: ["Outpatient", "Inpatient", "Pharmacy"],
      enrollees: 1834
    },
    {
      id: "PAY003",
      name: "NHIS",
      type: "Government",
      code: "NHIS",
      contactPerson: "Dr. Fatima Abdullahi",
      phone: "+234-809-876-5432",
      email: "providers@nhis.gov.ng",
      address: "Abuja, FCT",
      isActive: true,
      claimsProcess: "Paper",
      paymentTerms: "60 days",
      coverageTypes: ["Basic Healthcare", "Emergency"],
      enrollees: 8923
    },
    {
      id: "PAY004",
      name: "Mutual Benefits Assurance",
      type: "Insurance",
      code: "MBA",
      contactPerson: "Mrs. Blessing Usman",
      phone: "+234-805-123-4567",
      email: "healthcare@mutualng.com",
      address: "Victoria Island, Lagos",
      isActive: true,
      claimsProcess: "Electronic",
      paymentTerms: "21 days",
      coverageTypes: ["Comprehensive", "Executive"],
      enrollees: 3245
    },
    {
      id: "PAY005",
      name: "AIICO Multishield",
      type: "Insurance",
      code: "AMS",
      contactPerson: "Mr. Mohammed Hassan",
      phone: "+234-807-987-6543",
      email: "health@aiicoplc.com",
      address: "Marina, Lagos",
      isActive: false,
      claimsProcess: "Electronic",
      paymentTerms: "30 days",
      coverageTypes: ["Basic", "Premium"],
      enrollees: 567
    }
  ]);

  // Mock insurance plans data  
  const [insurancePlans, setInsurancePlans] = useState([
    {
      id: "PLAN001",
      payerId: "PAY001",
      payerName: "Hygeia HMO",
      planName: "Basic Plan",
      planCode: "HYG-BASIC",
      copayAmount: 1000,
      copayPercentage: 10,
      annualLimit: 500000,
      coverageDetails: {
        consultation: 100,
        laboratory: 80,
        imaging: 70,
        pharmacy: 90,
        surgery: 60
      },
      isActive: true,
      effectiveDate: "2024-01-01",
      expiryDate: "2024-12-31"
    },
    {
      id: "PLAN002",
      payerId: "PAY001",
      payerName: "Hygeia HMO", 
      planName: "Premium Plan",
      planCode: "HYG-PREM",
      copayAmount: 500,
      copayPercentage: 5,
      annualLimit: 1000000,
      coverageDetails: {
        consultation: 100,
        laboratory: 100,
        imaging: 90,
        pharmacy: 100,
        surgery: 85
      },
      isActive: true,
      effectiveDate: "2024-01-01",
      expiryDate: "2024-12-31"
    },
    {
      id: "PLAN003",
      payerId: "PAY003",
      payerName: "NHIS",
      planName: "NHIS Basic",
      planCode: "NHIS-BASIC",
      copayAmount: 0,
      copayPercentage: 0,
      annualLimit: 200000,
      coverageDetails: {
        consultation: 100,
        laboratory: 100,
        imaging: 50,
        pharmacy: 100,
        surgery: 80
      },
      isActive: true,
      effectiveDate: "2024-01-01",
      expiryDate: "2024-12-31"
    }
  ]);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Consultation":
        return "bg-blue-50 text-blue-700";
      case "Laboratory":
        return "bg-green-50 text-green-700";
      case "Imaging":
        return "bg-purple-50 text-purple-700";
      case "Procedure":
        return "bg-orange-50 text-orange-700";
      case "Pharmacy":
        return "bg-pink-50 text-pink-700";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  const getPayerTypeColor = (type: string) => {
    switch (type) {
      case "HMO":
        return "bg-blue-50 text-blue-700";
      case "Government":
        return "bg-green-50 text-green-700";
      case "Insurance":
        return "bg-purple-50 text-purple-700";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  const handleSaveCode = () => {
    toast.success("Billing code saved successfully");
    setShowCodeModal(false);
    setEditingCode(null);
    setHasChanges(true);
  };

  const handleSavePayer = () => {
    toast.success("Insurance payer saved successfully");
    setShowPayerModal(false);
    setEditingPayer(null);
    setHasChanges(true);
  };

  const handleSavePlan = () => {
    toast.success("Insurance plan saved successfully");
    setShowPlanModal(false);
    setEditingPlan(null);
    setHasChanges(true);
  };

  const handleDeleteCode = (codeId: string) => {
    setBillingCodes(billingCodes.filter(c => c.id !== codeId));
    toast.success("Billing code removed successfully");
    setHasChanges(true);
  };

  const handleDeletePayer = (payerId: string) => {
    setInsurancePayers(insurancePayers.filter(p => p.id !== payerId));
    toast.success("Insurance payer removed successfully");
    setHasChanges(true);
  };

  const handleDeletePlan = (planId: string) => {
    setInsurancePlans(insurancePlans.filter(p => p.id !== planId));
    toast.success("Insurance plan removed successfully");
    setHasChanges(true);
  };

  const handleSaveAll = () => {
    toast.success("All billing and insurance settings saved successfully");
    setHasChanges(false);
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
                <h3 className="font-medium">Billing & Insurance</h3>
                <p className="text-sm text-gray-500">Configure billing codes, insurance payers, and claims processing for Lagos Medical Centre</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {hasChanges && (
                <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                  Unsaved Changes
                </Badge>
              )}
              <Button onClick={handleSaveAll} disabled={!hasChanges} className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Save All Changes
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Receipt className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{billingCodes.filter(c => c.isActive).length}</div>
                <div className="text-sm text-gray-500">Active Billing Codes</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Shield className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{insurancePayers.filter(p => p.isActive).length}</div>
                <div className="text-sm text-gray-500">Insurance Payers</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <FileText className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{insurancePlans.filter(p => p.isActive).length}</div>
                <div className="text-sm text-gray-500">Insurance Plans</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <TrendingUp className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {insurancePayers.reduce((sum, payer) => sum + payer.enrollees, 0).toLocaleString()}
                </div>
                <div className="text-sm text-gray-500">Total Enrollees</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Billing & Insurance Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="billing" className="flex items-center gap-2">
            <Receipt className="h-4 w-4" />
            Billing Codes
          </TabsTrigger>
          <TabsTrigger value="payers" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Insurance Payers
          </TabsTrigger>
          <TabsTrigger value="plans" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Insurance Plans
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            Payment Settings
          </TabsTrigger>
        </TabsList>

        {/* Billing Codes Tab */}
        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Billing Codes & Pricing</CardTitle>
                  <CardDescription>
                    Manage service codes and pricing for consultations, procedures, and tests
                  </CardDescription>
                </div>
                <Button onClick={() => setShowCodeModal(true)} className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Billing Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Usage</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {billingCodes.map((code) => (
                    <TableRow key={code.id}>
                      <TableCell>
                        <div className="font-mono font-medium">{code.code}</div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{code.description}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getCategoryColor(code.category)}>
                          {code.category}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{formatNigerianCurrency(code.price)}</div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">{code.usageCount}</div>
                          <div className="text-gray-500">times used</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{code.lastUpdated}</TableCell>
                      <TableCell>
                        {code.isActive ? (
                          <Badge variant="default" className="bg-green-50 text-green-700">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Active
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="bg-red-50 text-red-700">
                            <XCircle className="h-3 w-3 mr-1" />
                            Inactive
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              setEditingCode(code);
                              setShowCodeModal(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDeleteCode(code.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Insurance Payers Tab */}
        <TabsContent value="payers" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Insurance Payers</CardTitle>
                  <CardDescription>
                    Manage HMO providers, government schemes, and private insurance companies
                  </CardDescription>
                </div>
                <Button onClick={() => setShowPayerModal(true)} className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Insurance Payer
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Payer</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Contact Person</TableHead>
                    <TableHead>Contact Info</TableHead>
                    <TableHead>Claims Process</TableHead>
                    <TableHead>Payment Terms</TableHead>
                    <TableHead>Enrollees</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {insurancePayers.map((payer) => (
                    <TableRow key={payer.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{payer.name}</div>
                          <div className="text-sm text-gray-500">{payer.code}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getPayerTypeColor(payer.type)}>
                          {payer.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">
                        <div>{payer.contactPerson}</div>
                      </TableCell>
                      <TableCell className="text-sm">
                        <div>{payer.phone}</div>
                        <div className="text-gray-500">{payer.email}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {payer.claimsProcess}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">{payer.paymentTerms}</TableCell>
                      <TableCell>
                        <div className="font-medium">{payer.enrollees.toLocaleString()}</div>
                      </TableCell>
                      <TableCell>
                        {payer.isActive ? (
                          <Badge variant="default" className="bg-green-50 text-green-700">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Active
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="bg-red-50 text-red-700">
                            <XCircle className="h-3 w-3 mr-1" />
                            Inactive
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              setEditingPayer(payer);
                              setShowPayerModal(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDeletePayer(payer.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Insurance Plans Tab */}
        <TabsContent value="plans" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Insurance Plans & Coverage</CardTitle>
                  <CardDescription>
                    Configure plan details, copayments, and coverage percentages
                  </CardDescription>
                </div>
                <Button onClick={() => setShowPlanModal(true)} className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Insurance Plan
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Plan</TableHead>
                    <TableHead>Payer</TableHead>
                    <TableHead>Copay</TableHead>
                    <TableHead>Annual Limit</TableHead>
                    <TableHead>Coverage %</TableHead>
                    <TableHead>Validity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {insurancePlans.map((plan) => (
                    <TableRow key={plan.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{plan.planName}</div>
                          <div className="text-sm text-gray-500">{plan.planCode}</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{plan.payerName}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{formatNigerianCurrency(plan.copayAmount)}</div>
                          <div className="text-gray-500">({plan.copayPercentage}%)</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{formatNigerianCurrency(plan.annualLimit)}</div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm space-y-1">
                          <div>Consultation: {plan.coverageDetails.consultation}%</div>
                          <div>Lab: {plan.coverageDetails.laboratory}%</div>
                          <div>Surgery: {plan.coverageDetails.surgery}%</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">
                        <div>{plan.effectiveDate}</div>
                        <div className="text-gray-500">to {plan.expiryDate}</div>
                      </TableCell>
                      <TableCell>
                        {plan.isActive ? (
                          <Badge variant="default" className="bg-green-50 text-green-700">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Active
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="bg-red-50 text-red-700">
                            <XCircle className="h-3 w-3 mr-1" />
                            Inactive
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              setEditingPlan(plan);
                              setShowPlanModal(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDeletePlan(plan.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Configuration</CardTitle>
                <CardDescription>Configure payment methods and processing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Accept Cash Payments</Label>
                    <p className="text-sm text-gray-500">Allow cash payments at point of service</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Accept Card Payments</Label>
                    <p className="text-sm text-gray-500">Accept debit/credit card payments</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Accept Bank Transfers</Label>
                    <p className="text-sm text-gray-500">Allow direct bank transfers</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Mobile Money Payments</Label>
                    <p className="text-sm text-gray-500">Accept mobile money payments</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div>
                  <Label>Payment Gateway</Label>
                  <Select defaultValue="paystack">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="paystack">Paystack</SelectItem>
                      <SelectItem value="flutterwave">Flutterwave</SelectItem>
                      <SelectItem value="interswitch">Interswitch</SelectItem>
                      <SelectItem value="remita">Remita</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Default Currency</Label>
                  <Select defaultValue="NGN">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="NGN">Nigerian Naira (₦)</SelectItem>
                      <SelectItem value="USD">US Dollar ($)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Claims Processing</CardTitle>
                <CardDescription>Configure insurance claims workflow</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto-submit claims</Label>
                    <p className="text-sm text-gray-500">Automatically submit eligible claims</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Prior authorization alerts</Label>
                    <p className="text-sm text-gray-500">Alert when prior auth is required</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Real-time eligibility</Label>
                    <p className="text-sm text-gray-500">Check insurance eligibility in real-time</p>
                  </div>
                  <Switch />
                </div>

                <div>
                  <Label>Claims submission format</Label>
                  <Select defaultValue="electronic">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="electronic">Electronic (EDI)</SelectItem>
                      <SelectItem value="paper">Paper forms</SelectItem>
                      <SelectItem value="both">Both formats</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Default claim timeout (days)</Label>
                  <Input type="number" defaultValue="30" min="1" max="365" />
                </div>

                <div>
                  <Label>Billing cycle</Label>
                  <Select defaultValue="monthly">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Integration Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Nigerian Payment Integration</CardTitle>
              <CardDescription>Configure local payment providers and banking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Building className="h-5 w-5 text-blue-600" />
                    <h4 className="font-medium">Paystack Integration</h4>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>Cards, Bank transfers, USSD</div>
                    <div>Popular in Nigeria</div>
                    <div className="text-green-600">✓ Configured</div>
                  </div>
                </div>
                
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Building className="h-5 w-5 text-purple-600" />
                    <h4 className="font-medium">Flutterwave</h4>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>Cards, Mobile money, Bank</div>
                    <div>African payment gateway</div>
                    <div className="text-orange-600">○ Not configured</div>
                  </div>
                </div>
                
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Building className="h-5 w-5 text-green-600" />
                    <h4 className="font-medium">Interswitch</h4>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>Verve cards, WebPAY</div>
                    <div>Nigerian payment processor</div>
                    <div className="text-orange-600">○ Not configured</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add/Edit Billing Code Modal */}
      {showCodeModal && (
        <Dialog open={showCodeModal} onOpenChange={setShowCodeModal}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingCode ? 'Edit Billing Code' : 'Add New Billing Code'}
              </DialogTitle>
              <DialogDescription>
                Configure service code and pricing information
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Service Code</Label>
                  <Input placeholder="e.g., CON-CARD" defaultValue={editingCode?.code} />
                </div>
                <div>
                  <Label>Category</Label>
                  <Select defaultValue={editingCode?.category}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Consultation">Consultation</SelectItem>
                      <SelectItem value="Laboratory">Laboratory</SelectItem>
                      <SelectItem value="Imaging">Imaging</SelectItem>
                      <SelectItem value="Procedure">Procedure</SelectItem>
                      <SelectItem value="Pharmacy">Pharmacy</SelectItem>
                      <SelectItem value="Accommodation">Accommodation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Description</Label>
                <Input placeholder="e.g., Cardiology Consultation" defaultValue={editingCode?.description} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Price (₦)</Label>
                  <Input type="number" placeholder="5000" defaultValue={editingCode?.price} />
                </div>
                <div>
                  <Label>Currency</Label>
                  <Select defaultValue={editingCode?.currency || "NGN"}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="NGN">Nigerian Naira (₦)</SelectItem>
                      <SelectItem value="USD">US Dollar ($)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch id="code-active" defaultChecked={editingCode?.isActive} />
                <Label htmlFor="code-active">Code is active</Label>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowCodeModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveCode}>
                  {editingCode ? 'Update' : 'Create'} Code
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Add/Edit Insurance Payer Modal */}
      {showPayerModal && (
        <Dialog open={showPayerModal} onOpenChange={setShowPayerModal}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingPayer ? 'Edit Insurance Payer' : 'Add New Insurance Payer'}
              </DialogTitle>
              <DialogDescription>
                Configure insurance payer details and contact information
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Payer Name</Label>
                  <Input placeholder="e.g., Leadway Health HMO" defaultValue={editingPayer?.name} />
                </div>
                <div>
                  <Label>Payer Type</Label>
                  <Select defaultValue={editingPayer?.type}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="HMO">HMO</SelectItem>
                      <SelectItem value="Government">Government</SelectItem>
                      <SelectItem value="Insurance">Insurance</SelectItem>
                      <SelectItem value="Corporate">Corporate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Payer Code</Label>
                  <Input placeholder="e.g., LWH" defaultValue={editingPayer?.code} />
                </div>
                <div>
                  <Label>Contact Person</Label>
                  <Input placeholder="Contact person name" defaultValue={editingPayer?.contactPerson} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Phone Number</Label>
                  <Input placeholder="+234-XXX-XXX-XXXX" defaultValue={editingPayer?.phone} />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input type="email" placeholder="contact@payer.com" defaultValue={editingPayer?.email} />
                </div>
              </div>

              <div>
                <Label>Address</Label>
                <Textarea placeholder="Full address" defaultValue={editingPayer?.address} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Claims Process</Label>
                  <Select defaultValue={editingPayer?.claimsProcess}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Electronic">Electronic</SelectItem>
                      <SelectItem value="Paper">Paper</SelectItem>
                      <SelectItem value="Both">Both</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Payment Terms</Label>
                  <Select defaultValue={editingPayer?.paymentTerms}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="21 days">21 days</SelectItem>
                      <SelectItem value="30 days">30 days</SelectItem>
                      <SelectItem value="45 days">45 days</SelectItem>
                      <SelectItem value="60 days">60 days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Coverage Types</Label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {["Outpatient", "Inpatient", "Emergency", "Pharmacy", "Laboratory", "Imaging"].map(coverage => (
                    <div key={coverage} className="flex items-center space-x-2">
                      <input 
                        type="checkbox" 
                        id={coverage}
                        defaultChecked={editingPayer?.coverageTypes?.includes(coverage)}
                      />
                      <Label htmlFor={coverage} className="text-sm">{coverage}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch id="payer-active" defaultChecked={editingPayer?.isActive} />
                <Label htmlFor="payer-active">Payer is active</Label>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowPayerModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSavePayer}>
                  {editingPayer ? 'Update' : 'Create'} Payer
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Add/Edit Insurance Plan Modal */}
      {showPlanModal && (
        <Dialog open={showPlanModal} onOpenChange={setShowPlanModal}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingPlan ? 'Edit Insurance Plan' : 'Add New Insurance Plan'}
              </DialogTitle>
              <DialogDescription>
                Configure plan details, copayments, and coverage percentages
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Plan Name</Label>
                  <Input placeholder="e.g., Executive Plan" defaultValue={editingPlan?.planName} />
                </div>
                <div>
                  <Label>Plan Code</Label>
                  <Input placeholder="e.g., HYG-EXEC" defaultValue={editingPlan?.planCode} />
                </div>
              </div>

              <div>
                <Label>Insurance Payer</Label>
                <Select defaultValue={editingPlan?.payerId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payer" />
                  </SelectTrigger>
                  <SelectContent>
                    {insurancePayers.filter(p => p.isActive).map(payer => (
                      <SelectItem key={payer.id} value={payer.id}>
                        {payer.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Copay Amount (₦)</Label>
                  <Input type="number" placeholder="1000" defaultValue={editingPlan?.copayAmount} />
                </div>
                <div>
                  <Label>Copay Percentage</Label>
                  <Input type="number" placeholder="10" min="0" max="100" defaultValue={editingPlan?.copayPercentage} />
                </div>
                <div>
                  <Label>Annual Limit (₦)</Label>
                  <Input type="number" placeholder="500000" defaultValue={editingPlan?.annualLimit} />
                </div>
              </div>

              <div>
                <Label className="text-base font-medium">Coverage Percentages</Label>
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div>
                    <Label>Consultation Coverage (%)</Label>
                    <Input type="number" min="0" max="100" defaultValue={editingPlan?.coverageDetails?.consultation} />
                  </div>
                  <div>
                    <Label>Laboratory Coverage (%)</Label>
                    <Input type="number" min="0" max="100" defaultValue={editingPlan?.coverageDetails?.laboratory} />
                  </div>
                  <div>
                    <Label>Imaging Coverage (%)</Label>
                    <Input type="number" min="0" max="100" defaultValue={editingPlan?.coverageDetails?.imaging} />
                  </div>
                  <div>
                    <Label>Pharmacy Coverage (%)</Label>
                    <Input type="number" min="0" max="100" defaultValue={editingPlan?.coverageDetails?.pharmacy} />
                  </div>
                  <div>
                    <Label>Surgery Coverage (%)</Label>
                    <Input type="number" min="0" max="100" defaultValue={editingPlan?.coverageDetails?.surgery} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Effective Date</Label>
                  <Input type="date" defaultValue={editingPlan?.effectiveDate} />
                </div>
                <div>
                  <Label>Expiry Date</Label>
                  <Input type="date" defaultValue={editingPlan?.expiryDate} />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch id="plan-active" defaultChecked={editingPlan?.isActive} />
                <Label htmlFor="plan-active">Plan is active</Label>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowPlanModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSavePlan}>
                  {editingPlan ? 'Update' : 'Create'} Plan
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}