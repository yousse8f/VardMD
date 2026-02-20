import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { 
  Search, 
  User, 
  Calendar, 
  FileText, 
  Activity, 
  Heart, 
  Stethoscope,
  Plus,
  Edit,
  Save,
  ChevronDown,
  ChevronRight,
  Eye,
  X,
  FlaskConical
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function PatientChart() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPatient, setSelectedPatient] = useState("Chioma Okoro");
  const [expandedSections, setExpandedSections] = useState({
    patientInfo: true,
    vitals: true,
    medicalReport: true,
    vitalsTable: true,
    investigation: true,
    diagnosis: true,
    complaint: true,
    invoices: true
  });

  // Modal states
  const [showViewReportModal, setShowViewReportModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [showAddInvestigationModal, setShowAddInvestigationModal] = useState(false);
  const [showEditDiagnosisModal, setShowEditDiagnosisModal] = useState(false);
  const [selectedDiagnosis, setSelectedDiagnosis] = useState(null);
  const [showEditComplaintModal, setShowEditComplaintModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [showAddInvoiceModal, setShowAddInvoiceModal] = useState(false);

  // Mock patient data
  const patientData = {
    lastCheck: "29/08/2025",
    birthDate: "15/03/1985", 
    currentVitals: "Stable",
    surgicalHistory: "Appendectomy 2020",
    drugAllergy: "Penicillin",
    patientWeight: "65kg",
    lastVisit: "25/08/2025",
    lastName: "Okoro",
    patientName: "Chioma",
    patientComments: "Regular follow-up patient. No major concerns."
  };

  const vitalActivities = [
    { name: "Blood Pressure", value: "120/80", unit: "mmHg", status: "Normal" },
    { name: "Heart Rate", value: "72", unit: "bpm", status: "Normal" },
    { name: "Temperature", value: "36.8", unit: "°C", status: "Normal" },
    { name: "Respiratory Rate", value: "16", unit: "/min", status: "Normal" }
  ];

  const medicalReports = [
    {
      date: "29/08/2025",
      type: "Dr. Adamu Abubakar",
      description: "ECG - Heart rhythm normal parameters on examination in normal",
      result: "Normal",
      status: "View"
    },
    {
      date: "28/08/2025", 
      type: "Dr. Fatima Obi",
      description: "Blood work Anemia",
      result: "Anemia",
      status: "View"
    }
  ];

  const vitalsHistory = [
    {
      date: "29/08/2025",
      time: "14:30",
      weight: "65",
      height: "1.65",
      temperature: "36.8",
      bloodPressure: "120/80",
      bloodSugar: "95"
    },
    {
      date: "25/08/2025",
      time: "10:15", 
      weight: "64.5",
      height: "1.65",
      temperature: "37.0",
      bloodPressure: "118/75",
      bloodSugar: "92"
    }
  ];

  const investigations = [
    {
      investigation: "Chest X-ray",
      date: "28/08/2025",
      result: "Normal",
      status: "Completed"
    },
    {
      investigation: "Hemoglobin level",  
      date: "27/08/2025",
      result: "Low (9.5g/dL)",
      status: "Completed"
    },
    {
      investigation: "Urine Analysis",
      date: "26/08/2025", 
      result: "Normal",
      status: "Completed"
    }
  ];

  const diagnosisData = [
    {
      date: "29/08/2025",
      description: "Iron deficiency anemia",
      type: "Primary",
      status: "Active",
      doctor: "Dr. Adamu Johnson"
    },
    {
      date: "25/08/2025",
      description: "Hypertension",
      type: "Secondary", 
      status: "Controlled",
      doctor: "Dr. Fatima Hassan"
    }
  ];

  const complaints = [
    {
      date: "29/08/2025",
      complaint: "Patient complains of fatigue and dizziness",
      examination: "Physical examination shows pale conjunctiva", 
      assessment: "Iron deficiency anemia confirmed",
      plan: "Start iron supplementation and follow up in 2 weeks",
      administration: "Prescribed ferrous sulfate 325mg daily"
    }
  ];

  const invoices = [
    {
      invoiceNo: "INV-2025/001",
      amount: "₦15,000",
      description: "Consultation and blood work",
      status: "Paid"
    },
    {
      invoiceNo: "INV-2025/002", 
      amount: "₦8,500",
      description: "Follow-up consultation",
      status: "Pending"
    }
  ];

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section as keyof typeof prev]
    }));
  };

  const handleSaveVitals = () => {
    toast.success("Latest vitals saved successfully");
  };

  const handleSaveReport = () => {
    toast.success("Medical report saved successfully");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Patient Medical History</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search Patients"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            Search
          </Button>
        </div>
      </div>

      {/* Patient Information Summary */}
      <Card>
        <CardHeader 
          className="cursor-pointer"
          onClick={() => toggleSection('patientInfo')}
        >
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              {expandedSections.patientInfo ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              Patient Information
            </CardTitle>
          </div>
        </CardHeader>
        {expandedSections.patientInfo && (
          <CardContent>
            <div className="grid grid-cols-3 gap-6">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Last Check</Label>
                  <p className="text-sm text-gray-600">{patientData.lastCheck}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Birth Date</Label>
                  <p className="text-sm text-gray-600">{patientData.birthDate}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Current Vitals</Label>
                  <p className="text-sm text-gray-600">{patientData.currentVitals}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Surgical History</Label>
                  <p className="text-sm text-gray-600">{patientData.surgicalHistory}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Drug Allergy</Label>
                  <p className="text-sm text-gray-600">{patientData.drugAllergy}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Patient Weight</Label>
                  <p className="text-sm text-gray-600">{patientData.patientWeight}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Last Visit</Label>
                  <p className="text-sm text-gray-600">{patientData.lastVisit}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4">
              <div>
                <Label>Last Name</Label>
                <Input value={patientData.lastName} readOnly />
              </div>
              <div>
                <Label>Patient Name</Label>
                <Input value={patientData.patientName} readOnly />
              </div>
              <div>
                <Label>Patient Comments</Label>
                <Input value={patientData.patientComments} readOnly />
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Add Latest Vitals */}
      <Card>
        <CardHeader>
          <CardTitle>Add Latest Vitals</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-4 mb-4">
            <div>
              <Label>Height</Label>
              <Input placeholder="Enter height" />
            </div>
            <div>
              <Label>Weight</Label>
              <Input placeholder="Enter weight" />
            </div>
            <div>
              <Label>Blood Pressure</Label>
              <Input placeholder="120/80" />
            </div>
            <div>
              <Label>Blood Sugar</Label>
              <Input placeholder="Enter value" />
            </div>
            <div className="flex items-end">
              <Button onClick={handleSaveVitals} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
            </div>
          </div>

          <div className="mt-4">
            <h4 className="font-medium mb-3">Vital Activities</h4>
            <div className="grid grid-cols-4 gap-4">
              {vitalActivities.map((vital, index) => (
                <div key={index} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{vital.name}</p>
                      <p className="text-lg font-bold">{vital.value} <span className="text-sm font-normal text-gray-500">{vital.unit}</span></p>
                    </div>
                    <Badge 
                      variant={vital.status === "Normal" ? "outline" : "destructive"}
                      className={vital.status === "Normal" ? "bg-green-50 text-green-700 border-green-200" : ""}
                    >
                      {vital.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Medical Report */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Medical Report</CardTitle>
          <Button onClick={handleSaveReport} className="bg-primary hover:bg-primary/90">
            Save
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Result</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {medicalReports.map((report, index) => (
                <TableRow key={index}>
                  <TableCell>{report.date}</TableCell>
                  <TableCell>{report.type}</TableCell>
                  <TableCell>{report.description}</TableCell>
                  <TableCell>
                    <Badge variant={report.result === "Normal" ? "outline" : "secondary"}>
                      {report.result}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => {
                        setSelectedReport(report);
                        setShowViewReportModal(true);
                      }}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      {report.status}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Vitals Table */}
      <Card>
        <CardHeader>
          <CardTitle>Vitals</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date/Time</TableHead>
                <TableHead>Weight</TableHead>
                <TableHead>Height</TableHead>
                <TableHead>Temperature</TableHead>
                <TableHead>Blood Pressure</TableHead>
                <TableHead>Blood Sugar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vitalsHistory.map((vital, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{vital.date}</p>
                      <p className="text-sm text-gray-500">{vital.time}</p>
                    </div>
                  </TableCell>
                  <TableCell>{vital.weight}kg</TableCell>
                  <TableCell>{vital.height}m</TableCell>
                  <TableCell>{vital.temperature}°C</TableCell>
                  <TableCell>{vital.bloodPressure}</TableCell>
                  <TableCell>{vital.bloodSugar}mg/dL</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Investigation */}
      <Card>
        <CardHeader>
          <CardTitle>Investigation</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Investigation</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Result</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {investigations.map((investigation, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{investigation.investigation}</TableCell>
                  <TableCell>{investigation.date}</TableCell>
                  <TableCell>
                    <Badge variant={investigation.result === "Normal" ? "outline" : "secondary"}>
                      {investigation.result}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{investigation.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Diagnosis, Prescriptions and Tests */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Diagnosis, Prescriptions and Tests</CardTitle>
          <Button className="bg-primary hover:bg-primary/90" onClick={() => setShowAddInvestigationModal(true)}>
            + Add Investigation
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {diagnosisData.map((diagnosis, index) => (
                <TableRow key={index}>
                  <TableCell>{diagnosis.date}</TableCell>
                  <TableCell>{diagnosis.description}</TableCell>
                  <TableCell>
                    <Badge variant={diagnosis.type === "Primary" ? "default" : "secondary"}>
                      {diagnosis.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={diagnosis.status === "Active" ? "destructive" : "outline"}>
                      {diagnosis.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{diagnosis.doctor}</TableCell>
                  <TableCell>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        setSelectedDiagnosis(diagnosis);
                        setShowEditDiagnosisModal(true);
                      }}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Complaint, Examination, Assessment, Plan and Administration */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Complaint, Examination, Assessment, Plan and Administration</CardTitle>
          <Button className="bg-primary hover:bg-primary/90">
            Save
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {complaints.map((complaint, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-medium">Entry Date: {complaint.date}</h4>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      setSelectedComplaint(complaint);
                      setShowEditComplaintModal(true);
                    }}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label className="font-medium">Complaint:</Label>
                    <p className="text-sm text-gray-700 mt-1">{complaint.complaint}</p>
                  </div>
                  <div>
                    <Label className="font-medium">Examination:</Label>
                    <p className="text-sm text-gray-700 mt-1">{complaint.examination}</p>
                  </div>
                  <div>
                    <Label className="font-medium">Assessment:</Label>
                    <p className="text-sm text-gray-700 mt-1">{complaint.assessment}</p>
                  </div>
                  <div>
                    <Label className="font-medium">Plan:</Label>
                    <p className="text-sm text-gray-700 mt-1">{complaint.plan}</p>
                  </div>
                  <div>
                    <Label className="font-medium">Administration:</Label>
                    <p className="text-sm text-gray-700 mt-1">{complaint.administration}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Invoices */}
      <Card>
        <CardHeader>
          <CardTitle>Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice No.</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{invoice.invoiceNo}</TableCell>
                  <TableCell className="font-medium text-green-600">{invoice.amount}</TableCell>
                  <TableCell>{invoice.description}</TableCell>
                  <TableCell>
                    <Badge variant={invoice.status === "Paid" ? "outline" : "secondary"}>
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="bg-green-50 hover:bg-green-100 text-green-600"
                      onClick={() => setShowAddInvoiceModal(true)}
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add Invoice
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* View Medical Report Modal */}
      <Dialog open={showViewReportModal} onOpenChange={setShowViewReportModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Medical Report Details</DialogTitle>
            <DialogDescription>View complete medical report information</DialogDescription>
          </DialogHeader>
          {selectedReport && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Date</Label>
                  <p className="text-sm text-gray-700">{selectedReport.date}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Doctor</Label>
                  <p className="text-sm text-gray-700">{selectedReport.type}</p>
                </div>
              </div>
              
              <div>
                <Label className="text-sm font-medium">Description</Label>
                <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded mt-1">{selectedReport.description}</p>
              </div>
              
              <div>
                <Label className="text-sm font-medium">Result</Label>
                <Badge variant={selectedReport.result === "Normal" ? "outline" : "secondary"} className="mt-1">
                  {selectedReport.result}
                </Badge>
              </div>
              
              <div>
                <Label className="text-sm font-medium">Additional Notes</Label>
                <Textarea 
                  placeholder="Add any additional notes about this report..."
                  className="min-h-[80px]"
                />
              </div>
              
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowViewReportModal(false)}>
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
                <Button className="bg-primary hover:bg-primary/90">
                  <Save className="h-4 w-4 mr-2" />
                  Save Notes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Investigation Modal */}
      <Dialog open={showAddInvestigationModal} onOpenChange={setShowAddInvestigationModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Add New Investigation</DialogTitle>
            <DialogDescription>Create a new investigation request</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Investigation Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select investigation type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="blood_work">Blood Work</SelectItem>
                  <SelectItem value="x_ray">X-Ray</SelectItem>
                  <SelectItem value="mri">MRI</SelectItem>
                  <SelectItem value="ct_scan">CT Scan</SelectItem>
                  <SelectItem value="ecg">ECG</SelectItem>
                  <SelectItem value="ultrasound">Ultrasound</SelectItem>
                  <SelectItem value="urine_analysis">Urine Analysis</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Priority</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="routine">Routine</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="stat">STAT</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Clinical Notes</Label>
              <Textarea placeholder="Enter clinical indication and notes..." className="min-h-[80px]" />
            </div>
            
            <div>
              <Label>Requested By</Label>
              <Input defaultValue="Dr. Adamu Johnson" readOnly />
            </div>
            
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowAddInvestigationModal(false)}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button 
                className="bg-primary hover:bg-primary/90"
                onClick={() => {
                  toast.success("Investigation request added successfully");
                  setShowAddInvestigationModal(false);
                }}
              >
                <FlaskConical className="h-4 w-4 mr-2" />
                Add Investigation
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Diagnosis Modal */}
      <Dialog open={showEditDiagnosisModal} onOpenChange={setShowEditDiagnosisModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Diagnosis</DialogTitle>
            <DialogDescription>Update diagnosis information</DialogDescription>
          </DialogHeader>
          {selectedDiagnosis && (
            <div className="space-y-4">
              <div>
                <Label>Description</Label>
                <Textarea 
                  defaultValue={selectedDiagnosis.description} 
                  className="min-h-[80px]" 
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Type</Label>
                  <Select defaultValue={selectedDiagnosis.type.toLowerCase()}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="primary">Primary</SelectItem>
                      <SelectItem value="secondary">Secondary</SelectItem>
                      <SelectItem value="differential">Differential</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Status</Label>
                  <Select defaultValue={selectedDiagnosis.status.toLowerCase()}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="controlled">Controlled</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                      <SelectItem value="chronic">Chronic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label>Treatment Plan</Label>
                <Textarea placeholder="Enter treatment plan and recommendations..." className="min-h-[100px]" />
              </div>
              
              <div>
                <Label>Follow-up Instructions</Label>
                <Textarea placeholder="Enter follow-up instructions..." className="min-h-[60px]" />
              </div>
              
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowEditDiagnosisModal(false)}>
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Button 
                  className="bg-primary hover:bg-primary/90"
                  onClick={() => {
                    toast.success("Diagnosis updated successfully");
                    setShowEditDiagnosisModal(false);
                  }}
                >
                  <Save className="h-4 w-4 mr-2" />
                  Update Diagnosis
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Complaint Modal */}
      <Dialog open={showEditComplaintModal} onOpenChange={setShowEditComplaintModal}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Clinical Assessment</DialogTitle>
            <DialogDescription>Update complaint, examination, assessment, plan and administration details</DialogDescription>
          </DialogHeader>
          {selectedComplaint && (
            <div className="space-y-6">
              <div>
                <Label>Chief Complaint</Label>
                <Textarea 
                  defaultValue={selectedComplaint.complaint}
                  placeholder="Patient's primary complaint..."
                  className="min-h-[80px]"
                />
              </div>
              
              <div>
                <Label>Physical Examination</Label>
                <Textarea 
                  defaultValue={selectedComplaint.examination}
                  placeholder="Physical examination findings..."
                  className="min-h-[80px]"
                />
              </div>
              
              <div>
                <Label>Clinical Assessment</Label>
                <Textarea 
                  defaultValue={selectedComplaint.assessment}
                  placeholder="Clinical assessment and impression..."
                  className="min-h-[80px]"
                />
              </div>
              
              <div>
                <Label>Treatment Plan</Label>
                <Textarea 
                  defaultValue={selectedComplaint.plan}
                  placeholder="Treatment plan and recommendations..."
                  className="min-h-[80px]"
                />
              </div>
              
              <div>
                <Label>Administration & Medications</Label>
                <Textarea 
                  defaultValue={selectedComplaint.administration}
                  placeholder="Medications administered and dosages..."
                  className="min-h-[80px]"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Next Review Date</Label>
                  <Input type="date" />
                </div>
                <div>
                  <Label>Priority Level</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="routine">Routine</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowEditComplaintModal(false)}>
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Button 
                  className="bg-primary hover:bg-primary/90"
                  onClick={() => {
                    toast.success("Clinical assessment updated successfully");
                    setShowEditComplaintModal(false);
                  }}
                >
                  <Save className="h-4 w-4 mr-2" />
                  Update Assessment
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Invoice Modal */}
      <Dialog open={showAddInvoiceModal} onOpenChange={setShowAddInvoiceModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Invoice</DialogTitle>
            <DialogDescription>Create a new invoice for patient services</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Patient Name</Label>
                <Input defaultValue="Chioma Okoro" readOnly />
              </div>
              <div>
                <Label>Invoice Date</Label>
                <Input type="date" defaultValue={new Date().toISOString().split('T')[0]} />
              </div>
            </div>
            
            <div>
              <Label>Services Provided</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select service category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="consultation">Consultation</SelectItem>
                  <SelectItem value="laboratory">Laboratory Tests</SelectItem>
                  <SelectItem value="imaging">Imaging Studies</SelectItem>
                  <SelectItem value="procedures">Procedures</SelectItem>
                  <SelectItem value="medication">Medications</SelectItem>
                  <SelectItem value="accommodation">Ward Accommodation</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Service Description</Label>
              <Textarea placeholder="Describe the services provided in detail..." className="min-h-[80px]" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Amount (₦)</Label>
                <Input type="number" placeholder="0.00" />
              </div>
              <div>
                <Label>Payment Method</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="card">Card Payment</SelectItem>
                    <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                    <SelectItem value="insurance">Insurance</SelectItem>
                    <SelectItem value="installment">Installment</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label>Insurance Information (if applicable)</Label>
              <Input placeholder="HMO/Insurance provider details" />
            </div>
            
            <div>
              <Label>Additional Notes</Label>
              <Textarea placeholder="Any additional notes or instructions..." className="min-h-[60px]" />
            </div>
            
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowAddInvoiceModal(false)}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button 
                className="bg-primary hover:bg-primary/90"
                onClick={() => {
                  toast.success("Invoice created successfully");
                  setShowAddInvoiceModal(false);
                }}
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Invoice
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}