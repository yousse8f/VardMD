import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import {
  Shield,
  Search,
  Plus,
  Download,
  Eye,
  CheckCircle,
  Clock,
  XCircle,
  AlertTriangle,
  Send,
  Calendar,
  User,
  Building2,
  FileCheck
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { SubmitClaimModal, ViewClaimModal } from "./ClaimModals";

interface InsuranceClaim {
  id: string;
  claimNumber: string;
  patientName: string;
  patientId: string;
  hmoProvider: string;
  policyNumber: string;
  invoiceNumber: string;
  claimAmount: number;
  approvedAmount: number;
  dateSubmitted: string;
  dateProcessed?: string;
  status: 'pending' | 'approved' | 'rejected' | 'under-review' | 'paid';
  submittedBy: string;
  notes?: string;
  services: string[];
}

export function InsuranceClaims() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [hmoFilter, setHmoFilter] = useState('all');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedClaim, setSelectedClaim] = useState<InsuranceClaim | null>(null);

  const mockClaims: InsuranceClaim[] = [
    {
      id: '1',
      claimNumber: 'CLM-2025-0789',
      patientName: 'Adaeze Nwosu',
      patientId: 'PT-2024-0234',
      hmoProvider: 'AIICO Multishield HMO',
      policyNumber: 'POL-AIICO-456789',
      invoiceNumber: 'INV-2025-0245',
      claimAmount: 125000,
      approvedAmount: 125000,
      dateSubmitted: '2025-10-18',
      dateProcessed: '2025-10-21',
      status: 'approved',
      submittedBy: 'Mrs. Blessing Adewale',
      notes: 'Fully approved - No issues',
      services: ['Consultation', 'Lab Tests', 'Medications']
    },
    {
      id: '2',
      claimNumber: 'CLM-2025-0788',
      patientName: 'Ibrahim Yusuf',
      patientId: 'PT-2024-0123',
      hmoProvider: 'Hygeia HMO',
      policyNumber: 'POL-HYG-789012',
      invoiceNumber: 'INV-2025-0244',
      claimAmount: 85000,
      approvedAmount: 0,
      dateSubmitted: '2025-10-19',
      status: 'under-review',
      submittedBy: 'Mr. Tunde Bakare',
      services: ['Consultation', 'X-Ray']
    },
    {
      id: '3',
      claimNumber: 'CLM-2025-0787',
      patientName: 'Chiamaka Obi',
      patientId: 'PT-2024-0891',
      hmoProvider: 'Reliance HMO',
      policyNumber: 'POL-REL-234567',
      invoiceNumber: 'INV-2025-0243',
      claimAmount: 250000,
      approvedAmount: 200000,
      dateSubmitted: '2025-10-15',
      dateProcessed: '2025-10-20',
      status: 'approved',
      submittedBy: 'Mrs. Blessing Adewale',
      notes: 'Partial approval - Surgery approved, some medications excluded',
      services: ['Surgery', 'Ward Admission', 'Medications']
    },
    {
      id: '4',
      claimNumber: 'CLM-2025-0786',
      patientName: 'Musa Abdullahi',
      patientId: 'PT-2024-0567',
      hmoProvider: 'Total Health Trust',
      policyNumber: 'POL-THT-345678',
      invoiceNumber: 'INV-2025-0242',
      claimAmount: 45000,
      approvedAmount: 0,
      dateSubmitted: '2025-10-16',
      status: 'pending',
      submittedBy: 'Mr. Tunde Bakare',
      services: ['Consultation', 'Lab Tests']
    },
    {
      id: '5',
      claimNumber: 'CLM-2025-0785',
      patientName: 'Fatima Abubakar',
      patientId: 'PT-2024-0345',
      hmoProvider: 'Medicare HMO',
      policyNumber: 'POL-MED-567890',
      invoiceNumber: 'INV-2025-0241',
      claimAmount: 95000,
      approvedAmount: 0,
      dateSubmitted: '2025-10-14',
      dateProcessed: '2025-10-19',
      status: 'rejected',
      submittedBy: 'Mrs. Blessing Adewale',
      notes: 'Pre-existing condition not covered',
      services: ['Consultation', 'CT Scan', 'Follow-up']
    },
    {
      id: '6',
      claimNumber: 'CLM-2025-0784',
      patientName: 'Emeka Okafor',
      patientId: 'PT-2024-0678',
      hmoProvider: 'AIICO Multishield HMO',
      policyNumber: 'POL-AIICO-678901',
      invoiceNumber: 'INV-2025-0240',
      claimAmount: 75000,
      approvedAmount: 75000,
      dateSubmitted: '2025-10-17',
      dateProcessed: '2025-10-20',
      status: 'paid',
      submittedBy: 'Mr. Tunde Bakare',
      notes: 'Payment received',
      services: ['Consultation', 'MRI Scan']
    }
  ];

  const hmoProviders = Array.from(new Set(mockClaims.map(c => c.hmoProvider)));

  const formatCurrency = (amount: number) => {
    return `₦${amount.toLocaleString('en-NG')}`;
  };

  const getStatusBadge = (status: string) => {
    const configs = {
      approved: { className: 'bg-emerald-500 text-white', icon: CheckCircle, label: 'APPROVED' },
      pending: { className: 'bg-amber-500 text-white', icon: Clock, label: 'PENDING' },
      'under-review': { className: 'bg-blue-500 text-white', icon: FileCheck, label: 'UNDER REVIEW' },
      rejected: { className: 'bg-red-500 text-white', icon: XCircle, label: 'REJECTED' },
      paid: { className: 'bg-green-500 text-white', icon: CheckCircle, label: 'PAID' }
    };

    const config = configs[status as keyof typeof configs] || configs.pending;
    const Icon = config.icon;

    return (
      <Badge className={config.className}>
        <Icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const filteredClaims = mockClaims.filter(claim => {
    const matchesSearch = 
      claim.claimNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.hmoProvider.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.policyNumber.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || claim.status === statusFilter;
    const matchesHMO = hmoFilter === 'all' || claim.hmoProvider === hmoFilter;

    return matchesSearch && matchesStatus && matchesHMO;
  });

  const stats = {
    total: mockClaims.length,
    pending: mockClaims.filter(c => c.status === 'pending').length,
    approved: mockClaims.filter(c => c.status === 'approved' || c.status === 'paid').length,
    rejected: mockClaims.filter(c => c.status === 'rejected').length,
    underReview: mockClaims.filter(c => c.status === 'under-review').length,
    totalClaimed: mockClaims.reduce((sum, c) => sum + c.claimAmount, 0),
    totalApproved: mockClaims.reduce((sum, c) => sum + c.approvedAmount, 0)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <Shield className="h-6 w-6 text-[#1e3a8a] dark:text-blue-400" />
            Insurance Claims Management
          </h2>
          <p className="text-muted-foreground mt-1">
            Process and track HMO insurance claims
          </p>
        </div>
        <Button 
          className="bg-[#1e3a8a] hover:bg-[#1e40af] dark:bg-blue-600 dark:hover:bg-blue-700 text-white"
          onClick={() => setShowSubmitModal(true)}
        >
          <Plus className="h-4 w-4 mr-2" />
          Submit New Claim
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="border border-purple-200/50 dark:border-purple-800/30 bg-purple-50/50 dark:bg-purple-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm text-purple-700 dark:text-purple-400">Total Claims</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.total}</p>
            <p className="text-sm text-muted-foreground mt-1">{formatCurrency(stats.totalClaimed)}</p>
          </CardContent>
        </Card>

        <Card className="border border-emerald-200/50 dark:border-emerald-800/30 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm text-emerald-700 dark:text-emerald-400">Approved</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.approved}</p>
            <p className="text-sm text-muted-foreground mt-1">{formatCurrency(stats.totalApproved)}</p>
          </CardContent>
        </Card>

        <Card className="border border-blue-200/50 dark:border-blue-800/30 bg-blue-50/50 dark:bg-blue-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <FileCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm text-blue-700 dark:text-blue-400">Under Review</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.underReview}</p>
            <p className="text-sm text-muted-foreground mt-1">Being processed</p>
          </CardContent>
        </Card>

        <Card className="border border-amber-200/50 dark:border-amber-800/30 bg-amber-50/50 dark:bg-amber-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span className="text-sm text-amber-700 dark:text-amber-400">Pending</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.pending}</p>
            <p className="text-sm text-muted-foreground mt-1">Awaiting submission</p>
          </CardContent>
        </Card>

        <Card className="border border-red-200/50 dark:border-red-800/30 bg-red-50/50 dark:bg-red-950/20 rounded-lg">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
              <span className="text-sm text-red-700 dark:text-red-400">Rejected</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{stats.rejected}</p>
            <p className="text-sm text-muted-foreground mt-1">Needs review</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Claims Records</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search claims..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select value={hmoFilter} onValueChange={setHmoFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All HMOs</SelectItem>
                  {hmoProviders.map(hmo => (
                    <SelectItem key={hmo} value={hmo}>{hmo}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="under-review">Under Review</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Claim #</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>HMO Provider</TableHead>
                <TableHead>Invoice</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Claim Amount</TableHead>
                <TableHead>Approved</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClaims.map((claim) => (
                <TableRow key={claim.id}>
                  <TableCell className="font-mono font-semibold">
                    {claim.claimNumber}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-semibold">{claim.patientName}</p>
                      <p className="text-sm text-muted-foreground">{claim.patientId}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-purple-600" />
                      <div>
                        <p className="font-semibold text-sm">{claim.hmoProvider}</p>
                        <p className="text-xs text-muted-foreground">{claim.policyNumber}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {claim.invoiceNumber}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <span className="text-sm">{new Date(claim.dateSubmitted).toLocaleDateString('en-NG')}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-bold">
                    {formatCurrency(claim.claimAmount)}
                  </TableCell>
                  <TableCell className="font-bold text-emerald-600">
                    {claim.approvedAmount > 0 ? formatCurrency(claim.approvedAmount) : '-'}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(claim.status)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedClaim(claim);
                          setShowViewModal(true);
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => toast.success('Downloading claim documents for ' + claim.claimNumber)}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      {claim.status === 'pending' && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => toast.success('Claim ' + claim.claimNumber + ' submitted to HMO')}
                        >
                          <Send className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Modals */}
      <SubmitClaimModal 
        open={showSubmitModal}
        onClose={() => setShowSubmitModal(false)}
      />
      <ViewClaimModal 
        claim={selectedClaim}
        open={showViewModal}
        onClose={() => {
          setShowViewModal(false);
          setSelectedClaim(null);
        }}
      />
    </div>
  );
}
