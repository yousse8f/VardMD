import { useState, useEffect } from "react";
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
  ClipboardList, 
  Clock, 
  User,
  AlertTriangle,
  CheckCircle,
  Heart,
  Pill,
  Activity,
  FileText,
  UserCheck,
  Calendar,
  Search,
  Filter,
  Plus,
  Play,
  RotateCcw,
  Flag,
  Stethoscope,
  Thermometer,
  Camera,
  ClipboardCheck
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { PatientChart } from "./PatientChart";

export function NursingStation() {
  const [activeView, setActiveView] = useState<'tasks' | 'rounds' | 'handover' | 'patientchart'>('patientchart');
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterWard, setFilterWard] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showVitalsModal, setShowVitalsModal] = useState(false);
  const [handoverNotes, setHandoverNotes] = useState("");
  const [taskNotes, setTaskNotes] = useState("");

  // Initialize task notes when selectedTask changes
  useEffect(() => {
    if (selectedTask) {
      setTaskNotes(selectedTask.notes || "");
    }
  }, [selectedTask]);

  // Mock nursing tasks data
  const [tasks] = useState([
    {
      id: 1,
      type: "medication",
      title: "Medication Round - Morning",
      patient: "Chioma Okoro",
      patientMrn: "MRN-001234",
      ward: "Medical Ward A",
      bed: "A01",
      scheduledTime: "2025-08-29 08:00",
      dueTime: "2025-08-29 08:30",
      assignedNurse: "Nurse Nkechi Okafor",
      priority: "high",
      status: "pending",
      medications: ["Paracetamol 500mg", "Amoxicillin 250mg"],
      instructions: "Administer with food. Monitor for allergic reactions.",
      createdBy: "Dr. Adebayo Ogundimu",
      notes: ""
    },
    {
      id: 2,
      type: "vitals",
      title: "Vital Signs Check",
      patient: "Ahmed Bello",
      patientMrn: "MRN-001235",
      ward: "Surgical Ward B",
      bed: "B08",
      scheduledTime: "2025-08-29 10:00",
      dueTime: "2025-08-29 10:15",
      assignedNurse: "Nurse Grace Adebayo",
      priority: "medium",
      status: "in_progress",
      vitalsRequired: ["BP", "Temperature", "Pulse", "SpO2"],
      instructions: "Full vital signs. Alert if BP >140/90 or Temp >38.5°C",
      createdBy: "Dr. Fatima Hassan",
      notes: "Patient reported feeling dizzy this morning"
    },
    {
      id: 3,
      type: "wound_care",
      title: "Wound Dressing Change",
      patient: "Kemi Adeyemi",
      patientMrn: "MRN-001236",
      ward: "ICU",
      bed: "ICU-05",
      scheduledTime: "2025-08-29 14:00",
      dueTime: "2025-08-29 14:30",
      assignedNurse: "Nurse Blessing Okoro",
      priority: "high",
      status: "pending",
      instructions: "Change surgical dressing. Use sterile technique. Document wound healing progress.",
      supplies: ["Sterile gauze", "Adhesive tape", "Antiseptic solution"],
      createdBy: "Dr. Emeka Okafor",
      notes: ""
    },
    {
      id: 4,
      type: "procedure_prep",
      title: "Pre-Op Preparation",
      patient: "Ibrahim Musa",
      patientMrn: "MRN-001237",
      ward: "Surgical Ward A",
      bed: "S12",
      scheduledTime: "2025-08-29 16:00",
      dueTime: "2025-08-29 16:30",
      assignedNurse: "Nurse Funmi Ajayi",
      priority: "urgent",
      status: "pending",
      instructions: "NPO since midnight. Surgical site prep. Pre-op medications as ordered.",
      procedureTime: "2025-08-29 18:00",
      createdBy: "Dr. Yemi Ogundimu",
      notes: ""
    },
    {
      id: 5,
      type: "medication",
      title: "Evening Medications",
      patient: "Chioma Okoro",
      patientMrn: "MRN-001234",
      ward: "Medical Ward A",
      bed: "A01",
      scheduledTime: "2025-08-29 18:00",
      dueTime: "2025-08-29 18:30",
      assignedNurse: "Nurse Nkechi Okafor",
      priority: "medium",
      status: "completed",
      medications: ["Ibuprofen 400mg", "Omeprazole 20mg"],
      completedAt: "2025-08-29 18:15",
      completedBy: "Nurse Nkechi Okafor",
      createdBy: "Dr. Adebayo Ogundimu",
      notes: "Medications administered. Patient tolerated well."
    }
  ]);

  // Mock medication rounds data
  const [medicationRounds] = useState([
    {
      roundType: "Morning",
      timeSlot: "06:00 - 10:00",
      patients: [
        {
          patient: "Chioma Okoro",
          bed: "A01",
          medications: [
            { drug: "Paracetamol", dose: "500mg", time: "08:00", status: "pending" },
            { drug: "Amoxicillin", dose: "250mg", time: "08:00", status: "pending" }
          ]
        },
        {
          patient: "Ahmed Bello",
          bed: "B08",
          medications: [
            { drug: "Atenolol", dose: "50mg", time: "08:00", status: "administered" },
            { drug: "Metformin", dose: "500mg", time: "08:00", status: "administered" }
          ]
        }
      ]
    },
    {
      roundType: "Evening",
      timeSlot: "18:00 - 20:00",
      patients: [
        {
          patient: "Kemi Adeyemi",
          bed: "ICU-05",
          medications: [
            { drug: "Morphine", dose: "5mg", time: "18:00", status: "pending" },
            { drug: "Antibiotics", dose: "IV", time: "18:00", status: "pending" }
          ]
        }
      ]
    }
  ]);

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.patientMrn.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || task.status === filterStatus;
    const matchesWard = filterWard === "all" || task.ward.toLowerCase().includes(filterWard.toLowerCase());
    
    return matchesSearch && matchesStatus && matchesWard;
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: 'secondary',
      in_progress: 'default',
      completed: 'outline',
      overdue: 'destructive'
    };
    return <Badge variant={variants[status as keyof typeof variants]}>{status.replace('_', ' ')}</Badge>;
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'high':
        return <Flag className="h-4 w-4 text-orange-500" />;
      case 'medium':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      default:
        return <CheckCircle className="h-4 w-4 text-green-500" />;
    }
  };

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'medication':
        return <Pill className="h-4 w-4 text-primary" />;
      case 'vitals':
        return <Heart className="h-4 w-4 text-red-500" />;
      case 'wound_care':
        return <Activity className="h-4 w-4 text-green-500" />;
      case 'procedure_prep':
        return <Stethoscope className="h-4 w-4 text-purple-500" />;
      default:
        return <ClipboardList className="h-4 w-4 text-gray-500" />;
    }
  };

  const handleStartTask = (task: any) => {
    toast.success(`Started task: ${task.title}`);
    // Update task status to in_progress
  };

  const handleCompleteTask = (task: any) => {
    toast.success(`Completed task: ${task.title}`);
    setSelectedTask(null);
    setTaskNotes("");
  };

  const handleAddVitals = () => {
    toast.success("Vitals recorded successfully");
    setShowVitalsModal(false);
  };

  const handleAdministerMedication = (medication: any) => {
    toast.success(`Administered ${medication.drug} ${medication.dose}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nursing Station</h1>
          <p className="text-gray-600">Manage nursing tasks, medication rounds, and patient care</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowVitalsModal(true)}>
            <Thermometer className="h-4 w-4 mr-2" />
            Record Vitals
          </Button>
          <Button onClick={() => setShowTaskModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Task
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="card-amber">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
            <Clock className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs">Next 4 hours</p>
          </CardContent>
        </Card>
        <Card className="card-red">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Tasks</CardTitle>
            <AlertTriangle className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs">Requires attention</p>
          </CardContent>
        </Card>
        <Card className="card-purple">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Medication Rounds</CardTitle>
            <Pill className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs">Due today</p>
          </CardContent>
        </Card>
        <Card className="card-green">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Patients Assigned</CardTitle>
            <UserCheck className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs">Active patients</p>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex bg-gray-100 rounded-lg p-1">
        <Button
          variant={activeView === 'patientchart' ? 'default' : 'ghost'}
          onClick={() => setActiveView('patientchart')}
          className="flex-1"
        >
          <ClipboardCheck className="h-4 w-4 mr-2" />
          Patient Chart
        </Button>
        <Button
          variant={activeView === 'tasks' ? 'default' : 'ghost'}
          onClick={() => setActiveView('tasks')}
          className="flex-1"
        >
          <ClipboardList className="h-4 w-4 mr-2" />
          Task Board
        </Button>
        <Button
          variant={activeView === 'rounds' ? 'default' : 'ghost'}
          onClick={() => setActiveView('rounds')}
          className="flex-1"
        >
          <Pill className="h-4 w-4 mr-2" />
          Medication Rounds
        </Button>
        <Button
          variant={activeView === 'handover' ? 'default' : 'ghost'}
          onClick={() => setActiveView('handover')}
          className="flex-1"
        >
          <FileText className="h-4 w-4 mr-2" />
          Shift Handover
        </Button>
      </div>

      {/* Patient Chart View */}
      {activeView === 'patientchart' && (
        <PatientChart />
      )}

      {/* Task Board View */}
      {activeView === 'tasks' && (
        <div className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search tasks or patients..."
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
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="overdue">Overdue</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterWard} onValueChange={setFilterWard}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Wards</SelectItem>
                    <SelectItem value="medical">Medical Ward A</SelectItem>
                    <SelectItem value="surgical">Surgical Ward B</SelectItem>
                    <SelectItem value="icu">ICU</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Tasks Table */}
          <Card>
            <CardHeader>
              <CardTitle>Nursing Tasks</CardTitle>
              <CardDescription>Current and scheduled nursing tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Task & Patient</TableHead>
                    <TableHead>Scheduled Time</TableHead>
                    <TableHead>Assigned Nurse</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTasks.map((task) => (
                    <TableRow key={task.id}>
                      <TableCell>
                        <div className="flex items-start gap-3">
                          {getTaskIcon(task.type)}
                          <div>
                            <p className="font-medium">{task.title}</p>
                            <p className="text-sm text-gray-600">{task.patient}</p>
                            <p className="text-xs text-gray-500">{task.ward} - {task.bed}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">
                            {new Date(task.scheduledTime).toLocaleTimeString('en-NG')}
                          </p>
                          <p className="text-sm text-gray-600">
                            Due: {new Date(task.dueTime).toLocaleTimeString('en-NG')}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-primary" />
                          <span className="text-sm">{task.assignedNurse}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getPriorityIcon(task.priority)}
                          <span className="text-sm capitalize">{task.priority}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(task.status)}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {task.status === 'pending' && (
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleStartTask(task)}
                            >
                              <Play className="h-4 w-4" />
                            </Button>
                          )}
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setSelectedTask(task)}
                          >
                            View
                          </Button>
                          {task.status !== 'completed' && (
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleCompleteTask(task)}
                            >
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                          )}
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

      {/* Medication Rounds View */}
      {activeView === 'rounds' && (
        <div className="space-y-6">
          {medicationRounds.map((round, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{round.roundType} Medication Round</CardTitle>
                <CardDescription>Time slot: {round.timeSlot}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {round.patients.map((patient, pIndex) => (
                    <div key={pIndex} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-medium">{patient.patient}</h4>
                          <p className="text-sm text-gray-600">Bed {patient.bed}</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        {patient.medications.map((med, mIndex) => (
                          <div key={mIndex} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                            <div className="flex items-center gap-3">
                              <Pill className="h-4 w-4 text-primary" />
                              <div>
                                <span className="font-medium">{med.drug}</span>
                                <span className="text-sm text-gray-600 ml-2">{med.dose}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-gray-600">{med.time}</span>
                              {med.status === 'pending' ? (
                                <Button 
                                  size="sm"
                                  onClick={() => handleAdministerMedication(med)}
                                >
                                  Administer
                                </Button>
                              ) : (
                                <Badge variant="outline">Administered</Badge>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Shift Handover View */}
      {activeView === 'handover' && (
        <Card>
          <CardHeader>
            <CardTitle>Shift Handover</CardTitle>
            <CardDescription>Important information for incoming nursing staff</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="font-medium mb-3">Priority Patients</h4>
                <div className="space-y-3">
                  <div className="border-l-4 border-red-500 pl-4">
                    <p className="font-medium">Kemi Adeyemi - ICU-05</p>
                    <p className="text-sm text-gray-600">Post-operative monitoring. Watch for signs of infection. Next medication due at 18:00.</p>
                  </div>
                  <div className="border-l-4 border-yellow-500 pl-4">
                    <p className="font-medium">Ahmed Bello - B08</p>
                    <p className="text-sm text-gray-600">Blood pressure elevated this morning. Physician notified. Recheck vitals at 16:00.</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Outstanding Tasks</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span>Wound dressing change - Kemi Adeyemi</span>
                    <Badge variant="secondary">Due 14:00</Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span>Pre-op preparation - Ibrahim Musa</span>
                    <Badge variant="secondary">Due 16:00</Badge>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Shift Notes</h4>
                <Textarea 
                  placeholder="Add important notes for the next shift..."
                  className="min-h-[100px]"
                  value={handoverNotes}
                  onChange={(e) => setHandoverNotes(e.target.value)}
                />
                <Button className="mt-2">Save Handover Notes</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Task Detail Modal */}
      {selectedTask && (
        <Dialog open={!!selectedTask} onOpenChange={() => {
          setSelectedTask(null);
          setTaskNotes("");
        }}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedTask.title}</DialogTitle>
              <DialogDescription>Task details and instructions</DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Patient Information</h4>
                  <div className="space-y-1 text-sm">
                    <div><span className="font-medium">Name:</span> {selectedTask.patient}</div>
                    <div><span className="font-medium">MRN:</span> {selectedTask.patientMrn}</div>
                    <div><span className="font-medium">Location:</span> {selectedTask.ward} - {selectedTask.bed}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Task Details</h4>
                  <div className="space-y-1 text-sm">
                    <div><span className="font-medium">Type:</span> {selectedTask.type.replace('_', ' ')}</div>
                    <div><span className="font-medium">Priority:</span> {selectedTask.priority}</div>
                    <div><span className="font-medium">Assigned to:</span> {selectedTask.assignedNurse}</div>
                    <div><span className="font-medium">Created by:</span> {selectedTask.createdBy}</div>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Instructions</h4>
                <p className="text-sm bg-gray-50 p-3 rounded">{selectedTask.instructions}</p>
              </div>
              
              {selectedTask.medications && (
                <div>
                  <h4 className="font-medium mb-2">Medications</h4>
                  <div className="space-y-1">
                    {selectedTask.medications.map((med: string, index: number) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <Pill className="h-3 w-3" />
                        <span>{med}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <div>
                <h4 className="font-medium mb-2">Task Notes</h4>
                <Textarea 
                  placeholder="Add notes about task completion..."
                  value={taskNotes}
                  onChange={(e) => setTaskNotes(e.target.value)}
                />
              </div>
              
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => {
                  setSelectedTask(null);
                  setTaskNotes("");
                }}>
                  Close
                </Button>
                {selectedTask.status !== 'completed' && (
                  <Button onClick={() => handleCompleteTask(selectedTask)}>
                    Complete Task
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Add Task Modal */}
      <Dialog open={showTaskModal} onOpenChange={setShowTaskModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Nursing Task</DialogTitle>
            <DialogDescription>Create a new task for nursing staff</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Task Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select task type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="medication">Medication</SelectItem>
                    <SelectItem value="vitals">Vital Signs</SelectItem>
                    <SelectItem value="wound_care">Wound Care</SelectItem>
                    <SelectItem value="procedure_prep">Procedure Prep</SelectItem>
                    <SelectItem value="assessment">Assessment</SelectItem>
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
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Patient</Label>
              <Input placeholder="Search patient by name or MRN..." />
            </div>
            <div>
              <Label>Assigned Nurse</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select nurse" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nurse1">Nurse Nkechi Okafor</SelectItem>
                  <SelectItem value="nurse2">Nurse Grace Adebayo</SelectItem>
                  <SelectItem value="nurse3">Nurse Blessing Okoro</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Scheduled Time</Label>
              <Input type="datetime-local" />
            </div>
            <div>
              <Label>Instructions</Label>
              <Textarea placeholder="Enter detailed instructions for the task..." />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowTaskModal(false)}>
                Cancel
              </Button>
              <Button onClick={() => setShowTaskModal(false)}>
                Create Task
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Record Vitals Modal */}
      <Dialog open={showVitalsModal} onOpenChange={setShowVitalsModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Record Patient Vitals</DialogTitle>
            <DialogDescription>Enter vital signs for patient monitoring</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Patient</Label>
              <Input placeholder="Search patient by name or MRN..." />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Temperature (°C)</Label>
                <Input type="number" placeholder="37.0" />
              </div>
              <div>
                <Label>Blood Pressure</Label>
                <Input placeholder="120/80" />
              </div>
              <div>
                <Label>Pulse (bpm)</Label>
                <Input type="number" placeholder="72" />
              </div>
              <div>
                <Label>SpO2 (%)</Label>
                <Input type="number" placeholder="98" />
              </div>
              <div>
                <Label>Respiratory Rate</Label>
                <Input type="number" placeholder="16" />
              </div>
              <div>
                <Label>Weight (kg)</Label>
                <Input type="number" placeholder="70" />
              </div>
            </div>
            <div>
              <Label>Notes</Label>
              <Textarea placeholder="Additional observations or notes..." />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowVitalsModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddVitals}>
                Record Vitals
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}