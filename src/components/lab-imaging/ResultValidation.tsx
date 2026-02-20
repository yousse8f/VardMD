import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ArrowLeft, CheckCircle, XCircle, Eye, FileText, AlertTriangle, User, Calendar, FlaskConical, Camera } from "lucide-react";
import type { LabResult } from "./LabImagingDashboard";

interface ResultValidationProps {
  onBack: () => void;
  onResultSelect: (result: LabResult) => void;
}

export function ResultValidation({ onBack, onResultSelect }: ResultValidationProps) {
  const [selectedResult, setSelectedResult] = useState<LabResult | null>(null);
  const [validationNotes, setValidationNotes] = useState("");
  const [activeTab, setActiveTab] = useState("pending");

  // Mock results data
  const mockResults: LabResult[] = [
    {
      id: "result-001",
      orderId: "LAB-2024-0003",
      performedBy: "Technician Amaka Okafor",
      values: {
        "Parasite Detected": "Positive",
        "Parasite Type": "P. falciparum",
        "Parasite Density": "1,500/μL"
      },
      preliminaryNotes: "Moderate parasitemia detected. Patient shows classic ring forms.",
      status: "submitted",
      createdAt: "2024-08-30T11:30:00Z",
      updatedAt: "2024-08-30T11:30:00Z"
    },
    {
      id: "result-002",
      orderId: "IMG-2024-0002",
      performedBy: "Radiographer Biodun Adeyemi",
      files: [
        { id: "file-001", name: "chest_xray_001.jpg", url: "#", type: "image/jpeg" },
        { id: "file-002", name: "radiology_report.pdf", url: "#", type: "application/pdf" }
      ],
      preliminaryNotes: "Chest X-ray shows clear lung fields. No signs of pneumonia or other abnormalities.",
      status: "submitted",
      createdAt: "2024-08-30T10:45:00Z",
      updatedAt: "2024-08-30T10:45:00Z"
    },
    {
      id: "result-003",
      orderId: "LAB-2024-0001",
      performedBy: "Technician Chioma Eze",
      values: {
        "Hemoglobin": "8.5",
        "Hematocrit": "28",
        "WBC Count": "6.2",
        "Platelet Count": "320",
        "RBC Count": "3.8"
      },
      preliminaryNotes: "Low hemoglobin and hematocrit levels suggest iron deficiency anemia.",
      status: "validated",
      validatedBy: "Dr. Funmi Olayemi (Pathologist)",
      validatedAt: "2024-08-30T12:15:00Z",
      finalNotes: "Confirmed iron deficiency anemia. Recommend iron supplementation.",
      createdAt: "2024-08-30T09:30:00Z",
      updatedAt: "2024-08-30T12:15:00Z"
    }
  ];

  const getOrderDetails = (orderId: string) => {
    // Mock order lookup
    const orderMap: Record<string, any> = {
      "LAB-2024-0003": {
        patientName: "Blessing Adebayo",
        patientMrn: "MRN-001236",
        testName: "Malaria Parasite Test",
        department: "lab",
        priority: "stat",
        providerName: "Dr. Kemi Adeola"
      },
      "IMG-2024-0002": {
        patientName: "Chinedu Okoro",
        patientMrn: "MRN-001235",
        testName: "Chest X-Ray",
        department: "imaging",
        priority: "routine",
        providerName: "Dr. Fatima Abdullahi"
      },
      "LAB-2024-0001": {
        patientName: "Adunni Okafor",
        patientMrn: "MRN-001234",
        testName: "Complete Blood Count (CBC)",
        department: "lab",
        priority: "urgent",
        providerName: "Dr. Emeka Nwankwo"
      }
    };
    return orderMap[orderId] || {};
  };

  const filteredResults = mockResults.filter(result => {
    return activeTab === "all" || result.status === activeTab;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'submitted':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-200">
          Pending Validation
        </Badge>;
      case 'validated':
        return <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
          <CheckCircle className="h-3 w-3 mr-1" />
          Validated
        </Badge>;
      case 'rejected':
        return <Badge variant="secondary" className="bg-red-100 text-red-800 border-red-200">
          <XCircle className="h-3 w-3 mr-1" />
          Rejected
        </Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-NG', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleValidate = (result: LabResult) => {
    setSelectedResult(result);
  };

  const handleApprove = () => {
    if (selectedResult) {
      console.log('Approving result:', selectedResult.id, 'with notes:', validationNotes);
      setSelectedResult(null);
      setValidationNotes("");
    }
  };

  const handleReject = () => {
    if (selectedResult) {
      console.log('Rejecting result:', selectedResult.id, 'with notes:', validationNotes);
      setSelectedResult(null);
      setValidationNotes("");
    }
  };

  const getResultCounts = () => {
    return {
      all: mockResults.length,
      submitted: mockResults.filter(r => r.status === 'submitted').length,
      validated: mockResults.filter(r => r.status === 'validated').length,
      rejected: mockResults.filter(r => r.status === 'rejected').length
    };
  };

  const counts = getResultCounts();

  if (selectedResult) {
    const orderDetails = getOrderDetails(selectedResult.orderId);
    const isLabResult = orderDetails.department === 'lab';

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setSelectedResult(null)} className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Validation Queue</span>
          </Button>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={handleReject} className="text-red-600 border-red-200 hover:bg-red-50">
              <XCircle className="h-4 w-4 mr-2" />
              Reject
            </Button>
            <Button onClick={handleApprove} className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Approve & Validate
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Patient & Order Info */}
          <Card className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Order Information</h3>
                <p className="text-sm text-gray-600">Patient & test details</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-sm text-gray-500">Patient</Label>
                <p className="font-medium">{orderDetails.patientName}</p>
                <p className="text-sm text-gray-600">{orderDetails.patientMrn}</p>
              </div>
              <div>
                <Label className="text-sm text-gray-500">Test/Procedure</Label>
                <p className="font-medium">{orderDetails.testName}</p>
              </div>
              <div>
                <Label className="text-sm text-gray-500">Ordering Provider</Label>
                <p>{orderDetails.providerName}</p>
              </div>
              <div>
                <Label className="text-sm text-gray-500">Performed By</Label>
                <p>{selectedResult.performedBy}</p>
              </div>
              <div>
                <Label className="text-sm text-gray-500">Submitted</Label>
                <p>{formatDate(selectedResult.createdAt)}</p>
              </div>
            </div>
          </Card>

          {/* Results Review */}
          <Card className="lg:col-span-2 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-blue-100 rounded-lg">
                {isLabResult ? (
                  <FlaskConical className="h-5 w-5 text-blue-600" />
                ) : (
                  <Camera className="h-5 w-5 text-blue-600" />
                )}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Result Validation</h3>
                <p className="text-sm text-gray-600">Review and validate submitted results</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Results Display */}
              {isLabResult && selectedResult.values ? (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Test Results</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Parameter</TableHead>
                          <TableHead>Result</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {Object.entries(selectedResult.values).map(([param, value]) => {
                          const isAbnormal = param === "Hemoglobin" && parseFloat(value as string) < 12;
                          return (
                            <TableRow key={param}>
                              <TableCell className="font-medium">{param}</TableCell>
                              <TableCell className={isAbnormal ? "text-red-600 font-medium" : ""}>{value}</TableCell>
                              <TableCell>
                                {isAbnormal ? (
                                  <Badge variant="secondary" className="bg-red-100 text-red-800 border-red-200">
                                    <AlertTriangle className="h-3 w-3 mr-1" />
                                    Low
                                  </Badge>
                                ) : (
                                  <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                                    Normal
                                  </Badge>
                                )}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              ) : selectedResult.files ? (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Uploaded Files</h4>
                  <div className="space-y-3">
                    {selectedResult.files.map((file) => (
                      <div key={file.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-5 w-5 text-gray-600" />
                          <div>
                            <p className="font-medium">{file.name}</p>
                            <p className="text-sm text-gray-600">{file.type}</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Technician Notes */}
              {selectedResult.preliminaryNotes && (
                <div>
                  <Label className="text-sm text-gray-500">Technician Notes</Label>
                  <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm">{selectedResult.preliminaryNotes}</p>
                  </div>
                </div>
              )}

              {/* Validation Notes */}
              <div>
                <Label htmlFor="validation-notes">Validation Notes</Label>
                <Textarea
                  id="validation-notes"
                  value={validationNotes}
                  onChange={(e) => setValidationNotes(e.target.value)}
                  placeholder="Enter your validation notes, interpretation, or reason for rejection..."
                  rows={4}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center pt-4">
                <p className="text-sm text-gray-500">
                  Validated results will be released to the provider and patient
                </p>
                <div className="flex space-x-3">
                  <Button variant="outline" onClick={handleReject} className="text-red-600 border-red-200 hover:bg-red-50">
                    <XCircle className="h-4 w-4 mr-2" />
                    Reject
                  </Button>
                  <Button onClick={handleApprove} className="bg-green-600 hover:bg-green-700">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve & Validate
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="flex items-center space-x-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </Button>
      </div>

      {/* Validation Queue */}
      <Card>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-gray-100">
            <TabsTrigger value="all">All Results ({counts.all})</TabsTrigger>
            <TabsTrigger value="submitted">Pending ({counts.submitted})</TabsTrigger>
            <TabsTrigger value="validated">Validated ({counts.validated})</TabsTrigger>
            <TabsTrigger value="rejected">Rejected ({counts.rejected})</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Test/Procedure</TableHead>
                    <TableHead>Performed By</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredResults.map((result) => {
                    const orderDetails = getOrderDetails(result.orderId);
                    return (
                      <TableRow key={result.id} className="hover:bg-gray-50">
                        <TableCell className="font-medium">{result.orderId}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{orderDetails.patientName}</div>
                            <div className="text-sm text-gray-500">{orderDetails.patientMrn}</div>
                          </div>
                        </TableCell>
                        <TableCell>{orderDetails.testName}</TableCell>
                        <TableCell>{result.performedBy}</TableCell>
                        <TableCell>{getStatusBadge(result.status)}</TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {formatDate(result.createdAt)}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleValidate(result)}
                            className="flex items-center space-x-1"
                          >
                            <Eye className="h-4 w-4" />
                            <span>Review</span>
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>

              {filteredResults.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <div className="mb-2">No results found</div>
                  <div className="text-sm">All results have been processed</div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}