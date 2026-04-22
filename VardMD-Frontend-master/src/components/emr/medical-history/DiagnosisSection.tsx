import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../ui/collapsible";
import { ChevronDown, ChevronUp, Plus, Stethoscope, User, Calendar } from "lucide-react";
import { AddDiagnosisModal } from "../modals/AddDiagnosisModal";

interface Diagnosis {
  id: string;
  condition: string;
  icdCode: string;
  status: 'active' | 'chronic' | 'resolved';
  diagnosedBy: string;
  diagnosedDate: string;
  notes?: string;
}

interface DiagnosisSectionProps {
  patientId: string;
}

export function DiagnosisSection({ patientId }: DiagnosisSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  // Mock data - in production from API
  const diagnoses: Diagnosis[] = [
    {
      id: "DX-001",
      condition: "Essential Hypertension",
      icdCode: "I10",
      status: "chronic",
      diagnosedBy: "Dr. Chioma Nwosu",
      diagnosedDate: "2025-09-15",
      notes: "Well controlled on Losartan 50mg daily. Regular monitoring required."
    },
    {
      id: "DX-002",
      condition: "Type 2 Diabetes Mellitus",
      icdCode: "E11.9",
      status: "chronic",
      diagnosedBy: "Dr. Chioma Nwosu",
      diagnosedDate: "2025-08-10",
      notes: "HbA1c 7.2%. Continue current medication regimen and lifestyle modifications."
    },
    {
      id: "DX-003",
      condition: "Acute Upper Respiratory Infection",
      icdCode: "J06.9",
      status: "resolved",
      diagnosedBy: "Dr. Emeka Okafor",
      diagnosedDate: "2025-07-20",
      notes: "Resolved after 7 days of treatment with antibiotics."
    },
    {
      id: "DX-004",
      condition: "Migraine without Aura",
      icdCode: "G43.0",
      status: "active",
      diagnosedBy: "Dr. Funmilayo Adewale",
      diagnosedDate: "2025-06-15"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800';
      case 'chronic':
        return 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800';
      case 'resolved':
        return 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800';
    }
  };

  // Show last 3 when collapsed
  const displayedDiagnoses = isExpanded ? diagnoses : diagnoses.slice(0, 3);

  return (
    <>
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Stethoscope className="h-5 w-5 text-primary" />
              <CardTitle>Diagnosis</CardTitle>
              <Badge variant="outline">{diagnoses.length} total</Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={() => setShowAddModal(true)} size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Diagnosis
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
          {diagnoses.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Stethoscope className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No diagnoses recorded</p>
            </div>
          ) : (
            <div className="space-y-3">
              {displayedDiagnoses.map((diagnosis) => (
                <div
                  key={diagnosis.id}
                  className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium">{diagnosis.condition}</h4>
                        <Badge className={getStatusColor(diagnosis.status)}>
                          {diagnosis.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        ICD-10 Code: <span className="font-mono">{diagnosis.icdCode}</span>
                      </p>
                      {diagnosis.notes && (
                        <p className="text-sm bg-muted/50 rounded p-2 mt-2">
                          {diagnosis.notes}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
                    <span className="flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {diagnosis.diagnosedBy}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(diagnosis.diagnosedDate).toLocaleDateString('en-NG', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                </div>
              ))}

              {!isExpanded && diagnoses.length > 3 && (
                <p className="text-sm text-muted-foreground text-center py-2">
                  Showing 3 of {diagnoses.length} diagnoses. Click "Expand All" to see more.
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <AddDiagnosisModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        patientId={patientId}
      />
    </>
  );
}
