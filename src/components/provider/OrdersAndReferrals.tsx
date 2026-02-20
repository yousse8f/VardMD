import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { ViewOrderModal, TrackOrderModal, SendReminderModal } from "./modals/OrderActionModals";
import { 
  TestTube, 
  Scan, 
  UserCheck, 
  Plus, 
  Calendar, 
  Clock, 
  FileText, 
  AlertCircle,
  CheckCircle,
  Eye,
  Download,
  Send
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface OrdersAndReferralsProps {
  consultationId: string | null;
}

interface Order {
  id: string;
  type: "lab" | "imaging" | "referral";
  name: string;
  priority: "routine" | "urgent";
  status: "pending" | "in_progress" | "completed" | "released";
  orderedDate: string;
  notes: string;
  patient: string;
  results?: string;
  resultUrl?: string;
}

const labTests = [
  "Complete Blood Count (CBC)",
  "Basic Metabolic Panel (BMP)",
  "Comprehensive Metabolic Panel (CMP)",
  "Lipid Panel",
  "Liver Function Tests (LFTs)",
  "Thyroid Function Tests",
  "HbA1c",
  "Fasting Blood Glucose",
  "Urinalysis",
  "ESR & CRP",
  "Vitamin D",
  "Vitamin B12",
  "Iron Studies",
  "Cardiac Enzymes",
  "PSA",
  "PT/INR"
];

const imagingTests = [
  "Chest X-ray",
  "Abdominal X-ray",
  "CT Scan - Head",
  "CT Scan - Chest",
  "CT Scan - Abdomen/Pelvis",
  "MRI - Brain",
  "MRI - Spine",
  "MRI - Knee",
  "Ultrasound - Abdomen",
  "Ultrasound - Pelvis",
  "Ultrasound - Thyroid",
  "Echocardiogram",
  "ECG/EKG",
  "Stress Test",
  "Mammography",
  "DEXA Scan"
];

const specialties = [
  "Cardiology",
  "Endocrinology", 
  "Gastroenterology",
  "Neurology",
  "Orthopedics",
  "Dermatology",
  "Psychiatry",
  "Nephrology",
  "Pulmonology",
  "Rheumatology",
  "Hematology/Oncology",
  "Urology",
  "Ophthalmology",
  "ENT",
  "General Surgery",
  "Pediatrics"
];

export function OrdersAndReferrals({ consultationId }: OrdersAndReferralsProps) {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "ord_1",
      type: "lab",
      name: "Lipid Panel",
      priority: "routine",
      status: "completed",
      orderedDate: "January 2, 2025",
      notes: "Routine monitoring for hyperlipidemia",
      patient: "Adebayo Ogundimu",
      results: "Total Cholesterol: 195 mg/dL, LDL: 118 mg/dL, HDL: 52 mg/dL, Triglycerides: 125 mg/dL",
      resultUrl: "#"
    },
    {
      id: "ord_2", 
      type: "lab",
      name: "HbA1c",
      priority: "routine",
      status: "in_progress",
      orderedDate: "January 3, 2025",
      notes: "Diabetes monitoring",
      patient: "Adebayo Ogundimu"
    },
    {
      id: "ord_3",
      type: "imaging",
      name: "Chest X-ray",
      priority: "urgent",
      status: "pending",
      orderedDate: "January 4, 2025",
      notes: "Rule out pneumonia",
      patient: "Kemi Adebisi"
    },
    {
      id: "ord_4",
      type: "referral",
      name: "Cardiology",
      priority: "routine",
      status: "pending",
      orderedDate: "January 4, 2025",
      notes: "Evaluation of chest pain, possible stress test",
      patient: "Emeka Nwosu"
    }
  ]);

  const [isOrderDialogOpen, setIsOrderDialogOpen] = useState(false);
  const [orderType, setOrderType] = useState<"lab" | "imaging" | "referral">("lab");
  const [orderName, setOrderName] = useState("");
  const [orderPriority, setOrderPriority] = useState<"routine" | "urgent">("routine");
  const [orderNotes, setOrderNotes] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  
  // Modal states
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [trackModalOpen, setTrackModalOpen] = useState(false);
  const [reminderModalOpen, setReminderModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const handlePlaceOrder = () => {
    if (!orderName) {
      toast.error("Please select a test/procedure");
      return;
    }

    const newOrder: Order = {
      id: `ord_${Date.now()}`,
      type: orderType,
      name: orderName,
      priority: orderPriority,
      status: "pending",
      orderedDate: new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      notes: orderNotes,
      patient: "Current Patient"
    };

    setOrders([...orders, newOrder]);
    
    // Reset form
    setOrderName("");
    setOrderNotes("");
    setOrderPriority("routine");
    setIsOrderDialogOpen(false);
    
    toast.success(`${orderType.charAt(0).toUpperCase() + orderType.slice(1)} order placed successfully`);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary">Pending</Badge>;
      case "in_progress":
        return <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>;
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case "released":
        return <Badge>Released</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    return (
      <Badge variant={priority === "urgent" ? "destructive" : "outline"}>
        {priority === "urgent" && <AlertCircle className="w-3 h-3 mr-1" />}
        {priority}
      </Badge>
    );
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "lab":
        return <TestTube className="w-4 h-4 text-blue-600" />;
      case "imaging":
        return <Scan className="w-4 h-4 text-purple-600" />;
      case "referral":
        return <UserCheck className="w-4 h-4 text-green-600" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const filteredOrders = orders.filter(order => {
    if (activeTab === "all") return true;
    return order.type === activeTab;
  });

  const getOrderOptions = () => {
    switch (orderType) {
      case "lab":
        return labTests;
      case "imaging":
        return imagingTests;
      case "referral":
        return specialties;
      default:
        return [];
    }
  };

  if (!consultationId) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-96">
          <div className="text-center">
            <TestTube className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl mb-2">No Active Consultation</h3>
            <p className="text-gray-600">Select a consultation to manage orders and referrals.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TestTube className="w-5 h-5" />
            Orders & Referrals Management
          </CardTitle>
        </CardHeader>
        
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All Orders ({orders.length})</TabsTrigger>
              <TabsTrigger value="lab" className="flex items-center gap-1">
                <TestTube className="w-3 h-3" />
                Labs ({orders.filter(o => o.type === "lab").length})
              </TabsTrigger>
              <TabsTrigger value="imaging" className="flex items-center gap-1">
                <Scan className="w-3 h-3" />
                Imaging ({orders.filter(o => o.type === "imaging").length})
              </TabsTrigger>
              <TabsTrigger value="referral" className="flex items-center gap-1">
                <UserCheck className="w-3 h-3" />
                Referrals ({orders.filter(o => o.type === "referral").length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="space-y-4">
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Type</TableHead>
                      <TableHead>Order Name</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Ordered Date</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getTypeIcon(order.type)}
                            <span className="capitalize">{order.type}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{order.name}</p>
                            {order.notes && (
                              <p className="text-sm text-gray-500 line-clamp-2">{order.notes}</p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{order.patient}</TableCell>
                        <TableCell>{getPriorityBadge(order.priority)}</TableCell>
                        <TableCell>{getStatusBadge(order.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-sm">
                            <Calendar className="w-3 h-3 text-gray-400" />
                            {order.orderedDate}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {order.status === "completed" && order.results ? (
                              <div className="flex gap-1">
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedOrder(order);
                                    setViewModalOpen(true);
                                  }}
                                >
                                  <Eye className="w-3 h-3 mr-1" />
                                  View
                                </Button>
                                {order.resultUrl && (
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={() => {
                                      toast.success(`Downloading ${order.name} results`);
                                    }}
                                  >
                                    <Download className="w-3 h-3 mr-1" />
                                    Download
                                  </Button>
                                )}
                              </div>
                            ) : order.status === "pending" ? (
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => {
                                  setSelectedOrder(order);
                                  setReminderModalOpen(true);
                                }}
                              >
                                <Send className="w-3 h-3 mr-1" />
                                Send Reminder
                              </Button>
                            ) : (
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => {
                                  setSelectedOrder(order);
                                  setTrackModalOpen(true);
                                }}
                              >
                                <Clock className="w-3 h-3 mr-1" />
                                Track
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {filteredOrders.length === 0 && (
                <div className="text-center py-8">
                  <TestTube className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                  <p className="text-gray-500">No orders found for the selected filter</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Results Panel */}
      {filteredOrders.some(order => order.status === "completed" && order.results) && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              Recent Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredOrders
                .filter(order => order.status === "completed" && order.results)
                .slice(0, 3)
                .map((order) => (
                <div key={order.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {getTypeIcon(order.type)}
                      <div>
                        <p className="font-medium">{order.name}</p>
                        <p className="text-sm text-gray-500">{order.patient} • {order.orderedDate}</p>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Complete
                    </Badge>
                  </div>
                  <div className="bg-gray-50 rounded p-3">
                    <p className="text-sm">{order.results}</p>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="outline">
                      <Eye className="w-3 h-3 mr-1" />
                      View Full Report
                    </Button>
                    <Button size="sm" variant="outline">
                      <FileText className="w-3 h-3 mr-1" />
                      Add to SOAP Note
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Modals */}
      <ViewOrderModal 
        open={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        order={selectedOrder}
      />
      <TrackOrderModal 
        open={trackModalOpen}
        onClose={() => setTrackModalOpen(false)}
        order={selectedOrder}
      />
      <SendReminderModal 
        open={reminderModalOpen}
        onClose={() => setReminderModalOpen(false)}
        order={selectedOrder}
      />
    </div>
  );
}