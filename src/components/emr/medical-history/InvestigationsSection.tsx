import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { TestTube, Plus, FlaskConical, ScanLine } from "lucide-react";
import { OrderLabTestModal } from "../modals/OrderLabTestModal";
import { OrderImagingModal } from "../modals/OrderImagingModal";

interface InvestigationsSectionProps {
  patientId: string;
  displayStyle: 'cards' | 'table';
}

export function InvestigationsSection({ patientId, displayStyle }: InvestigationsSectionProps) {
  const [showLabModal, setShowLabModal] = useState(false);
  const [showImagingModal, setShowImagingModal] = useState(false);

  // Mock investigations data
  const investigations = [
    {
      id: "INV-001",
      type: "Laboratory" as const,
      test: "Complete Blood Count (CBC)",
      orderedDate: "2025-10-05",
      orderedBy: "Dr. Adewale Ogunleye",
      status: "Pending" as const,
      priority: "Routine" as const
    },
    {
      id: "INV-002",
      type: "Imaging" as const,
      test: "Chest X-Ray",
      orderedDate: "2025-10-04",
      orderedBy: "Dr. Ngozi Adekunle",
      status: "Completed" as const,
      priority: "Urgent" as const,
      results: "Available"
    },
    {
      id: "INV-003",
      type: "Laboratory" as const,
      test: "Lipid Profile",
      orderedDate: "2025-10-03",
      orderedBy: "Dr. Adewale Ogunleye",
      status: "Completed" as const,
      priority: "Routine" as const,
      results: "Available"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-400';
      case 'In Progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-400';
      case 'Completed': return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-400';
      case 'Cancelled': return 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Urgent': return 'text-red-600 dark:text-red-400';
      case 'STAT': return 'text-red-700 dark:text-red-300 font-bold';
      case 'Routine': return 'text-gray-600 dark:text-gray-400';
      default: return 'text-gray-600';
    }
  };

  const getTypeIcon = (type: string) => {
    return type === 'Laboratory' ? 
      <FlaskConical className="h-4 w-4" /> : 
      <ScanLine className="h-4 w-4" />;
  };

  if (displayStyle === 'table') {
    return (
      <>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center space-x-2">
              <TestTube className="h-5 w-5 text-primary" />
              <CardTitle>Investigations</CardTitle>
            </div>
            <div className="flex items-center space-x-2">
              <Button size="sm" variant="outline" onClick={() => setShowLabModal(true)}>
                <FlaskConical className="h-4 w-4 mr-2" />
                Order Lab Test
              </Button>
              <Button size="sm" onClick={() => setShowImagingModal(true)}>
                <ScanLine className="h-4 w-4 mr-2" />
                Order Imaging
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Test/Procedure</TableHead>
                  <TableHead>Ordered Date</TableHead>
                  <TableHead>Ordered By</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Results</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {investigations.map((inv) => (
                  <TableRow key={inv.id}>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getTypeIcon(inv.type)}
                        <span>{inv.type}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{inv.test}</TableCell>
                    <TableCell>{new Date(inv.orderedDate).toLocaleDateString('en-NG')}</TableCell>
                    <TableCell>{inv.orderedBy}</TableCell>
                    <TableCell>
                      <span className={getPriorityColor(inv.priority)}>{inv.priority}</span>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(inv.status)}>{inv.status}</Badge>
                    </TableCell>
                    <TableCell>
                      {inv.results ? (
                        <Button variant="link" size="sm" className="h-auto p-0">
                          View Results
                        </Button>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <OrderLabTestModal 
          open={showLabModal} 
          onClose={() => setShowLabModal(false)} 
          patientId={patientId} 
        />
        <OrderImagingModal 
          open={showImagingModal} 
          onClose={() => setShowImagingModal(false)} 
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
            <TestTube className="h-5 w-5 text-primary" />
            <CardTitle>Investigations</CardTitle>
          </div>
          <div className="flex items-center space-x-2">
            <Button size="sm" variant="outline" onClick={() => setShowLabModal(true)}>
              <FlaskConical className="h-4 w-4 mr-2" />
              Order Lab Test
            </Button>
            <Button size="sm" onClick={() => setShowImagingModal(true)}>
              <ScanLine className="h-4 w-4 mr-2" />
              Order Imaging
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {investigations.map((inv) => (
              <div
                key={inv.id}
                className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start space-x-3 flex-1">
                  <div className={`p-2 rounded-lg ${
                    inv.type === 'Laboratory' 
                      ? 'bg-blue-100 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400'
                      : 'bg-purple-100 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400'
                  }`}>
                    {getTypeIcon(inv.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium">{inv.test}</h4>
                      <Badge variant="outline" className="text-xs">{inv.type}</Badge>
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                      <span>Ordered: {new Date(inv.orderedDate).toLocaleDateString('en-NG', { 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric'
                      })}</span>
                      <span>By: {inv.orderedBy}</span>
                      <span className={getPriorityColor(inv.priority)}>Priority: {inv.priority}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge className={getStatusColor(inv.status)}>{inv.status}</Badge>
                  {inv.results && (
                    <Button variant="outline" size="sm">
                      View Results
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <OrderLabTestModal 
        open={showLabModal} 
        onClose={() => setShowLabModal(false)} 
        patientId={patientId} 
      />
      <OrderImagingModal 
        open={showImagingModal} 
        onClose={() => setShowImagingModal(false)} 
        patientId={patientId} 
      />
    </>
  );
}
