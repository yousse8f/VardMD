import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../ui/collapsible";
import { ChevronDown, ChevronUp, Plus, FileText, User, Calendar, Pill } from "lucide-react";
import { AddTreatmentPlanModal } from "../modals/AddTreatmentPlanModal";

interface TreatmentPlan {
  id: string;
  title: string;
  condition: string;
  status: 'ongoing' | 'completed' | 'discontinued';
  medications: string[];
  createdBy: string;
  createdDate: string;
  notes?: string;
}

interface TreatmentPlanSectionProps {
  patientId: string;
}

export function TreatmentPlanSection({ patientId }: TreatmentPlanSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  // Mock data - in production from API
  const treatmentPlans: TreatmentPlan[] = [
    {
      id: "TP-001",
      title: "Hypertension Management Plan",
      condition: "Essential Hypertension",
      status: "ongoing",
      medications: ["Losartan 50mg daily", "Hydrochlorothiazide 12.5mg daily"],
      createdBy: "Dr. Chioma Nwosu",
      createdDate: "2025-09-15",
      notes: "Monitor BP weekly. Target: <130/80 mmHg. Continue lifestyle modifications: low salt diet, regular exercise."
    },
    {
      id: "TP-002",
      title: "Diabetes Control Program",
      condition: "Type 2 Diabetes Mellitus",
      status: "ongoing",
      medications: ["Metformin 500mg BD", "Glimepiride 2mg OD"],
      createdBy: "Dr. Chioma Nwosu",
      createdDate: "2025-08-10",
      notes: "HbA1c target: <7%. Check blood glucose fasting and 2hrs post-prandial weekly. Follow diabetic diet plan."
    },
    {
      id: "TP-003",
      title: "Post-Surgical Recovery Plan",
      condition: "Inguinal Hernia Repair",
      status: "completed",
      medications: ["Ibuprofen 400mg TDS", "Paracetamol 1g QDS PRN"],
      createdBy: "Dr. Tunde Bakare",
      createdDate: "2025-07-15",
      notes: "Wound care completed. No complications observed. Patient fully recovered."
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ongoing':
        return 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800';
      case 'discontinued':
        return 'bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800';
    }
  };

  // Show last 3 when collapsed
  const displayedPlans = isExpanded ? treatmentPlans : treatmentPlans.slice(0, 3);

  return (
    <>
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle>Treatment Plans</CardTitle>
              <Badge variant="outline">{treatmentPlans.length} total</Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={() => setShowAddModal(true)} size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Treatment Plan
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
          {treatmentPlans.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No treatment plans recorded</p>
            </div>
          ) : (
            <div className="space-y-3">
              {displayedPlans.map((plan) => (
                <div
                  key={plan.id}
                  className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium">{plan.title}</h4>
                        <Badge className={getStatusColor(plan.status)}>
                          {plan.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Condition: {plan.condition}
                      </p>
                      
                      {/* Medications */}
                      <div className="mb-3">
                        <p className="text-sm font-medium mb-2 flex items-center">
                          <Pill className="h-3 w-3 mr-1" />
                          Medications:
                        </p>
                        <div className="space-y-1">
                          {plan.medications.map((med, index) => (
                            <div key={index} className="text-sm bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded px-2 py-1 inline-block mr-2">
                              {med}
                            </div>
                          ))}
                        </div>
                      </div>

                      {plan.notes && (
                        <p className="text-sm bg-muted/50 rounded p-2 mt-2">
                          {plan.notes}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
                    <span className="flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {plan.createdBy}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(plan.createdDate).toLocaleDateString('en-NG', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                </div>
              ))}

              {!isExpanded && treatmentPlans.length > 3 && (
                <p className="text-sm text-muted-foreground text-center py-2">
                  Showing 3 of {treatmentPlans.length} treatment plans. Click "Expand All" to see more.
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <AddTreatmentPlanModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        patientId={patientId}
      />
    </>
  );
}
