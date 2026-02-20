import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../ui/collapsible";
import { ChevronDown, ChevronUp, Plus, AlertTriangle, User, Calendar } from "lucide-react";
import { AddAllergyModal } from "../modals/AddAllergyModal";

interface Allergy {
  id: string;
  allergen: string;
  reaction: string;
  severity: 'mild' | 'moderate' | 'severe';
  recordedBy: string;
  recordedDate: string;
  notes?: string;
}

interface AllergiesSectionProps {
  patientId: string;
}

export function AllergiesSection({ patientId }: AllergiesSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  // Mock data - in production from API
  const allergies: Allergy[] = [
    {
      id: "ALG-001",
      allergen: "Penicillin",
      reaction: "Severe rash, difficulty breathing",
      severity: "severe",
      recordedBy: "Dr. Chioma Nwosu",
      recordedDate: "2025-09-10",
      notes: "Patient experienced anaphylaxis in 2020. Always check before prescribing antibiotics."
    },
    {
      id: "ALG-002",
      allergen: "Aspirin",
      reaction: "Hives, itching",
      severity: "moderate",
      recordedBy: "Dr. Emeka Okafor",
      recordedDate: "2025-08-15",
      notes: "Avoid NSAIDs. Use paracetamol for pain management."
    },
    {
      id: "ALG-003",
      allergen: "Latex",
      reaction: "Skin irritation",
      severity: "mild",
      recordedBy: "Nurse Fatima Bello",
      recordedDate: "2025-07-20"
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'severe':
        return 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800';
      case 'moderate':
        return 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800';
      case 'mild':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800';
    }
  };

  // Show last 3 when collapsed
  const displayedAllergies = isExpanded ? allergies : allergies.slice(0, 3);

  return (
    <>
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              <CardTitle>Allergies</CardTitle>
              <Badge variant="outline">{allergies.length} total</Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={() => setShowAddModal(true)} size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Allergy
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
          {allergies.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <AlertTriangle className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No allergies recorded</p>
            </div>
          ) : (
            <div className="space-y-3">
              {displayedAllergies.map((allergy) => (
                <div
                  key={allergy.id}
                  className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium">{allergy.allergen}</h4>
                        <Badge className={getSeverityColor(allergy.severity)}>
                          {allergy.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        Reaction: {allergy.reaction}
                      </p>
                      {allergy.notes && (
                        <p className="text-sm bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800 rounded p-2 mt-2">
                          {allergy.notes}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
                    <span className="flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {allergy.recordedBy}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(allergy.recordedDate).toLocaleDateString('en-NG', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                </div>
              ))}

              {!isExpanded && allergies.length > 3 && (
                <p className="text-sm text-muted-foreground text-center py-2">
                  Showing 3 of {allergies.length} allergies. Click "Expand All" to see more.
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <AddAllergyModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        patientId={patientId}
      />
    </>
  );
}
