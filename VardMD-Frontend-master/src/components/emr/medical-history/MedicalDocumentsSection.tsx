import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../ui/collapsible";
import { ChevronDown, ChevronUp, Plus, FileText, User, Calendar, Download, Eye, Paperclip } from "lucide-react";
import { AddDocumentModal } from "../modals/AddDocumentModal";

interface MedicalDocument {
  id: string;
  title: string;
  type: string;
  category: 'lab' | 'imaging' | 'prescription' | 'report' | 'other';
  fileType: 'pdf' | 'jpg' | 'png' | 'doc';
  uploadedBy: string;
  uploadedDate: string;
  size: string;
  notes?: string;
}

interface MedicalDocumentsSectionProps {
  patientId: string;
}

export function MedicalDocumentsSection({ patientId }: MedicalDocumentsSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  // Mock data - in production from API
  const documents: MedicalDocument[] = [
    {
      id: "DOC-001",
      title: "HbA1c Test Results",
      type: "Laboratory Report",
      category: "lab",
      fileType: "pdf",
      uploadedBy: "Lab Technician - Ibrahim Musa",
      uploadedDate: "2025-09-15",
      size: "245 KB",
      notes: "Glycated hemoglobin test results showing good diabetes control."
    },
    {
      id: "DOC-002",
      title: "ECG Report",
      type: "Diagnostic Report",
      category: "imaging",
      fileType: "pdf",
      uploadedBy: "Dr. Funmilayo Adewale",
      uploadedDate: "2025-08-20",
      size: "512 KB",
      notes: "12-lead ECG showing normal sinus rhythm."
    },
    {
      id: "DOC-003",
      title: "Prescription - Hypertension Medications",
      type: "Prescription",
      category: "prescription",
      fileType: "pdf",
      uploadedBy: "Dr. Chioma Nwosu",
      uploadedDate: "2025-09-15",
      size: "128 KB"
    },
    {
      id: "DOC-004",
      title: "Surgical Report - Hernia Repair",
      type: "Surgical Report",
      category: "report",
      fileType: "pdf",
      uploadedBy: "Dr. Tunde Bakare",
      uploadedDate: "2025-07-15",
      size: "1.2 MB",
      notes: "Complete surgical notes and post-operative instructions."
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'lab':
        return 'bg-teal-100 text-teal-700 dark:bg-teal-900/20 dark:text-teal-400';
      case 'imaging':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400';
      case 'prescription':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400';
      case 'report':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getFileTypeIcon = (fileType: string) => {
    // You can customize icons based on file type
    return <FileText className="h-5 w-5" />;
  };

  // Show last 3 when collapsed
  const displayedDocuments = isExpanded ? documents : documents.slice(0, 3);

  return (
    <>
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Paperclip className="h-5 w-5 text-primary" />
              <CardTitle>Medical Documents</CardTitle>
              <Badge variant="outline">{documents.length} total</Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={() => setShowAddModal(true)} size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Upload Document
              </Button>
              <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="sm">
                    {isExpanded ? (
                      <>
                        <ChevronUp className="h-4 w-4 mr-2" />
                        Collapse
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4 mr-2" />
                        Expand All
                      </>
                    )}
                  </Button>
                </CollapsibleTrigger>
              </Collapsible>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {documents.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Paperclip className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No documents uploaded</p>
            </div>
          ) : (
            <div className="space-y-3">
              {displayedDocuments.map((document) => (
                <div
                  key={document.id}
                  className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start space-x-3">
                    {/* File Icon */}
                    <div className="w-12 h-12 bg-primary/10 rounded flex items-center justify-center flex-shrink-0">
                      {getFileTypeIcon(document.fileType)}
                    </div>

                    {/* Document Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium truncate">{document.title}</h4>
                        <Badge variant="outline" className={getCategoryColor(document.category)}>
                          {document.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {document.fileType.toUpperCase()} • {document.size}
                      </p>
                      {document.notes && (
                        <p className="text-sm bg-muted/50 rounded p-2 mt-2">
                          {document.notes}
                        </p>
                      )}
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
                        <span className="flex items-center">
                          <User className="h-3 w-3 mr-1" />
                          {document.uploadedBy}
                        </span>
                        <span className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {new Date(document.uploadedDate).toLocaleDateString('en-NG', { 
                            year: 'numeric', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col space-y-1">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              ))}

              {!isExpanded && documents.length > 3 && (
                <p className="text-sm text-muted-foreground text-center py-2">
                  Showing 3 of {documents.length} documents. Click "Expand All" to see more.
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <AddDocumentModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        patientId={patientId}
      />
    </>
  );
}
