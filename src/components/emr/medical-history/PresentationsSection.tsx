import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { Pill, Plus, Calendar } from "lucide-react";
import { OrderDrugsModal } from "../modals/OrderDrugsModal";

interface PresentationsSectionProps {
  patientId: string;
  displayStyle: 'cards' | 'table';
}

export function PresentationsSection({ patientId, displayStyle }: PresentationsSectionProps) {
  const [showOrderModal, setShowOrderModal] = useState(false);

  // Mock drug orders/prescriptions data
  const presentations = [
    {
      id: "PRES-001",
      date: "2025-10-05",
      prescribedBy: "Dr. Adewale Ogunleye",
      medications: [
        { name: "Paracetamol 500mg", dosage: "2 tablets", frequency: "3 times daily", duration: "7 days" },
        { name: "Amoxicillin 500mg", dosage: "1 capsule", frequency: "3 times daily", duration: "7 days" }
      ],
      status: "Active" as const
    },
    {
      id: "PRES-002",
      date: "2025-09-20",
      prescribedBy: "Dr. Ngozi Adekunle",
      medications: [
        { name: "Lisinopril 10mg", dosage: "1 tablet", frequency: "Once daily", duration: "30 days" }
      ],
      status: "Completed" as const
    },
    {
      id: "PRES-003",
      date: "2025-09-15",
      prescribedBy: "Dr. Adewale Ogunleye",
      medications: [
        { name: "Ibuprofen 400mg", dosage: "1 tablet", frequency: "As needed", duration: "5 days" }
      ],
      status: "Completed" as const
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-400';
      case 'Completed': return 'bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-400';
      case 'Cancelled': return 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (displayStyle === 'table') {
    return (
      <>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center space-x-2">
              <Pill className="h-5 w-5 text-primary" />
              <CardTitle>Presentations (Drug Orders)</CardTitle>
            </div>
            <Button size="sm" onClick={() => setShowOrderModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Order Drugs
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Prescription ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Prescribed By</TableHead>
                  <TableHead>Medications</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {presentations.map((pres) => (
                  <TableRow key={pres.id}>
                    <TableCell className="font-medium">{pres.id}</TableCell>
                    <TableCell>{new Date(pres.date).toLocaleDateString('en-NG')}</TableCell>
                    <TableCell>{pres.prescribedBy}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {pres.medications.map((med, idx) => (
                          <div key={idx} className="text-sm">
                            <span className="font-medium">{med.name}</span>
                            <span className="text-muted-foreground ml-2">
                              {med.dosage} • {med.frequency} • {med.duration}
                            </span>
                          </div>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(pres.status)}>{pres.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <OrderDrugsModal 
          open={showOrderModal} 
          onClose={() => setShowOrderModal(false)} 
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
            <Pill className="h-5 w-5 text-primary" />
            <CardTitle>Presentations (Drug Orders)</CardTitle>
          </div>
          <Button size="sm" onClick={() => setShowOrderModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Order Drugs
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {presentations.map((pres) => (
              <div
                key={pres.id}
                className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium">{pres.id}</h4>
                      <Badge className={getStatusColor(pres.status)}>{pres.status}</Badge>
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(pres.date).toLocaleDateString('en-NG', { 
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                      <span>Prescribed by: {pres.prescribedBy}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h5 className="text-sm font-medium text-muted-foreground">Medications:</h5>
                  {pres.medications.map((med, idx) => (
                    <div key={idx} className="pl-4 border-l-2 border-primary/20">
                      <p className="font-medium">{med.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {med.dosage} • {med.frequency} • {med.duration}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <OrderDrugsModal 
        open={showOrderModal} 
        onClose={() => setShowOrderModal(false)} 
        patientId={patientId} 
      />
    </>
  );
}
