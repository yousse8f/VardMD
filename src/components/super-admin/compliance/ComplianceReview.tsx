import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Progress } from "../../ui/progress";
import { Separator } from "../../ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { toast } from "sonner@2.0.3";
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  FileText, 
  Clock,
  Eye,
  Download,
  Upload,
  User,
  Building,
  Calendar,
  Activity,
  ArrowLeft,
  Send,
  Save,
  RefreshCw
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";

interface ComplianceReviewProps {
  onBack: () => void;
  tenantId?: string;
  reviewType?: string;
}

// Mock compliance review data
const complianceReviews = [
  {
    id: 'REV-001',
    tenantId: 'TNT-001',
    tenantName: 'Lagos University Teaching Hospital',
    reviewType: 'HIPAA Audit',
    status: 'in-progress',
    priority: 'high',
    requestedBy: 'Dr. Adebayo Ogundimu',
    requestedDate: '2025-08-25',
    dueDate: '2025-09-10',
    assignedTo: 'Ibrahim Yakubu',
    progress: 65,
    findings: [
      {
        id: 'F001',
        category: 'Administrative Safeguards',
        type: 'non-compliance',
        severity: 'medium',
        description: 'Missing designated security officer documentation',
        recommendation: 'Assign and document a designated security officer',
        status: 'open'
      },
      {
        id: 'F002',
        category: 'Physical Safeguards',
        type: 'compliant',
        severity: 'low',
        description: 'Proper access controls implemented',
        recommendation: 'Continue current practices',
        status: 'resolved'
      },
      {
        id: 'F003',
        category: 'Technical Safeguards',
        type: 'warning',
        severity: 'high',
        description: 'Weak password policies detected',
        recommendation: 'Implement stronger password requirements and MFA',
        status: 'in-progress'
      }
    ],
    documents: [
      { name: 'HIPAA Risk Assessment.pdf', uploadDate: '2025-08-26', size: '2.3 MB' },
      { name: 'Security Policies.docx', uploadDate: '2025-08-27', size: '1.8 MB' },
      { name: 'Staff Training Records.xlsx', uploadDate: '2025-08-28', size: '856 KB' }
    ]
  },
  {
    id: 'REV-002',
    tenantId: 'TNT-002',
    tenantName: 'Eko Hospital Plc',
    reviewType: 'NDPR Assessment',
    status: 'completed',
    priority: 'medium',
    requestedBy: 'Dr. Funmi Adeyemi',
    requestedDate: '2025-08-15',
    dueDate: '2025-08-30',
    assignedTo: 'Compliance Team',
    progress: 100,
    findings: [
      {
        id: 'F004',
        category: 'Data Processing',
        type: 'compliant',
        severity: 'low',
        description: 'Proper consent mechanisms in place',
        recommendation: 'Maintain current consent processes',
        status: 'resolved'
      },
      {
        id: 'F005',
        category: 'Data Storage',
        type: 'compliant',
        severity: 'low',
        description: 'Data stored within Nigerian borders',
        recommendation: 'Continue local data storage practices',
        status: 'resolved'
      }
    ],
    documents: [
      { name: 'NDPR Compliance Report.pdf', uploadDate: '2025-08-30', size: '3.1 MB' },
      { name: 'Data Processing Records.pdf', uploadDate: '2025-08-29', size: '1.2 MB' }
    ]
  }
];

export function ComplianceReview({ onBack, tenantId, reviewType }: ComplianceReviewProps) {
  const [selectedReview, setSelectedReview] = useState(complianceReviews[0]);
  const [activeTab, setActiveTab] = useState('overview');
  const [newFinding, setNewFinding] = useState({
    category: '',
    type: '',
    severity: '',
    description: '',
    recommendation: ''
  });
  const [showAddFinding, setShowAddFinding] = useState(false);

  const statusColors = {
    'completed': 'bg-green-100 text-green-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    'pending': 'bg-yellow-100 text-yellow-800',
    'overdue': 'bg-red-100 text-red-800'
  };

  const priorityColors = {
    low: 'bg-gray-100 text-gray-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800',
    critical: 'bg-red-200 text-red-900'
  };

  const severityColors = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800',
    critical: 'bg-red-200 text-red-900'
  };

  const typeColors = {
    compliant: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    'non-compliance': 'bg-red-100 text-red-800'
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'in-progress':
        return <Clock className="h-4 w-4 text-blue-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'overdue':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      default:
        return <Shield className="h-4 w-4 text-gray-500" />;
    }
  };

  const handleAddFinding = () => {
    // Add new finding logic
    toast.success("Finding added successfully");
    setShowAddFinding(false);
    setNewFinding({
      category: '',
      type: '',
      severity: '',
      description: '',
      recommendation: ''
    });
  };

  const handleSubmitReview = () => {
    toast.success("Review submitted successfully");
  };

  const handleApproveReview = () => {
    toast.success("Review approved and report generated");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Compliance
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">Compliance Review</h1>
            <p className="text-gray-600">Review tenant compliance status and findings</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Send className="h-4 w-4 mr-2" />
            Submit Review
          </Button>
        </div>
      </div>

      {/* Review Selection */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Select Review</Label>
              <Select 
                value={selectedReview.id} 
                onValueChange={(value) => setSelectedReview(complianceReviews.find(r => r.id === value) || complianceReviews[0])}
              >
                <SelectTrigger className="w-80">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {complianceReviews.map((review) => (
                    <SelectItem key={review.id} value={review.id}>
                      {review.tenantName} - {review.reviewType}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Data
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Review Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Review Status</p>
                <div className="flex items-center space-x-2 mt-1">
                  {getStatusIcon(selectedReview.status)}
                  <Badge className={statusColors[selectedReview.status as keyof typeof statusColors]}>
                    {selectedReview.status.replace('-', ' ').toUpperCase()}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Priority Level</p>
                <Badge className={priorityColors[selectedReview.priority as keyof typeof priorityColors]}>
                  {selectedReview.priority.toUpperCase()}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Progress</p>
                <div className="mt-2">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span>{selectedReview.progress}%</span>
                    <span className="text-gray-500">Complete</span>
                  </div>
                  <Progress value={selectedReview.progress} className="h-2" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Due Date</p>
                <p className="font-medium">{new Date(selectedReview.dueDate).toLocaleDateString()}</p>
                <p className="text-xs text-gray-500">
                  {Math.ceil((new Date(selectedReview.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days remaining
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Review */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="findings">Findings</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Review Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-gray-600">Review ID</Label>
                    <p className="font-medium">{selectedReview.id}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600">Review Type</Label>
                    <p className="font-medium">{selectedReview.reviewType}</p>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-gray-600">Tenant</Label>
                    <div className="flex items-center space-x-2">
                      <Building className="h-4 w-4 text-gray-400" />
                      <p className="font-medium">{selectedReview.tenantName}</p>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600">Requested By</Label>
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <p className="font-medium">{selectedReview.requestedBy}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-gray-600">Request Date</Label>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <p className="font-medium">{new Date(selectedReview.requestedDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600">Assigned To</Label>
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <p className="font-medium">{selectedReview.assignedTo}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Findings Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-green-100 rounded-full">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      </div>
                      <p className="text-2xl font-bold text-green-600">
                        {selectedReview.findings.filter(f => f.type === 'compliant').length}
                      </p>
                      <p className="text-sm text-gray-600">Compliant</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-yellow-100 rounded-full">
                        <AlertTriangle className="h-6 w-6 text-yellow-600" />
                      </div>
                      <p className="text-2xl font-bold text-yellow-600">
                        {selectedReview.findings.filter(f => f.type === 'warning').length}
                      </p>
                      <p className="text-sm text-gray-600">Warnings</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-red-100 rounded-full">
                        <XCircle className="h-6 w-6 text-red-600" />
                      </div>
                      <p className="text-2xl font-bold text-red-600">
                        {selectedReview.findings.filter(f => f.type === 'non-compliance').length}
                      </p>
                      <p className="text-sm text-gray-600">Non-Compliant</p>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium mb-2">Severity Breakdown</h4>
                    <div className="space-y-2">
                      {['high', 'medium', 'low'].map((severity) => {
                        const count = selectedReview.findings.filter(f => f.severity === severity).length;
                        const percentage = (count / selectedReview.findings.length) * 100;
                        return (
                          <div key={severity} className="flex items-center justify-between">
                            <span className="text-sm capitalize">{severity} Severity</span>
                            <div className="flex items-center space-x-2">
                              <Progress value={percentage} className="w-20 h-2" />
                              <span className="text-sm text-gray-600">{count}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="findings" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Review Findings</h3>
            <Button onClick={() => setShowAddFinding(true)}>
              <FileText className="h-4 w-4 mr-2" />
              Add Finding
            </Button>
          </div>

          <Card>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedReview.findings.map((finding) => (
                      <TableRow key={finding.id}>
                        <TableCell className="font-medium">{finding.id}</TableCell>
                        <TableCell>{finding.category}</TableCell>
                        <TableCell>
                          <Badge className={typeColors[finding.type as keyof typeof typeColors]}>
                            {finding.type.replace('-', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={severityColors[finding.severity as keyof typeof severityColors]}>
                            {finding.severity.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-xs">
                          <p className="truncate">{finding.description}</p>
                        </TableCell>
                        <TableCell>
                          <Badge variant={finding.status === 'resolved' ? 'default' : 'secondary'}>
                            {finding.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Supporting Documents</h3>
            <Button>
              <Upload className="h-4 w-4 mr-2" />
              Upload Document
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedReview.documents.map((doc, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <FileText className="h-8 w-8 text-blue-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{doc.name}</p>
                      <p className="text-xs text-gray-500">
                        {doc.size} • Uploaded {new Date(doc.uploadDate).toLocaleDateString()}
                      </p>
                      <div className="flex space-x-2 mt-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-3 w-3 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Review Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { 
                    date: selectedReview.requestedDate, 
                    title: 'Review Requested', 
                    description: `Review requested by ${selectedReview.requestedBy}`,
                    status: 'completed'
                  },
                  { 
                    date: '2025-08-26', 
                    title: 'Review Assigned', 
                    description: `Assigned to ${selectedReview.assignedTo}`,
                    status: 'completed'
                  },
                  { 
                    date: '2025-08-28', 
                    title: 'Initial Assessment', 
                    description: 'Initial compliance assessment completed',
                    status: 'completed'
                  },
                  { 
                    date: '2025-09-01', 
                    title: 'Findings Documented', 
                    description: `${selectedReview.findings.length} findings documented`,
                    status: selectedReview.status === 'completed' ? 'completed' : 'current'
                  },
                  { 
                    date: selectedReview.dueDate, 
                    title: 'Review Due', 
                    description: 'Final review and report submission',
                    status: selectedReview.status === 'completed' ? 'completed' : 'pending'
                  }
                ].map((event, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-3 h-3 rounded-full mt-1.5 ${
                      event.status === 'completed' ? 'bg-green-500' :
                      event.status === 'current' ? 'bg-blue-500' :
                      'bg-gray-300'
                    }`} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{event.title}</h4>
                        <span className="text-sm text-gray-500">
                          {new Date(event.date).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{event.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add Finding Dialog */}
      <Dialog open={showAddFinding} onOpenChange={setShowAddFinding}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Finding</DialogTitle>
            <DialogDescription>
              Document a new compliance finding for this review.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Category</Label>
                <Select value={newFinding.category} onValueChange={(value) => setNewFinding(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="administrative">Administrative Safeguards</SelectItem>
                    <SelectItem value="physical">Physical Safeguards</SelectItem>
                    <SelectItem value="technical">Technical Safeguards</SelectItem>
                    <SelectItem value="data-processing">Data Processing</SelectItem>
                    <SelectItem value="data-storage">Data Storage</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label>Type</Label>
                <Select value={newFinding.type} onValueChange={(value) => setNewFinding(prev => ({ ...prev, type: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="compliant">Compliant</SelectItem>
                    <SelectItem value="warning">Warning</SelectItem>
                    <SelectItem value="non-compliance">Non-Compliance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Severity</Label>
              <Select value={newFinding.severity} onValueChange={(value) => setNewFinding(prev => ({ ...prev, severity: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select severity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Description</Label>
              <Textarea 
                value={newFinding.description}
                onChange={(e) => setNewFinding(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe the finding in detail..."
                rows={3}
              />
            </div>

            <div>
              <Label>Recommendation</Label>
              <Textarea 
                value={newFinding.recommendation}
                onChange={(e) => setNewFinding(prev => ({ ...prev, recommendation: e.target.value }))}
                placeholder="Provide recommendations for addressing this finding..."
                rows={3}
              />
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setShowAddFinding(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddFinding}>
                <Save className="h-4 w-4 mr-2" />
                Add Finding
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-2 pt-6 border-t">
        <Button variant="outline">
          <Save className="h-4 w-4 mr-2" />
          Save Draft
        </Button>
        <Button onClick={handleSubmitReview}>
          <Send className="h-4 w-4 mr-2" />
          Submit Review
        </Button>
        {selectedReview.status === 'completed' && (
          <Button onClick={handleApproveReview}>
            <CheckCircle className="h-4 w-4 mr-2" />
            Approve & Finalize
          </Button>
        )}
      </div>
    </div>
  );
}