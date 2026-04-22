import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Progress } from "../ui/progress";
import { 
  Bed, 
  Search, 
  Grid,
  Map,
  User,
  UserPlus,
  ArrowRightLeft,
  Settings,
  Clock,
  MapPin,
  CheckCircle,
  AlertTriangle,
  Wrench,
  Calendar,
  Eye
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { MedicalWardB } from "./wards/MedicalWardB";
import { SurgicalWardA } from "./wards/SurgicalWardA";
import { IntensiveCareUnit } from "./wards/IntensiveCareUnit";

export function WardBedManagement() {
  const [selectedWard, setSelectedWard] = useState("medical-a");
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [selectedBed, setSelectedBed] = useState<any>(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showReserveModal, setShowReserveModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeWardComponent, setActiveWardComponent] = useState<string | null>(null);

  // Mock data
  const wards = [
    {
      id: "medical-a",
      name: "Medical Ward A",
      type: "General Medicine",
      totalBeds: 20,
      occupiedBeds: 16,
      availableBeds: 3,
      reservedBeds: 1,
      maintenanceBeds: 0,
      occupancyRate: 80,
      location: "Ground Floor, East Wing"
    },
    {
      id: "medical-b",
      name: "Medical Ward B",
      type: "General Medicine",
      totalBeds: 18,
      occupiedBeds: 12,
      availableBeds: 5,
      reservedBeds: 1,
      maintenanceBeds: 0,
      occupancyRate: 67,
      location: "Ground Floor, West Wing"
    },
    {
      id: "surgical-a",
      name: "Surgical Ward A",
      type: "Post-Surgical Care",
      totalBeds: 15,
      occupiedBeds: 13,
      availableBeds: 2,
      reservedBeds: 0,
      maintenanceBeds: 0,
      occupancyRate: 87,
      location: "First Floor, North Wing"
    },
    {
      id: "icu",
      name: "Intensive Care Unit",
      type: "Critical Care",
      totalBeds: 8,
      occupiedBeds: 6,
      availableBeds: 1,
      reservedBeds: 0,
      maintenanceBeds: 1,
      occupancyRate: 75,
      location: "Second Floor, Central"
    }
  ];

  const [beds] = useState([
    // Medical Ward A beds
    {
      id: "A01",
      wardId: "medical-a",
      bedNumber: "A01",
      status: "occupied",
      patientName: "Chioma Okoro",
      patientMrn: "MRN-001234",
      admissionId: "ADM-2025-0156",
      assignedAt: "2025-08-29 14:30",
      lastCleaned: "2025-08-29 13:00",
      equipment: ["Monitor", "Oxygen"],
      notes: ""
    },
    {
      id: "A02",
      wardId: "medical-a",
      bedNumber: "A02",
      status: "available",
      patientName: null,
      patientMrn: null,
      admissionId: null,
      assignedAt: null,
      lastCleaned: "2025-08-29 10:00",
      equipment: ["Monitor"],
      notes: ""
    },
    {
      id: "A03",
      wardId: "medical-a",
      bedNumber: "A03",
      status: "occupied",
      patientName: "Ahmed Bello",
      patientMrn: "MRN-001235",
      admissionId: "ADM-2025-0155",
      assignedAt: "2025-08-28 16:45",
      lastCleaned: "2025-08-28 15:00",
      equipment: ["Monitor"],
      notes: ""
    },
    {
      id: "A04",
      wardId: "medical-a",
      bedNumber: "A04",
      status: "reserved",
      patientName: null,
      patientMrn: null,
      admissionId: null,
      assignedAt: null,
      lastCleaned: "2025-08-29 08:00",
      equipment: ["Monitor"],
      notes: "Reserved for emergency admission",
      reservedUntil: "2025-08-29 20:00"
    },
    {
      id: "A05",
      wardId: "medical-a",
      bedNumber: "A05",
      status: "available",
      patientName: null,
      patientMrn: null,
      admissionId: null,
      assignedAt: null,
      lastCleaned: "2025-08-29 11:30",
      equipment: ["Monitor", "Oxygen"],
      notes: ""
    }
  ]);

  const currentWard = wards.find(w => w.id === selectedWard);
  const wardBeds = beds.filter(b => b.wardId === selectedWard);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 border-green-300 text-green-800';
      case 'occupied':
        return 'bg-red-100 border-red-300 text-red-800';
      case 'reserved':
        return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      case 'maintenance':
        return 'bg-gray-100 border-gray-300 text-gray-800';
      default:
        return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'occupied':
        return <User className="h-4 w-4 text-red-600" />;
      case 'reserved':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'maintenance':
        return <Wrench className="h-4 w-4 text-gray-600" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-600" />;
    }
  };

  const handleAssignBed = () => {
    toast.success("Patient assigned to bed successfully");
    setShowAssignModal(false);
    setSelectedBed(null);
  };

  const handleTransferPatient = () => {
    toast.success("Patient transfer initiated");
    setShowTransferModal(false);
    setSelectedBed(null);
  };

  const handleReserveBed = () => {
    toast.success("Bed reserved successfully");
    setShowReserveModal(false);
    setSelectedBed(null);
  };

  const handleMarkMaintenance = () => {
    toast.success("Bed marked for maintenance");
    setSelectedBed(null);
  };

  const handleAutoAssignBed = () => {
    // Auto-assign logic: find the best available bed across all wards
    const allBeds = beds.filter(bed => bed.status === 'available');
    
    if (allBeds.length === 0) {
      toast.error("No available beds found across all wards");
      return;
    }

    // Priority assignment: ICU > Surgical > Medical
    const wardPriority = ['icu', 'surgical-a', 'medical-b', 'medical-a'];
    
    let bestBed = null;
    for (const wardId of wardPriority) {
      const wardBeds = allBeds.filter(bed => bed.wardId === wardId);
      if (wardBeds.length > 0) {
        bestBed = wardBeds[0]; // Take the first available bed in priority ward
        break;
      }
    }

    if (!bestBed) {
      bestBed = allBeds[0]; // Fallback to first available bed
    }

    const assignedWard = wards.find(w => w.id === bestBed.wardId);
    toast.success(`Patient auto-assigned to ${bestBed.bedNumber} in ${assignedWard?.name}`);
  };

  const handleViewWardDetails = (wardId: string) => {
    setActiveWardComponent(wardId);
  };

  const handleBackToOverview = () => {
    setActiveWardComponent(null);
  };

  // Render specific ward component if selected
  if (activeWardComponent === 'medical-b') {
    return <MedicalWardB onBack={handleBackToOverview} />;
  }
  if (activeWardComponent === 'surgical-a') {
    return <SurgicalWardA onBack={handleBackToOverview} />;
  }
  if (activeWardComponent === 'icu') {
    return <IntensiveCareUnit onBack={handleBackToOverview} />;
  }

  const filteredBeds = wardBeds.filter(bed => 
    bed.bedNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (bed.patientName && bed.patientName.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (bed.patientMrn && bed.patientMrn.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Ward & Bed Management</h1>
          <p className="text-gray-600">Manage bed assignments and ward capacity</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2" onClick={handleAutoAssignBed}>
            <UserPlus className="h-4 w-4" />
            Auto-Assign Bed
          </Button>
        </div>
      </div>

      {/* Ward Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {wards.map((ward, index) => {
          const cardColors = ['card-blue', 'card-teal', 'card-purple', 'card-red'];
          const cardClass = cardColors[index % cardColors.length];
          
          return (
            <Card 
              key={ward.id} 
              className={`${cardClass} cursor-pointer transition-all ${selectedWard === ward.id ? 'ring-4 ring-white/50' : ''}`}
              onClick={() => setSelectedWard(ward.id)}
            >
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">{ward.name}</CardTitle>
                <CardDescription className="text-white/90">{ward.type}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Occupancy</span>
                    <span className="font-medium">{ward.occupancyRate}%</span>
                  </div>
                  <Progress value={ward.occupancyRate} className="h-2 bg-white/20" />
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-white/80 rounded"></div>
                      <span>Occupied: {ward.occupiedBeds}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-white/80 rounded"></div>
                      <span>Available: {ward.availableBeds}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-white/80 rounded"></div>
                      <span>Reserved: {ward.reservedBeds}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-white/80 rounded"></div>
                      <span>Maintenance: {ward.maintenanceBeds}</span>
                    </div>
                  </div>
                  <div className="text-xs flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {ward.location}
                  </div>
                  {(['medical-b', 'surgical-a', 'icu'].includes(ward.id)) && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-2 w-full text-xs bg-white/20 text-white border-white/30 hover:bg-white/30"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewWardDetails(ward.id);
                      }}
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Ward Details and Controls */}
      {currentWard && (
        <Card>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle>{currentWard.name} - Bed Map</CardTitle>
                <CardDescription>
                  {currentWard.occupiedBeds} of {currentWard.totalBeds} beds occupied • {currentWard.location}
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search beds or patients..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'map' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('map')}
                  >
                    <Map className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Bed Grid View */}
            {viewMode === 'grid' && (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {filteredBeds.map((bed) => (
                  <Card 
                    key={bed.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${getStatusColor(bed.status)} ${
                      selectedBed?.id === bed.id ? 'ring-2 ring-blue-500' : ''
                    }`}
                    onClick={() => setSelectedBed(bed)}
                  >
                    <CardContent className="p-4">
                      <div className="text-center space-y-2">
                        <div className="flex items-center justify-center gap-2">
                          {getStatusIcon(bed.status)}
                          <span className="font-medium">{bed.bedNumber}</span>
                        </div>
                        {bed.patientName && (
                          <div className="text-xs">
                            <p className="font-medium truncate">{bed.patientName}</p>
                            <p className="text-gray-600">{bed.patientMrn}</p>
                          </div>
                        )}
                        {bed.status === 'reserved' && bed.reservedUntil && (
                          <p className="text-xs text-yellow-700">
                            Until {new Date(bed.reservedUntil).toLocaleTimeString('en-NG')}
                          </p>
                        )}
                        <Badge variant="outline" className="text-xs">
                          {bed.status}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Bed Map View (Floor Plan) */}
            {viewMode === 'map' && (
              <div className="bg-gray-50 p-8 rounded-lg">
                <div className="relative">
                  {/* Ward Layout */}
                  <div className="grid grid-cols-5 gap-8 max-w-4xl mx-auto">
                    {/* Left Column */}
                    <div className="space-y-4">
                      {filteredBeds.slice(0, Math.ceil(filteredBeds.length / 2)).map((bed) => (
                        <div
                          key={bed.id}
                          className={`w-16 h-12 rounded border-2 flex items-center justify-center cursor-pointer text-xs font-medium ${getStatusColor(bed.status)} ${
                            selectedBed?.id === bed.id ? 'ring-2 ring-blue-500' : ''
                          }`}
                          onClick={() => setSelectedBed(bed)}
                        >
                          {bed.bedNumber}
                        </div>
                      ))}
                    </div>
                    
                    {/* Central Corridor */}
                    <div className="col-span-3 bg-white border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-500">
                      <div className="text-center">
                        <p className="font-medium">{currentWard.name}</p>
                        <p className="text-sm">Central Corridor</p>
                        <div className="mt-4 flex items-center justify-center gap-4 text-xs">
                          <div className="flex items-center gap-1">
                            <CheckCircle className="h-3 w-3 text-green-600" />
                            <span>Nurse Station</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Settings className="h-3 w-3 text-blue-600" />
                            <span>Equipment Room</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Right Column */}
                    <div className="space-y-4">
                      {filteredBeds.slice(Math.ceil(filteredBeds.length / 2)).map((bed) => (
                        <div
                          key={bed.id}
                          className={`w-16 h-12 rounded border-2 flex items-center justify-center cursor-pointer text-xs font-medium ${getStatusColor(bed.status)} ${
                            selectedBed?.id === bed.id ? 'ring-2 ring-blue-500' : ''
                          }`}
                          onClick={() => setSelectedBed(bed)}
                        >
                          {bed.bedNumber}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {filteredBeds.length === 0 && (
              <div className="text-center py-8">
                <Bed className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No beds found matching your search</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Bed Detail Panel */}
      {selectedBed && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bed className="h-5 w-5" />
              Bed {selectedBed.bedNumber} Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3">Bed Information</h4>
                <div className="space-y-2 text-sm">
                  <div><span className="font-medium">Status:</span> {getStatusIcon(selectedBed.status)} {selectedBed.status}</div>
                  <div><span className="font-medium">Ward:</span> {currentWard?.name}</div>
                  <div><span className="font-medium">Last Cleaned:</span> {new Date(selectedBed.lastCleaned).toLocaleString('en-NG')}</div>
                  <div><span className="font-medium">Equipment:</span> {selectedBed.equipment.join(', ')}</div>
                  {selectedBed.notes && (
                    <div><span className="font-medium">Notes:</span> {selectedBed.notes}</div>
                  )}
                </div>
              </div>
              
              {selectedBed.status === 'occupied' && (
                <div>
                  <h4 className="font-medium mb-3">Patient Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Patient:</span> {selectedBed.patientName}</div>
                    <div><span className="font-medium">MRN:</span> {selectedBed.patientMrn}</div>
                    <div><span className="font-medium">Admission ID:</span> {selectedBed.admissionId}</div>
                    <div><span className="font-medium">Assigned:</span> {new Date(selectedBed.assignedAt!).toLocaleString('en-NG')}</div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="mt-6 flex gap-2">
              {selectedBed.status === 'available' && (
                <>
                  <Button onClick={() => setShowAssignModal(true)}>
                    <UserPlus className="h-4 w-4 mr-2" />
                    Assign Patient
                  </Button>
                  <Button variant="outline" onClick={() => setShowReserveModal(true)}>
                    <Clock className="h-4 w-4 mr-2" />
                    Reserve Bed
                  </Button>
                </>
              )}
              
              {selectedBed.status === 'occupied' && (
                <>
                  <Button variant="outline" onClick={() => setShowTransferModal(true)}>
                    <ArrowRightLeft className="h-4 w-4 mr-2" />
                    Transfer Patient
                  </Button>
                  <Button variant="outline">
                    <Eye className="h-4 w-4 mr-2" />
                    View Admission
                  </Button>
                </>
              )}
              
              {selectedBed.status === 'reserved' && (
                <Button variant="outline">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Release Reservation
                </Button>
              )}
              
              <Button variant="outline" onClick={handleMarkMaintenance}>
                <Wrench className="h-4 w-4 mr-2" />
                Mark Maintenance
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Assign Patient Modal */}
      <Dialog open={showAssignModal} onOpenChange={setShowAssignModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Patient to Bed {selectedBed?.bedNumber}</DialogTitle>
            <DialogDescription>Search and select a patient to assign to this bed</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Patient Search</Label>
              <Input placeholder="Search by MRN or patient name..." />
            </div>
            <div>
              <Label>Admission Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select admission type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">New Admission</SelectItem>
                  <SelectItem value="transfer">Transfer from Another Ward</SelectItem>
                  <SelectItem value="return">Return from Procedure</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Notes</Label>
              <Textarea placeholder="Any special instructions or notes..." />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowAssignModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleAssignBed}>
                Assign Patient
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Transfer Patient Modal */}
      <Dialog open={showTransferModal} onOpenChange={setShowTransferModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Transfer Patient</DialogTitle>
            <DialogDescription>Move patient to a different ward or bed</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Target Ward</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select target ward" />
                </SelectTrigger>
                <SelectContent>
                  {wards.map(ward => (
                    <SelectItem key={ward.id} value={ward.id}>{ward.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Target Bed</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select bed or auto-assign" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">Auto-assign available bed</SelectItem>
                  <SelectItem value="A01">A01</SelectItem>
                  <SelectItem value="A02">A02</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Transfer Reason</Label>
              <Textarea placeholder="Enter reason for transfer..." />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowTransferModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleTransferPatient}>
                Transfer Patient
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Reserve Bed Modal */}
      <Dialog open={showReserveModal} onOpenChange={setShowReserveModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reserve Bed {selectedBed?.bedNumber}</DialogTitle>
            <DialogDescription>Reserve this bed for incoming patient or scheduled admission</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Reserve For</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select reservation type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="scheduled">Scheduled Admission</SelectItem>
                  <SelectItem value="emergency">Emergency Hold</SelectItem>
                  <SelectItem value="transfer">Incoming Transfer</SelectItem>
                  <SelectItem value="procedure">Post-Procedure</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Patient Name (Optional)</Label>
              <Input placeholder="Enter patient name if known..." />
            </div>
            <div>
              <Label>Reserve Until</Label>
              <Input type="datetime-local" />
            </div>
            <div>
              <Label>Reason</Label>
              <Textarea placeholder="Enter reason for reservation..." />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowReserveModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleReserveBed}>
                Reserve Bed
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}