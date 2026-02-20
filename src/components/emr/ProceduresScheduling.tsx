import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { 
  Calendar, 
  Clock, 
  User,
  Stethoscope,
  Scissors,
  MapPin,
  AlertTriangle,
  CheckCircle,
  Search,
  Filter,
  Plus,
  Play,
  Pause,
  Square,
  Eye,
  FileText,
  Users,
  Bed
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function ProceduresScheduling() {
  const [activeView, setActiveView] = useState<'schedule' | 'rooms' | 'staff'>('schedule');
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDate, setFilterDate] = useState("today");
  const [selectedProcedure, setSelectedProcedure] = useState<any>(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<any>(null);
  const [showStaffScheduleModal, setShowStaffScheduleModal] = useState(false);

  // Mock procedures data
  const [procedures] = useState([
    {
      id: "PROC-2025-0234",
      patientName: "Chioma Okoro",
      patientMrn: "MRN-001234",
      procedureType: "Appendectomy",
      surgeon: "Dr. Fatima Hassan",
      anesthesiologist: "Dr. Yemi Adesanya",
      assistants: ["Dr. Kemi Adeyemi", "Nurse Grace"],
      scheduledDate: "2025-08-29",
      scheduledTime: "14:00",
      estimatedDuration: 90,
      operatingRoom: "OR-1",
      status: "scheduled",
      priority: "urgent",
      preOpNotes: "Patient fasting since midnight. Allergic to penicillin.",
      requiredEquipment: ["Laparoscopic set", "Cautery", "Suction"],
      consent: true,
      labsCompleted: true,
      imagingCompleted: false
    },
    {
      id: "PROC-2025-0235",
      patientName: "Ahmed Bello",
      patientMrn: "MRN-001235",
      procedureType: "Hernia Repair",
      surgeon: "Dr. Emeka Okafor",
      anesthesiologist: "Dr. Blessing Okoro",
      assistants: ["Nurse Nkechi"],
      scheduledDate: "2025-08-29",
      scheduledTime: "10:30",
      estimatedDuration: 60,
      operatingRoom: "OR-2",
      status: "in_progress",
      priority: "elective",
      startTime: "2025-08-29 10:35",
      preOpNotes: "Routine hernia repair. No known allergies.",
      requiredEquipment: ["General surgery set", "Mesh"],
      consent: true,
      labsCompleted: true,
      imagingCompleted: true
    },
    {
      id: "PROC-2025-0236",
      patientName: "Kemi Adeyemi",
      patientMrn: "MRN-001236",
      procedureType: "Thoracotomy",
      surgeon: "Dr. Tunde Adebayo",
      anesthesiologist: "Dr. Funmi Ajayi",
      assistants: ["Dr. Ibrahim Musa", "Nurse Joy"],
      scheduledDate: "2025-08-29",
      scheduledTime: "08:00",
      estimatedDuration: 180,
      operatingRoom: "OR-3",
      status: "completed",
      priority: "emergency",
      startTime: "2025-08-29 08:10",
      endTime: "2025-08-29 11:25",
      actualDuration: 195,
      postOpNotes: "Procedure completed successfully. Patient stable.",
      preOpNotes: "Emergency procedure for pneumothorax.",
      requiredEquipment: ["Thoracic surgery set", "Chest tubes"],
      consent: true,
      labsCompleted: true,
      imagingCompleted: true
    },
    {
      id: "PROC-2025-0237",
      patientName: "Ibrahim Musa",
      patientMrn: "MRN-001237",
      procedureType: "Cardiac Catheterization",
      surgeon: "Dr. Yemi Ogundimu",
      anesthesiologist: "Dr. Adebayo Hassan",
      assistants: ["Cardiac Tech", "Nurse Rose"],
      scheduledDate: "2025-08-30",
      scheduledTime: "09:00",
      estimatedDuration: 45,
      operatingRoom: "Cath Lab 1",
      status: "scheduled",
      priority: "elective",
      preOpNotes: "Diagnostic catheterization. Patient on anticoagulants.",
      requiredEquipment: ["Cardiac catheter set", "Contrast media", "Fluoroscopy"],
      consent: true,
      labsCompleted: false,
      imagingCompleted: true
    }
  ]);

  // Mock operating rooms data
  const [operatingRooms] = useState([
    {
      id: "OR-1",
      name: "Operating Room 1",
      type: "General Surgery",
      capacity: 6,
      equipment: ["Laparoscopic tower", "Cautery", "Anesthesia machine"],
      status: "available",
      nextProcedure: "14:00 - Appendectomy",
      location: "2nd Floor, West Wing",
      lastSanitized: "2025-08-29 12:00"
    },
    {
      id: "OR-2",
      name: "Operating Room 2",
      type: "General Surgery",
      capacity: 6,
      equipment: ["General surgery set", "C-arm", "Anesthesia machine"],
      status: "occupied",
      currentProcedure: "Hernia Repair (Started 10:35)",
      estimatedEnd: "11:30",
      location: "2nd Floor, West Wing",
      lastSanitized: "2025-08-29 09:00"
    },
    {
      id: "OR-3",
      name: "Operating Room 3",
      type: "Thoracic Surgery",
      capacity: 8,
      equipment: ["Thoracic surgery set", "Ventilator", "ECMO"],
      status: "cleaning",
      lastProcedure: "Thoracotomy (Completed 11:25)",
      nextAvailable: "13:00",
      location: "2nd Floor, East Wing",
      lastSanitized: "2025-08-29 11:30"
    },
    {
      id: "CATH-1",
      name: "Cardiac Catheterization Lab 1",
      type: "Interventional Cardiology",
      capacity: 4,
      equipment: ["Fluoroscopy", "IABP", "Defibrillator"],
      status: "available",
      nextProcedure: "Tomorrow 09:00 - Catheterization",
      location: "1st Floor, Central",
      lastSanitized: "2025-08-29 08:00"
    }
  ]);

  // Mock surgical staff
  const [surgicalStaff] = useState([
    {
      id: "SURG-001",
      name: "Dr. Fatima Hassan",
      role: "Surgeon",
      specialty: "General Surgery",
      status: "available",
      nextProcedure: "14:00 - Appendectomy",
      currentLocation: "OR-Prep",
      shift: "Day Shift (08:00-16:00)"
    },
    {
      id: "SURG-002",
      name: "Dr. Emeka Okafor",
      role: "Surgeon",
      specialty: "General Surgery",
      status: "in_surgery",
      currentProcedure: "Hernia Repair",
      estimatedEnd: "11:30",
      currentLocation: "OR-2",
      shift: "Day Shift (08:00-16:00)"
    },
    {
      id: "ANES-001",
      name: "Dr. Yemi Adesanya",
      role: "Anesthesiologist",
      specialty: "Anesthesiology",
      status: "available",
      nextProcedure: "14:00 - Appendectomy",
      currentLocation: "Pre-op",
      shift: "Day Shift (08:00-16:00)"
    },
    {
      id: "NURSE-001",
      name: "Nurse Grace Adebayo",
      role: "Scrub Nurse",
      specialty: "Perioperative Nursing",
      status: "break",
      nextProcedure: "14:00 - Appendectomy",
      currentLocation: "Break Room",
      shift: "Day Shift (08:00-16:00)"
    }
  ]);

  const filteredProcedures = procedures.filter(procedure => {
    const matchesSearch = procedure.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         procedure.patientMrn.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         procedure.procedureType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || procedure.status === filterStatus;
    
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    const matchesDate = filterDate === "all" || 
                       (filterDate === "today" && procedure.scheduledDate === today) ||
                       (filterDate === "tomorrow" && procedure.scheduledDate === tomorrow);
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      scheduled: 'secondary',
      in_progress: 'default',
      completed: 'outline',
      cancelled: 'destructive',
      delayed: 'destructive',
      available: 'outline',
      occupied: 'default',
      cleaning: 'secondary',
      maintenance: 'destructive',
      break: 'secondary'
    };
    return <Badge variant={variants[status as keyof typeof variants]}>{status.replace('_', ' ')}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const variants = {
      emergency: 'destructive',
      urgent: 'secondary',
      elective: 'outline'
    };
    return <Badge variant={variants[priority as keyof typeof variants]}>{priority}</Badge>;
  };

  const getRoomStatusIcon = (status: string) => {
    switch (status) {
      case 'available':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'occupied':
        return <Play className="h-4 w-4 text-blue-500" />;
      case 'cleaning':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'maintenance':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const handleStartProcedure = (procedureId: string) => {
    toast.success("Procedure started");
  };

  const handleCompleteProcedure = (procedureId: string) => {
    toast.success("Procedure completed");
  };

  const handleScheduleProcedure = () => {
    toast.success("Procedure scheduled successfully");
    setShowScheduleModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Procedures & Surgery Scheduling</h1>
          <p className="text-gray-600">Manage surgical procedures and operating room schedules</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            Surgery Report
          </Button>
          <Button onClick={() => setShowScheduleModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Schedule Procedure
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="card-violet">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Procedures</CardTitle>
            <Scissors className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs">3 completed, 2 in progress</p>
          </CardContent>
        </Card>
        <Card className="card-teal">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available ORs</CardTitle>
            <MapPin className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2/4</div>
            <p className="text-xs">Operating rooms ready</p>
          </CardContent>
        </Card>
        <Card className="card-indigo">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Surgeons</CardTitle>
            <Users className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6</div>
            <p className="text-xs">On duty today</p>
          </CardContent>
        </Card>
        <Card className="card-red">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Emergency Cases</CardTitle>
            <AlertTriangle className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs">Requires immediate attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex bg-gray-100 rounded-lg p-1">
        <Button
          variant={activeView === 'schedule' ? 'default' : 'ghost'}
          onClick={() => setActiveView('schedule')}
          className="flex-1"
        >
          <Calendar className="h-4 w-4 mr-2" />
          Schedule
        </Button>
        <Button
          variant={activeView === 'rooms' ? 'default' : 'ghost'}
          onClick={() => setActiveView('rooms')}
          className="flex-1"
        >
          <MapPin className="h-4 w-4 mr-2" />
          Operating Rooms
        </Button>
        <Button
          variant={activeView === 'staff' ? 'default' : 'ghost'}
          onClick={() => setActiveView('staff')}
          className="flex-1"
        >
          <Users className="h-4 w-4 mr-2" />
          Surgical Staff
        </Button>
      </div>

      {/* Schedule View */}
      {activeView === 'schedule' && (
        <div className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search procedures or patients..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-48">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterDate} onValueChange={setFilterDate}>
                  <SelectTrigger className="w-48">
                    <Calendar className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="tomorrow">Tomorrow</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="all">All Dates</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Procedures Table */}
          <Card>
            <CardHeader>
              <CardTitle>Surgical Procedures</CardTitle>
              <CardDescription>Scheduled and ongoing surgical procedures</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient & Procedure</TableHead>
                    <TableHead>Scheduled Time</TableHead>
                    <TableHead>Surgical Team</TableHead>
                    <TableHead>OR & Equipment</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProcedures.map((procedure) => (
                    <TableRow key={procedure.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{procedure.procedureType}</p>
                          <p className="text-sm text-gray-600">{procedure.patientName}</p>
                          <p className="text-xs text-gray-500">{procedure.patientMrn}</p>
                          {getPriorityBadge(procedure.priority)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">
                            {new Date(procedure.scheduledDate).toLocaleDateString('en-NG')}
                          </p>
                          <p className="text-sm text-gray-600">{procedure.scheduledTime}</p>
                          <p className="text-xs text-gray-500">{procedure.estimatedDuration} minutes</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-sm">
                            <Stethoscope className="h-3 w-3" />
                            <span>{procedure.surgeon}</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-gray-600">
                            <User className="h-3 w-3" />
                            <span>{procedure.anesthesiologist}</span>
                          </div>
                          <p className="text-xs text-gray-500">
                            +{procedure.assistants.length} assistants
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="flex items-center gap-1 text-sm">
                            <MapPin className="h-3 w-3" />
                            <span className="font-medium">{procedure.operatingRoom}</span>
                          </div>
                          <p className="text-xs text-gray-600 mt-1">
                            Equipment: {procedure.requiredEquipment.slice(0, 2).join(', ')}
                            {procedure.requiredEquipment.length > 2 && '...'}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {getStatusBadge(procedure.status)}
                          {procedure.status === 'in_progress' && procedure.startTime && (
                            <p className="text-xs text-gray-500">
                              Started: {new Date(procedure.startTime).toLocaleTimeString('en-NG')}
                            </p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {procedure.status === 'scheduled' && (
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleStartProcedure(procedure.id)}
                            >
                              <Play className="h-4 w-4" />
                            </Button>
                          )}
                          {procedure.status === 'in_progress' && (
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleCompleteProcedure(procedure.id)}
                            >
                              <Square className="h-4 w-4" />
                            </Button>
                          )}
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setSelectedProcedure(procedure)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Operating Rooms View */}
      {activeView === 'rooms' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {operatingRooms.map((room) => (
            <Card key={room.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {getRoomStatusIcon(room.status)}
                      {room.name}
                    </CardTitle>
                    <CardDescription>{room.type} • {room.location}</CardDescription>
                  </div>
                  {getStatusBadge(room.status)}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Current Status</h4>
                    {room.status === 'occupied' && room.currentProcedure && (
                      <div className="bg-blue-50 p-3 rounded">
                        <p className="text-sm font-medium">{room.currentProcedure}</p>
                        <p className="text-xs text-gray-600">Estimated end: {room.estimatedEnd}</p>
                      </div>
                    )}
                    {room.status === 'available' && room.nextProcedure && (
                      <div className="bg-green-50 p-3 rounded">
                        <p className="text-sm">Next: {room.nextProcedure}</p>
                      </div>
                    )}
                    {room.status === 'cleaning' && (
                      <div className="bg-yellow-50 p-3 rounded">
                        <p className="text-sm">Sanitization in progress</p>
                        <p className="text-xs text-gray-600">Available: {room.nextAvailable}</p>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Equipment</h4>
                    <div className="flex flex-wrap gap-1">
                      {room.equipment.map((item, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-xs text-gray-500">
                    <div>Capacity: {room.capacity} people</div>
                    <div>Last sanitized: {new Date(room.lastSanitized).toLocaleString('en-NG')}</div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View Schedule
                    </Button>
                    <Button variant="outline" size="sm">
                      Maintenance
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Surgical Staff View */}
      {activeView === 'staff' && (
        <Card>
          <CardHeader>
            <CardTitle>Surgical Staff</CardTitle>
            <CardDescription>Current status and availability of surgical team members</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Staff Member</TableHead>
                  <TableHead>Role & Specialty</TableHead>
                  <TableHead>Current Status</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Next Assignment</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {surgicalStaff.map((staff) => (
                  <TableRow key={staff.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{staff.name}</p>
                        <p className="text-xs text-gray-500">{staff.shift}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{staff.role}</p>
                        <p className="text-sm text-gray-600">{staff.specialty}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {getStatusBadge(staff.status)}
                        {staff.status === 'in_surgery' && staff.currentProcedure && (
                          <p className="text-xs text-gray-600">{staff.currentProcedure}</p>
                        )}
                        {staff.status === 'in_surgery' && staff.estimatedEnd && (
                          <p className="text-xs text-gray-500">Until: {staff.estimatedEnd}</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span className="text-sm">{staff.currentLocation}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm">{staff.nextProcedure || 'No scheduled procedures'}</p>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => setSelectedStaff(staff)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            setSelectedStaff(staff);
                            setShowStaffScheduleModal(true);
                          }}
                        >
                          Schedule
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Procedure Detail Modal */}
      {selectedProcedure && (
        <Dialog open={!!selectedProcedure} onOpenChange={() => setSelectedProcedure(null)}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Procedure Details - {selectedProcedure.id}</DialogTitle>
              <DialogDescription>Complete information about the surgical procedure</DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Patient Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Name:</span> {selectedProcedure.patientName}</div>
                    <div><span className="font-medium">MRN:</span> {selectedProcedure.patientMrn}</div>
                    <div><span className="font-medium">Procedure:</span> {selectedProcedure.procedureType}</div>
                    <div><span className="font-medium">Priority:</span> {getPriorityBadge(selectedProcedure.priority)}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Scheduling Details</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Date:</span> {new Date(selectedProcedure.scheduledDate).toLocaleDateString('en-NG')}</div>
                    <div><span className="font-medium">Time:</span> {selectedProcedure.scheduledTime}</div>
                    <div><span className="font-medium">Duration:</span> {selectedProcedure.estimatedDuration} minutes</div>
                    <div><span className="font-medium">OR:</span> {selectedProcedure.operatingRoom}</div>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Surgical Team</h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Surgeon:</span>
                    <p>{selectedProcedure.surgeon}</p>
                  </div>
                  <div>
                    <span className="font-medium">Anesthesiologist:</span>
                    <p>{selectedProcedure.anesthesiologist}</p>
                  </div>
                  <div>
                    <span className="font-medium">Assistants:</span>
                    <div>
                      {selectedProcedure.assistants.map((assistant: string, index: number) => (
                        <p key={index}>{assistant}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Pre-operative Notes</h4>
                <p className="text-sm bg-gray-50 p-3 rounded">{selectedProcedure.preOpNotes}</p>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Required Equipment</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProcedure.requiredEquipment.map((equipment: string, index: number) => (
                    <Badge key={index} variant="outline">{equipment}</Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Pre-operative Checklist</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    {selectedProcedure.consent ? <CheckCircle className="h-4 w-4 text-green-500" /> : <AlertTriangle className="h-4 w-4 text-red-500" />}
                    <span>Informed consent obtained</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {selectedProcedure.labsCompleted ? <CheckCircle className="h-4 w-4 text-green-500" /> : <AlertTriangle className="h-4 w-4 text-red-500" />}
                    <span>Laboratory results reviewed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {selectedProcedure.imagingCompleted ? <CheckCircle className="h-4 w-4 text-green-500" /> : <AlertTriangle className="h-4 w-4 text-red-500" />}
                    <span>Imaging studies completed</span>
                  </div>
                </div>
              </div>
              
              {selectedProcedure.status === 'completed' && selectedProcedure.postOpNotes && (
                <div>
                  <h4 className="font-medium mb-3">Post-operative Notes</h4>
                  <p className="text-sm bg-green-50 p-3 rounded">{selectedProcedure.postOpNotes}</p>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Schedule Procedure Modal */}
      <Dialog open={showScheduleModal} onOpenChange={setShowScheduleModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Schedule New Procedure</DialogTitle>
            <DialogDescription>Schedule a new surgical procedure</DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Patient</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Search and select patient" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="patient1">Chioma Okoro (MRN-001234)</SelectItem>
                    <SelectItem value="patient2">Ahmed Bello (MRN-001235)</SelectItem>
                    <SelectItem value="patient3">Kemi Adeyemi (MRN-001236)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Procedure Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select procedure" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="appendectomy">Appendectomy</SelectItem>
                    <SelectItem value="hernia">Hernia Repair</SelectItem>
                    <SelectItem value="gallbladder">Cholecystectomy</SelectItem>
                    <SelectItem value="cardiac">Cardiac Procedure</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Surgeon</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select surgeon" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="surgeon1">Dr. Fatima Hassan</SelectItem>
                    <SelectItem value="surgeon2">Dr. Emeka Okafor</SelectItem>
                    <SelectItem value="surgeon3">Dr. Tunde Adebayo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Priority</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="emergency">Emergency</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="elective">Elective</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Scheduled Date</Label>
                <Input type="date" />
              </div>
              <div>
                <Label>Scheduled Time</Label>
                <Input type="time" />
              </div>
              <div>
                <Label>Operating Room</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select OR" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="or1">OR-1 (General Surgery)</SelectItem>
                    <SelectItem value="or2">OR-2 (General Surgery)</SelectItem>
                    <SelectItem value="or3">OR-3 (Thoracic Surgery)</SelectItem>
                    <SelectItem value="cath1">Cath Lab 1</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Estimated Duration (minutes)</Label>
                <Input type="number" placeholder="90" />
              </div>
            </div>
            
            <div>
              <Label>Pre-operative Notes</Label>
              <Textarea placeholder="Enter any special instructions or considerations..." />
            </div>
            
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowScheduleModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleScheduleProcedure}>
                Schedule Procedure
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Surgical Staff Detail Modal */}
      {selectedStaff && !showStaffScheduleModal && (
        <Dialog open={!!selectedStaff} onOpenChange={() => setSelectedStaff(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Staff Member Details</DialogTitle>
              <DialogDescription>Comprehensive information and schedule for {selectedStaff.name}</DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              {/* Staff Information */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Personal Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Name:</span> {selectedStaff.name}</div>
                    <div><span className="font-medium">ID:</span> {selectedStaff.id}</div>
                    <div><span className="font-medium">Role:</span> {selectedStaff.role}</div>
                    <div><span className="font-medium">Specialty:</span> {selectedStaff.specialty}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Current Status</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Status:</span> 
                      {getStatusBadge(selectedStaff.status)}
                    </div>
                    <div><span className="font-medium">Location:</span> {selectedStaff.currentLocation}</div>
                    <div><span className="font-medium">Shift:</span> {selectedStaff.shift}</div>
                    {selectedStaff.currentProcedure && (
                      <div className="mt-2 bg-blue-50 dark:bg-blue-950/20 p-3 rounded">
                        <p className="font-medium">Currently In Surgery</p>
                        <p className="text-xs">{selectedStaff.currentProcedure}</p>
                        {selectedStaff.estimatedEnd && (
                          <p className="text-xs">Estimated end: {selectedStaff.estimatedEnd}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Today's Schedule */}
              <div>
                <h4 className="font-medium mb-3">Today's Schedule</h4>
                <div className="space-y-2">
                  <div className="bg-muted p-3 rounded-lg">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-sm">08:00 - 09:00</p>
                        <p className="text-sm text-muted-foreground">Pre-operative preparation</p>
                      </div>
                      <Badge variant="outline">Completed</Badge>
                    </div>
                  </div>
                  {selectedStaff.currentProcedure && (
                    <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg border border-blue-200 dark:border-blue-800">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium text-sm">10:30 - {selectedStaff.estimatedEnd || '12:00'}</p>
                          <p className="text-sm">{selectedStaff.currentProcedure}</p>
                        </div>
                        <Badge>In Progress</Badge>
                      </div>
                    </div>
                  )}
                  {selectedStaff.nextProcedure && (
                    <div className="bg-secondary/10 p-3 rounded-lg border border-secondary/30">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium text-sm">{selectedStaff.nextProcedure.split(' - ')[0]}</p>
                          <p className="text-sm">{selectedStaff.nextProcedure.split(' - ')[1]}</p>
                        </div>
                        <Badge variant="secondary">Scheduled</Badge>
                      </div>
                    </div>
                  )}
                  <div className="bg-muted/50 p-3 rounded-lg border border-dashed">
                    <p className="text-sm text-muted-foreground text-center">14:00 - 16:00 • Available</p>
                  </div>
                </div>
              </div>

              {/* Performance Stats */}
              <div>
                <h4 className="font-medium mb-3">This Week's Performance</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-green-50 dark:bg-green-950/20 p-3 rounded-lg">
                    <p className="text-2xl font-medium">12</p>
                    <p className="text-sm text-muted-foreground">Procedures Completed</p>
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg">
                    <p className="text-2xl font-medium">38.5</p>
                    <p className="text-sm text-muted-foreground">Avg Hours/Week</p>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-950/20 p-3 rounded-lg">
                    <p className="text-2xl font-medium">98%</p>
                    <p className="text-sm text-muted-foreground">On-time Rate</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setSelectedStaff(null)}>
                  Close
                </Button>
                <Button onClick={() => {
                  setShowStaffScheduleModal(true);
                }}>
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Assignment
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Staff Schedule Assignment Modal */}
      <Dialog open={showStaffScheduleModal} onOpenChange={setShowStaffScheduleModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Schedule Staff Assignment</DialogTitle>
            <DialogDescription>
              Assign {selectedStaff?.name} to a surgical procedure
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            {/* Staff Info Summary */}
            {selectedStaff && (
              <div className="bg-muted p-4 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{selectedStaff.name}</p>
                    <p className="text-sm text-muted-foreground">{selectedStaff.role} • {selectedStaff.specialty}</p>
                  </div>
                  {getStatusBadge(selectedStaff.status)}
                </div>
              </div>
            )}

            {/* Assignment Form */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Procedure</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select procedure" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="proc1">Appendectomy - Chioma Okoro</SelectItem>
                      <SelectItem value="proc2">Hernia Repair - Ahmed Bello</SelectItem>
                      <SelectItem value="proc3">Cardiac Cath - Ibrahim Musa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Assignment Role</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="primary">Primary Surgeon</SelectItem>
                      <SelectItem value="assistant">Assistant Surgeon</SelectItem>
                      <SelectItem value="anesthesiologist">Anesthesiologist</SelectItem>
                      <SelectItem value="scrub">Scrub Nurse</SelectItem>
                      <SelectItem value="circulating">Circulating Nurse</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Date</Label>
                  <Input type="date" />
                </div>
                <div>
                  <Label>Time</Label>
                  <Input type="time" />
                </div>
              </div>

              <div>
                <Label>Operating Room</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select OR" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="or1">OR-1 (General Surgery)</SelectItem>
                    <SelectItem value="or2">OR-2 (General Surgery)</SelectItem>
                    <SelectItem value="or3">OR-3 (Thoracic Surgery)</SelectItem>
                    <SelectItem value="cath1">Cath Lab 1</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Special Instructions</Label>
                <Textarea 
                  placeholder="Any special notes or requirements for this assignment..."
                  rows={3}
                />
              </div>
            </div>

            {/* Availability Check */}
            <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Staff member is available</p>
                  <p className="text-xs text-muted-foreground">No scheduling conflicts detected for selected time slot</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowStaffScheduleModal(false);
                  setSelectedStaff(null);
                }}
              >
                Cancel
              </Button>
              <Button onClick={() => {
                toast.success('Staff member scheduled successfully');
                setShowStaffScheduleModal(false);
                setSelectedStaff(null);
              }}>
                <Calendar className="h-4 w-4 mr-2" />
                Confirm Assignment
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}