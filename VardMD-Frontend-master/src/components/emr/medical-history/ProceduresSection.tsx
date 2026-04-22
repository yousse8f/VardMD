import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../ui/collapsible";
import { ChevronDown, ChevronUp, Plus, Scissors, User, Calendar, Building2 } from "lucide-react";
import { AddProcedureModal } from "../modals/AddProcedureModal";

interface Procedure {
  id: string;
  name: string;
  type: string;
  status: 'completed' | 'scheduled' | 'cancelled';
  performedBy: string;
  performedDate: string;
  location: string;
  notes?: string;
}

interface ProceduresSectionProps {
  patientId: string;
}

export function ProceduresSection({ patientId }: ProceduresSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  // Mock data - in production from API
  const procedures: Procedure[] = [
    {
      id: "PROC-001",
      name: "Inguinal Hernia Repair",
      type: "Surgical",
      status: "completed",
      performedBy: "Dr. Tunde Bakare",
      performedDate: "2025-07-15",
      location: "Operating Theatre 2, Lagomed General Hospital",
      notes: "Laparoscopic repair. Procedure successful. No complications. Patient discharged on day 2 post-op."
    },
    {
      id: "PROC-002",
      name: "12-Lead ECG",
      type: "Diagnostic",
      status: "completed",
      performedBy: "Dr. Funmilayo Adewale",
      performedDate: "2025-08-20",
      location: "Cardiology Unit",
      notes: "Normal sinus rhythm. No signs of ischemia or arrhythmia."
    },
    {
      id: "PROC-003",
      name: "Blood Pressure Monitoring",
      type: "Vital Signs",
      status: "completed",
      performedBy: "Nurse Fatima Bello",
      performedDate: "2025-09-15",
      location: "Outpatient Clinic",
      notes: "BP: 128/82 mmHg. Well controlled on current medication."
    },
    {
      id: "PROC-004",
      name: "HbA1c Test",
      type: "Laboratory",
      status: "completed",
      performedBy: "Lab Technician - Ibrahim Musa",
      performedDate: "2025-09-15",
      location: "Laboratory",
      notes: "HbA1c: 7.2%. Indicates good glycemic control over past 3 months."
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800';
      case 'scheduled':
        return 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800';
      case 'cancelled':
        return 'bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Surgical':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400';
      case 'Diagnostic':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400';
      case 'Laboratory':
        return 'bg-teal-100 text-teal-700 dark:bg-teal-900/20 dark:text-teal-400';
      case 'Vital Signs':
        return 'bg-pink-100 text-pink-700 dark:bg-pink-900/20 dark:text-pink-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  // Show last 3 when collapsed
  const displayedProcedures = isExpanded ? procedures : procedures.slice(0, 3);

  return (
    <>
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Scissors className="h-5 w-5 text-primary" />
              <CardTitle>Procedures</CardTitle>
              <Badge variant="outline">{procedures.length} total</Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={() => setShowAddModal(true)} size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Procedure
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
          {procedures.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Scissors className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No procedures recorded</p>
            </div>
          ) : (
            <div className="space-y-3">
              {displayedProcedures.map((procedure) => (
                <div
                  key={procedure.id}
                  className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium">{procedure.name}</h4>
                        <Badge className={getStatusColor(procedure.status)}>
                          {procedure.status}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant="outline" className={getTypeColor(procedure.type)}>
                          {procedure.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground flex items-center">
                          <Building2 className="h-3 w-3 mr-1" />
                          {procedure.location}
                        </span>
                      </div>
                      {procedure.notes && (
                        <p className="text-sm bg-muted/50 rounded p-2 mt-2">
                          {procedure.notes}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
                    <span className="flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {procedure.performedBy}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(procedure.performedDate).toLocaleDateString('en-NG', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                </div>
              ))}

              {!isExpanded && procedures.length > 3 && (
                <p className="text-sm text-muted-foreground text-center py-2">
                  Showing 3 of {procedures.length} procedures. Click "Expand All" to see more.
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <AddProcedureModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        patientId={patientId}
      />
    </>
  );
}
