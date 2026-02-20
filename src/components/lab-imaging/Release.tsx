import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Checkbox } from "../ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ArrowLeft, Send, Eye, FileText, CheckCircle, Clock, AlertTriangle, User, Bell } from "lucide-react";
import type { LabResult } from "./LabImagingDashboard";

interface ReleaseProps {
  onBack: () => void;
}

export function Release({ onBack }: ReleaseProps) {
  const [selectedResults, setSelectedResults] = useState<string[]>([]);
  const [coveringNote, setCoveringNote] = useState("");
  const [notifyProvider, setNotifyProvider] = useState(true);
  const [notifyPatient, setNotifyPatient] = useState(false);
  const [activeTab, setActiveTab] = useState("pending");

  // Mock validated results ready for release
  const mockValidatedResults: (LabResult & { orderInfo: any })[] = [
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
      finalNotes: "Confirmed iron deficiency anemia. Recommend iron supplementation and dietary counseling.",
      status: "validated",
      validatedBy: "Dr. Funmi Olayemi (Pathologist)",
      validatedAt: "2024-08-30T12:15:00Z",
      createdAt: "2024-08-30T09:30:00Z",
      updatedAt: "2024-08-30T12:15:00Z",
      orderInfo: {
        patientName: "Adunni Okafor",
        patientMrn: "MRN-001234",
        testName: "Complete Blood Count (CBC)",
        department: "lab",
        priority: "urgent",
        providerName: "Dr. Emeka Nwankwo"
      }
    },
    {
      id: "result-004",
      orderId: "LAB-2024-0006",
      performedBy: "Technician Amaka Okafor",
      values: {
        "Total Cholesterol": "180",
        "HDL Cholesterol": "45",
        "LDL Cholesterol": "110",
        "Triglycerides": "125"
      },
      preliminaryNotes: "All lipid parameters within normal limits.",
      finalNotes: "Normal lipid profile. Continue current lifestyle modifications.",
      status: "validated",
      validatedBy: "Dr. Funmi Olayemi (Pathologist)",
      validatedAt: "2024-08-30T13:30:00Z",
      createdAt: "2024-08-30T11:00:00Z",
      updatedAt: "2024-08-30T13:30:00Z",
      orderInfo: {
        patientName: "Kemi Adebayo",
        patientMrn: "MRN-001239",
        testName: "Lipid Profile",
        department: "lab",
        priority: "routine",
        providerName: "Dr. Yemi Olanrewaju"
      }
    },
    {
      id: "result-005",
      orderId: "IMG-2024-0005",
      performedBy: "Radiographer Biodun Adeyemi",
      files: [
        { id: "file-003", name: "ultrasound_abdomen.jpg", url: "#", type: "image/jpeg" },
        { id: "file-004", name: "ultrasound_report.pdf", url: "#", type: "application/pdf" }
      ],
      preliminaryNotes: "Abdominal ultrasound shows normal liver, gallbladder, and kidneys.",
      finalNotes: "Normal abdominal ultrasound. No pathological findings detected.",
      status: "validated",
      validatedBy: "Dr. Sola Adebisi (Radiologist)",
      validatedAt: "2024-08-30T14:00:00Z",
      createdAt: "2024-08-30T12:30:00Z",
      updatedAt: "2024-08-30T14:00:00Z",
      orderInfo: {
        patientName: "Tunde Agbaje",
        patientMrn: "MRN-001237",
        testName: "Abdominal Ultrasound",
        department: "imaging",
        priority: "routine",
        providerName: "Dr. Amina Yusuf"
      }
    }
  ];

  // Mock released results
  const mockReleasedResults: (LabResult & { orderInfo: any; releasedAt: string })[] = [
    {
      id: "result-006",
      orderId: "LAB-2024-0007",
      performedBy: "Technician Grace Okpara",
      values: {
        "Parasite Detected": "Negative",
        "Parasite Type": "N/A",
        "Parasite Density": "0"
      },
      preliminaryNotes: "No malaria parasites detected in blood smear.",
      finalNotes: "Negative for malaria parasites. Symptoms may be due to other causes.",
      status: "released",
      validatedBy: "Dr. Funmi Olayemi (Pathologist)",
      validatedAt: "2024-08-30T10:00:00Z",
      createdAt: "2024-08-30T08:30:00Z",
      updatedAt: "2024-08-30T10:30:00Z",
      releasedAt: "2024-08-30T10:30:00Z",
      orderInfo: {
        patientName: "Samuel Okonkwo",
        patientMrn: "MRN-001240",
        testName: "Malaria Parasite Test",
        department: "lab",
        priority: "urgent",
        providerName: "Dr. Bola Adeyemi"
      }
    }
  ];

  const getFilteredResults = () => {
    switch (activeTab) {
      case "pending":
        return mockValidatedResults;
      case "released":
        return mockReleasedResults;
      default:
        return [...mockValidatedResults, ...mockReleasedResults];
    }
  };

  const filteredResults = getFilteredResults();

  const handleSelectResult = (resultId: string) => {
    setSelectedResults(prev =>
      prev.includes(resultId)
        ? prev.filter(id => id !== resultId)
        : [...prev, resultId]
    );
  };

  const handleSelectAll = () => {
    if (selectedResults.length === mockValidatedResults.length) {
      setSelectedResults([]);
    } else {
      setSelectedResults(mockValidatedResults.map(r => r.id));
    }
  };

  const handleBulkRelease = () => {
    console.log('Releasing results:', selectedResults);
    console.log('Covering note:', coveringNote);
    console.log('Notify provider:', notifyProvider);
    console.log('Notify patient:', notifyPatient);
    
    // Reset form
    setSelectedResults([]);
    setCoveringNote("");
    setNotifyProvider(true);
    setNotifyPatient(false);
  };

  const handleSingleRelease = (resultId: string) => {
    console.log('Releasing single result:', resultId);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'validated':
        return <Badge variant="secondary" className="bg-purple-100 text-purple-800 border-purple-200">
          <Clock className="h-3 w-3 mr-1" />
          Ready for Release
        </Badge>;
      case 'released':
        return <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
          <CheckCircle className="h-3 w-3 mr-1" />
          Released
        </Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityIcon = (priority: string) => {
    if (priority === 'urgent' || priority === 'stat') {
      return <AlertTriangle className="h-4 w-4 text-orange-500" />;
    }
    return null;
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

  const getResultCounts = () => {
    return {
      all: [...mockValidatedResults, ...mockReleasedResults].length,
      pending: mockValidatedResults.length,
      released: mockReleasedResults.length
    };
  };

  const counts = getResultCounts();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="flex items-center space-x-2">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </Button>
        {activeTab === "pending" && selectedResults.length > 0 && (
          <div className="flex space-x-2">
            <Button variant="outline" onClick={() => setSelectedResults([])}>
              Clear Selection
            </Button>
            <Button onClick={handleBulkRelease} className="bg-green-600 hover:bg-green-700">
              <Send className="h-4 w-4 mr-2" />
              Release Selected ({selectedResults.length})
            </Button>
          </div>
        )}
      </div>

      {/* Release Options */}
      {activeTab === "pending" && selectedResults.length > 0 && (
        <Card className="p-4">
          <div className="space-y-4">
            <div>
              <Label htmlFor="covering-note">Release Note (Optional)</Label>
              <Textarea
                id="covering-note"
                value={coveringNote}
                onChange={(e) => setCoveringNote(e.target.value)}
                placeholder="Add any additional notes for the release..."
                rows={3}
              />
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="notify-provider"
                  checked={notifyProvider}
                  onCheckedChange={setNotifyProvider}
                />
                <Label htmlFor="notify-provider" className="text-sm">
                  Notify Provider
                </Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="notify-patient"
                  checked={notifyPatient}
                  onCheckedChange={setNotifyPatient}
                />
                <Label htmlFor="notify-patient" className="text-sm">
                  Notify Patient
                </Label>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Results Table */}
      <Card>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-gray-100">
            <TabsTrigger value="all">All Results ({counts.all})</TabsTrigger>
            <TabsTrigger value="pending">Pending Release ({counts.pending})</TabsTrigger>
            <TabsTrigger value="released">Released ({counts.released})</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    {activeTab === "pending" && (
                      <TableHead className="w-12">
                        <Checkbox
                          checked={selectedResults.length === mockValidatedResults.length}
                          onCheckedChange={handleSelectAll}
                        />
                      </TableHead>
                    )}
                    <TableHead>Order ID</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Test/Procedure</TableHead>
                    <TableHead>Validated By</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredResults.map((result) => (
                    <TableRow key={result.id} className="hover:bg-gray-50">
                      {activeTab === "pending" && (
                        <TableCell>
                          <Checkbox
                            checked={selectedResults.includes(result.id)}
                            onCheckedChange={() => handleSelectResult(result.id)}
                          />
                        </TableCell>
                      )}
                      <TableCell className="font-medium">
                        <div className="flex items-center space-x-2">
                          {getPriorityIcon(result.orderInfo.priority)}
                          <span>{result.orderId}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{result.orderInfo.patientName}</div>
                          <div className="text-sm text-gray-500">{result.orderInfo.patientMrn}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{result.orderInfo.testName}</div>
                          <div className="text-sm text-gray-500 capitalize">{result.orderInfo.department}</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">
                        {result.validatedBy}
                      </TableCell>
                      <TableCell>{getStatusBadge(result.status)}</TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {result.status === "released" && "releasedAt" in result
                          ? formatDate(result.releasedAt)
                          : formatDate(result.validatedAt || result.updatedAt)
                        }
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          {result.status === "validated" && (
                            <Button
                              size="sm"
                              onClick={() => handleSingleRelease(result.id)}
                              className="bg-green-600 hover:bg-green-700"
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

              {filteredResults.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <div className="mb-2">No results found</div>
                  <div className="text-sm">
                    {activeTab === "pending" ? "All results have been released" : "No results available"}
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </Card>

      {/* Release Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Clock className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">{counts.pending}</div>
              <div className="text-sm text-gray-600">Pending Release</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">{counts.released}</div>
              <div className="text-sm text-gray-600">Released Today</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Bell className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">24</div>
              <div className="text-sm text-gray-600">Notifications Sent</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}