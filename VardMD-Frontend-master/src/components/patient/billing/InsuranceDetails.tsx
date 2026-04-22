import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Progress } from "../../ui/progress";
import { 
  ArrowLeft,
  Shield,
  CheckCircle,
  Clock,
  AlertCircle,
  XCircle,
  FileText,
  Phone,
  Mail,
  Building,
  Calendar,
  User,
  Download,
  RefreshCw
} from "lucide-react";

interface InsuranceDetailsProps {
  onBack: () => void;
}

interface InsuranceCoverage {
  serviceType: string;
  coveragePercent: number;
  annualLimit: number;
  usedAmount: number;
  icon: any;
  color: string;
}

interface InsuranceClaim {
  id: string;
  invoiceId: string;
  service: string;
  provider: string;
  claimAmount: number;
  approvedAmount: number;
  status: 'pending' | 'approved' | 'denied' | 'processing';
  submittedDate: string;
  processedDate?: string;
  reason?: string;
}

const mockInsurancePolicy = {
  provider: "AXA Mansard HMO",
  policyNumber: "AXA-12345-NG",
  memberNumber: "MEM-67890",
  planType: "Family Premium Plan",
  effectiveDate: "Jan 1, 2025",
  expiryDate: "Dec 31, 2025",
  status: "Active",
  primaryHolder: "Adebayo Ogundimu",
  dependents: ["Folake Ogundimu", "Kemi Ogundimu"],
  customerService: "+234-1-271-6000",
  email: "customercare@axamansard.com",
  website: "www.axamansard.com"
};

const mockCoverageDetails: InsuranceCoverage[] = [
  {
    serviceType: "Consultations",
    coveragePercent: 70,
    annualLimit: 500000,
    usedAmount: 125000,
    icon: User,
    color: "text-blue-600"
  },
  {
    serviceType: "Laboratory Tests",
    coveragePercent: 50,
    annualLimit: 200000,
    usedAmount: 45000,
    icon: FileText,
    color: "text-purple-600"
  },
  {
    serviceType: "Imaging/Radiology",
    coveragePercent: 40,
    annualLimit: 300000,
    usedAmount: 80000,
    icon: FileText,
    color: "text-green-600"
  },
  {
    serviceType: "Prescription Drugs",
    coveragePercent: 60,
    annualLimit: 150000,
    usedAmount: 30000,
    icon: FileText,
    color: "text-orange-600"
  }
];

const mockClaims: InsuranceClaim[] = [
  {
    id: "CLM-2025-001",
    invoiceId: "INV-2025-001",
    service: "Cardiology Consultation",
    provider: "Dr. Adebayo Okafor",
    claimAmount: 20000,
    approvedAmount: 14000,
    status: "approved",
    submittedDate: "Aug 15, 2025",
    processedDate: "Aug 17, 2025"
  },
  {
    id: "CLM-2025-002",
    invoiceId: "INV-2025-002",
    service: "Complete Blood Count",
    provider: "Lagos Medical Laboratory",
    claimAmount: 8000,
    approvedAmount: 4000,
    status: "approved",
    submittedDate: "Aug 12, 2025",
    processedDate: "Aug 14, 2025"
  },
  {
    id: "CLM-2025-003",
    invoiceId: "INV-2025-005",
    service: "Chest X-Ray",
    provider: "Abuja Diagnostic Center",
    claimAmount: 10000,
    approvedAmount: 0,
    status: "processing",
    submittedDate: "Aug 18, 2025",
    reason: "Under review by medical team"
  },
  {
    id: "CLM-2025-004",
    invoiceId: "INV-2025-006",
    service: "Dermatology Consultation",
    provider: "Dr. Kemi Adebayo",
    claimAmount: 15000,
    approvedAmount: 0,
    status: "denied",
    submittedDate: "Aug 10, 2025",
    processedDate: "Aug 12, 2025",
    reason: "Service not covered under current plan"
  }
];

export function InsuranceDetails({ onBack }: InsuranceDetailsProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'coverage' | 'claims'>('overview');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'denied': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'processing': return <RefreshCw className="h-4 w-4" />;
      case 'denied': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getUtilizationPercentage = (used: number, limit: number) => {
    return Math.round((used / limit) * 100);
  };

  const getUtilizationColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Billing
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <Shield className="h-6 w-6" />
            Insurance Details
          </h1>
          <p className="text-muted-foreground">Manage your health insurance coverage and claims</p>
        </div>
        
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Download Policy
        </Button>
      </div>

      {/* Policy Status Card */}
      <Card className="border border-green-200 bg-gradient-to-br from-green-50/80 to-emerald-50/50">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-green-100 border-2 border-green-300 rounded-full flex items-center justify-center">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-green-900">{mockInsurancePolicy.provider}</h3>
                <p className="text-green-700 font-medium">{mockInsurancePolicy.planType}</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-green-600 font-medium">
                  <span>Policy: {mockInsurancePolicy.policyNumber}</span>
                  <span>•</span>
                  <span>Valid until: {mockInsurancePolicy.expiryDate}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <Badge className="bg-green-500 text-white border border-green-600 mb-2">
                <CheckCircle className="h-3 w-3 mr-1" />
                {mockInsurancePolicy.status}
              </Badge>
              <p className="text-sm text-green-700 font-medium">
                Member: {mockInsurancePolicy.memberNumber}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-muted p-1 rounded-lg">
        <Button
          variant={activeTab === 'overview' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('overview')}
          className="flex-1"
        >
          Overview
        </Button>
        <Button
          variant={activeTab === 'coverage' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('coverage')}
          className="flex-1"
        >
          Coverage Details
        </Button>
        <Button
          variant={activeTab === 'claims' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('claims')}
          className="flex-1"
        >
          Claims History
        </Button>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Policy Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border border-blue-200 bg-gradient-to-br from-blue-50/80 to-indigo-50/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-900">
                  <FileText className="h-5 w-5 text-blue-600" />
                  Policy Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-blue-700">Insurance Provider</span>
                    <span className="font-semibold text-blue-900">{mockInsurancePolicy.provider}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Plan Type</span>
                    <span className="font-medium text-blue-800">{mockInsurancePolicy.planType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Policy Number</span>
                    <span className="font-medium text-blue-800">{mockInsurancePolicy.policyNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Member Number</span>
                    <span className="font-medium text-blue-800">{mockInsurancePolicy.memberNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Primary Holder</span>
                    <span className="font-medium text-blue-800">{mockInsurancePolicy.primaryHolder}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Coverage Period</span>
                    <span className="font-medium text-blue-800">{mockInsurancePolicy.effectiveDate} - {mockInsurancePolicy.expiryDate}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-purple-200 bg-gradient-to-br from-purple-50/80 to-violet-50/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-900">
                  <Phone className="h-5 w-5 text-purple-600" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-purple-600" />
                    <div>
                      <p className="text-sm font-semibold text-purple-900">Customer Service</p>
                      <p className="text-sm text-purple-700 font-medium">{mockInsurancePolicy.customerService}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-purple-600" />
                    <div>
                      <p className="text-sm font-semibold text-purple-900">Email Support</p>
                      <p className="text-sm text-purple-700 font-medium">{mockInsurancePolicy.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Building className="h-4 w-4 text-purple-600" />
                    <div>
                      <p className="text-sm font-semibold text-purple-900">Website</p>
                      <p className="text-sm text-purple-700 font-medium">{mockInsurancePolicy.website}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Dependents */}
          <Card className="border border-gray-200 bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-900">
                <User className="h-5 w-5 text-gray-700" />
                Covered Dependents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white border border-gray-300 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{mockInsurancePolicy.primaryHolder}</p>
                      <p className="text-sm text-gray-600">Primary Holder</p>
                    </div>
                  </div>
                  <Badge className="bg-gray-900 text-white border border-gray-900">Primary</Badge>
                </div>
                
                {mockInsurancePolicy.dependents.map((dependent, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 bg-white rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white border border-gray-300 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-gray-700" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{dependent}</p>
                        <p className="text-sm text-gray-600">Dependent</p>
                      </div>
                    </div>
                    <Badge className="border-gray-300 text-gray-700 bg-white" variant="outline">Covered</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'coverage' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockCoverageDetails.map((coverage) => {
              const Icon = coverage.icon;
              const utilized = getUtilizationPercentage(coverage.usedAmount, coverage.annualLimit);
              
              return (
                <Card key={coverage.serviceType}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Icon className={`h-5 w-5 ${coverage.color}`} />
                      {coverage.serviceType}
                    </CardTitle>
                    <CardDescription>
                      {coverage.coveragePercent}% coverage up to {formatCurrency(coverage.annualLimit)} annually
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span>Used: {formatCurrency(coverage.usedAmount)}</span>
                        <span>Remaining: {formatCurrency(coverage.annualLimit - coverage.usedAmount)}</span>
                      </div>
                      
                      <div className="space-y-2">
                        <Progress 
                          value={utilized} 
                          className="h-2"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>0%</span>
                          <span className={utilized >= 75 ? 'text-red-600 font-medium' : ''}>
                            {utilized}% utilized
                          </span>
                          <span>100%</span>
                        </div>
                      </div>
                      
                      {utilized >= 90 && (
                        <div className="flex items-center gap-2 p-2 bg-red-50 rounded text-red-700 text-xs">
                          <AlertCircle className="h-3 w-3" />
                          Near annual limit - plan your healthcare expenses carefully
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Coverage Summary</CardTitle>
              <CardDescription>Your annual limits and utilization across all services</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {formatCurrency(mockCoverageDetails.reduce((sum, c) => sum + c.annualLimit, 0))}
                    </div>
                    <div className="text-sm text-muted-foreground">Total Annual Limit</div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(mockCoverageDetails.reduce((sum, c) => sum + c.usedAmount, 0))}
                    </div>
                    <div className="text-sm text-muted-foreground">Used This Year</div>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">
                      {formatCurrency(mockCoverageDetails.reduce((sum, c) => sum + (c.annualLimit - c.usedAmount), 0))}
                    </div>
                    <div className="text-sm text-muted-foreground">Remaining Balance</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'claims' && (
        <div className="space-y-6">
          {/* Claims Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="border border-indigo-200 bg-gradient-to-br from-indigo-50/80 to-blue-50/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-semibold text-indigo-900 mb-1">{mockClaims.length}</div>
                <div className="text-sm text-indigo-700 font-medium">Total Claims</div>
              </CardContent>
            </Card>
            <Card className="border border-green-200 bg-gradient-to-br from-green-50/80 to-emerald-50/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-semibold text-green-900 mb-1">
                  {mockClaims.filter(c => c.status === 'approved').length}
                </div>
                <div className="text-sm text-green-700 font-medium">Approved</div>
              </CardContent>
            </Card>
            <Card className="border border-sky-200 bg-gradient-to-br from-sky-50/80 to-blue-50/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-semibold text-sky-900 mb-1">
                  {mockClaims.filter(c => c.status === 'processing').length}
                </div>
                <div className="text-sm text-sky-700 font-medium">Processing</div>
              </CardContent>
            </Card>
            <Card className="border border-rose-200 bg-gradient-to-br from-rose-50/80 to-red-50/50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-semibold text-rose-900 mb-1">
                  {mockClaims.filter(c => c.status === 'denied').length}
                </div>
                <div className="text-sm text-rose-700 font-medium">Denied</div>
              </CardContent>
            </Card>
          </div>

          {/* Claims List */}
          <Card>
            <CardHeader>
              <CardTitle>Claims History</CardTitle>
              <CardDescription>Track the status of your insurance claims</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockClaims.map((claim) => (
                  <div key={claim.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{claim.id}</h4>
                          <Badge className={getStatusColor(claim.status)}>
                            {getStatusIcon(claim.status)}
                            <span className="ml-1 capitalize">{claim.status}</span>
                          </Badge>
                        </div>
                        
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <p>Service: {claim.service}</p>
                          <p>Provider: {claim.provider}</p>
                          <p>Invoice: {claim.invoiceId}</p>
                          <p>Submitted: {claim.submittedDate}</p>
                          {claim.processedDate && (
                            <p>Processed: {claim.processedDate}</p>
                          )}
                        </div>
                        
                        {claim.reason && (
                          <div className="p-2 bg-muted rounded text-sm">
                            <span className="font-medium">Note: </span>
                            {claim.reason}
                          </div>
                        )}
                      </div>
                      
                      <div className="text-right">
                        <p className="font-medium">Claimed: {formatCurrency(claim.claimAmount)}</p>
                        {claim.approvedAmount > 0 && (
                          <p className="text-green-600">Approved: {formatCurrency(claim.approvedAmount)}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}