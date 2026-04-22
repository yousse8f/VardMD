import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { Stethoscope, Plus, Calendar, Eye } from "lucide-react";
import { AddClinicalNoteModal } from "../modals/AddClinicalNoteModal";

interface ClinicalNotesSectionProps {
  patientId: string;
  displayStyle: 'cards' | 'table';
}

export function ClinicalNotesSection({ patientId, displayStyle }: ClinicalNotesSectionProps) {
  const [showAddModal, setShowAddModal] = useState(false);

  // Mock clinical notes data (CEAPA)
  const clinicalNotes = [
    {
      id: "NOTE-001",
      date: "2025-10-05",
      provider: "Dr. Adewale Ogunleye",
      complaint: "Severe headache and fever for 3 days",
      examination: "BP: 128/82, Temp: 38.2°C, Alert and oriented",
      assessment: "Suspected viral infection, rule out malaria",
      plan: "Order FBC and malaria test, start Paracetamol",
      administration: "Paracetamol 500mg administered, patient counseled"
    },
    {
      id: "NOTE-002",
      date: "2025-09-20",
      provider: "Dr. Ngozi Adekunle",
      complaint: "Follow-up for hypertension management",
      examination: "BP: 135/85, No edema, heart sounds normal",
      assessment: "Hypertension - controlled on current medication",
      plan: "Continue Lisinopril 10mg daily, RTC in 4 weeks",
      administration: "Medication compliance reviewed and reinforced"
    },
    {
      id: "NOTE-003",
      date: "2025-09-15",
      provider: "Dr. Adewale Ogunleye",
      complaint: "Chest pain on exertion",
      examination: "Cardiovascular exam - no murmurs, ECG normal",
      assessment: "Atypical chest pain, likely musculoskeletal",
      plan: "Conservative management, analgesics PRN",
      administration: "Patient educated on warning signs"
    }
  ];

  if (displayStyle === 'table') {
    return (
      <>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center space-x-2">
              <Stethoscope className="h-5 w-5 text-primary" />
              <CardTitle>Clinical Notes (CEAPA)</CardTitle>
            </div>
            <Button size="sm" onClick={() => setShowAddModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Clinical Note
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Provider</TableHead>
                  <TableHead>Chief Complaint</TableHead>
                  <TableHead>Assessment</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clinicalNotes.map((note) => (
                  <TableRow key={note.id}>
                    <TableCell>{new Date(note.date).toLocaleDateString('en-NG')}</TableCell>
                    <TableCell>{note.provider}</TableCell>
                    <TableCell className="max-w-xs truncate">{note.complaint}</TableCell>
                    <TableCell className="max-w-xs truncate">{note.assessment}</TableCell>
                    <TableCell className="max-w-xs truncate">{note.plan}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <AddClinicalNoteModal 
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
            <Stethoscope className="h-5 w-5 text-primary" />
            <CardTitle>Clinical Notes (CEAPA)</CardTitle>
          </div>
          <Button size="sm" onClick={() => setShowAddModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Clinical Note
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {clinicalNotes.map((note) => (
              <div
                key={note.id}
                className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Stethoscope className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{note.provider}</span>
                        <Badge variant="outline" className="text-xs">
                          <Calendar className="h-3 w-3 mr-1" />
                          {new Date(note.date).toLocaleDateString('en-NG', { 
                            month: 'short', 
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View Full
                  </Button>
                </div>

                <div className="grid gap-3">
                  <div>
                    <h5 className="text-sm font-medium text-muted-foreground mb-1">Chief Complaint</h5>
                    <p className="text-sm">{note.complaint}</p>
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-muted-foreground mb-1">Examination</h5>
                    <p className="text-sm">{note.examination}</p>
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-muted-foreground mb-1">Assessment</h5>
                    <p className="text-sm">{note.assessment}</p>
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-muted-foreground mb-1">Plan</h5>
                    <p className="text-sm">{note.plan}</p>
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-muted-foreground mb-1">Administration</h5>
                    <p className="text-sm">{note.administration}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AddClinicalNoteModal 
        open={showAddModal} 
        onClose={() => setShowAddModal(false)} 
        patientId={patientId} 
      />
    </>
  );
}
