import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { FileText, Plus, Download, Eye, Calendar } from "lucide-react";
import { AddMedicalReportModal } from "../modals/AddMedicalReportModal";

interface MedicalReportsSectionProps {
  patientId: string;
  displayStyle: 'cards' | 'table';
}

export function MedicalReportsSection({ patientId, displayStyle }: MedicalReportsSectionProps) {
  const [showAddModal, setShowAddModal] = useState(false);

  // Mock medical reports data - showing last 3
  const medicalReports = [
    {
      id: "REP-001",
      title: "Comprehensive Medical Examination",
      type: "General Checkup",
      date: "2025-10-01",
      provider: "Dr. Adewale Ogunleye",
      status: "Final" as const,
      fileSize: "2.4 MB"
    },
    {
      id: "REP-002",
      title: "Cardiology Consultation Report",
      type: "Specialist Report",
      date: "2025-09-20",
      provider: "Dr. Ngozi Adekunle",
      status: "Final" as const,
      fileSize: "1.8 MB"
    },
    {
      id: "REP-003",
      title: "Laboratory Test Results - Full Blood Count",
      type: "Lab Report",
      date: "2025-09-15",
      provider: "Reddington Hospital Lab",
      status: "Final" as const,
      fileSize: "856 KB"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Final': return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-400';
      case 'Preliminary': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-400';
      case 'Draft': return 'bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (displayStyle === 'table') {
    return (
      <>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle>Medical Reports (Last 3)</CardTitle>
            </div>
            <Button size="sm" onClick={() => setShowAddModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add New Report
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Report Title</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Provider</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {medicalReports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell className="font-medium">{report.title}</TableCell>
                    <TableCell>{report.type}</TableCell>
                    <TableCell>{new Date(report.date).toLocaleDateString('en-NG')}</TableCell>
                    <TableCell>{report.provider}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(report.status)}>{report.status}</Badge>
                    </TableCell>
                    <TableCell>{report.fileSize}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <AddMedicalReportModal 
          open={showAddModal} 
          onClose={() => setShowAddModal(false)} 
          patientId={patientId} 
        />
      </>
    );
  }

  // Card Style
  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-primary" />
            <CardTitle>Medical Reports (Last 3)</CardTitle>
          </div>
          <Button size="sm" onClick={() => setShowAddModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add New Report
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {medicalReports.map((report) => (
              <div
                key={report.id}
                className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start space-x-3 flex-1">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium mb-1">{report.title}</h4>
                    <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(report.date).toLocaleDateString('en-NG', { 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </span>
                      <span>{report.type}</span>
                      <span>{report.provider}</span>
                      <span>{report.fileSize}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={getStatusColor(report.status)}>{report.status}</Badge>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AddMedicalReportModal 
        open={showAddModal} 
        onClose={() => setShowAddModal(false)} 
        patientId={patientId} 
      />
    </>
  );
}
