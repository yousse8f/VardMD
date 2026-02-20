import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { 
  FileText, 
  Search, 
  Filter,
  Clock,
  User,
  FlaskConical,
  ScanLine,
  Pill,
  Download,
  Eye,
  AlertCircle,
  CheckCircle,
  XCircle
} from "lucide-react";
import { getPatientImage } from "../../../utils/patientImages";
import { toast } from "sonner@2.0.3";
import { StartOrderModal } from "./NurseModals";

interface Order {
  id: string;
  orderNumber: string;
  patient: string;
  patientId: string;
  orderType: 'lab' | 'imaging' | 'medication';
  testName: string;
  orderedBy: string;
  orderedDate: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  priority: 'urgent' | 'routine';
  results?: string;
  notes?: string;
}

const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'LAB-2024-1234',
    patient: 'Chidinma Eze',
    patientId: 'PT-2024-0234',
    orderType: 'lab',
    testName: 'Complete Blood Count (CBC)',
    orderedBy: 'Dr. Adeyemi Okonkwo',
    orderedDate: '2025-10-17 09:00 AM',
    status: 'completed',
    priority: 'routine',
    results: 'Results available - Click to view'
  },
  {
    id: '2',
    orderNumber: 'IMG-2024-5678',
    patient: 'Emeka Okafor',
    patientId: 'PT-2024-0567',
    orderType: 'imaging',
    testName: 'Chest X-Ray',
    orderedBy: 'Dr. Ngozi Ibe',
    orderedDate: '2025-10-17 10:30 AM',
    status: 'in-progress',
    priority: 'urgent',
    notes: 'Patient prepared for imaging'
  },
  {
    id: '3',
    orderNumber: 'LAB-2024-1235',
    patient: 'Fatima Abubakar',
    patientId: 'PT-2024-0891',
    orderType: 'lab',
    testName: 'Blood Glucose Fasting',
    orderedBy: 'Dr. Ibrahim Mohammed',
    orderedDate: '2025-10-17 08:00 AM',
    status: 'pending',
    priority: 'routine',
    notes: 'Patient must fast 8 hours'
  },
  {
    id: '4',
    orderNumber: 'MED-2024-9012',
    patient: 'Blessing Johnson',
    patientId: 'PT-2024-0345',
    orderType: 'medication',
    testName: 'Antibiotic Course - Amoxicillin',
    orderedBy: 'Dr. Chukwuma Nnamdi',
    orderedDate: '2025-10-17 11:00 AM',
    status: 'in-progress',
    priority: 'routine'
  },
  {
    id: '5',
    orderNumber: 'LAB-2024-1236',
    patient: 'Adewale Ogunlade',
    patientId: 'PT-2024-0678',
    orderType: 'lab',
    testName: 'Liver Function Test (LFT)',
    orderedBy: 'Dr. Funke Adeleke',
    orderedDate: '2025-10-17 07:30 AM',
    status: 'completed',
    priority: 'urgent',
    results: 'Results available - Click to view'
  },
  {
    id: '6',
    orderNumber: 'IMG-2024-5679',
    patient: 'Tunde Bakare',
    patientId: 'PT-2024-0789',
    orderType: 'imaging',
    testName: 'Abdominal Ultrasound',
    orderedBy: 'Dr. Amina Bello',
    orderedDate: '2025-10-17 02:00 PM',
    status: 'pending',
    priority: 'routine'
  }
];

export function OrdersResults() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showResultsModal, setShowResultsModal] = useState(false);
  const [selectedResultsOrder, setSelectedResultsOrder] = useState<Order | null>(null);
  const [showStartOrderModal, setShowStartOrderModal] = useState(false);
  const [selectedOrderToStart, setSelectedOrderToStart] = useState<Order | null>(null);

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = 
      order.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.patientId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.testName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTab = 
      selectedTab === 'all' ||
      (selectedTab === 'lab' && order.orderType === 'lab') ||
      (selectedTab === 'imaging' && order.orderType === 'imaging') ||
      (selectedTab === 'medication' && order.orderType === 'medication');

    return matchesSearch && matchesTab;
  });

  const getOrderIcon = (type: string) => {
    switch (type) {
      case 'lab':
        return FlaskConical;
      case 'imaging':
        return ScanLine;
      case 'medication':
        return Pill;
      default:
        return FileText;
    }
  };

  const getOrderColor = (type: string) => {
    switch (type) {
      case 'lab':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
      case 'imaging':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300';
      case 'medication':
        return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-500 text-white"><CheckCircle className="h-3 w-3 mr-1" />Completed</Badge>;
      case 'in-progress':
        return <Badge className="bg-blue-500 text-white"><Clock className="h-3 w-3 mr-1" />In Progress</Badge>;
      case 'cancelled':
        return <Badge className="bg-red-500 text-white"><XCircle className="h-3 w-3 mr-1" />Cancelled</Badge>;
      default:
        return <Badge variant="outline"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    return priority === 'urgent' 
      ? <Badge className="bg-red-500 text-white">Urgent</Badge>
      : <Badge variant="outline">Routine</Badge>;
  };

  const viewOrderDetails = (order: Order) => {
    setSelectedOrder(order);
    setShowDetailsModal(true);
  };

  const handleStartOrder = (orderId: string, orderData: any) => {
    console.log('Starting order:', orderId, orderData);
    setShowStartOrderModal(false);
    setSelectedOrderToStart(null);
  };

  const stats = {
    total: mockOrders.length,
    lab: mockOrders.filter(o => o.orderType === 'lab').length,
    imaging: mockOrders.filter(o => o.orderType === 'imaging').length,
    medication: mockOrders.filter(o => o.orderType === 'medication').length,
    pending: mockOrders.filter(o => o.status === 'pending').length,
    completed: mockOrders.filter(o => o.status === 'completed').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <FileText className="h-6 w-6 text-primary" />
          Orders & Results
        </h2>
        <p className="text-muted-foreground mt-1">
          Lab tests, imaging orders, and medication requests
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-700 dark:text-blue-300">{stats.total}</p>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">Total Orders</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/50 dark:to-purple-900/30">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-purple-700 dark:text-purple-300">{stats.lab}</p>
              <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">Lab Tests</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-pink-200 dark:border-pink-800 bg-gradient-to-br from-pink-50 to-pink-100/50 dark:from-pink-950/50 dark:to-pink-900/30">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-pink-700 dark:text-pink-300">{stats.imaging}</p>
              <p className="text-xs text-pink-600 dark:text-pink-400 mt-1">Imaging</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/50 dark:to-emerald-900/30">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-300">{stats.medication}</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Medication</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-amber-700 dark:text-amber-300">{stats.pending}</p>
              <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">Pending</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 dark:border-green-800 bg-gradient-to-br from-green-50 to-green-100/50 dark:from-green-950/50 dark:to-green-900/30">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-green-700 dark:text-green-300">{stats.completed}</p>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">Completed</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Orders</CardTitle>
              <CardDescription>View and track lab, imaging, and medication orders</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Search */}
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by patient name, order number, or test..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>

        <CardContent>
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
              <TabsTrigger value="lab">Lab ({stats.lab})</TabsTrigger>
              <TabsTrigger value="imaging">Imaging ({stats.imaging})</TabsTrigger>
              <TabsTrigger value="medication">Medication ({stats.medication})</TabsTrigger>
            </TabsList>

            <TabsContent value={selectedTab} className="mt-6">
              <div className="space-y-4">
                {filteredOrders.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                    <p className="text-muted-foreground">No orders found</p>
                  </div>
                ) : (
                  filteredOrders.map((order) => {
                    const OrderIcon = getOrderIcon(order.orderType);
                    return (
                      <div
                        key={order.id}
                        className="flex items-start gap-4 p-4 border-2 rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <Avatar className="h-14 w-14 border-2 border-primary/20">
                          <AvatarImage src={getPatientImage(order.patient)} />
                          <AvatarFallback>
                            {order.patient.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>

                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-semibold">{order.patient}</h4>
                                <Badge variant="outline" className={getOrderColor(order.orderType)}>
                                  <OrderIcon className="h-3 w-3 mr-1" />
                                  {order.orderType}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{order.patientId}</p>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              {getPriorityBadge(order.priority)}
                              {getStatusBadge(order.status)}
                            </div>
                          </div>

                          <div>
                            <p className="font-medium">{order.testName}</p>
                            <p className="text-sm text-muted-foreground">Order #: {order.orderNumber}</p>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4" />
                              <span>{order.orderedBy}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              <span>{order.orderedDate}</span>
                            </div>
                          </div>

                          {order.notes && (
                            <div className="bg-amber-50 dark:bg-amber-950/30 p-2 rounded border border-amber-200 dark:border-amber-800">
                              <p className="text-sm flex items-start gap-2">
                                <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 mt-0.5" />
                                <span>{order.notes}</span>
                              </p>
                            </div>
                          )}

                          <div className="flex gap-2 pt-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => viewOrderDetails(order)}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View Details
                            </Button>
                            {order.status === 'completed' && order.results && (
                              <Button 
                                size="sm" 
                                className="bg-green-600 hover:bg-green-700"
                                onClick={() => {
                                  setSelectedResultsOrder(order);
                                  setShowResultsModal(true);
                                }}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View Results
                              </Button>
                            )}
                            {order.status === 'pending' && (
                              <Button 
                                size="sm"
                                onClick={() => {
                                  setSelectedOrderToStart(order);
                                  setShowStartOrderModal(true);
                                }}
                              >
                                Start Order
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Order Details Modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
            <DialogDescription>Complete order information</DialogDescription>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-muted-foreground">Order Number</Label>
                  <p className="font-semibold">{selectedOrder.orderNumber}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Patient</Label>
                  <p className="font-semibold">{selectedOrder.patient}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Test/Procedure</Label>
                  <p className="font-semibold">{selectedOrder.testName}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Ordered By</Label>
                  <p className="font-semibold">{selectedOrder.orderedBy}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Order Date</Label>
                  <p className="font-semibold">{selectedOrder.orderedDate}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Status</Label>
                  <div className="mt-1">{getStatusBadge(selectedOrder.status)}</div>
                </div>
              </div>

              {selectedOrder.notes && (
                <div className="bg-muted p-4 rounded-lg">
                  <Label className="text-sm text-muted-foreground">Notes</Label>
                  <p className="mt-1">{selectedOrder.notes}</p>
                </div>
              )}

              {selectedOrder.results && (
                <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg border border-green-200 dark:border-green-800">
                  <Label className="text-sm text-muted-foreground">Results</Label>
                  <p className="mt-1">{selectedOrder.results}</p>
                  <Button className="mt-3 bg-green-600 hover:bg-green-700" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Start Order Modal */}
      <StartOrderModal
        open={showStartOrderModal}
        onClose={() => {
          setShowStartOrderModal(false);
          setSelectedOrderToStart(null);
        }}
        order={selectedOrderToStart ? {
          id: selectedOrderToStart.id,
          orderNumber: selectedOrderToStart.orderNumber,
          patient: selectedOrderToStart.patient,
          patientId: selectedOrderToStart.patientId,
          orderType: selectedOrderToStart.orderType,
          testName: selectedOrderToStart.testName,
          orderedBy: selectedOrderToStart.orderedBy,
          priority: selectedOrderToStart.priority,
          notes: selectedOrderToStart.notes
        } : null}
        onStartOrder={handleStartOrder}
      />

      {/* View Results Modal */}
      <Dialog open={showResultsModal} onOpenChange={setShowResultsModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Test Results</DialogTitle>
            <DialogDescription>
              {selectedResultsOrder?.testName} - {selectedResultsOrder?.orderNumber}
            </DialogDescription>
          </DialogHeader>

          {selectedResultsOrder && (
            <div className="space-y-6">
              {/* Patient Information */}
              <Card className="border-2">
                <CardContent className="p-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Patient Name</p>
                      <p className="font-semibold">{selectedResultsOrder.patient}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Patient ID</p>
                      <p className="font-semibold">{selectedResultsOrder.patientId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Test Date</p>
                      <p className="font-semibold">{selectedResultsOrder.orderedDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Ordered By</p>
                      <p className="font-semibold">{selectedResultsOrder.orderedBy}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Results Section - Lab */}
              {selectedResultsOrder.orderType === 'lab' && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Laboratory Results</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead className="bg-muted">
                            <tr>
                              <th className="p-3 text-left">Test</th>
                              <th className="p-3 text-left">Result</th>
                              <th className="p-3 text-left">Reference Range</th>
                              <th className="p-3 text-left">Unit</th>
                              <th className="p-3 text-left">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y">
                            <tr>
                              <td className="p-3">White Blood Cell Count</td>
                              <td className="p-3 font-semibold">7.2</td>
                              <td className="p-3 text-muted-foreground">4.0 - 11.0</td>
                              <td className="p-3">10³/µL</td>
                              <td className="p-3">
                                <Badge className="bg-green-500 text-white">Normal</Badge>
                              </td>
                            </tr>
                            <tr>
                              <td className="p-3">Red Blood Cell Count</td>
                              <td className="p-3 font-semibold">4.8</td>
                              <td className="p-3 text-muted-foreground">4.5 - 6.0</td>
                              <td className="p-3">10⁶/µL</td>
                              <td className="p-3">
                                <Badge className="bg-green-500 text-white">Normal</Badge>
                              </td>
                            </tr>
                            <tr>
                              <td className="p-3">Hemoglobin</td>
                              <td className="p-3 font-semibold">14.5</td>
                              <td className="p-3 text-muted-foreground">13.5 - 17.5</td>
                              <td className="p-3">g/dL</td>
                              <td className="p-3">
                                <Badge className="bg-green-500 text-white">Normal</Badge>
                              </td>
                            </tr>
                            <tr>
                              <td className="p-3">Platelet Count</td>
                              <td className="p-3 font-semibold">245</td>
                              <td className="p-3 text-muted-foreground">150 - 400</td>
                              <td className="p-3">10³/µL</td>
                              <td className="p-3">
                                <Badge className="bg-green-500 text-white">Normal</Badge>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                        <h4 className="font-semibold mb-2 text-blue-900 dark:text-blue-100">Interpretation</h4>
                        <p className="text-sm text-blue-800 dark:text-blue-200">
                          All parameters are within normal limits. Complete blood count shows no abnormalities.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 justify-end">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
                <Button onClick={() => {
                  toast.success('Results shared with doctor');
                  setShowResultsModal(false);
                }}>
                  Share with Doctor
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <label className={className}>{children}</label>;
}
