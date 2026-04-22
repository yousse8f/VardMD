import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Search, Filter, Eye, Clock, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import type { LabOrder } from "./LabImagingDashboard";

interface OrdersQueueProps {
  onOrderSelect: (order: LabOrder) => void;
  onViewChange: (view: 'queue' | 'perform' | 'validate' | 'release') => void;
}

export function OrdersQueue({ onOrderSelect, onViewChange }: OrdersQueueProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  // Mock data with Nigerian names and context
  const mockOrders: LabOrder[] = [
    {
      id: "1",
      orderId: "LAB-2024-0001",
      patientName: "Adunni Okafor",
      patientMrn: "MRN-001234",
      providerName: "Dr. Emeka Nwankwo",
      testName: "Complete Blood Count (CBC)",
      status: "pending",
      priority: "urgent",
      createdAt: "2024-08-30T09:15:00Z",
      department: "lab",
      consultationId: "cons-001",
      patientId: "pat-001",
      providerId: "prov-001"
    },
    {
      id: "2",
      orderId: "IMG-2024-0002",
      patientName: "Chinedu Okoro",
      patientMrn: "MRN-001235",
      providerName: "Dr. Fatima Abdullahi",
      testName: "Chest X-Ray",
      status: "in-progress",
      priority: "routine",
      createdAt: "2024-08-30T08:30:00Z",
      department: "imaging",
      consultationId: "cons-002",
      patientId: "pat-002",
      providerId: "prov-002"
    },
    {
      id: "3",
      orderId: "LAB-2024-0003",
      patientName: "Blessing Adebayo",
      patientMrn: "MRN-001236",
      providerName: "Dr. Kemi Adeola",
      testName: "Malaria Parasite Test",
      status: "result-ready",
      priority: "stat",
      createdAt: "2024-08-30T07:45:00Z",
      department: "lab",
      consultationId: "cons-003",
      patientId: "pat-003",
      providerId: "prov-003"
    },
    {
      id: "4",
      orderId: "IMG-2024-0004",
      patientName: "Tunde Agbaje",
      patientMrn: "MRN-001237",
      providerName: "Dr. Amina Yusuf",
      testName: "Abdominal Ultrasound",
      status: "released",
      priority: "routine",
      createdAt: "2024-08-29T16:20:00Z",
      department: "imaging",
      consultationId: "cons-004",
      patientId: "pat-004",
      providerId: "prov-004"
    },
    {
      id: "5",
      orderId: "LAB-2024-0005",
      patientName: "Ngozi Eze",
      patientMrn: "MRN-001238",
      providerName: "Dr. Ibrahim Musa",
      testName: "Lipid Profile",
      status: "pending",
      priority: "routine",
      createdAt: "2024-08-30T10:30:00Z",
      department: "lab",
      consultationId: "cons-005",
      patientId: "pat-005",
      providerId: "prov-005"
    }
  ];

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.testName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTab = activeTab === "all" || order.status === activeTab ||
                      (activeTab === "completed" && order.status === "released");
    
    return matchesSearch && matchesTab;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-200">
          <Clock className="h-3 w-3 mr-1" />
          Pending
        </Badge>;
      case 'in-progress':
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-blue-200">
          In Progress
        </Badge>;
      case 'result-ready':
        return <Badge variant="secondary" className="bg-purple-100 text-purple-800 border-purple-200">
          <CheckCircle2 className="h-3 w-3 mr-1" />
          Ready for Review
        </Badge>;
      case 'released':
        return <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
          <CheckCircle2 className="h-3 w-3 mr-1" />
          Released
        </Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'stat':
        return <Badge variant="destructive" className="bg-red-100 text-red-800 border-red-200">
          <AlertTriangle className="h-3 w-3 mr-1" />
          STAT
        </Badge>;
      case 'urgent':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800 border-orange-200">
          <AlertTriangle className="h-3 w-3 mr-1" />
          Urgent
        </Badge>;
      case 'routine':
        return <Badge variant="outline">Routine</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-NG', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getOrderCounts = () => {
    return {
      all: mockOrders.length,
      pending: mockOrders.filter(o => o.status === 'pending').length,
      'in-progress': mockOrders.filter(o => o.status === 'in-progress').length,
      'result-ready': mockOrders.filter(o => o.status === 'result-ready').length,
      completed: mockOrders.filter(o => o.status === 'released').length
    };
  };

  const counts = getOrderCounts();

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search by patient, order ID, or test name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>
      </Card>

      {/* Orders Table */}
      <Card>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-gray-100">
            <TabsTrigger value="all">All Orders ({counts.all})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({counts.pending})</TabsTrigger>
            <TabsTrigger value="in-progress">In Progress ({counts['in-progress']})</TabsTrigger>
            <TabsTrigger value="result-ready">Ready ({counts['result-ready']})</TabsTrigger>
            <TabsTrigger value="completed">Completed ({counts.completed})</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Test/Procedure</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium">{order.orderId}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{order.patientName}</div>
                          <div className="text-sm text-gray-500">{order.patientMrn}</div>
                        </div>
                      </TableCell>
                      <TableCell>{order.providerName}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{order.testName}</div>
                          <div className="text-sm text-gray-500 capitalize">{order.department}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(order.status)}</TableCell>
                      <TableCell>{getPriorityBadge(order.priority)}</TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {formatDate(order.createdAt)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onOrderSelect(order)}
                          className="flex items-center space-x-1"
                        >
                          <Eye className="h-4 w-4" />
                          <span>Open</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {filteredOrders.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <div className="mb-2">No orders found</div>
                  <div className="text-sm">Try adjusting your search or filter criteria</div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">{counts.pending}</div>
              <div className="text-sm text-gray-600">Pending Orders</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Eye className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">{counts['in-progress']}</div>
              <div className="text-sm text-gray-600">In Progress</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">{counts['result-ready']}</div>
              <div className="text-sm text-gray-600">Ready for Review</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">{counts.completed}</div>
              <div className="text-sm text-gray-600">Completed Today</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}