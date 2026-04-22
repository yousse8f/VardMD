import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Alert, AlertDescription } from "../ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { 
  Package, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  Search, 
  Filter, 
  Eye, 
  MessageCircle, 
  User, 
  Users,
  Pill, 
  RefreshCw, 
  CheckCheck, 
  X, 
  AlertCircle, 
  Zap, 
  ShieldCheck, 
  FileText, 
  Send,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  Calendar,
  Activity
} from "lucide-react";
import { toast } from "sonner@2.0.3";

type RequestStatus = 'pending' | 'processing' | 'ready' | 'completed' | 'declined';
type Priority = 'stat' | 'urgent' | 'routine';

interface MedicationRequest {
  id: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  ward: string;
  bed: string;
  prescriptionId: string;
  drugName: string;
  dosage: string;
  quantity: number;
  nurse: {
    id: string;
    name: string;
    avatar?: string;
  };
  pharmacist?: {
    id: string;
    name: string;
    avatar?: string;
  };
  status: RequestStatus;
  priority: Priority;
  notes: string;
  requestedAt: string;
  updatedAt: string;
  completedAt?: string;
  stockStatus?: 'available' | 'low' | 'out_of_stock';
  substituteOffered?: {
    drugName: string;
    reason: string;
    approved: boolean;
  };
  processingNotes?: string;
  batchNumber?: string;
}

interface StockItem {
  id: string;
  drugName: string;
  strength: string;
  form: string;
  batchNumber: string;
  expiryDate: string;
  quantityInStock: number;
  location: string;
  status: 'available' | 'low' | 'critical' | 'expired';
}

export function PharmacyRequestQueue() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [selectedRequest, setSelectedRequest] = useState<MedicationRequest | null>(null);
  const [showProcessModal, setShowProcessModal] = useState(false);
  const [showSubstituteModal, setShowSubstituteModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [processingData, setProcessingData] = useState({
    batchNumber: '',
    notes: '',
    substituteOffered: '',
    substituteReason: ''
  });

  // Mock current pharmacist
  const currentPharmacist = {
    id: 'pharm-001',
    name: 'Pharm. Kemi Adeleke',
    avatar: ''
  };

  // Mock medication requests
  const [medicationRequests, setMedicationRequests] = useState<MedicationRequest[]>([
    {
      id: 'REQ-001',
      patientId: 'PAT-001',
      patientName: 'Chioma Okoro',
      patientMrn: 'MRN-001234',
      ward: 'Medical Ward A',
      bed: 'A12',
      prescriptionId: 'RX-2025-0456',
      drugName: 'Paracetamol 500mg',
      dosage: '2 tablets TID',
      quantity: 30,
      nurse: { id: 'nurse-001', name: 'Nurse Grace Adeoye' },
      pharmacist: { id: 'pharm-001', name: 'Pharm. Kemi Adeleke' },
      status: 'pending',
      priority: 'urgent',
      notes: 'Patient experiencing fever, needs urgently for morning round',
      requestedAt: '2025-09-11 08:30',
      updatedAt: '2025-09-11 08:30',
      stockStatus: 'available'
    },
    {
      id: 'REQ-002',
      patientId: 'PAT-002',
      patientName: 'Ahmed Bello',
      patientMrn: 'MRN-001235',
      ward: 'Surgical Ward B',
      bed: 'B08',
      prescriptionId: 'RX-2025-0457',
      drugName: 'Amoxicillin 250mg',
      dosage: '1 capsule QID',
      quantity: 28,
      nurse: { id: 'nurse-002', name: 'Nurse Blessing Uche' },
      pharmacist: { id: 'pharm-001', name: 'Pharm. Kemi Adeleke' },
      status: 'processing',
      priority: 'routine',
      notes: 'Post-operative antibiotic',
      requestedAt: '2025-09-11 07:45',
      updatedAt: '2025-09-11 09:00',
      stockStatus: 'available',
      processingNotes: 'Checking expiry dates, will be ready in 15 minutes'
    },
    {
      id: 'REQ-003',
      patientId: 'PAT-003',
      patientName: 'Kemi Adeyemi',
      patientMrn: 'MRN-001236',
      ward: 'ICU',
      bed: 'ICU-05',
      prescriptionId: 'RX-2025-0458',
      drugName: 'Morphine 10mg/ml',
      dosage: '5mg PRN',
      quantity: 10,
      nurse: { id: 'nurse-003', name: 'Nurse Samuel Okafor' },
      status: 'pending',
      priority: 'stat',
      notes: 'Patient in severe pain, requires immediate attention',
      requestedAt: '2025-09-11 10:15',
      updatedAt: '2025-09-11 10:15',
      stockStatus: 'out_of_stock',
      substituteOffered: {
        drugName: 'Fentanyl 25mcg/hr patch',
        reason: 'Morphine out of stock, equivalent pain management',
        approved: false
      }
    },
    {
      id: 'REQ-004',
      patientId: 'PAT-004',
      patientName: 'Ibrahim Hassan',
      patientMrn: 'MRN-001237',
      ward: 'Medical Ward A',
      bed: 'A15',
      prescriptionId: 'RX-2025-0459',
      drugName: 'Insulin Glargine',
      dosage: '20 units daily',
      quantity: 1,
      nurse: { id: 'nurse-004', name: 'Nurse Fatima Bello' },
      pharmacist: { id: 'pharm-001', name: 'Pharm. Kemi Adeleke' },
      status: 'ready',
      priority: 'routine',
      notes: 'Morning diabetes management',
      requestedAt: '2025-09-11 06:30',
      updatedAt: '2025-09-11 09:45',
      completedAt: '2025-09-11 09:45',
      stockStatus: 'available',
      batchNumber: 'INS2025D',
      processingNotes: 'Prepared and ready for collection from main pharmacy counter'
    }
  ]);

  // Mock stock data
  const mockStock: StockItem[] = [
    {
      id: 'STK-001',
      drugName: 'Paracetamol 500mg',
      strength: '500mg',
      form: 'Tablets',
      batchNumber: 'PCT2025A',
      expiryDate: '2025-12-15',
      quantityInStock: 450,
      location: 'Shelf A-15',
      status: 'available'
    },
    {
      id: 'STK-002',
      drugName: 'Amoxicillin 250mg',
      strength: '250mg',
      form: 'Capsules',
      batchNumber: 'AMX2025B',
      expiryDate: '2025-10-20',
      quantityInStock: 150,
      location: 'Refrigerator B-3',
      status: 'low'
    },
    {
      id: 'STK-003',
      drugName: 'Morphine 10mg/ml',
      strength: '10mg/ml',
      form: 'Injection',
      batchNumber: 'MOR2025D',
      expiryDate: '2026-03-10',
      quantityInStock: 0,
      location: 'Controlled Drugs Safe',
      status: 'critical'
    }
  ];

  const getStatusBadge = (status: RequestStatus) => {
    const statusConfig = {
      pending: { label: 'Pending', variant: 'secondary' as const, icon: Clock },
      processing: { label: 'Processing', variant: 'default' as const, icon: RefreshCw },
      ready: { label: 'Ready', variant: 'default' as const, icon: CheckCircle },
      completed: { label: 'Completed', variant: 'outline' as const, icon: CheckCheck },
      declined: { label: 'Declined', variant: 'destructive' as const, icon: AlertTriangle }
    };
    
    const config = statusConfig[status];
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className="flex items-center space-x-1">
        <Icon className="h-3 w-3" />
        <span>{config.label}</span>
      </Badge>
    );
  };

  const getPriorityBadge = (priority: Priority) => {
    const priorityConfig = {
      stat: { label: 'STAT', variant: 'destructive' as const, icon: Zap },
      urgent: { label: 'Urgent', variant: 'secondary' as const, icon: AlertCircle },
      routine: { label: 'Routine', variant: 'outline' as const, icon: Clock }
    };
    
    const config = priorityConfig[priority];
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className="flex items-center space-x-1">
        <Icon className="h-3 w-3" />
        <span>{config.label}</span>
      </Badge>
    );
  };

  const getStockStatusBadge = (status: string) => {
    const statusConfig = {
      available: { label: 'Available', variant: 'default' as const, icon: CheckCircle },
      low: { label: 'Low Stock', variant: 'secondary' as const, icon: AlertTriangle },
      out_of_stock: { label: 'Out of Stock', variant: 'destructive' as const, icon: X }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    if (!config) return null;
    
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className="flex items-center space-x-1 text-xs">
        <Icon className="h-3 w-3" />
        <span>{config.label}</span>
      </Badge>
    );
  };

  const filteredRequests = medicationRequests.filter(request => {
    const matchesSearch = 
      request.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.patientMrn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.drugName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.ward.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.nurse.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || request.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleAcceptRequest = async (requestId: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setMedicationRequests(prev => prev.map(req => 
        req.id === requestId 
          ? { 
              ...req, 
              status: 'processing' as RequestStatus, 
              updatedAt: new Date().toISOString(),
              pharmacist: currentPharmacist,
              processingNotes: 'Request accepted and being processed'
            }
          : req
      ));
      
      toast.success('Request accepted and moved to processing');
    } catch (error) {
      toast.error('Failed to accept request');
    } finally {
      setIsLoading(false);
    }
  };

  const handleMarkReady = async (requestId: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMedicationRequests(prev => prev.map(req => 
        req.id === requestId 
          ? { 
              ...req, 
              status: 'ready' as RequestStatus, 
              updatedAt: new Date().toISOString(),
              completedAt: new Date().toISOString(),
              batchNumber: processingData.batchNumber || 'AUTO-BATCH',
              processingNotes: processingData.notes || 'Medication prepared and ready for collection'
            }
          : req
      ));
      
      toast.success('Medication marked as ready for collection');
      setShowProcessModal(false);
    } catch (error) {
      toast.error('Failed to mark as ready');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeclineRequest = async (requestId: string, reason: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setMedicationRequests(prev => prev.map(req => 
        req.id === requestId 
          ? { 
              ...req, 
              status: 'declined' as RequestStatus, 
              updatedAt: new Date().toISOString(),
              processingNotes: reason
            }
          : req
      ));
      
      toast.success('Request declined');
    } catch (error) {
      toast.error('Failed to decline request');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOfferSubstitute = async (requestId: string, substituteDrug: string, reason: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMedicationRequests(prev => prev.map(req => 
        req.id === requestId 
          ? { 
              ...req, 
              status: 'pending' as RequestStatus,
              updatedAt: new Date().toISOString(),
              substituteOffered: {
                drugName: substituteDrug,
                reason: reason,
                approved: false
              }
            }
          : req
      ));
      
      toast.success('Substitute medication offered to nurse');
      setShowSubstituteModal(false);
    } catch (error) {
      toast.error('Failed to offer substitute');
    } finally {
      setIsLoading(false);
    }
  };

  const checkStockAvailability = (drugName: string) => {
    const stockItem = mockStock.find(item => 
      item.drugName.toLowerCase().includes(drugName.toLowerCase())
    );
    return stockItem;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Internal Chat</h1>
          <p className="text-muted-foreground">
            Process medication requests and communicate with staff
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center space-x-1">
            <Activity className="h-3 w-3" />
            <span>Live Queue</span>
          </Badge>
          <Badge variant="outline" className="flex items-center space-x-1">
            <ShieldCheck className="h-3 w-3" />
            <span>Controlled Substances</span>
          </Badge>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="border-l-4 border-l-amber-500 bg-gradient-to-br from-amber-50/80 to-amber-100/50 dark:from-amber-950/30 dark:to-amber-900/20 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 mb-1">Pending</p>
                <p className="text-2xl font-extrabold text-amber-900 dark:text-amber-100">
                  {medicationRequests.filter(r => r.status === 'pending').length}
                </p>
              </div>
              <div className="bg-amber-500 dark:bg-amber-600 rounded-full p-2 flex-shrink-0 shadow-md">
                <Clock className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 bg-gradient-to-br from-blue-50/80 to-blue-100/50 dark:from-blue-950/30 dark:to-blue-900/20 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 mb-1">Processing</p>
                <p className="text-2xl font-extrabold text-blue-900 dark:text-blue-100">
                  {medicationRequests.filter(r => r.status === 'processing').length}
                </p>
              </div>
              <div className="bg-blue-500 dark:bg-blue-600 rounded-full p-2 flex-shrink-0 shadow-md">
                <RefreshCw className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-500 bg-gradient-to-br from-emerald-50/80 to-emerald-100/50 dark:from-emerald-950/30 dark:to-emerald-900/20 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 mb-1">Ready</p>
                <p className="text-2xl font-extrabold text-emerald-900 dark:text-emerald-100">
                  {medicationRequests.filter(r => r.status === 'ready').length}
                </p>
              </div>
              <div className="bg-emerald-500 dark:bg-emerald-600 rounded-full p-2 flex-shrink-0 shadow-md">
                <CheckCircle className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500 bg-gradient-to-br from-red-50/80 to-red-100/50 dark:from-red-950/30 dark:to-red-900/20 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-red-700 dark:text-red-300 mb-1">STAT Orders</p>
                <p className="text-2xl font-extrabold text-red-900 dark:text-red-100">
                  {medicationRequests.filter(r => r.priority === 'stat').length}
                </p>
              </div>
              <div className="bg-red-500 dark:bg-red-600 rounded-full p-2 flex-shrink-0 shadow-md">
                <Zap className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 bg-gradient-to-br from-purple-50/80 to-purple-100/50 dark:from-purple-950/30 dark:to-purple-900/20 hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-purple-700 dark:text-purple-300 mb-1">Stock Issues</p>
                <p className="text-2xl font-extrabold text-purple-900 dark:text-purple-100">
                  {medicationRequests.filter(r => r.stockStatus === 'out_of_stock' || r.substituteOffered).length}
                </p>
              </div>
              <div className="bg-purple-500 dark:bg-purple-600 rounded-full p-2 flex-shrink-0 shadow-md">
                <AlertTriangle className="h-5 w-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by patient, nurse, drug, or ward..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="ready">Ready</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="declined">Declined</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="stat">STAT</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="routine">Routine</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Requests Table */}
      <Card>
        <CardHeader>
          <CardTitle>Medication Requests Queue</CardTitle>
          <CardDescription>Process and manage incoming medication requests from nursing staff</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient & Location</TableHead>
                <TableHead>Medication</TableHead>
                <TableHead>Nurse</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Stock Status</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Requested</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequests.map((request) => {
                const stockItem = checkStockAvailability(request.drugName);
                
                return (
                  <TableRow key={request.id} className={
                    request.priority === 'stat' ? 'border-l-4 border-l-red-500' :
                    request.priority === 'urgent' ? 'border-l-4 border-l-orange-500' : ''
                  }>
                    <TableCell>
                      <div>
                        <p className="font-medium">{request.patientName}</p>
                        <p className="text-sm text-muted-foreground">{request.patientMrn}</p>
                        <p className="text-xs text-muted-foreground">{request.ward} - {request.bed}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{request.drugName}</p>
                        <p className="text-sm text-muted-foreground">{request.dosage}</p>
                        <p className="text-xs text-muted-foreground">Qty: {request.quantity}</p>
                        {request.substituteOffered && (
                          <div className="mt-1">
                            <Badge variant="outline" className="text-xs">
                              Substitute Offered: {request.substituteOffered.drugName}
                            </Badge>
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={request.nurse.avatar} />
                          <AvatarFallback className="text-xs">
                            {request.nurse.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{request.nurse.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getPriorityBadge(request.priority)}
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {getStockStatusBadge(request.stockStatus || 'available')}
                        {stockItem && (
                          <p className="text-xs text-muted-foreground">
                            Stock: {stockItem.quantityInStock} units
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(request.status)}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-muted-foreground">
                        {new Date(request.requestedAt).toLocaleString()}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-1">
                        {request.status === 'pending' && (
                          <>
                            <Button 
                              size="sm"
                              onClick={() => handleAcceptRequest(request.id)}
                              disabled={isLoading}
                            >
                              <ThumbsUp className="h-3 w-3 mr-1" />
                              Accept
                            </Button>
                            {request.stockStatus === 'out_of_stock' && (
                              <Button 
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedRequest(request);
                                  setShowSubstituteModal(true);
                                }}
                              >
                                <RotateCcw className="h-3 w-3 mr-1" />
                                Substitute
                              </Button>
                            )}
                            <Button 
                              size="sm"
                              variant="outline"
                              onClick={() => handleDeclineRequest(request.id, 'Declined by pharmacist')}
                              disabled={isLoading}
                            >
                              <ThumbsDown className="h-3 w-3 mr-1" />
                              Decline
                            </Button>
                          </>
                        )}
                        
                        {request.status === 'processing' && (
                          <Button 
                            size="sm"
                            onClick={() => {
                              setSelectedRequest(request);
                              setShowProcessModal(true);
                            }}
                          >
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Mark Ready
                          </Button>
                        )}
                        
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => {
                            setSelectedRequest(request);
                            setShowViewModal(true);
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        
                        <Button 
                          variant="ghost" 
                          size="sm"
                        >
                          <MessageCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {filteredRequests.length === 0 && (
            <div className="text-center py-8">
              <Package className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
              <p className="text-muted-foreground">No medication requests found</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Process Modal */}
      <Dialog open={showProcessModal} onOpenChange={setShowProcessModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mark Medication as Ready</DialogTitle>
            <DialogDescription>
              Complete the processing and mark this medication as ready for collection
            </DialogDescription>
          </DialogHeader>
          
          {selectedRequest && (
            <div className="space-y-4">
              <div className="bg-muted/30 p-3 rounded-lg">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Patient:</span>
                    <p className="font-medium">{selectedRequest.patientName}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Medication:</span>
                    <p className="font-medium">{selectedRequest.drugName}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Quantity:</span>
                    <p>{selectedRequest.quantity} units</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Priority:</span>
                    {getPriorityBadge(selectedRequest.priority)}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="batchNumber">Batch Number *</Label>
                <Input
                  id="batchNumber"
                  placeholder="Enter batch number"
                  value={processingData.batchNumber}
                  onChange={(e) => setProcessingData(prev => ({ ...prev, batchNumber: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="processingNotes">Processing Notes</Label>
                <Textarea
                  id="processingNotes"
                  placeholder="Add any notes about the preparation..."
                  value={processingData.notes}
                  onChange={(e) => setProcessingData(prev => ({ ...prev, notes: e.target.value }))}
                />
              </div>

              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  The nurse will be notified when medication is marked as ready for collection.
                </AlertDescription>
              </Alert>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowProcessModal(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={() => handleMarkReady(selectedRequest.id)}
                  disabled={!processingData.batchNumber || isLoading}
                >
                  {isLoading ? 'Processing...' : 'Mark as Ready'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Substitute Modal */}
      <Dialog open={showSubstituteModal} onOpenChange={setShowSubstituteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Offer Substitute Medication</DialogTitle>
            <DialogDescription>
              Suggest an alternative medication when the requested drug is unavailable
            </DialogDescription>
          </DialogHeader>
          
          {selectedRequest && (
            <div className="space-y-4">
              <div className="bg-muted/30 p-3 rounded-lg">
                <div className="text-sm">
                  <p><span className="text-muted-foreground">Requested:</span> <span className="font-medium">{selectedRequest.drugName}</span></p>
                  <p><span className="text-muted-foreground">Patient:</span> {selectedRequest.patientName}</p>
                  <p><span className="text-muted-foreground">Quantity:</span> {selectedRequest.quantity} units</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="substitute">Substitute Medication *</Label>
                <Input
                  id="substitute"
                  placeholder="Enter substitute medication name"
                  value={processingData.substituteOffered}
                  onChange={(e) => setProcessingData(prev => ({ ...prev, substituteOffered: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="substituteReason">Reason for Substitution *</Label>
                <Textarea
                  id="substituteReason"
                  placeholder="Explain why this substitute is being offered..."
                  value={processingData.substituteReason}
                  onChange={(e) => setProcessingData(prev => ({ ...prev, substituteReason: e.target.value }))}
                />
              </div>

              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  The nurse will receive a notification and can approve or decline the substitute.
                </AlertDescription>
              </Alert>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowSubstituteModal(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={() => handleOfferSubstitute(
                    selectedRequest.id, 
                    processingData.substituteOffered, 
                    processingData.substituteReason
                  )}
                  disabled={!processingData.substituteOffered || !processingData.substituteReason || isLoading}
                >
                  {isLoading ? 'Sending...' : 'Offer Substitute'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* View Request Details Modal */}
      <Dialog open={showViewModal} onOpenChange={setShowViewModal}>
        <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Medication Request Details</DialogTitle>
            <DialogDescription>
              Complete information about this medication request
            </DialogDescription>
          </DialogHeader>
          
          {selectedRequest && (
            <div className="space-y-6">
              {/* Patient Information */}
              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-3 flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  Patient Information
                </h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Name:</span>
                    <p className="font-medium">{selectedRequest.patientName}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">MRN:</span>
                    <p className="font-medium">{selectedRequest.patientMrn}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Ward:</span>
                    <p>{selectedRequest.ward}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Bed:</span>
                    <p>{selectedRequest.bed}</p>
                  </div>
                </div>
              </div>

              {/* Medication Details */}
              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-3 flex items-center">
                  <Pill className="h-4 w-4 mr-2" />
                  Medication Details
                </h4>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Drug Name:</span>
                      <p className="font-medium">{selectedRequest.drugName}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Dosage:</span>
                      <p>{selectedRequest.dosage}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Quantity:</span>
                      <p>{selectedRequest.quantity} units</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Prescription ID:</span>
                      <p className="font-medium">{selectedRequest.prescriptionId}</p>
                    </div>
                  </div>

                  {/* Stock Information */}
                  {(() => {
                    const stockItem = checkStockAvailability(selectedRequest.drugName);
                    return stockItem ? (
                      <div className="bg-muted/30 p-3 rounded-lg">
                        <h5 className="font-medium text-sm mb-2">Current Stock Status</h5>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Available:</span>
                            <p className="font-medium">{stockItem.quantityInStock} units</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Location:</span>
                            <p>{stockItem.location}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Batch Number:</span>
                            <p>{stockItem.batchNumber}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Expiry:</span>
                            <p>{new Date(stockItem.expiryDate).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                    ) : null;
                  })()}
                </div>
              </div>

              {/* Request Information */}
              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-3 flex items-center">
                  <FileText className="h-4 w-4 mr-2" />
                  Request Information
                </h4>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Priority:</span>
                      <div className="mt-1">{getPriorityBadge(selectedRequest.priority)}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Status:</span>
                      <div className="mt-1">{getStatusBadge(selectedRequest.status)}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Requested:</span>
                      <p>{new Date(selectedRequest.requestedAt).toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Last Updated:</span>
                      <p>{new Date(selectedRequest.updatedAt).toLocaleString()}</p>
                    </div>
                  </div>

                  {selectedRequest.completedAt && (
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Completed:</span>
                        <p>{new Date(selectedRequest.completedAt).toLocaleString()}</p>
                      </div>
                      {selectedRequest.batchNumber && (
                        <div>
                          <span className="text-muted-foreground">Batch Used:</span>
                          <p className="font-medium">{selectedRequest.batchNumber}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedRequest.notes && (
                    <div>
                      <span className="text-muted-foreground">Request Notes:</span>
                      <p className="mt-1 p-2 bg-muted/30 rounded">{selectedRequest.notes}</p>
                    </div>
                  )}

                  {selectedRequest.processingNotes && (
                    <div>
                      <span className="text-muted-foreground">Processing Notes:</span>
                      <p className="mt-1 p-2 bg-muted/30 rounded">{selectedRequest.processingNotes}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Staff Information */}
              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-3 flex items-center">
                  <Users className="h-4 w-4 mr-2" />
                  Staff Information
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-muted-foreground text-sm">Requesting Nurse:</span>
                    <div className="flex items-center space-x-2 mt-1">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={selectedRequest.nurse.avatar} />
                        <AvatarFallback className="text-xs">
                          {selectedRequest.nurse.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{selectedRequest.nurse.name}</p>
                        <p className="text-xs text-muted-foreground">Nurse</p>
                      </div>
                    </div>
                  </div>

                  {selectedRequest.pharmacist && (
                    <div>
                      <span className="text-muted-foreground text-sm">Assigned Pharmacist:</span>
                      <div className="flex items-center space-x-2 mt-1">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={selectedRequest.pharmacist.avatar} />
                          <AvatarFallback className="text-xs">
                            {selectedRequest.pharmacist.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">{selectedRequest.pharmacist.name}</p>
                          <p className="text-xs text-muted-foreground">Pharmacist</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Substitute Information */}
              {selectedRequest.substituteOffered && (
                <div className="border rounded-lg p-4 border-orange-200 bg-orange-50/50">
                  <h4 className="font-medium mb-3 flex items-center text-orange-800">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Substitute Medication Offered
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">Substitute Drug:</span>
                      <p className="font-medium">{selectedRequest.substituteOffered.drugName}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Reason:</span>
                      <p>{selectedRequest.substituteOffered.reason}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Status:</span>
                      <Badge variant={selectedRequest.substituteOffered.approved ? 'default' : 'secondary'}>
                        {selectedRequest.substituteOffered.approved ? 'Approved' : 'Pending Approval'}
                      </Badge>
                    </div>
                  </div>
                </div>
              )}

              {/* Stock Status Alert */}
              {selectedRequest.stockStatus === 'out_of_stock' && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    This medication is currently out of stock. Consider offering a substitute or contacting the supplier.
                  </AlertDescription>
                </Alert>
              )}

              {selectedRequest.stockStatus === 'low' && (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    This medication has low stock levels. Consider reordering soon.
                  </AlertDescription>
                </Alert>
              )}

              {/* Action Buttons */}
              <div className="flex justify-between pt-4 border-t">
                <Button variant="outline" onClick={() => setShowViewModal(false)}>
                  Close
                </Button>
                
                <div className="flex space-x-2">
                  {selectedRequest.status === 'pending' && (
                    <>
                      <Button 
                        onClick={() => {
                          setShowViewModal(false);
                          handleAcceptRequest(selectedRequest.id);
                        }}
                        disabled={isLoading}
                      >
                        <ThumbsUp className="h-4 w-4 mr-2" />
                        Accept Request
                      </Button>
                      {selectedRequest.stockStatus === 'out_of_stock' && (
                        <Button 
                          variant="outline"
                          onClick={() => {
                            setShowViewModal(false);
                            setShowSubstituteModal(true);
                          }}
                        >
                          <RotateCcw className="h-4 w-4 mr-2" />
                          Offer Substitute
                        </Button>
                      )}
                    </>
                  )}
                  
                  {selectedRequest.status === 'processing' && (
                    <Button 
                      onClick={() => {
                        setShowViewModal(false);
                        setShowProcessModal(true);
                      }}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark Ready
                    </Button>
                  )}

                  <Button 
                    variant="outline"
                    onClick={() => {
                      // TODO: Open chat with nurse
                      toast.info('Chat feature coming soon');
                    }}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Chat with Nurse
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}