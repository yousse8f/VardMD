import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Separator } from "../../ui/separator";
import {
  FlaskConical,
  Camera,
  Clock,
  CheckCircle,
  AlertCircle,
  Eye,
  Download,
  Search,
  Plus,
  FileText,
  Calendar,
  User
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { OrderLabTestModal } from "../modals/OrderLabTestModal";
import { OrderImagingModal } from "../modals/OrderImagingModal";
import { getPatientImage } from "../../../utils/patientImages";

interface LabOrder {
  id: string;
  orderId: string;
  patientName: string;
  patientId: string;
  testName: string;
  category: 'Hematology' | 'Biochemistry' | 'Microbiology' | 'Immunology';
  status: 'pending' | 'in-progress' | 'completed' | 'urgent';
  orderedDate: string;
  priority: 'routine' | 'urgent' | 'stat';
  results?: {
    parameter: string;
    value: string;
    unit: string;
    normalRange: string;
    flag?: 'high' | 'low' | 'critical';
  }[];
  completedDate?: string;
}

interface ImagingOrder {
  id: string;
  orderId: string;
  patientName: string;
  patientId: string;
  procedureName: string;
  modality: 'X-Ray' | 'CT Scan' | 'MRI' | 'Ultrasound' | 'Mammography';
  bodyPart: string;
  status: 'pending' | 'in-progress' | 'completed' | 'urgent';
  orderedDate: string;
  priority: 'routine' | 'urgent' | 'stat';
  clinicalNotes?: string;
  results?: {
    findings: string;
    impression: string;
    recommendations: string;
  };
  images?: string[];
  completedDate?: string;
  radiologist?: string;
}

const mockLabOrders: LabOrder[] = [
  {
    id: 'LAB001',
    orderId: 'LO-2025-10-001',
    patientName: 'Adaeze Nwosu',
    patientId: 'PT-2024-0234',
    testName: 'Complete Blood Count (CBC)',
    category: 'Hematology',
    status: 'completed',
    orderedDate: '2025-10-14T09:30:00',
    priority: 'routine',
    completedDate: '2025-10-15T11:20:00',
    results: [
      { parameter: 'WBC', value: '8.5', unit: 'x10³/μL', normalRange: '4.5-11.0', flag: undefined },
      { parameter: 'RBC', value: '4.2', unit: 'x10⁶/μL', normalRange: '4.5-5.5', flag: 'low' },
      { parameter: 'Hemoglobin', value: '11.8', unit: 'g/dL', normalRange: '12.0-16.0', flag: 'low' },
      { parameter: 'Hematocrit', value: '35.2', unit: '%', normalRange: '36.0-46.0', flag: 'low' },
      { parameter: 'Platelets', value: '245', unit: 'x10³/μL', normalRange: '150-400', flag: undefined }
    ]
  },
  {
    id: 'LAB002',
    orderId: 'LO-2025-10-002',
    patientName: 'Musa Abdullahi',
    patientId: 'PT-2024-0567',
    testName: 'Lipid Profile',
    category: 'Biochemistry',
    status: 'in-progress',
    orderedDate: '2025-10-15T10:15:00',
    priority: 'routine'
  },
  {
    id: 'LAB003',
    orderId: 'LO-2025-10-003',
    patientName: 'Chiamaka Okafor',
    patientId: 'PT-2024-0891',
    testName: 'Blood Culture',
    category: 'Microbiology',
    status: 'urgent',
    orderedDate: '2025-10-15T13:45:00',
    priority: 'stat'
  }
];

const mockImagingOrders: ImagingOrder[] = [
  {
    id: 'IMG001',
    orderId: 'IO-2025-10-001',
    patientName: 'Ibrahim Yusuf',
    patientId: 'PT-2024-0123',
    procedureName: 'Chest X-Ray',
    modality: 'X-Ray',
    bodyPart: 'Chest',
    status: 'completed',
    orderedDate: '2025-10-14T14:20:00',
    priority: 'urgent',
    clinicalNotes: 'Persistent cough for 3 weeks, rule out TB',
    completedDate: '2025-10-15T09:30:00',
    radiologist: 'Dr. Yemi Adebayo',
    results: {
      findings: 'Bilateral lung fields are clear. No consolidation or pleural effusion. Heart size is normal. No focal lesions identified.',
      impression: 'Normal chest radiograph. No evidence of tuberculosis or active lung disease.',
      recommendations: 'Clinical correlation recommended. Consider other causes for persistent cough.'
    },
    images: ['chest-xray-1.jpg', 'chest-xray-2.jpg']
  },
  {
    id: 'IMG002',
    orderId: 'IO-2025-10-002',
    patientName: 'Blessing Okonkwo',
    patientId: 'PT-2024-0456',
    procedureName: 'Abdominal Ultrasound',
    modality: 'Ultrasound',
    bodyPart: 'Abdomen',
    status: 'in-progress',
    orderedDate: '2025-10-15T11:00:00',
    priority: 'routine',
    clinicalNotes: 'Right upper quadrant pain, suspected gallstones'
  },
  {
    id: 'IMG003',
    orderId: 'IO-2025-10-003',
    patientName: 'Oluwatobi Adeleke',
    patientId: 'PT-2024-0789',
    procedureName: 'Head CT Scan',
    modality: 'CT Scan',
    bodyPart: 'Head',
    status: 'pending',
    orderedDate: '2025-10-15T14:30:00',
    priority: 'stat',
    clinicalNotes: 'Sudden severe headache, rule out intracranial hemorrhage'
  }
];

export function DoctorOrdersResults() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedLabOrder, setSelectedLabOrder] = useState<LabOrder | null>(null);
  const [selectedImagingOrder, setSelectedImagingOrder] = useState<ImagingOrder | null>(null);
  const [showLabOrderModal, setShowLabOrderModal] = useState(false);
  const [showImagingOrderModal, setShowImagingOrderModal] = useState(false);

  const filterOrders = <T extends { status: string; patientName: string; orderId: string }>(orders: T[]) => {
    return orders.filter(order => {
      const matchesSearch = 
        order.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.orderId.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  };

  const getStatusBadge = (status: string, priority?: string) => {
    const configs = {
      completed: { variant: 'default' as const, className: 'bg-green-500 hover:bg-green-600 dark:bg-green-600' },
      'in-progress': { variant: 'default' as const, className: 'bg-blue-500 hover:bg-blue-600 dark:bg-blue-600' },
      pending: { variant: 'outline' as const, className: '' },
      urgent: { variant: 'destructive' as const, className: 'animate-pulse' }
    };
    
    const config = configs[status as keyof typeof configs] || configs.pending;
    return (
      <Badge variant={config.variant} className={config.className}>
        {priority === 'stat' && status !== 'completed' && '🔴 '}
        {status.replace('-', ' ').toUpperCase()}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Orders & Results</h2>
          <p className="text-muted-foreground mt-1">
            Manage laboratory and imaging orders
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowLabOrderModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Order Lab Test
          </Button>
          <Button variant="outline" onClick={() => setShowImagingOrderModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Order Imaging
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm text-blue-600 dark:text-blue-400">Total Today</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {mockLabOrders.length + mockImagingOrders.length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Lab & Imaging orders</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span className="text-sm text-amber-600 dark:text-amber-400">Waiting</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {[...mockLabOrders, ...mockImagingOrders].filter(o => o.status === 'pending').length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Awaiting processing</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/50 dark:to-purple-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm text-purple-600 dark:text-purple-400">In Progress</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {[...mockLabOrders, ...mockImagingOrders].filter(o => o.status === 'in-progress').length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Being processed</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/50 dark:to-emerald-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm text-emerald-600 dark:text-emerald-400">Completed</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {[...mockLabOrders, ...mockImagingOrders].filter(o => o.status === 'completed').length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Today</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by patient name or order ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Orders</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Tabs */}
      <Tabs defaultValue="lab" className="space-y-4">
        <TabsList className="grid w-full md:w-[400px] grid-cols-2">
          <TabsTrigger value="lab" className="flex items-center gap-2">
            <FlaskConical className="h-4 w-4" />
            Laboratory ({mockLabOrders.length})
          </TabsTrigger>
          <TabsTrigger value="imaging" className="flex items-center gap-2">
            <Camera className="h-4 w-4" />
            Imaging ({mockImagingOrders.length})
          </TabsTrigger>
        </TabsList>

        {/* Lab Orders */}
        <TabsContent value="lab">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {filterOrders(mockLabOrders).map((order) => (
              <Card key={order.id} className="hover:shadow-lg transition-shadow flex flex-col">
                <CardContent className="p-4 flex-1 flex flex-col">
                  <div className="flex flex-col gap-3 flex-1">
                    <div className="flex items-center gap-2">
                      <img
                        src={getPatientImage(order.patientName)}
                        alt={order.patientName}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm truncate">{order.patientName}</h4>
                        <p className="text-xs text-muted-foreground truncate">{order.patientId}</p>
                      </div>
                    </div>

                    {getStatusBadge(order.status, order.priority)}

                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-muted-foreground">Test Name</p>
                        <p className="text-sm font-medium line-clamp-2">{order.testName}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Category</p>
                        <Badge variant="outline" className="text-xs">{order.category}</Badge>
                      </div>
                    </div>

                    <div className="space-y-1 text-xs mt-auto">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        <span className="text-muted-foreground">Ordered:</span>
                      </div>
                      <span className="text-xs">{new Date(order.orderedDate).toLocaleDateString()}</span>
                      {order.completedDate && (
                        <>
                          <div className="flex items-center gap-1">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            <span className="text-muted-foreground">Completed:</span>
                          </div>
                          <span className="text-xs">{new Date(order.completedDate).toLocaleDateString()}</span>
                        </>
                      )}
                    </div>

                    <div className="mt-3">
                      {order.status === 'completed' && (
                        <Button onClick={() => setSelectedLabOrder(order)} size="sm" className="w-full">
                          <Eye className="h-3 w-3 mr-1" />
                          View Results
                        </Button>
                      )}
                      {order.status !== 'completed' && (
                        <Button variant="outline" size="sm" className="w-full" disabled>
                          <Clock className="h-3 w-3 mr-1" />
                          Pending
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Imaging Orders */}
        <TabsContent value="imaging">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {filterOrders(mockImagingOrders).map((order) => (
              <Card key={order.id} className="hover:shadow-lg transition-shadow flex flex-col">
                <CardContent className="p-4 flex-1 flex flex-col">
                  <div className="flex flex-col gap-3 flex-1">
                    <div className="flex items-center gap-2">
                      <img
                        src={getPatientImage(order.patientName)}
                        alt={order.patientName}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm truncate">{order.patientName}</h4>
                        <p className="text-xs text-muted-foreground truncate">{order.patientId}</p>
                      </div>
                    </div>

                    {getStatusBadge(order.status, order.priority)}

                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-muted-foreground">Procedure</p>
                        <p className="text-sm font-medium line-clamp-2">{order.procedureName}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Modality</p>
                        <Badge variant="outline" className="text-xs">{order.modality}</Badge>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Body Part</p>
                        <p className="text-xs">{order.bodyPart}</p>
                      </div>
                    </div>

                    {order.clinicalNotes && (
                      <div className="p-2 bg-muted/50 rounded text-xs line-clamp-2">
                        {order.clinicalNotes}
                      </div>
                    )}

                    <div className="space-y-1 text-xs mt-auto">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        <span className="text-muted-foreground">Ordered:</span>
                      </div>
                      <span className="text-xs">{new Date(order.orderedDate).toLocaleDateString()}</span>
                      {order.completedDate && (
                        <>
                          <div className="flex items-center gap-1">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            <span className="text-muted-foreground">Completed:</span>
                          </div>
                          <span className="text-xs">{new Date(order.completedDate).toLocaleDateString()}</span>
                          {order.radiologist && (
                            <div className="flex items-center gap-1 mt-1">
                              <User className="h-3 w-3 text-muted-foreground" />
                              <span className="text-xs truncate">{order.radiologist}</span>
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    <div className="mt-3">
                      {order.status === 'completed' && (
                        <Button onClick={() => setSelectedImagingOrder(order)} size="sm" className="w-full">
                          <Eye className="h-3 w-3 mr-1" />
                          View Results
                        </Button>
                      )}
                      {order.status !== 'completed' && (
                        <Button variant="outline" size="sm" className="w-full" disabled>
                          <Clock className="h-3 w-3 mr-1" />
                          Pending
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Lab Results Dialog */}
      <Dialog open={!!selectedLabOrder} onOpenChange={() => setSelectedLabOrder(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Laboratory Results</DialogTitle>
            <DialogDescription>
              {selectedLabOrder?.testName} - {selectedLabOrder?.patientName}
            </DialogDescription>
          </DialogHeader>
          
          {selectedLabOrder && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Order ID</p>
                  <p className="font-medium">{selectedLabOrder.orderId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Completed Date</p>
                  <p className="font-medium">
                    {selectedLabOrder.completedDate ? new Date(selectedLabOrder.completedDate).toLocaleString() : 'N/A'}
                  </p>
                </div>
              </div>

              {selectedLabOrder.results && (
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-muted">
                      <tr>
                        <th className="text-left p-3">Parameter</th>
                        <th className="text-left p-3">Value</th>
                        <th className="text-left p-3">Unit</th>
                        <th className="text-left p-3">Normal Range</th>
                        <th className="text-left p-3">Flag</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedLabOrder.results.map((result, idx) => (
                        <tr key={idx} className="border-t">
                          <td className="p-3 font-medium">{result.parameter}</td>
                          <td className="p-3">{result.value}</td>
                          <td className="p-3 text-muted-foreground">{result.unit}</td>
                          <td className="p-3 text-muted-foreground">{result.normalRange}</td>
                          <td className="p-3">
                            {result.flag === 'high' && (
                              <Badge variant="destructive">High</Badge>
                            )}
                            {result.flag === 'low' && (
                              <Badge className="bg-orange-500 hover:bg-orange-600">Low</Badge>
                            )}
                            {result.flag === 'critical' && (
                              <Badge variant="destructive" className="animate-pulse">Critical</Badge>
                            )}
                            {!result.flag && (
                              <Badge variant="outline" className="bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800">Normal</Badge>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="flex gap-2 justify-end">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
                <Button onClick={() => toast.success('Results sent to patient')}>
                  Send to Patient
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Imaging Results Dialog */}
      <Dialog open={!!selectedImagingOrder} onOpenChange={() => setSelectedImagingOrder(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Imaging Results</DialogTitle>
            <DialogDescription>
              {selectedImagingOrder?.procedureName} - {selectedImagingOrder?.patientName}
            </DialogDescription>
          </DialogHeader>
          
          {selectedImagingOrder && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Order ID</p>
                  <p className="font-medium">{selectedImagingOrder.orderId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Modality</p>
                  <p className="font-medium">{selectedImagingOrder.modality}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Radiologist</p>
                  <p className="font-medium">{selectedImagingOrder.radiologist || 'N/A'}</p>
                </div>
              </div>

              {selectedImagingOrder.results && (
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Findings</h4>
                    <p className="text-sm">{selectedImagingOrder.results.findings}</p>
                  </div>

                  <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-950/30">
                    <h4 className="font-semibold mb-2">Impression</h4>
                    <p className="text-sm">{selectedImagingOrder.results.impression}</p>
                  </div>

                  <div className="p-4 border rounded-lg bg-amber-50 dark:bg-amber-950/30">
                    <h4 className="font-semibold mb-2">Recommendations</h4>
                    <p className="text-sm">{selectedImagingOrder.results.recommendations}</p>
                  </div>

                  {selectedImagingOrder.images && selectedImagingOrder.images.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-3">Images ({selectedImagingOrder.images.length})</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {selectedImagingOrder.images.map((img, idx) => (
                          <div key={idx} className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                            <Camera className="h-12 w-12 text-muted-foreground" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="flex gap-2 justify-end">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download Report
                </Button>
                <Button onClick={() => toast.success('Results sent to patient')}>
                  Send to Patient
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Order Modals */}
      <OrderLabTestModal
        open={showLabOrderModal}
        onClose={() => setShowLabOrderModal(false)}
      />

      <OrderImagingModal
        open={showImagingOrderModal}
        onClose={() => setShowImagingOrderModal(false)}
      />
    </div>
  );
}
