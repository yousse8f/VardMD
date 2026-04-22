import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Separator } from "../../ui/separator";
import { Card, CardContent } from "../../ui/card";
import {
  FileText,
  User,
  Calendar,
  Download,
  Printer,
  Stethoscope,
  Pill,
  FlaskConical,
  Activity
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface ConsultationNotesModalProps {
  appointmentId: string;
  patientName: string;
  patientId: string;
  consultationDate: string;
  notes: {
    chiefComplaint: string;
    diagnosis: string;
    treatmentPlan: string;
    prescriptions?: string[];
    labOrders?: string[];
    followUp?: string;
    doctorNotes?: string;
  };
  onClose: () => void;
}

export function ConsultationNotesModal({
  appointmentId,
  patientName,
  patientId,
  consultationDate,
  notes,
  onClose
}: ConsultationNotesModalProps) {
  const handleDownload = () => {
    toast.success('Downloading consultation notes...');
  };

  const handlePrint = () => {
    toast.success('Preparing to print...');
    window.print();
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Consultation Notes</DialogTitle>
          <DialogDescription>
            Complete notes from telemedicine consultation
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Header Info */}
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Appointment ID</p>
                  <p className="font-medium">{appointmentId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Patient</p>
                  <p className="font-medium">{patientName}</p>
                  <p className="text-xs text-muted-foreground">{patientId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Date</p>
                  <p className="font-medium">
                    {new Date(consultationDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Status</p>
                  <Badge className="bg-green-500">Completed</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Chief Complaint */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Activity className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">Chief Complaint</h3>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
              <p>{notes.chiefComplaint}</p>
            </div>
          </div>

          <Separator />

          {/* Diagnosis */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Stethoscope className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">Diagnosis</h3>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-purple-950/30 rounded-lg border border-purple-200 dark:border-purple-800">
              <p>{notes.diagnosis}</p>
            </div>
          </div>

          <Separator />

          {/* Treatment Plan */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FileText className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">Treatment Plan</h3>
            </div>
            <div className="p-4 border rounded-lg">
              <p className="whitespace-pre-wrap">{notes.treatmentPlan}</p>
            </div>
          </div>

          {/* Prescriptions */}
          {notes.prescriptions && notes.prescriptions.length > 0 && (
            <>
              <Separator />
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Pill className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Prescriptions</h3>
                </div>
                <div className="space-y-2">
                  {notes.prescriptions.map((rx, idx) => (
                    <div key={idx} className="p-3 border rounded-lg flex items-start gap-2">
                      <Pill className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <p>{rx}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Lab Orders */}
          {notes.labOrders && notes.labOrders.length > 0 && (
            <>
              <Separator />
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <FlaskConical className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Lab Orders</h3>
                </div>
                <div className="space-y-2">
                  {notes.labOrders.map((order, idx) => (
                    <div key={idx} className="p-3 border rounded-lg flex items-start gap-2">
                      <FlaskConical className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <p>{order}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Follow Up */}
          {notes.followUp && (
            <>
              <Separator />
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Follow-Up Instructions</h3>
                </div>
                <div className="p-4 bg-amber-50 dark:bg-amber-950/30 rounded-lg border border-amber-200 dark:border-amber-800">
                  <p>{notes.followUp}</p>
                </div>
              </div>
            </>
          )}

          {/* Doctor's Notes */}
          {notes.doctorNotes && (
            <>
              <Separator />
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <User className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Doctor's Additional Notes</h3>
                </div>
                <div className="p-4 border rounded-lg bg-muted/30">
                  <p className="text-sm italic whitespace-pre-wrap">{notes.doctorNotes}</p>
                </div>
              </div>
            </>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2 justify-end pt-4 border-t">
            <Button variant="outline" onClick={handlePrint}>
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
            <Button variant="outline" onClick={handleDownload}>
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
            <Button onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
