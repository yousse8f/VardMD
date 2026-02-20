import { ChevronRight, Home } from "lucide-react";
import { Badge } from "../ui/badge";

interface MedicalHistoryBreadcrumbProps {
  patientName: string;
  activeSection?: string;
}

const sectionLabels: Record<string, string> = {
  'latest-vitals': 'Latest Vitals',
  'medical-reports': 'Medical Reports',
  'investigations': 'Investigations',
  'prescriptions': 'Prescriptions',
  'clinical-notes': 'Clinical Notes (CEAPA)',
  'allergies': 'Allergies',
  'diagnosis': 'Diagnosis',
  'treatment-plans': 'Treatment Plans',
  'procedures': 'Procedures',
  'vitals': 'Vitals',
  'medical-documents': 'Medical Documents',
  'invoices': 'Invoices'
};

export function MedicalHistoryBreadcrumb({ patientName, activeSection }: MedicalHistoryBreadcrumbProps) {
  return (
    <div className="bg-muted/30 border-b border-border px-6 py-3 sticky top-0 z-10 backdrop-blur-sm">
      <div className="flex items-center space-x-2 text-sm">
        <Home className="h-4 w-4 text-muted-foreground" />
        <ChevronRight className="h-3 w-3 text-muted-foreground" />
        <span className="text-muted-foreground">Medical History</span>
        <ChevronRight className="h-3 w-3 text-muted-foreground" />
        <span className="font-medium">{patientName}</span>
        {activeSection && (
          <>
            <ChevronRight className="h-3 w-3 text-muted-foreground" />
            <Badge variant="secondary" className="font-normal">
              {sectionLabels[activeSection] || activeSection}
            </Badge>
          </>
        )}
      </div>
    </div>
  );
}
